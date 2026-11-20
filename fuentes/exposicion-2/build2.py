"""Arma presentacion-exposicion-2.html a partir de las partes de la v2 y los componentes nuevos.
Uso: python3 -I build2.py <dir_src> <dir_iconos_phosphor_regular> <salida.html>
"""
import re, sys, os

SRC, ICONS, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
rd = lambda n: open(os.path.join(SRC, n), encoding='utf-8').read()

def sub1(s, old, new, label):
    n = s.count(old)
    if n != 1:
        raise SystemExit(f'[{label}] se esperaba 1 coincidencia y hay {n}')
    return s.replace(old, new)

# ---------------------------------------------------------------- motor
js = rd('09_app.js')
# mapa: hubs piloto y primer utilitario eléctrico en la escena objetivo (PV2: C.3 T14 y T15)
js = sub1(js, "function drawTruck(x, y, dir) {\n  const sz = 3.2 * REM;\n  ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);\n  ctx.beginPath(); ctx.arc(0, 0, sz * 0.62, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill();\n  ctx.lineWidth = 2; ctx.strokeStyle = '#4b5563'; ctx.stroke();\n  ctx.translate(-sz * 0.4, -sz * 0.4); ctx.scale(sz * 0.8 / 256, sz * 0.8 / 256); ctx.fillStyle = '#374151'; ctx.fill(icon('van'));",
          "function drawTruck(x, y, dir, ev) {\n  const sz = 3.2 * REM;\n  ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);\n  ctx.beginPath(); ctx.arc(0, 0, sz * 0.62, 0, Math.PI * 2); ctx.fillStyle = ev ? '#e8f8f1' : 'rgba(255,255,255,.95)'; ctx.fill();\n  ctx.lineWidth = ev ? 3.5 : 2; ctx.strokeStyle = ev ? C.green : '#4b5563'; ctx.stroke();\n  ctx.translate(-sz * 0.4, -sz * 0.4); ctx.scale(sz * 0.8 / 256, sz * 0.8 / 256); ctx.fillStyle = ev ? '#0b7a56' : '#374151'; ctx.fill(icon('van'));",
          'drawTruck')
js = sub1(js, "if (s.trucks !== 'none' && s.trucks) for (const t of trucks) drawTruck(sx(t.x), sy(t.y), t.dir);",
          "if (s.trucks !== 'none' && s.trucks) trucks.forEach((t, k) => drawTruck(sx(t.x), sy(t.y), t.dir, state.scene === 'objetivo' && k === 0));",
          'drawTrucks')
js = sub1(js, "function drawTruck(x, y, dir, ev) {",
          """// hubs piloto (C.3 T14): zona universitaria y área bancaria; ubicación ilustrativa
const HUBS = [[0.05, -2.62], [0.32, 0.18]];
function drawHubs() {
  if (state.scene !== 'objetivo') return;
  screenTf();
  const sz = 2.5 * REM;
  HUBS.forEach(([x0, y0]) => {
    const x = sx(x0), y = sy(y0);
    ctx.beginPath(); ctx.arc(x, y, sz * 1.15, 0, Math.PI * 2); ctx.fillStyle = 'rgba(16,185,129,.16)'; ctx.fill();
    ctx.fillStyle = '#ffffff'; roundRect(x - sz / 2 - 7, y - sz / 2 - 7, sz + 14, sz + 14, 11); ctx.fill();
    ctx.lineWidth = 3.5; ctx.strokeStyle = C.green; ctx.stroke();
    ctx.save(); ctx.translate(x - sz / 2, y - sz / 2); ctx.scale(sz / 256, sz / 256); ctx.fillStyle = C.green; ctx.fill(icon('lightning')); ctx.restore();
  });
}
function drawTruck(x, y, dir, ev) {""", 'hubs')
js = sub1(js, "  drawDepots();\n  drawUnits();", "  drawDepots();\n  drawHubs();\n  drawUnits();", 'frame hubs')

# BPMN: ya no se usa en esta exposición
i0 = js.index('/* =====================================================================\n   BPMN')
i1 = js.index('/* =====================================================================\n   MOTOR')
js = js[:i0] + js[i1:]

# barra de progreso agrupada
g0 = js.index('const GROUPS = ['); g1 = js.index('];', g0) + 2
js = js[:g0] + """const GROUPS = [
  { k: 'p0', label: '', f: s => s.parte === '0' },
  { k: 'p1', label: 'Alcance', f: s => s.parte === '1' },
  { k: 'p2', label: 'Objetivos', f: s => s.parte === '2' },
  { k: 'p3', label: 'Tecnología y rediseño', f: s => s.parte === '3' },
  { k: 'p4', label: 'Implementación', f: s => s.parte === '4' },
  { k: 'p5', label: '', f: s => s.parte === '5' }
];""" + js[g1:]

# ganchos de la v2 que no se usan
h0 = js.index('// 4 · mapa de procesos'); h1 = js.index('// 5 · ciclo del proceso')
js = js[:h0] + js[h1:]
js = sub1(js, "const svg = $('cycle');", "const svg = $('cycle'); if (!svg) return;", 'cycle guard')
js = sub1(js, "function setCycle(k) {", "function setCycle(k) {\n  if (!$('cycle')) return;", 'setCycle guard')
b0 = js.index('// 6 · BPMN: recorrida por fases'); b1 = js.index('// 11 · stakeholders en disposición radial')
js = js[:b0] + js[b1:]
s0 = js.index("HOOKS['stakeholders'] = {"); s1 = js.index('// ---------- interfaz del mapa por escena')
js = js[:s0] + rd('new.js').strip() + '\n\n' + js[s1:]

# fragmentos: filas antes/después
js = sub1(js, "  s.el.querySelectorAll('.flip[data-f]').forEach(n => n.classList.toggle('on', f >= +n.dataset.f));",
          "  s.el.querySelectorAll('.flip[data-f]').forEach(n => n.classList.toggle('on', f >= +n.dataset.f));\n  s.el.querySelectorAll('.step[data-f]').forEach(n => n.classList.toggle('on', f >= +n.dataset.f));",
          'applyFrags')
js = sub1(js, """  if (SLIDES[cur].id === 'stakeholders') layoutRadial();
  if (bp6 && SLIDES[cur].id === 'bpmn') HOOKS.bpmn.frag(frag, true);
  if (bp7 && SLIDES[cur].id === 'rompe') HOOKS.rompe.frag(frag, true);""",
          """  if (SLIDES[cur].id === 'roles') layoutRadial();
  if (SLIDES[cur].id === 'arquitectura') buildWires();""", 'resize')
js = sub1(js, 'SLIDES, MAP, BPMN, get cur()', 'SLIDES, MAP, get cur()', 'export')
for bad in ('bp6', 'bp7', 'BPMN.', 'PHASE_TXT', 'MARKS'):
    if bad in js:
        raise SystemExit('quedó una referencia a ' + bad)

# ---------------------------------------------------------------- piezas HTML
pre = rd('00_pre.html')
pre = re.sub(r'<title>.*?</title>', '<title>E-MOVE · Exposición 2 · La mejora del proceso</title>', pre)
pre = re.sub(r'<meta name="description" content="[^"]*">',
             '<meta name="description" content="TPI Gestión de la Mejora de Procesos · UTN FRC · 2026 · Exposición 2: alcance, objetivos SMART, solución tecnológica (SIOFS), arquitectura IT, rediseño y plan de implementación del proceso Gestionar el servicio de movilidad urbana de E-MOVE.">', pre)
cfg = rd('01_config.html')
cfg = sub1(cfg, "titulo: 'Gestionar el servicio de movilidad urbana'", "titulo: 'Rediseño del servicio de movilidad urbana'", 'cfg titulo')
cfg = sub1(cfg, "subtitulo: 'Análisis y propuesta de mejora'", "subtitulo: 'La mejora: objetivos, tecnología e implementación'", 'cfg sub')
cfg = sub1(cfg, "curso: 'Gestión de la Mejora de Procesos · TPI 2026 · UTN FRC'", "curso: 'Gestión de la Mejora de Procesos · TPI 2026 · UTN FRC · Exposición 2'", 'cfg curso')
css = rd('03_style.css') + '\n' + rd('new.css')
mapui = rd('06_mapui.html')
mapui = sub1(mapui, '<span><svg class="ic" viewBox="0 0 256 256" aria-hidden="true"><use href="#i-warehouse"/></svg>Depósito (ubicación ilustrativa)</span>',
             '<span><svg class="ic" viewBox="0 0 256 256" aria-hidden="true"><use href="#i-warehouse"/></svg>Depósito (ubicación ilustrativa)</span>\n'
             '    <span class="obj-only"><svg class="ic" viewBox="0 0 256 256" aria-hidden="true" style="color:var(--green)"><use href="#i-lightning"/></svg>Hub piloto (ubicación ilustrativa)</span>\n'
             '    <span class="obj-only"><svg class="ic" viewBox="0 0 256 256" aria-hidden="true" style="color:#0b7a56"><use href="#i-van"/></svg>Utilitario eléctrico</span>', 'legend')
deck = rd('deck2.html')
deck = re.sub(r'<i data-ic="([a-z0-9-]+)"(?: class="([^"]*)")?></i>',
              lambda m: f'<svg class="ic{(" " + m.group(2)) if m.group(2) else ""}" viewBox="0 0 256 256" aria-hidden="true"><use href="#i-{m.group(1)}"/></svg>', deck)
if 'data-ic=' in deck:
    raise SystemExit('quedó un ícono sin reemplazar')
chrome = rd('08_chrome.html')

body = mapui + deck + chrome
names = sorted(set(re.findall(r'href="#i-([a-z0-9-]+)"', body + js)))
syms, missing = [], []
for n in names:
    fp = os.path.join(ICONS, n + '.svg')
    if not os.path.exists(fp):
        missing.append(n); continue
    sv = open(fp, encoding='utf-8').read()
    inner = re.search(r'<svg[^>]*>(.*)</svg>', sv, re.S).group(1)
    inner = re.sub(r'<path ', '<path fill="currentColor" stroke="none" ', inner)
    syms.append(f'<symbol id="i-{n}" viewBox="0 0 256 256">{inner}</symbol>')
if missing:
    raise SystemExit('íconos inexistentes: ' + ', '.join(missing))
sprite = ('<svg id="sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" '
          'style="position:absolute;width:0;height:0;overflow:hidden">' + ''.join(syms) + '</svg>\n')

html = (pre + cfg + rd('02_mid.html') + '<style>' + css + '</style>' + rd('04_between.html') + sprite +
        body + '<script>' + js + '</script>' + rd('10_post.html'))
open(OUT, 'w', encoding='utf-8').write(html)
print(f'{OUT}: {len(html)/1024:.0f} KB · {len(names)} íconos')
