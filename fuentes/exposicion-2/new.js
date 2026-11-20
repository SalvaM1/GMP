
/* =====================================================================
   EXPOSICIÓN 2 · ganchos de las diapositivas nuevas
   ===================================================================== */
// 02 · alcance: se encienden los pasos del proceso que se transforman
HOOKS['alcance'] = {
  frag(f) { document.querySelectorAll('#sflow .stp').forEach(s => { const h = +s.dataset.hot || 0; s.classList.toggle('hot', h > 0 && f >= h); }); }
};
// 07 · módulos: cada funcionalidad marca el objetivo que habilita
HOOKS['solucion'] = { frag(f) { $('modgrid').classList.toggle('link', f >= 1); } };
// 08 · roles en disposición radial
HOOKS['roles'] = { enter() { requestAnimationFrame(layoutRadial); } };

// 09 · arquitectura IT: conexiones calculadas sobre el diseño real + paquetes de datos
const WIRES = [
  ['n-iot', 'n-int', 1], ['n-app', 'n-int', 1], ['n-cua', 'n-int', 1], ['n-dep', 'n-int', 1], ['n-gps', 'n-int', 1],
  ['n-int', 'n-em', 1],
  ['n-core', 'n-pred', 2], ['n-core', 'n-rec', 2], ['n-core', 'n-pay', 2], ['n-core', 'n-bi', 2], ['n-core', 'n-mun', 2]
];
const TRIP = { wires: ['n-iot>n-int', 'n-int>n-em', 'n-app>n-int'], nodes: ['n-iot', 'n-int', 'n-em', 'n-rules', 'n-app'] };
let archF = 0;
function relBox(el, root) {   // posición sin transformaciones (los fragmentos se desplazan al aparecer)
  let x = 0, y = 0, n = el;
  while (n && n !== root) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}
function buildWires() {
  const arch = $('arch'), svg = $('awires');
  if (!arch || !arch.offsetWidth) return;
  svg.setAttribute('viewBox', `0 0 ${arch.offsetWidth} ${arch.offsetHeight}`);
  let h = '';
  WIRES.forEach(([a, b, f], i) => {
    const A = relBox($(a), arch), B = relBox($(b), arch);
    const x1 = A.x + A.w, y1 = A.y + A.h / 2, x2 = B.x, y2 = B.y + B.h / 2, dx = Math.max(30, (x2 - x1) * 0.55);
    const id = a + '>' + b;
    h += `<path id="w${i}" data-id="${id}" data-f="${f}" d="M${x1.toFixed(1)} ${y1.toFixed(1)} C${(x1 + dx).toFixed(1)} ${y1.toFixed(1)} ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}"/>`;
    for (let k = 0; k < 2; k++) {
      const back = id === 'n-app>n-int' && k === 1;   // la app recibe el cambio de estado
      h += `<circle class="pk" data-w="${i}" r="7"><animateMotion dur="2.6s" begin="${(-(k * 1.3 + i * 0.41)).toFixed(2)}s" repeatCount="indefinite"` +
        (back ? ' keyPoints="1;0" keyTimes="0;1" calcMode="linear"' : '') + `><mpath href="#w${i}"/></animateMotion></circle>`;
    }
  });
  svg.innerHTML = h;
  applyArch(archF);
}
function applyArch(f) {
  archF = f;
  const svg = $('awires'); if (!svg) return;
  const trip = f >= 4;
  svg.querySelectorAll('path').forEach(p => {
    p.classList.toggle('on', f >= +p.dataset.f);
    p.classList.toggle('hot', trip && TRIP.wires.includes(p.dataset.id));
  });
  svg.querySelectorAll('.pk').forEach(c => {
    const p = $('w' + c.dataset.w), on = p.classList.contains('on'), hot = p.classList.contains('hot');
    c.classList.toggle('on', on && !reduced && (!trip || hot));
    c.classList.toggle('hot', hot);
  });
  $('arch').classList.toggle('tripon', trip);
  document.querySelectorAll('#arch .anode, #arch .cbox').forEach(n => n.classList.toggle('hot', trip && TRIP.nodes.includes(n.id)));
}
HOOKS['arquitectura'] = {
  enter() { requestAnimationFrame(() => requestAnimationFrame(buildWires)); },
  frag(f) { applyArch(f); }
};

// 11 · plan de implementación: Gantt resumido por etapas (C.3 · C.4)
const PH = [
  { k: 'F0', n: 'Preparación y línea de base', a: 0, b: 1, c: '#6b7684', h: 'H1', d: 'Equipo y presupuesto · proceso TO-BE con RN-01, RN-03 y RN-06 · línea de base de los indicadores · método de cálculo acordado con el municipio · contratación del proveedor predictivo (C1)', y: 'HITO 1 · fin del mes 1' },
  { k: 'F1', n: 'Diseño e integración del SIOFS', a: 1, b: 3, c: '#10b981', h: 'H2', d: 'Modelo de datos único · integración por API de monitoreo, taller y reclamos · bloqueo automático · triage · motor predictivo · ruteo y app de cuadrilla · soporte · tableros y canal municipal (C2)', y: 'HITO 2 · SIOFS integrado y probado · fin del mes 3' },
  { k: 'F2', n: 'Piloto', a: 3, b: 4, c: '#d98200', h: 'H3 · GO / NO-GO', d: '1 depósito y 2 zonas críticas, universitaria y bancaria · 2 hubs piloto · primer utilitario eléctrico y GPS · stock mínimo por zona · auditoría contra la línea de base (C3)', y: 'HITO 3 · decisión GO / NO-GO · fin del mes 4' },
  { k: 'F3', n: 'Despliegue total', a: 4, b: 6, c: '#3b6cf6', h: 'H4', d: 'SIOFS en los 3 depósitos y toda la flota · capacitación · geofencing y canal vecinal con QR · saturación preventiva · baja del cuaderno, la planilla y el reporte cada 4 h · campaña de transparencia (C4)', y: 'HITO 4 · viajes no concretados < 2 % · fin del mes 6' },
  { k: 'F4', n: 'Consolidación ambiental y regulatoria', a: 5, b: 8, c: '#7c5cff', h: 'H5', d: 'Hubs restantes · tanda 1 de utilitarios eléctricos · disponibilidad ≥ 85 % sostenida · expediente de renovación de la licencia con evidencia auditable (C5)', y: 'HITO 5 · licencia renovada y metas del mes 8' },
  { k: 'F5', n: 'Evaluación y estandarización', a: 8, b: 12, c: '#0f766e', h: 'H6', d: 'Monitoreo quincenal de KPI y recalibración · Manual de Procesos y BPMN TO-BE · evaluación de cierre contra las metas', y: 'HITO 6 · costo logístico < 20 % · fin del mes 12' }
];
(function buildGantt() {
  const g = $('gantt'); if (!g) return;
  let h = `<div class="gl8">Etapa</div><div class="gm">${Array.from({ length: 12 }, (_, i) => `<span${i === 7 ? ' style="color:var(--red);font-weight:600"' : ''}>M${i + 1}</span>`).join('')}</div>`;
  PH.forEach((p, i) => {
    const L = p.a / 12 * 100, Wd = (p.b - p.a) / 12 * 100, X = p.b / 12 * 100, last = i === PH.length - 1;
    h += `<div class="grl" data-k="${i}" style="--c:${p.c}"><span class="fn">${p.k}</span>${p.n}</div>`;
    h += `<div class="grt" data-k="${i}" style="--c:${p.c}">` +
      `<div class="glic" style="left:${(8 / 12 * 100).toFixed(3)}%">${last ? '<span>vence la licencia · M8</span>' : ''}</div>` +
      `<div class="gbar" style="left:${L}%;width:${Wd}%;transition-delay:${(0.15 + i * 0.18).toFixed(2)}s"></div>` +
      `<div class="ghito" style="left:${X}%;transition-delay:${(0.75 + i * 0.18).toFixed(2)}s"></div>` +
      `<span class="ghl${last ? ' lft' : ''}" style="left:${X}%;transition-delay:${(0.85 + i * 0.18).toFixed(2)}s">${p.h}</span></div>`;
  });
  g.innerHTML = h;
})();
function setGantt(f) {
  const g = $('gantt'), d = $('gdet'); if (!g) return;
  g.classList.toggle('focus', f > 0);
  g.querySelectorAll('.grl,.grt').forEach(n => n.classList.toggle('cur', +n.dataset.k === f - 1));
  if (f === 0) {
    d.style.setProperty('--c', 'var(--ink)');
    d.innerHTML = '<div class="gk">12 meses</div><div class="gx">6 etapas · 6 hitos de control · 31 tareas · 5 compras o contrataciones (C1–C5)</div><div class="gy">Cada etapa cierra con un hito: se verifica el resultado y se decide si se avanza</div>';
  } else {
    const p = PH[f - 1];
    d.style.setProperty('--c', p.c);
    d.innerHTML = `<div class="gk">${p.k}</div><div class="gx">${p.d}</div><div class="gy">${p.y}</div>`;
  }
  d.classList.remove('swap'); void d.offsetWidth; d.classList.add('swap');
}
HOOKS['plan'] = {
  enter() { const g = $('gantt'); g.classList.remove('in'); void g.offsetWidth; later.push(setTimeout(() => g.classList.add('in'), reduced ? 0 : 150)); },
  frag(f) { setGantt(f); }
};

// 13 · tablero: proyección ilustrativa de la línea de base a la meta (C.2)
const DZ = [['Centro', 56, 87], ['Nueva Córdoba', 58, 89], ['Ciudad Universitaria', 52, 86]];
const TV = [22, 18, 13, 8, 4.5, 2.6, 1.8];
const PC = [35, 34, 32.5, 31, 29.5, 28, 26.5, 25, 23.5, 22.5, 21.5, 20.5, 19.5];
(function buildDash() {
  const d = $('dash'); if (!d) return;
  d.innerHTML =
    `<div class="dhd"><span class="live"></span><b>Tablero SIOFS</b>· zonas críticas · franja pico<span class="il">proyección ilustrativa</span></div>` +
    `<div class="dtile w2"><h5>DZC · disponibilidad por zona crítica · <span style="color:#34d399">meta 85 %</span></h5><div class="zrows">${DZ.map((z, i) => `<div class="zrow"><span class="zl">${z[0]}</span><div class="ztrack"><div class="zfill" id="zf${i}"></div><div class="z85"></div></div><span class="zval" id="zv${i}"></span></div>`).join('')}</div></div>` +
    `<div class="dtile"><h5>TVNC · viajes no concretados</h5><div class="big" id="tvn">22 %</div><div class="sub">meta &lt; 2 % · mes 6</div><svg id="tvs" viewBox="0 0 300 90" preserveAspectRatio="none"></svg></div>` +
    `<div class="dtile"><h5>TBU · bloqueo de no aptas</h5><div class="big ok">&lt; 2 min</div><div class="sub">de la detección a «No disponible»</div><div class="tbuh">hoy: sin comunicación automática entre taller y app</div></div>` +
    `<div class="dtile"><h5>PCL · costo logístico</h5><div class="big" id="pcl">35 %</div><div class="sub">meta &lt; 20 % · mes 12</div><svg id="pcs" viewBox="0 0 300 90" preserveAspectRatio="none"></svg></div>` +
    `<div class="dtile"><h5>HCV · huella logística por viaje</h5><div class="big ok">−25 %</div><div class="sub">contra la línea base del mes 1</div><div class="hcvb"><div><span>base</span><i id="hb0"></i></div><div><span>mes 8</span><i id="hb1"></i></div></div></div>`;
})();
function spark(svgId, vals, max, goal, k) {
  const s = $(svgId); if (!s) return;
  const n = vals.length, X = i => i / (n - 1) * 300, Y = v => 84 - v / max * 76;
  const m = Math.max(1, k * (n - 1));
  let pts = [];
  for (let i = 0; i <= Math.floor(m); i++) pts.push([X(i), Y(vals[i])]);
  const fi = Math.floor(m), fr = m - fi;
  if (fi < n - 1 && fr > 0) pts.push([X(fi + fr), Y(vals[fi] + (vals[fi + 1] - vals[fi]) * fr)]);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const last = pts[pts.length - 1];
  s.innerHTML = `<line x1="0" x2="300" y1="${Y(goal)}" y2="${Y(goal)}" stroke="#34d399" stroke-width="2" stroke-dasharray="6 6" vector-effect="non-scaling-stroke"/>` +
    `<path d="${d} L${last[0].toFixed(1)} 90 L0 90 Z" fill="rgba(96,165,250,.16)"/>` +
    `<path d="${d}" fill="none" stroke="#60a5fa" stroke-width="3.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
}
function dashAt(k) {
  const e = smooth(k);
  DZ.forEach((z, i) => {
    const v = z[1] + (z[2] - z[1]) * e;
    const f = $('zf' + i); if (!f) return;
    f.style.width = v + '%';
    f.style.background = v < 60 ? '#f87171' : v < 85 ? '#fbbf24' : '#34d399';
    $('zv' + i).textContent = v >= 85 ? '≥ 85 %' : Math.round(v) + ' %';
  });
  const tv = 22 + (2 - 22) * e, pc = 35 + (20 - 35) * e;
  $('tvn').innerHTML = e >= 1 ? '<span class="ok">&lt; 2 %</span>' : `<span class="${tv > 10 ? 'bad' : ''}">${NF.format(Math.round(tv))} %</span>`;
  $('pcl').innerHTML = e >= 1 ? '<span class="ok">&lt; 20 %</span>' : `${NF.format(Math.round(pc))} %`;
  spark('tvs', TV, 24, 2, e); spark('pcs', PC, 40, 20, e);
  $('hb0').style.width = '100%'; $('hb1').style.width = (100 - 25 * e) + '%';
}
let dashRaf = 0;
HOOKS['tablero'] = {
  enter() {
    cancelAnimationFrame(dashRaf); dashAt(0);
    if (reduced) { dashAt(1); return; }
    const t0d = performance.now() + 450, dur = 2600;
    const step = now => { const k = clamp((now - t0d) / dur, 0, 1); dashAt(k); if (k < 1) dashRaf = requestAnimationFrame(step); };
    dashRaf = requestAnimationFrame(step);
  },
  leave() { cancelAnimationFrame(dashRaf); }
};
