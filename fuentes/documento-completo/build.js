// node build.js <salida.docx>   (lee miro_doc.json, mejora.json, band.png, img/logo-utn.png)
const fs = require('fs');
const D = require('/opt/node-tools/node_modules/docx');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType,
  AlignmentType, VerticalAlign, ImageRun, Header, Footer, PageNumber, TabStopType, HeadingLevel, TableOfContents,
  PageOrientation, SectionType, HorizontalPositionRelativeFrom, VerticalPositionRelativeFrom, TextWrappingType, HeightRule, LevelFormat } = D;
const OUT = process.argv[2];
const MIRO = JSON.parse(fs.readFileSync('miro_doc.json', 'utf8'));
const MEJ = JSON.parse(fs.readFileSync('mejora.json', 'utf8'));
const LOGO = fs.readFileSync('img/logo-utn.png'), BAND = fs.readFileSync('img/band.png');

const SANS = 'Arial', SERIF = 'Georgia';
const BLUE = '00309C', H2BLUE = '0B3AA8', INK = '111827', BODY = '1F2937', GREY = '6B7280', RULE = 'C7CEDA', HEADFILL = 'E9EEF8', LABFILL = 'F4F6FB';
const PW = 11906, PH = 16838, ML = 1240, MR = 1240, MT = 1700, MB = 1100;
const CW = { portrait: PW - ML - MR, landscape: PH - ML - MR };

const r = (t, o = {}) => new TextRun({ text: t, font: o.font || SANS, size: o.size, bold: o.b, italics: o.i, color: o.color, superScript: o.sup, subScript: o.sub });
const nb = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const noBorders = { top: nb, bottom: nb, left: nb, right: nb, insideHorizontal: nb, insideVertical: nb };

// ---------- encabezado y pie ----------
function header(orient) {
  const w = CW[orient];
  return new Header({ children: [new Table({
    width: { size: w, type: WidthType.DXA }, columnWidths: [Math.round(w * 0.5), w - Math.round(w * 0.5)],
    borders: { ...noBorders, bottom: { style: BorderStyle.SINGLE, size: 6, color: RULE } },
    rows: [new TableRow({ children: [
      new TableCell({ borders: noBorders, verticalAlign: VerticalAlign.BOTTOM, margins: { bottom: 100 }, children: [new Paragraph({ children: [new ImageRun({ type: 'png', data: LOGO, transformation: { width: 160, height: 32 } })] })] }),
      new TableCell({ borders: noBorders, verticalAlign: VerticalAlign.BOTTOM, margins: { bottom: 100 }, children: [
        new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { after: 20 }, children: [r('Gestión de la Mejora de Procesos', { size: 15, color: '4B5563' })] }),
        new Paragraph({ alignment: AlignmentType.RIGHT, children: [r('Trabajo Práctico Integrador 2026', { size: 15, b: true, color: INK })] })] })] })] })] });
}
function footer(orient) {
  return new Footer({ children: [new Paragraph({
    border: { top: { style: BorderStyle.SINGLE, size: 6, color: RULE, space: 6 } },
    tabStops: [{ type: TabStopType.RIGHT, position: CW[orient] }],
    children: [r('Caso E-MOVE. Etapas 1 a 4 y documento de mejora', { size: 15, color: '4B5563' }), r('\t', { size: 15 }),
      new TextRun({ font: SANS, size: 15, bold: true, color: INK, children: ['Página ', PageNumber.CURRENT, ' de ', PageNumber.TOTAL_PAGES] })] })] });
}

// ---------- bloques de texto ----------
let firstInSection = true;
const HEADS = [];
function H1(t, opts = {}) {
  HEADS.push({ title: t, level: 1 });
  const p = new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: !firstInSection && !opts.noBreak,
    border: { top: { style: BorderStyle.SINGLE, size: 24, color: BLUE, space: 14 } }, spacing: { before: 0, after: 220 },
    children: [r(t)] });
  firstInSection = false; return p;
}
const H2 = t => { HEADS.push({ title: t, level: 2 }); firstInSection = false; return new Paragraph({ heading: HeadingLevel.HEADING_2, keepNext: true, spacing: { before: 300, after: 140 }, children: [r(t)] }); };
const H3 = t => { firstInSection = false; return new Paragraph({ heading: HeadingLevel.HEADING_3, keepNext: true, spacing: { before: 220, after: 100 }, children: [r(t)] }); };
function body(runs, o = {}) {
  firstInSection = false;
  return new Paragraph({ spacing: { after: 140, line: 312 }, alignment: o.align, keepNext: o.keepNext,
    children: runs.map(([t, b, i]) => r(t, { font: SERIF, size: 21, b, i, color: BODY })) });
}
let numInst = 0;
function li(runs, kind, inst) {
  firstInSection = false;
  const cfg = kind === 'num' ? { reference: 'num', level: 0, instance: inst } : kind === 'bul' ? { reference: 'bul', level: 0 } : undefined;
  return new Paragraph({ numbering: cfg, indent: kind === 'plain' ? { left: 360 } : undefined, spacing: { after: 90, line: 300 },
    children: runs.map(([t, b, i]) => r(t, { font: SERIF, size: 21, b, i, color: BODY })) });
}
const caption = runs => new Paragraph({ spacing: { before: 100, after: 240, line: 276 },
  children: runs.map(([t, b]) => r(t, { size: 18, b, color: b ? INK : '4B5563' })) });

function jpegSize(b) {
  let i = 2;
  while (i < b.length) { if (b[i] !== 0xFF) { i++; continue; } const m = b[i + 1]; const len = b.readUInt16BE(i + 2);
    if (m >= 0xC0 && m <= 0xCF && ![0xC4, 0xC8, 0xCC].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + len; }
  return [4, 3];
}
// marcador de imagen
function imgBox(n, label, where, hcm, orient) {
  for (const ext of ['png', 'jpg']) {
    const f = `img/fig${n}.${ext}`;
    if (!fs.existsSync(f)) continue;
    const buf = fs.readFileSync(f);
    const dims = ext === 'png' ? [buf.readUInt32BE(16), buf.readUInt32BE(20)] : jpegSize(buf);
    let w = Math.round(CW[orient] / 1440 * 96), h = Math.round(w * dims[1] / dims[0]);
    const maxH = Math.round(hcm * 1.6 / 2.54 * 96); if (h > maxH) { h = maxH; w = Math.round(h * dims[0] / dims[1]); }
    return new Paragraph({ alignment: AlignmentType.CENTER, keepNext: true, spacing: { before: 60, after: 0 }, children: [new ImageRun({ type: ext === 'jpg' ? 'jpg' : 'png', data: buf, transformation: { width: w, height: h } })] });
  }
  const w = CW[orient];
  const dash = { style: BorderStyle.DASHED, size: 8, color: BLUE };
  return new Table({ width: { size: w, type: WidthType.DXA }, columnWidths: [w],
    rows: [new TableRow({ height: { value: Math.round(hcm * 567), rule: HeightRule.EXACT }, children: [new TableCell({
      borders: { top: dash, bottom: dash, left: dash, right: dash }, shading: { type: ShadingType.CLEAR, fill: 'F5F7FC', color: 'auto' },
      verticalAlign: VerticalAlign.CENTER, children: [
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: [r(`IMAGEN ${n} · ${label}`, { size: 22, b: true, color: BLUE })] }),
        new Paragraph({ alignment: AlignmentType.CENTER, children: [r('Pegar acá: ' + where, { size: 17, color: GREY })] })] })] })] });
}

// tablas del Miro
const cellBorders = { top: { style: BorderStyle.SINGLE, size: 4, color: RULE }, bottom: { style: BorderStyle.SINGLE, size: 4, color: RULE },
  left: { style: BorderStyle.SINGLE, size: 4, color: RULE }, right: { style: BorderStyle.SINGLE, size: 4, color: RULE } };
function cellParas(paras, role, size, gantt) {
  const color = role === 'head' || role === 'section' ? BLUE : INK;
  const out = paras.map(p => {
    if (!p.length) return new Paragraph({ spacing: { after: 0 }, children: [] });
    return new Paragraph({ spacing: { after: 40, line: 252 }, children: p.map(([t, b, i]) => {
      let col = color, bb = b || role !== 'body';
      if (gantt && /^[█]+$/.test(t.trim())) col = BLUE;
      if (gantt && /^[◼]+$/.test(t.trim())) { col = 'D97706'; return r(t, { size: 9, b: bb, i, color: col }); }
      if (gantt && /HITO/.test(t) && /◆/.test(t)) { col = 'B91C1C'; bb = true; }
      return r(t, { size, b: bb, i, color: col });
    }) });
  });
  return out.length ? out : [new Paragraph({ children: [] })];
}
function miroTable(tb, orient) {
  const W = CW[orient], tot = tb.widths.reduce((a, b) => a + b, 0);
  let cw = tb.widths.map(x => Math.max(420, Math.round(x / tot * W)));
  if (tb.gantt) { const m = Math.round((W - 700 - 3900) / 12); cw = [700, 3900, ...Array(12).fill(m)]; }
  const s = cw.reduce((a, b) => a + b, 0); cw[cw.length - 1] += W - s;
  const size = tb.gantt ? 13 : 15;
  if (!tb.gantt) {
    const minW = cw.map(() => 0);
    tb.rows.forEach(row => row.cells.forEach(c => { if (c.cs === 1) c.paras.forEach(p => p.forEach(([t]) => { minW[c.c] = Math.max(minW[c.c], longest(t) * 86 + 200); })); }));
    cw = fitWidths(cw, minW.map(x => Math.min(x, 2600)), W);
  }
  const rows = tb.rows.map((row, k) => {
    const isHead = row.cells.length && row.cells.every(c => c.role === 'head');
    return new TableRow({ tableHeader: isHead && k === 0, cantSplit: false, children: row.cells.map(c => {
      const fill = c.role === 'head' || c.role === 'section' ? HEADFILL : c.role === 'label' ? LABFILL : 'FFFFFF';
      let width = 0; for (let j = c.c; j < c.c + c.cs; j++) width += cw[j];
      return new TableCell({ columnSpan: c.cs > 1 ? c.cs : undefined, rowSpan: c.rs > 1 ? c.rs : undefined,
        width: { size: width, type: WidthType.DXA }, borders: cellBorders, verticalAlign: tb.gantt ? VerticalAlign.CENTER : VerticalAlign.TOP,
        shading: { type: ShadingType.CLEAR, fill, color: 'auto' }, margins: { top: 50, bottom: 50, left: 80, right: 80 },
        children: cellParas(c.paras, c.role, size, tb.gantt) });
    }) });
  });
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: cw, rows });
}
// tablas del documento de mejora (formato del PDF: sin verticales)
function docTable(t, orient) {
  const W = CW[orient], tot = t.widths.reduce((a, b) => a + b, 0);
  let cw = t.widths.map(x => Math.round(x / tot * W)); cw[cw.length - 1] += W - cw.reduce((a, b) => a + b, 0);
  const minW = t.head.map((h, j) => Math.max(longest(h) * 92, ...t.rows.map(row => longest(row[j] ? row[j].t : '') * 90)) + 220);
  cw = fitWidths(cw, minW, W);
  const hb = { top: nb, left: nb, right: nb, bottom: { style: BorderStyle.SINGLE, size: 8, color: BLUE } };
  const bb = { top: nb, left: nb, right: nb, bottom: { style: BorderStyle.SINGLE, size: 4, color: RULE } };
  const mk = (txt, w, head, bold) => new TableCell({ width: { size: w, type: WidthType.DXA }, borders: head ? hb : bb,
    shading: head ? { type: ShadingType.CLEAR, fill: HEADFILL, color: 'auto' } : undefined, margins: { top: 70, bottom: 70, left: 100, right: 100 },
    verticalAlign: head ? VerticalAlign.BOTTOM : VerticalAlign.TOP,
    children: [new Paragraph({ spacing: { after: 0, line: 252 }, children: [r(txt, { size: 16, b: head || bold, color: head ? BLUE : INK })] })] });
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: cw, borders: noBorders, rows: [
    new TableRow({ tableHeader: true, children: t.head.map((h, j) => mk(h, cw[j], true)) }),
    ...t.rows.map(row => new TableRow({ cantSplit: true, children: row.map((c, j) => mk(c.t, cw[j], false, c.b)) }))] });
}
function formula(orient) {
  const W = Math.round(CW[orient]);
  const f = { type: ShadingType.CLEAR, fill: 'EEF2FA', color: 'auto' };
  const thick = { style: BorderStyle.SINGLE, size: 24, color: BLUE };
  const line = { style: BorderStyle.SINGLE, size: 6, color: INK };
  const c = (children, o = {}) => new TableCell({ shading: f, borders: { top: nb, right: nb, bottom: o.bottom || nb, left: o.left || nb }, rowSpan: o.rs,
    verticalAlign: VerticalAlign.CENTER, margins: { top: 60, bottom: 60, left: 120, right: 120 }, width: { size: o.w, type: WidthType.DXA }, children });
  const w0 = 1800, w1 = W - w0;
  return new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [w0, w1], borders: noBorders, rows: [
    new TableRow({ children: [
      c([new Paragraph({ alignment: AlignmentType.RIGHT, children: [r('HCV   =', { size: 20, b: true, color: BLUE })] })], { rs: 2, left: thick, w: w0 }),
      c([new Paragraph({ alignment: AlignmentType.CENTER, children: [r('Σ', { size: 20 }), r('utilitarios', { size: 20, sub: true }), r(' ( km recorridos × factor de emisión por km )', { size: 20 })] })], { bottom: line, w: w1 })] }),
    new TableRow({ children: [c([new Paragraph({ alignment: AlignmentType.CENTER, children: [r('viajes de usuarios completados', { size: 20 })] })], { w: w1 })] })] });
}

function fitWidths(cw, minW, W) {
  const out = cw.map((w, j) => Math.max(w, minW[j] || 0));
  let over = out.reduce((a, b) => a + b, 0) - W;
  for (let it = 0; it < 20 && over > 1; it++) {
    const flex = out.map((w, j) => w - (minW[j] || 0)); const tf = flex.reduce((a, b) => a + b, 0);
    if (tf <= 0) break;
    out.forEach((w, j) => { out[j] = Math.round(w - over * flex[j] / tf); });
    over = out.reduce((a, b) => a + b, 0) - W;
  }
  out[out.length - 1] -= out.reduce((a, b) => a + b, 0) - W;
  return out;
}
const longest = s => Math.max(0, ...String(s).split(/\s+/).map(w => w.length));
// ---------- secciones ----------
const sections = [];
let cur = null;
function newSection(orient) {
  cur = { orient, children: [] }; sections.push(cur); firstInSection = true;
}
const add = (...x) => cur.children.push(...x);

// portada
const cover = [];
cover.push(new Paragraph({ spacing: { before: 400, after: 0 }, children: [new ImageRun({ type: 'png', data: LOGO, transformation: { width: 318, height: 64 } }),
  new ImageRun({ type: 'png', data: BAND, transformation: { width: Math.round(458 * 794 / 1653), height: 1123 },
    floating: { horizontalPosition: { relative: HorizontalPositionRelativeFrom.PAGE, offset: Math.round((PW / 1440 * 914400) - (458 / 1653) * (PW / 1440 * 914400)) },
      verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, offset: 0 }, wrap: { type: TextWrappingType.NONE }, behindDocument: true } })] }));
const CI = { right: 4300 };
cover.push(new Paragraph({ indent: CI, spacing: { before: 2600, after: 0, line: 252, lineRule: D.LineRuleType.AUTO }, children: [r('TRABAJO PRÁCTICO INTEGRADOR', { size: 56, b: true, color: INK })] }));
cover.push(new Paragraph({ indent: CI, spacing: { before: 200, after: 0 }, children: [r('Caso E-MOVE · Matrices de las etapas 1 a 4 y documento de mejora', { size: 26, color: '374151' })] }));
cover.push(new Paragraph({ indent: { right: 8000 }, spacing: { before: 260, after: 0 }, border: { bottom: { style: BorderStyle.SINGLE, size: 24, color: BLUE, space: 1 } }, children: [] }));
cover.push(new Paragraph({ indent: CI, spacing: { before: 3000, after: 160 }, border: { top: { style: BorderStyle.SINGLE, size: 6, color: INK, space: 10 } }, children: [] }));
const tab = [{ type: TabStopType.LEFT, position: 1440 }];
for (const [k, v] of [['Curso', '4K4'], ['Grupo', 'Grupo 5'], ['Año', '2026']])
  cover.push(new Paragraph({ tabStops: tab, spacing: { after: 90 }, children: [r(k, { size: 19, color: '4B5563' }), r('\t' + v, { size: 19, b: true, color: INK })] }));
cover.push(new Paragraph({ spacing: { before: 320, after: 120 }, children: [r('Integrantes', { size: 19, b: true, color: BLUE })] }));
for (const [l, n] of [['400638', 'Matos, Salvador'], ['400633', 'Isleño, Leonardo'], ['400256', 'Salas, Bruno'], ['400692', 'Pratto, Bautista'], ['406993', 'Young, Maximo'], ['400254', 'Torres Baldo, Luis Agustín'], ['400988', 'Martínez, Manuel'], ['401723', 'Olive Juarez, Juan Elias']])
  cover.push(new Paragraph({ tabStops: [{ type: TabStopType.LEFT, position: 1100 }], spacing: { after: 70 }, children: [r(l, { size: 19, color: GREY }), r('\t' + n, { size: 19, color: INK })] }));
sections.push({ orient: 'portrait', cover: true, children: cover });

// índice e introducción
newSection('portrait');
add(new Paragraph({ border: { top: { style: BorderStyle.SINGLE, size: 24, color: BLUE, space: 14 } }, spacing: { after: 220 }, children: [r('Índice', { size: 44, b: true, color: INK })] }));
firstInSection = false;
const TOCE = fs.existsSync('toc.json') ? JSON.parse(fs.readFileSync('toc.json', 'utf8')) : [];
add(new TableOfContents('Índice', { hyperlink: false, headingStyleRange: '1-2', cachedEntries: TOCE }));
add(H1('Introducción'));
const INTRO = [
  'Este documento reúne el Trabajo Práctico Integrador del Grupo 5 sobre el caso E-MOVE. Las primeras cuatro partes transcriben las matrices que el equipo desarrolló en el tablero de Miro a lo largo de las etapas 1 a 4, con el texto tal como figura en el tablero: la definición de la organización, el mapa y los objetivos de procesos y las motivaciones de la organización; la definición del proceso elegido, su SIPOC, el diagrama BPMN, los grupos de interés y el análisis FODA; el perfil de la mejora (CAME) y la propuesta de mejora y alineación estratégica; y la Matriz 4, con el diseño operativo y la factibilidad, los resultados de la mejora, el plan de mejora con su diagrama de Gantt y las convenciones y el glosario.',
  'La última parte es el documento de mejora de la Etapa 4, que corresponde a los puntos 4 a 6 del Trabajo Práctico Integrador. El punto 4 presenta la propuesta tecnológica: el Sistema Integrado de Orquestación Inteligente de Flota y Servicio (SIOFS), sus funcionalidades, roles, conectividad e infraestructura de IT. El punto 5 define los indicadores, tableros y reportes que el sistema pone a disposición de la operación y de la dirección. El punto 6 cierra el trabajo con las conclusiones del equipo. Las decisiones que el caso no define se indican como supuestos.'];
INTRO.forEach(t => add(body([[t, false, false]])));

// matrices del Miro
for (const b of MIRO) {
  if (b.type === 'section') { if (cur.orient !== b.orient) newSection(b.orient); continue; }
  if (b.type === 'h1') add(H1(b.text));
  else if (b.type === 'h2') add(H2(b.text));
  else if (b.type === 'h3') add(H3(b.text));
  else if (b.type === 'p') add(body(b.runs, { keepNext: true }));
  else if (b.type === 'li') add(li(b.runs, b.list));
  else if (b.type === 'cap') add(caption(b.runs));
  else if (b.type === 'img') add(imgBox(b.n, b.label, b.where, b.h, cur.orient));
  else if (b.type === 'table') { add(miroTable(b, cur.orient)); add(new Paragraph({ spacing: { after: 120 }, children: [] })); }
}

// documento de mejora
if (cur.orient !== 'portrait') newSection('portrait');
let lastType = null, inst = 0;
for (const b of MEJ) {
  if (b.type === 'figure' && lastType === 'cap') continue;
  if (b.type === 'h1') add(H1(b.text));
  else if (b.type === 'h2') add(H2(b.text));
  else if (b.type === 'h3') add(H3(b.text));
  else if (b.type === 'p') add(body([[b.text, false, false]]));
  else if (b.type === 'li') {
    if (b.list === 'num' && lastType !== 'li') inst++;
    const k = b.bold || 0;
    add(li(k ? [[b.text.slice(0, k), true, false], [b.text.slice(k), false, false]] : [[b.text, false, false]], b.list, inst));
  }
  else if (b.type === 'table') { add(docTable(b, 'portrait')); add(new Paragraph({ spacing: { after: 120 }, children: [] })); }
  else if (b.type === 'figure') add(imgBox(3, 'Esquema de IT de soporte a la mejora', 'la Figura 1 del documento de mejora original (PDF, página 11)', 15.5, 'portrait'));
  else if (b.type === 'cap') { const t = b.text.replace(/^Figura 1\.\s*/, ''); add(caption([['Figura 3. ', true], [t, false]])); }
  else if (b.type === 'formula') { add(formula('portrait')); add(new Paragraph({ spacing: { after: 120 }, children: [] })); }
  lastType = b.type;
}

const doc = new Document({
  features: { updateFields: true },
  styles: {
    default: { document: { run: { font: SANS, size: 21, color: BODY } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: SANS, size: 44, bold: true, color: INK }, paragraph: { outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: SANS, size: 27, bold: true, color: H2BLUE }, paragraph: { outlineLevel: 1 } },
      { id: 'TOC1', name: 'toc 1', basedOn: 'Normal', next: 'Normal', run: { font: SANS, size: 20, bold: true, color: INK }, paragraph: { spacing: { before: 160, after: 60 }, tabStops: [{ type: TabStopType.RIGHT, position: CW.portrait, leader: 'dot' }] } },
      { id: 'TOC2', name: 'toc 2', basedOn: 'Normal', next: 'Normal', run: { font: SANS, size: 18, color: '374151' }, paragraph: { spacing: { after: 50 }, indent: { left: 240 }, tabStops: [{ type: TabStopType.RIGHT, position: CW.portrait, leader: 'dot' }] } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: SANS, size: 21, bold: true, color: INK }, paragraph: { outlineLevel: 2 } }]
  },
  numbering: { config: [
    { reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { run: { color: BLUE, font: SANS }, paragraph: { indent: { left: 400, hanging: 260 } } } }] },
    { reference: 'num', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { run: { color: BLUE, bold: true, font: SANS }, paragraph: { indent: { left: 400, hanging: 340 } } } }] }] },
  sections: sections.map(s => {
    const land = s.orient === 'landscape';
    const page = { size: land ? { width: PW, height: PH, orientation: PageOrientation.LANDSCAPE } : { width: PW, height: PH },
      margin: s.cover ? { top: 900, bottom: 600, left: ML, right: ML, header: 0, footer: 0 } : { top: MT, bottom: MB, left: ML, right: MR, header: 620, footer: 560 } };
    return { properties: { page, type: SectionType.NEXT_PAGE },
      headers: s.cover ? { default: new Header({ children: [new Paragraph({ children: [] })] }) } : { default: header(s.orient) },
      footers: s.cover ? { default: new Footer({ children: [new Paragraph({ children: [] })] }) } : { default: footer(s.orient) },
      children: s.children };
  })
});
fs.writeFileSync('heads.json', JSON.stringify(HEADS));
Packer.toBuffer(doc).then(buf => { fs.writeFileSync(OUT, buf); console.log('ok', OUT, buf.length, 'secciones', sections.length); });
