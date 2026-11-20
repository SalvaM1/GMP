
(() => {
'use strict';
const ICON_PATHS = {"truck":"M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z","warehouse":"M240,184h-8V57.9l9.67-2.08a8,8,0,1,0-3.35-15.64l-224,48A8,8,0,0,0,16,104a8.16,8.16,0,0,0,1.69-.18L24,102.47V184H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16Zm-56,0H72V168H184Zm0-32H72V136H184Z","graduation-cap":"M176,207.24a119,119,0,0,0,16-7.73V240a8,8,0,0,1-16,0Zm11.76-88.43-56-29.87a8,8,0,0,0-7.52,14.12L171,128l17-9.06Zm64-29.87-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V130.67L171,128l-43,22.93L43.83,106l0,0L25,96,128,41.07,231,96l-18.78,10-.06,0L188,118.94a8,8,0,0,1,4,6.93v73.64a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12Z","map-pin":"M128,16a88.1,88.1,0,0,0-88,88c0,75.3,80,132.17,83.41,134.55a8,8,0,0,0,9.18,0C136,236.17,216,179.3,216,104A88.1,88.1,0,0,0,128,16Zm0,56a32,32,0,1,1-32,32A32,32,0,0,1,128,72Z","check-circle":"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z","x-circle":"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z","qr-code":"M144,184a8,8,0,0,0,8-8V144a8,8,0,0,0-16,0v32A8,8,0,0,0,144,184Z M208,152H184v-8a8,8,0,0,0-16,0v56H144a8,8,0,0,0,0,16h32a8,8,0,0,0,8-8V168h24a8,8,0,0,0,0-16Z M208,184a8,8,0,0,0-8,8v16a8,8,0,0,0,16,0V192A8,8,0,0,0,208,184Z","warning":"M236.8,188.09,149.35,36.22h0a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM120,104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm8,88a12,12,0,1,1,12-12A12,12,0,0,1,128,192Z","battery-warning":"M200,56H32A24,24,0,0,0,8,80v96a24,24,0,0,0,24,24H200a24,24,0,0,0,24-24V80A24,24,0,0,0,200,56ZM108,88a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm8,88a12,12,0,1,1,12-12A12,12,0,0,1,116,176ZM256,96v64a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0Z","lightning":"M213.85,125.46l-112,120a8,8,0,0,1-13.69-7l14.66-73.33L45.19,143.49a8,8,0,0,1-3-13l112-120a8,8,0,0,1,13.69,7L153.18,90.9l57.63,21.61a8,8,0,0,1,3,12.95Z","user":"M230.93,220a8,8,0,0,1-6.93,4H32a8,8,0,0,1-6.92-12c15.23-26.33,38.7-45.21,66.09-54.16a72,72,0,1,1,73.66,0c27.39,8.95,50.86,27.83,66.09,54.16A8,8,0,0,1,230.93,220Z","van":"M254.07,106.79,208.53,53.73A16,16,0,0,0,196.26,48H32A16,16,0,0,0,16,64V176a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V112A8,8,0,0,0,254.07,106.79ZM32,104V64H88v40Zm48,96a16,16,0,1,1,16-16A16,16,0,0,1,80,200Zm80-96H104V64h56Zm32,96a16,16,0,1,1,16-16A16,16,0,0,1,192,200Zm-16-96V64h20.26l34.33,40Z"};
/* =====================================================================
   MAPA · Córdoba estilo Google Maps, dibujado con código (sin tiles ni imágenes)
   Sistema local en km: origen Plaza San Martín, x = este, y = norte.
   Posiciones tomadas de la captura de referencia (~120 px ≈ 1 km).
   La animación es ILUSTRATIVA: no muestra contadores ni cifras simuladas.
   ===================================================================== */
const RMQ = matchMedia('(prefers-reduced-motion: reduce)');
let reduced = RMQ.matches;
if (RMQ.addEventListener) RMQ.addEventListener('change', e => { reduced = e.matches; MAP.dirty = true; });
const $ = id => document.getElementById(id);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const D2R = Math.PI / 180;
const rand = (a, b) => a + Math.random() * (b - a);
const pickOne = arr => arr[Math.floor(Math.random() * arr.length)];
let seedV = 11;
const srnd = () => (seedV = (seedV * 16807) % 2147483647) / 2147483647;

const MAP = (() => {
const C = {
  land: '#f2f1ee', beige: '#f8eed8', park: '#cde8cf', parkB: '#b6dcb9', water: '#a9d3f2', waterB: '#8cc2ea',
  campus: '#e7e7ea', bldg: '#d8d8de', hosp: '#f8dede', street: '#ffffff', casing: '#dcdcdc', avCasing: '#cfcfcf',
  yellow: '#fde9a6', yellowB: '#e9cf7f', label: '#7a7f87', stLabel: '#8a8f96',
  green: '#10b981', blue: '#3b6cf6', amber: '#f59e0b', red: '#e5484d', violet: '#7c5cff', gray: '#8b95a1', ink: '#16202c'
};
const FONT_T = "'Instrument Sans', 'Segoe UI', system-ui, sans-serif";
const FONT_M = "'IBM Plex Mono', ui-monospace, Menlo, monospace";
const FONT_D = "'Bricolage Grotesque', 'Segoe UI', system-ui, sans-serif";

/* ---------------- marcos de grilla (cada barrio tiene su orientación) ---------------- */
function mkFrame(a, ox, oy, g) { return { a: a * D2R, c: Math.cos(a * D2R), s: Math.sin(a * D2R), ox, oy, g }; }
const FR = {
  c: mkFrame(-18, 0, 0, 0.13),       // Centro, Nueva Córdoba, Güemes, Alberdi
  gp: mkFrame(19, 1.6, 0.2, 0.12),   // General Paz
  e: mkFrame(4, 2, -1.5, 0.14),      // Crisol
  sw: mkFrame(-9, -2, -2.6, 0.13),   // oeste de Ciudad Universitaria
  s: mkFrame(6, 0, -3.4, 0.14)       // Jardín
};
const toL = (f, x, y) => { const dx = x - f.ox, dy = y - f.oy; return [dx * f.c + dy * f.s, -dx * f.s + dy * f.c]; };
const toW = (f, u, v) => [f.ox + u * f.c - v * f.s, f.oy + u * f.s + v * f.c];
const rectL = (f, u0, u1, v0, v1) => [[u0, v1], [u1, v1], [u1, v0], [u0, v0]].map(([u, v]) => toW(f, u, v));

/* ---------------- geografía ---------------- */
const RIVER = [[-5.6, 2.95], [-3, 2.3], [-1.5, 1.82], [0.2, 1.42], [0.75, 1.22], [1.02, 0.95], [1.1, 0.5], [1.13, 0], [1.17, -0.48],
  [1.3, -0.77], [1.55, -0.91], [1.95, -0.88], [2.4, -0.76], [3, -0.68], [4.2, -0.62], [6, -0.56]];
const REG = {
  c: [[-5.6, 3.4], [1.0, 3.4], [1.02, 0.95], [1.1, 0.5], [1.13, 0], [1.17, -0.48], [1.3, -0.77], [1.5, -1.2], [0.79, -1.23], [0.33, -1.35],
    [0.17, -1.58], [0.1, -1.92], [-0.17, -2.21], [-1.13, -2.29], [-1.6, -1.95], [-5.6, -1.7]],
  gp: [[1.0, 3.4], [6, 3.4], [6, -0.56], [4.2, -0.62], [3, -0.68], [2.4, -0.76], [1.95, -0.88], [1.55, -0.91], [1.3, -0.77], [1.17, -0.48],
    [1.13, 0], [1.1, 0.5], [1.02, 0.95]],
  e: [[1.3, -0.77], [1.55, -0.91], [1.95, -0.88], [2.4, -0.76], [3, -0.68], [4.2, -0.62], [6, -0.56], [6, -3.42], [0.54, -3.42], [0.58, -2.83],
    [0.92, -2.46], [1.33, -2.38], [1.63, -2.23], [1.83, -2.08], [1.88, -1.83], [1.79, -1.4], [1.5, -1.25]],
  sw: [[-5.6, -1.7], [-1.6, -1.95], [-1.2, -2.3], [-1.42, -3.0], [-1.25, -3.55], [-5.6, -3.62]],
  s: [[-5.6, -3.62], [-1.25, -3.55], [-0.25, -3.6], [0.54, -3.42], [6, -3.42], [6, -6.5], [-5.6, -6.5]]
};
const PARK = [[0.33, -1.35], [0.79, -1.23], [1.21, -1.13], [1.5, -1.25], [1.79, -1.4], [1.88, -1.83], [1.83, -2.08], [1.63, -2.23], [1.33, -2.38],
  [0.92, -2.46], [0.58, -2.38], [0.33, -2.21], [0.1, -1.92], [0.17, -1.58]];
const LAKE = { x: 1.18, y: -1.72, rx: 0.14, ry: 0.055, r: -0.2 };
const CAMPUS = [[-1.2, -2.3], [-0.17, -2.22], [0.3, -2.24], [0.6, -2.42], [0.58, -2.83], [0.54, -3.4], [-0.25, -3.58], [-1.25, -3.55], [-1.42, -3.0]];
const BEIGE = [
  [[-0.63, 0.46], [-0.25, 0.5], [0.29, 0.38], [0.58, 0.21], [0.71, -0.33], [0.33, -0.58], [-0.25, -0.63], [-0.63, -0.5], [-0.75, -0.08]],
  [[-0.92, -0.63], [-0.5, -0.67], [-0.04, -0.75], [0, -1.13], [-0.25, -1.29], [-0.71, -1.25], [-1, -1.08]],
  [[1.21, 0.38], [1.67, 0.42], [2.13, 0.33], [2.21, 0], [2, -0.17], [1.5, -0.21], [1.25, -0.08]]
];
const HOSP = [[-1.54, -2.2], [-1.83, -3.48], [2.02, -1.62], [0.5, -3.47]];
const SQUARES = [[0, 0, 0.13], [-1.0, 0.12, 0.1], [-1.88, 0.04, 0.12], [-0.62, -1.62, 0.09], [2.35, 0.28, 0.1]];

// avenidas: tipo 'y' (principal, amarilla) o 'w' (ancha, blanca); name: solo las que aparecen en la captura
const AVS = [
  { t: 'y', name: 'Av. Colón', pts: [[-4.6, 1.85], [0.98, 0.04]], lab: [-1.75, 0.93] },
  { t: 'y', name: 'Blvd. San Juan', pts: [[-4.6, 0.69], [1.2, -1.13]], lab: [-1.95, -0.14] },
  { t: 'w', name: 'Av. Maipú', pts: [[0.23, -0.9], [0.83, 0.95]], lab: [0.66, 0.42] },
  { t: 'w', name: 'Blvd. Guzmán', pts: [[0.9, 0.98], [0.99, 0.5], [1.02, 0], [1.06, -0.45], [1.16, -0.72]], lab: [1.0, 0.7] },
  { t: 'w', name: 'Av. 24 de Septiembre', pts: [[1.2, -0.02], [4.6, 1.15]], lab: [3.15, 0.66] },
  { t: 'w', pts: [[1.25, -0.27], [4.6, 0.88]] },
  { t: 'w', name: 'Deodoro Roca', pts: [[0.12, -1.92], [0.6, -1.99], [1.1, -2.06], [1.55, -2.1], [1.92, -1.98]], lab: [1.0, -2.12] },
  { t: 'w', name: 'Av. Revolución de Mayo', pts: [[1.7, -2.45], [3.7, -3.55]], lab: [2.75, -3.06] },
  { t: 'w', name: 'Av. Pablo Richieri', pts: [[0.79, -3.42], [0.79, -6.2]], lab: [0.86, -4.25] },
  { t: 'y', pts: [[-0.62, -0.3], [-0.36, -0.98], [-0.14, -1.4], [0.05, -1.95], [0.2, -2.25]] },
  { t: 'w', pts: [[-0.88, -0.17], [-1.04, -1.25], [-1.29, -2.0], [-1.63, -3.08], [-1.83, -4.6], [-1.9, -6.2]] },
  { t: 'w', pts: [[-5.6, -4.0], [6, -2.78]] },
  { t: 'w', pts: [[1.75, -2.3], [1.76, -3.42], [1.82, -6.2]] },
  { t: 'w', pts: [[-0.34, -0.57], [0.33, 1.5]] },
  { t: 'y', pts: [[0.98, 0.04], [1.32, 0.0]] },        // puente (Centro → General Paz)
  { t: 'w', pts: [[1.45, -0.5], [1.5, -1.17]] }        // puente (General Paz → Crisol)
];
// el tramo de "Malagueño" se usa como avenida sin nombre; se corrige su inclinación al marco sur
AVS[11].pts = [[-5.6, -3.37], [6, -3.37]].map(([x, y]) => [x, y + x * Math.tan(6 * D2R)]);
const BRIDGE = [[0.98, 0.04], [1.32, 0.0]];

// zonas de operación de E-MOVE (A.5.3 críticas; A.5.4 residenciales; Parque: pedido del equipo)
const ZONES = [
  { k: 'c', name: 'Centro', type: 'crit', poly: rectL(FR.c, -0.95, 0.92, -0.66, 0.78), lab: [-0.42, 0.36] },
  { k: 'nc', name: 'Nueva Córdoba', type: 'crit', poly: rectL(FR.c, -0.75, 0.6, -1.95, -0.8), lab: [-0.25, -1.5] },
  { k: 'cu', name: 'Ciudad Universitaria', type: 'crit', poly: [[-1.05, -2.4], [0.22, -2.33], [0.48, -2.5], [0.47, -3.33], [-0.25, -3.48], [-1.12, -3.44], [-1.3, -2.95]], lab: [-0.38, -2.92] },
  { k: 'gu', name: 'Güemes', type: 'res', poly: rectL(FR.c, -1.95, -0.85, -2.05, -0.85), lab: [-1.72, -1.5] },
  { k: 'gp', name: 'General Paz', type: 'res', poly: rectL(FR.gp, -0.2, 1.0, -0.45, 0.55), lab: [1.98, 0.36] },
  { k: 'pk', name: 'Parque Sarmiento', type: 'park', poly: [[0.42, -1.43], [0.82, -1.31], [1.2, -1.22], [1.47, -1.33], [1.72, -1.47], [1.79, -1.84], [1.74, -2.03], [1.56, -2.16], [1.3, -2.29], [0.93, -2.37], [0.6, -2.3], [0.39, -2.15], [0.2, -1.9], [0.25, -1.6]], lab: [1.22, -1.66] }
];
const ZK = Object.fromEntries(ZONES.map((z, i) => [z.k, i]));
const TYPE_TXT = { crit: 'Zona crítica', res: 'Barrio residencial', park: 'Zona de operación' };
// 3 depósitos operativos (A.1): el caso no da su ubicación → ubicación ilustrativa
const DEPOTS = [[-2.25, -0.42], [2.72, -1.95], [-0.9, -4.0]];

// referencias del mapa (solo nombres que aparecen en la captura)
const BARRIOS = [['PASO DE LOS ANDES', -2.2, -0.02], ['CRISOL NORTE', 2.32, -1.55], ['JARDÍN', 0.12, -4.25]];
const HITOS = [
  { t: 'Plaza San Martín', x: 0, y: 0, kind: 'park', dx: 0, dy: -0.11 },
  { t: 'Paseo del Buen Pastor', x: -0.36, y: -0.98, kind: 'pin', side: 'r' },
  { t: 'Universidad Nacional de Córdoba', x: -0.25, y: -2.54, kind: 'uni', side: 'l' }
];

for (const z of ZONES) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of z.poly) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  z.bb = [x0, y0, x1, y1]; z.cx = (x0 + x1) / 2; z.cy = (y0 + y1) / 2;
  z.fr = z.k === 'gp' ? FR.gp : FR.c;
  z.show = 0;            // aparición (0..1) para la escena "zonas"
}
function inPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
const snapF = (f, x, y) => { const [u, v] = toL(f, x, y); return toW(f, Math.round(u / f.g) * f.g, Math.round(v / f.g) * f.g); };
function randInZone(zi) {
  const z = ZONES[zi];
  for (let k = 0; k < 80; k++) {
    const p = snapF(z.fr, rand(z.bb[0], z.bb[2]), rand(z.bb[1], z.bb[3]));
    if (inPoly(p[0], p[1], z.poly)) return p;
  }
  return snapF(z.fr, z.lab[0], z.lab[1]);
}
function zoneOf(x, y) { for (let i = 0; i < ZONES.length; i++) if (inPoly(x, y, ZONES[i].poly)) return i; return -1; }
const frameAt = (x, y) => inPoly(x, y, REG.gp) ? FR.gp : FR.c;

/* ---------------- rutas sobre la grilla (en L o Z) ---------------- */
function dedupe(pts) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const p = out[out.length - 1];
    if (Math.hypot(pts[i][0] - p[0], pts[i][1] - p[1]) > 1e-6) out.push(pts[i]);
  }
  return out;
}
function lroute(f, a, b) {
  const [ua, va] = toL(f, a[0], a[1]), [ub, vb] = toL(f, b[0], b[1]);
  const pts = [[ua, va]];
  const r = Math.random();
  if (r < 0.45) pts.push(Math.random() < 0.5 ? [ub, va] : [ua, vb]);
  else if (r < 0.72) { const m = Math.round(lerp(ua, ub, rand(0.3, 0.7)) / f.g) * f.g; pts.push([m, va], [m, vb]); }
  else { const m = Math.round(lerp(va, vb, rand(0.3, 0.7)) / f.g) * f.g; pts.push([ua, m], [ub, m]); }
  pts.push([ub, vb]);
  return dedupe(pts.map(([u, v]) => toW(f, u, v)));
}
function route(a, b) {
  const fa = frameAt(a[0], a[1]), fb = frameAt(b[0], b[1]);
  const A = snapF(fa, a[0], a[1]), B = snapF(fb, b[0], b[1]);
  if (fa === fb) return lroute(fa, A, B);
  const pc = snapF(FR.c, BRIDGE[0][0], BRIDGE[0][1]), pg = snapF(FR.gp, BRIDGE[1][0], BRIDGE[1][1]);
  return fa === FR.c ? dedupe([...lroute(fa, A, pc), ...lroute(fb, pg, B)]) : dedupe([...lroute(fa, A, pg), ...lroute(fb, pc, B)]);
}
function pathLen(p) { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; }
function along(p, d) {   // punto a distancia d sobre la polilínea
  for (let i = 1; i < p.length; i++) {
    const L = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    if (d <= L) { const t = L ? d / L : 0; return [lerp(p[i - 1][0], p[i][0], t), lerp(p[i - 1][1], p[i][1], t), p[i][0] - p[i - 1][0]]; }
    d -= L;
  }
  const q = p[p.length - 1]; return [q[0], q[1], 0];
}

/* ---------------- flota ilustrativa ---------------- */
// muestra de 140 unidades; proporción scooters/bicis según la flota del caso (1.200 / 350, A.1)
const N_UNITS = 140, N_BIKES = Math.round(N_UNITS * 350 / 1550);
const AV = 0, TRIP = 1, LOW = 2, DEP = 3, CARRY = 4, OFF = 5;
const ST_COL = [C.green, C.blue, C.amber, C.gray, null, '#b9c0c9'];
const TRAIL = 10;
const units = [];
const trucks = [];
const fx = [];            // efectos efímeros: cruces, tildes, pulsos
const BASE_DIST = { c: 24, nc: 26, cu: 22, gu: 18, gp: 18, pk: 10 };
function newUnit(i) {
  return { i, kind: i < N_BIKES ? 'b' : 's', x: 0, y: 0, st: AV, z: 0, path: null, d: 0, L: 0, spd: 0.15, fake: false, t: 0,
    tx: new Float32Array(TRAIL), ty: new Float32Array(TRAIL) };
}
for (let i = 0; i < N_UNITS; i++) units.push(newUnit(i));
function place(u, zi) { const p = randInZone(zi); u.x = p[0]; u.y = p[1]; u.z = zi; u.st = AV; u.path = null; u.fake = false; u.tx.fill(u.x); u.ty.fill(u.y); }
function distribute(dist) {
  const keys = []; for (const k in dist) for (let n = 0; n < dist[k]; n++) keys.push(ZK[k]);
  units.forEach((u, i) => place(u, keys[i % keys.length]));
}
function newTruck(di) {
  const [x, y] = DEPOTS[di];
  return { x, y, dep: di, path: null, d: 0, L: 0, spd: 0.24, mode: 'idle', load: [], dir: 1, trace: [], puff: 0, wait: rand(0, 2), plan: null };
}
for (let k = 0; k < 4; k++) trucks.push(newTruck(k % 3));

/* ---------------- escenas ---------------- */
const SCN = {
  ambiente: { rate: 1.3, o: { c: 1, nc: 1, cu: 1, gu: .7, gp: .7, pk: .5 }, d: { c: 1, nc: 1, cu: 1, gu: .7, gp: .7, pk: .5 }, low: .07, trucks: 'normal', zoneA: .3, lab: .55 },
  zonas: { rate: 1.1, o: { c: 1, nc: 1, cu: 1, gu: .7, gp: .7, pk: .5 }, d: { c: 1, nc: 1, cu: 1, gu: .7, gp: .7, pk: .5 }, low: .07, trucks: 'normal', zoneA: 1, lab: 1, stagger: true },
  viaje: { rate: .8, o: { c: 1, nc: 1, cu: 1, gu: .7, gp: .7, pk: .5 }, d: { c: 1, nc: 1, cu: 1, gu: .7, gp: .7, pk: .5 }, low: .06, trucks: 'normal', zoneA: .45, lab: .8, dim: .32, script: 'viaje' },
  ciclo: { rate: .8, o: { c: 1, nc: 1, cu: 1, gu: .7, gp: .7, pk: .5 }, d: { c: 1, nc: 1, cu: 1, gu: .7, gp: .7, pk: .5 }, low: .06, trucks: 'none', zoneA: .4, lab: .7, dim: .3, script: 'ciclo' },
  hoy: { rate: 2.2, o: { c: 1.5, nc: 1.5, cu: 1.7, gu: .15, gp: .15, pk: .2 }, d: { c: .12, nc: .12, cu: .08, gu: 1.6, gp: 1.6, pk: .5 }, low: .26, trucks: 'wander', zoneA: .85, lab: 1, loop: 26, fails: true, fake: true },
  objetivo: { rate: 2.0, o: { c: 1.5, nc: 1.5, cu: 1.7, gu: .15, gp: .15, pk: .2 }, d: { c: .12, nc: .12, cu: .08, gu: 1.6, gp: 1.6, pk: .5 }, low: .2, trucks: 'planned', zoneA: .85, lab: 1, loop: 26, autoOff: true, predict: true },
  fondo: { paused: true, zoneA: .3, lab: 0 }
};
const state = { scene: 'ambiente', layout: 'portada', frag: 0, cam: null, drift: false, t: 0, acc: 0, failAcc: 0, script: null, sceneT: 0 };
const vis = { zoneA: .3, lab: .5, dim: 1, veil: 0, pred: 0 };

function resetScene() {
  const s = SCN[state.scene];
  state.sceneT = 0; state.acc = 0; state.failAcc = 0; fx.length = 0;
  if (s.loop) {
    distribute({ c: 30, nc: 32, cu: 30, gu: 12, gp: 12, pk: 8 });
    if (s.fake) { // unidades sin batería que figuran "Disponible" (A.7.4)
      let n = 0; for (const u of units) if (ZONES[u.z].type === 'crit' && Math.random() < 0.16 && n < 14) { u.fake = true; n++; }
    }
    if (state.scene === 'objetivo') {
      // arranca con la flota acumulada en barrios residenciales; las rutas planificadas la llevan a las zonas críticas
      distribute({ c: 14, nc: 14, cu: 10, gu: 40, gp: 40, pk: 12 });
      units.forEach(u => { if (Math.random() < 0.06) u.st = OFF; });
    }
  } else if (!state._warm) { distribute(BASE_DIST); state._warm = true; }
  trucks.forEach((t, k) => { const tr = newTruck(k % 3); Object.assign(t, tr); });
  setupScript();
}

/* ---------------- simulación ---------------- */
function wpick(w, exclude) {
  let s = 0; for (const z of ZONES) if (z.k !== exclude) s += (w[z.k] || 0);
  let r = Math.random() * s;
  for (const z of ZONES) { if (z.k === exclude) continue; r -= (w[z.k] || 0); if (r <= 0) return ZK[z.k]; }
  return 0;
}
function startTrip(u, dz) {
  const p = randInZone(dz);
  u.path = route([u.x, u.y], p); u.L = pathLen(u.path); u.d = 0; u.st = TRIP; u.dz = dz; u.spd = rand(0.13, 0.18);
}
function spawnTrips(dt, s) {
  state.acc += s.rate * dt;
  while (state.acc >= 1) {
    state.acc -= 1;
    const oz = wpick(s.o);
    const cand = units.filter(u => u.st === AV && u.z === oz && !u.script);
    // hoy: ~22 % de los intentos de viaje no se concretan (proporción ilustrativa, A.5.4)
    if (s.fails && ZONES[oz].type === 'crit' && Math.random() < 0.22) {
      const fk = cand.filter(u => u.fake);
      if (fk.length) { const u = pickOne(fk); u.fake = false; u.st = LOW; addFx('x', u.x, u.y); }
      else { const p = randInZone(oz); addFx('x', p[0], p[1]); }
      continue;
    }
    const real = cand.filter(u => !u.fake);
    if (!real.length) { if (s.fails) { const p = randInZone(oz); addFx('x', p[0], p[1]); } continue; }
    const u = pickOne(real);
    let dz = Math.random() < 0.22 ? oz : wpick(s.d, ZONES[oz].k);
    startTrip(u, dz);
  }
}
function addFx(type, x, y, extra) { fx.push(Object.assign({ type, x, y, t: 0, life: type === 'x' ? 2.6 : type === 'ping' ? 1.1 : 1.8 }, extra || {})); }
function endTrip(u, s) {
  u.z = u.dz; u.path = null;
  if (Math.random() < s.low) {
    u.st = s.autoOff ? OFF : LOW;
    if (s.autoOff) addFx('off', u.x, u.y);
  } else u.st = AV;
  if (s.predict && Math.random() < 0.35) addFx('geo', u.x, u.y);
}
function stepUnit(u, dt, s) {
  if (u.st === TRIP && u.path) {
    u.d += u.spd * dt;
    const p = along(u.path, Math.min(u.d, u.L)); u.x = p[0]; u.y = p[1];
    if (u.d >= u.L) endTrip(u, s);
  }
}
function truckGo(t, target) { t.path = route([t.x, t.y], target); t.L = pathLen(t.path); t.d = 0; }
function stepTruck(t, dt, s) {
  if (t.wait > 0) { t.wait -= dt; return; }
  if (!t.path) {
    if (s.trucks === 'normal') {
      if (t.mode === 'toDepot' || t.mode === 'idle') {
        const lows = units.filter(u => u.st === LOW && !u.claimed);
        if (lows.length) { const u = pickOne(lows); u.claimed = true; t.mode = 'toPick'; t.tgt = u; truckGo(t, [u.x, u.y]); }
        else { t.mode = 'roam'; truckGo(t, randInZone(Math.floor(Math.random() * ZONES.length))); }
      } else if (t.mode === 'toPick') {
        const u = t.tgt; if (u && u.st === LOW) { u.st = CARRY; t.load.push(u); }
        t.mode = 'toDepotGo'; t.dep = nearestDepot(t.x, t.y); truckGo(t, DEPOTS[t.dep]);
      } else if (t.mode === 'toDepotGo') {
        for (const u of t.load) { u.st = DEP; u.claimed = false; const a = Math.random() * 6.28; u.x = DEPOTS[t.dep][0] + Math.cos(a) * 0.05; u.y = DEPOTS[t.dep][1] + Math.sin(a) * 0.05; u.t = rand(4, 8); }
        t.load = []; t.mode = 'idle'; t.wait = rand(0.5, 2);
      } else { t.mode = 'idle'; t.wait = rand(1, 3); }
    } else if (s.trucks === 'wander') {
      // reactivo: va a buscar unidades "marcadas" en barrios residenciales y da vueltas en vacío (A.7.3)
      if (t.mode === 'toPick' && t.tgt && t.tgt.st === LOW && Math.random() < 0.45) {
        const u = t.tgt; u.st = CARRY; t.load.push(u); t.mode = 'toDepotGo'; t.dep = nearestDepot(t.x, t.y); truckGo(t, DEPOTS[t.dep]); t.empty = false;
      } else if (t.mode === 'toDepotGo') {
        for (const u of t.load) { u.st = DEP; u.x = DEPOTS[t.dep][0]; u.y = DEPOTS[t.dep][1]; u.t = 99; }
        t.load = []; t.mode = 'idle'; t.wait = 0.8;
      } else {
        const res = Math.random() < 0.5 ? ZK.gu : ZK.gp;
        const lows = units.filter(u => u.st === LOW && ZONES[u.z].type !== 'crit');
        t.tgt = lows.length && Math.random() < 0.4 ? pickOne(lows) : null;
        t.mode = 'toPick'; t.empty = true;
        truckGo(t, t.tgt ? [t.tgt.x, t.tgt.y] : randInZone(res));
      }
    } else if (s.trucks === 'planned') {
      // propuesta: rutas planificadas desde donde sobran unidades hacia las zonas críticas, antes del pico
      if (t.mode === 'deliver') {
        for (const u of t.load) { const p = randInZone(t.dz); u.x = p[0]; u.y = p[1]; u.z = t.dz; u.st = AV; addFx('geo', u.x, u.y); }
        t.load = []; t.mode = 'idle'; t.plan = null; t.wait = 0.4;
      } else if (t.mode === 'load') {
        const pool = units.filter(u => u.st === AV && u.z === t.oz && !u.script).slice(0, 5);
        for (const u of pool) { u.st = CARRY; t.load.push(u); }
        t.mode = 'deliver'; const tgt = randInZone(t.dz); truckGo(t, tgt); t.plan = t.path;
      } else {
        const crit = [ZK.c, ZK.nc, ZK.cu]; const res = [ZK.gu, ZK.gp];
        t.oz = pickOne(res); t.dz = crit[trucks.indexOf(t) % 3];
        t.mode = 'load'; truckGo(t, randInZone(t.oz)); t.plan = t.path;
      }
    }
  }
  if (t.path) {
    const step = t.spd * dt;
    const before = [t.x, t.y];
    t.d += step;
    const p = along(t.path, Math.min(t.d, t.L));
    if (Math.abs(p[0] - before[0]) > 1e-5) t.dir = p[0] > before[0] ? 1 : -1;
    t.x = p[0]; t.y = p[1];
    for (const u of t.load) { u.x = t.x; u.y = t.y; }
    if (s.trucks === 'wander' && t.empty) {
      const last = t.trace[t.trace.length - 1];
      if (!last || Math.hypot(last[0] - t.x, last[1] - t.y) > 0.03) { t.trace.push([t.x, t.y]); if (t.trace.length > 160) t.trace.shift(); }
    }
    t.puff += dt;
    if (t.puff > 0.28 && !reduced) { t.puff = 0; addFx('puff', t.x - t.dir * 0.035, t.y + 0.01, { life: 1.4 }); }
    if (t.d >= t.L) t.path = null;
  }
}
function nearestDepot(x, y) { let b = 0, bd = 1e9; DEPOTS.forEach((d, i) => { const dd = Math.hypot(d[0] - x, d[1] - y); if (dd < bd) { bd = dd; b = i; } }); return b; }
function stepDepot(dt, s) {
  for (const u of units) if (u.st === DEP && u.t < 50) {
    u.t -= dt;
    if (u.t <= 0) { const zi = wpick(s.o); place(u, zi); }   // redistribución simplificada en escenas generales
  }
}

/* ---------------- guiones (viaje y ciclo) ---------------- */
const SCRIPT = {};
function setupScript() {
  for (const u of units) u.script = false;
  state.script = null;
  const s = SCN[state.scene];
  if (s.script === 'viaje') {
    const u = units[N_UNITS - 1]; u.script = true; u.st = AV; u.fake = false;
    const a = snapF(FR.c, -0.32, -1.18), b = snapF(FR.c, -0.22, -2.78);
    u.x = a[0]; u.y = a[1]; u.tx.fill(u.x); u.ty.fill(u.y);
    const p = route(a, b);
    state.script = { kind: 'viaje', u, a, b, path: p, L: pathLen(p), t: 0, ft: 0 };
  } else if (s.script === 'ciclo') {
    const u = units[N_UNITS - 1]; u.script = true; u.st = AV; u.fake = false;
    const a = snapF(FR.c, -1.05, -0.32), b = snapF(FR.c, -1.42, -1.55), dz = snapF(FR.c, 0.1, -1.1);
    const D = DEPOTS[0];
    const trip = route(a, b), toU = route(D, b), back = route(b, D), redis = route(D, dz);
    u.x = a[0]; u.y = a[1]; u.tx.fill(u.x); u.ty.fill(u.y);
    state.script = { kind: 'ciclo', u, a, b, D, dz, trip, toU, back, redis, tl: [pathLen(trip), pathLen(toU), pathLen(back), pathLen(redis)], t: 0, step: -1,
      truck: { x: D[0], y: D[1], dir: 1, puff: 0 } };
  }
}
// fases del ciclo (s): [inicio, paso del diagrama]
const CYC = [[0, 0], [2.2, 1], [4.2, 2], [9.4, 3], [11, 4], [16.6, 5], [19.6, 6]];
const CYC_LEN = 21.5;
function runScript(dt) {
  const S = state.script; if (!S) return;
  S.t += dt;
  if (S.kind === 'viaje') {
    const f = state.frag, u = S.u;
    if (f >= 3) {
      S.ft = Math.min(1, S.ft + dt / 6.2);
      const e = f >= 4 || reduced ? 1 : smooth(S.ft);
      const p = along(S.path, S.L * e); u.x = p[0]; u.y = p[1];
      u.st = e >= 1 ? AV : TRIP;
      if (e < 1 && !reduced) { S.pt = (S.pt || 0) + dt; if (S.pt > 0.55) { S.pt = 0; addFx('ping', u.x, u.y); } }
    } else { S.ft = 0; u.x = S.a[0]; u.y = S.a[1]; u.st = AV; }
  } else if (S.kind === 'ciclo') {
    const T = reduced ? 9.8 : S.t % CYC_LEN, u = S.u, tk = S.truck;
    let step = 0; for (const [t0, k] of CYC) if (T >= t0) step = k;
    if (step !== S.step) { S.step = step; if (MAP.onCycle) MAP.onCycle(step); }
    const seg = (t0, t1) => smooth((T - t0) / (t1 - t0));
    tk.vis = 0;
    if (T < 4.2) { u.x = S.a[0]; u.y = S.a[1]; u.st = AV; }
    else if (T < 9.4) { const p = along(S.trip, S.tl[0] * seg(4.2, 9.2)); u.x = p[0]; u.y = p[1]; u.st = TRIP;
      if (!reduced) { S.pt = (S.pt || 0) + dt; if (S.pt > 0.6) { S.pt = 0; addFx('ping', u.x, u.y); } } }
    else if (T < 11) { u.x = S.b[0]; u.y = S.b[1]; u.st = T < 10.3 ? AV : LOW; }
    else if (T < 16.6) {
      tk.vis = 1;
      if (T < 13.6) { const p = along(S.toU, S.tl[1] * seg(11, 13.5)); moveT(tk, p); u.x = S.b[0]; u.y = S.b[1]; u.st = LOW; }
      else if (T < 15.6) { const p = along(S.back, S.tl[2] * seg(13.6, 15.5)); moveT(tk, p); u.x = tk.x; u.y = tk.y; u.st = CARRY; }
      else { moveT(tk, [S.D[0], S.D[1], 0]); u.x = S.D[0] + 0.07; u.y = S.D[1] - 0.04; u.st = DEP; }
    } else if (T < 19.6) {
      tk.vis = 1; const p = along(S.redis, S.tl[3] * seg(16.6, 19.4)); moveT(tk, p); u.x = tk.x; u.y = tk.y; u.st = CARRY;
    } else { u.x = S.dz[0]; u.y = S.dz[1]; u.st = AV; }
    if (tk.vis && !reduced) { tk.puff += dt; if (tk.puff > 0.3) { tk.puff = 0; addFx('puff', tk.x - tk.dir * 0.035, tk.y + 0.01, { life: 1.4 }); } }
  }
}
function moveT(tk, p) { if (Math.abs(p[0] - tk.x) > 1e-5) tk.dir = p[0] > tk.x ? 1 : -1; tk.x = p[0]; tk.y = p[1]; }

/* ---------------- canvas y cámara ---------------- */
const cv = $('map');
const ctxMain = cv.getContext('2d', { alpha: false });
let ctx = ctxMain;
const baseCv = document.createElement('canvas');
const baseCtx = baseCv.getContext('2d', { alpha: false });
let baseKey = '', bx0 = 0, by0 = 0, bS = 1;
const BM = 120;
let W = 0, H = 0, DPR = 1, DPR_MAX = 2, REM = 10;
const P2D = {};
const icon = n => P2D[n] || (P2D[n] = new Path2D(ICON_PATHS[n]));
function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, DPR_MAX);
  W = innerWidth; H = innerHeight;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  baseCv.width = Math.round((W + 2 * BM) * DPR); baseCv.height = Math.round((H + 2 * BM) * DPR); baseKey = '';
  REM = parseFloat(getComputedStyle(document.documentElement).fontSize) || 10;
  MAP.dirty = true;
}
const mobileQ = matchMedia('(max-width:760px), (max-aspect-ratio:4/5)');
function viewport(ignoreHidden) {
  const hidden = !ignoreHidden && document.body.classList.contains('nopanel');
  const bar = 6.4 * REM * (mobileQ.matches ? 9 / 6.4 : 1);
  if (mobileQ.matches) {
    const pane = document.querySelector('.slide.active .pane');
    const ph = !hidden && pane ? pane.offsetHeight : 0;
    return { x: 0, y: 0, w: W, h: Math.max(160, H - bar - ph) };
  }
  if (state.layout === 'mapa' && !hidden) {
    const x0 = 2.4 * REM + 73 * REM + 4 * REM;
    // arriba queda la etiqueta de escena; abajo, la leyenda (y el medidor en hoy/objetivo)
    return { x: x0, y: 10.5 * REM, w: Math.max(240, W - x0 - 3 * REM), h: H - bar - 10.5 * REM - 19 * REM };
  }
  if (state.layout === 'portada' || state.layout === 'cierre') return { x: W * 0.5, y: 0, w: W * 0.5, h: H - bar };
  return { x: 0, y: 0, w: W, h: H - bar };
}
const cam = { x: 0.3, y: -1.3, s: 150 }, vpc = { x: 0, y: 0 };
let camInit = false, clockT = 0;
const CAMS = {   // [x0, y0, x1, y1] en km
  ambiente: [-2.4, 1.1, 3.0, -3.9],
  zonas: [-2.3, 1.15, 2.85, -3.55],
  viaje: [-1.0, -0.75, 0.75, -3.55],
  ciclo: [-2.55, 0.1, 0.55, -1.9],
  hoy: [-2.2, 1.12, 2.8, -3.62],
  objetivo: [-2.2, 1.12, 2.8, -3.62],
  fondo: [-2.4, 1.1, 3.0, -3.9]
};
function camTarget() {
  const b = state.cam || CAMS[state.scene] || CAMS.ambiente;
  const vp = viewport(false), ref = viewport(true);
  let x = (b[0] + b[2]) / 2, y = (b[1] + b[3]) / 2;
  const bw = Math.abs(b[2] - b[0]), bh = Math.abs(b[1] - b[3]);
  if (state.drift && !reduced) { x += 0.32 * Math.sin(clockT * 0.06); y += 0.2 * Math.cos(clockT * 0.047); }
  const s = Math.min(ref.w / bw, ref.h / bh) * 0.96;
  return { x, y, s, vx: vp.x + vp.w / 2, vy: vp.y + vp.h / 2 };
}
let ox = 0, oy = 0, S = 1;
const sx = x => ox + x * S, sy = y => oy - y * S;
function worldTf() { ctx.setTransform(DPR * S, 0, 0, -DPR * S, DPR * ox, DPR * oy); }
function screenTf() { ctx.setTransform(DPR, 0, 0, DPR, 0, 0); }
function polyPath(poly) { ctx.beginPath(); ctx.moveTo(poly[0][0], poly[0][1]); for (let i = 1; i < poly.length; i++) ctx.lineTo(poly[i][0], poly[i][1]); ctx.closePath(); }
function linePath(pts) { ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); }
function roundRect(x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

/* ---------------- capa base (cacheada) ---------------- */
function gridLines(f, poly, step) {
  let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
  for (const [x, y] of poly) { const [u, v] = toL(f, x, y); u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
  const g = step || f.g;
  for (let i = Math.ceil(u0 / g); i <= Math.floor(u1 / g); i++) { const a = toW(f, i * g, v0), b = toW(f, i * g, v1); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  for (let j = Math.ceil(v0 / g); j <= Math.floor(v1 / g); j++) { const a = toW(f, u0, j * g), b = toW(f, u1, j * g); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
}
const CAMPUS_BLD = (() => { seedV = 5; const out = []; let n = 0;
  while (out.length < 26 && n++ < 400) { const x = -1.2 + srnd() * 1.75, y = -2.35 - srnd() * 1.2; if (inPoly(x, y, CAMPUS)) out.push([x, y, 0.05 + srnd() * 0.07, 0.03 + srnd() * 0.05, srnd() < 0.3]); }
  return out; })();
function drawBase() {
  screenTf();
  ctx.fillStyle = C.land; ctx.fillRect(0, 0, W, H);
  worldTf();
  const px = 1 / S;
  // áreas comerciales densas
  ctx.fillStyle = C.beige; for (const b of BEIGE) { polyPath(b); ctx.fill(); }
  // campus y edificios
  polyPath(CAMPUS); ctx.fillStyle = C.campus; ctx.fill();
  for (const [x, y, w, h, g] of CAMPUS_BLD) { ctx.fillStyle = g ? '#d4ead5' : C.bldg; ctx.fillRect(x, y, w, h); }
  // hospitales
  ctx.fillStyle = C.hosp; for (const [x, y] of HOSP) { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.3); ctx.fillRect(-0.09, -0.06, 0.18, 0.12); ctx.restore(); }
  // calles por barrio (recortadas al polígono de cada uno)
  const bpx = 0.13 * S;
  const sw = clamp(bpx * 0.13, 1.2, 5.5) * px;
  for (const k of ['c', 'gp', 'e', 'sw', 's']) {
    ctx.save(); polyPath(REG[k]); ctx.clip();
    ctx.beginPath(); gridLines(FR[k], REG[k]);
    ctx.lineCap = 'butt';
    ctx.strokeStyle = C.casing; ctx.lineWidth = sw + 1.6 * px; ctx.stroke();
    ctx.strokeStyle = C.street; ctx.lineWidth = sw; ctx.stroke();
    ctx.restore();
  }
  // campus: caminos internos
  ctx.save(); polyPath(CAMPUS); ctx.clip();
  polyPath(CAMPUS); ctx.fillStyle = 'rgba(231,231,234,.82)'; ctx.fill();
  for (const [x, y, w, h, g] of CAMPUS_BLD) { ctx.fillStyle = g ? '#d4ead5' : C.bldg; ctx.fillRect(x, y, w, h); }
  ctx.beginPath(); gridLines(FR.sw, CAMPUS, 0.3); ctx.strokeStyle = '#f7f7f8'; ctx.lineWidth = sw * 0.8; ctx.stroke();
  ctx.restore();
  // plazas
  ctx.fillStyle = C.park;
  for (const [x, y, s] of SQUARES) { const p = rectL(FR.c, toL(FR.c, x, y)[0] - s / 2, toL(FR.c, x, y)[0] + s / 2, toL(FR.c, x, y)[1] - s / 2, toL(FR.c, x, y)[1] + s / 2); polyPath(p); ctx.fill(); }
  // parque Sarmiento
  polyPath(PARK); ctx.fillStyle = C.park; ctx.fill(); ctx.strokeStyle = C.parkB; ctx.lineWidth = 1.5 * px; ctx.stroke();
  ctx.save(); polyPath(PARK); ctx.clip();
  ctx.beginPath();
  ctx.moveTo(0.3, -1.5); ctx.bezierCurveTo(0.7, -1.62, 0.9, -1.42, 1.3, -1.5); ctx.bezierCurveTo(1.6, -1.56, 1.7, -1.8, 1.82, -1.9);
  ctx.moveTo(0.6, -2.3); ctx.bezierCurveTo(0.8, -2.12, 1.25, -2.3, 1.45, -2.2);
  ctx.moveTo(0.95, -1.25); ctx.bezierCurveTo(0.9, -1.6, 1.4, -1.95, 1.35, -2.36);
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = sw * 0.75; ctx.stroke();
  ctx.restore();
  ctx.beginPath(); ctx.ellipse(LAKE.x, LAKE.y, LAKE.rx, LAKE.ry, LAKE.r, 0, Math.PI * 2); ctx.fillStyle = C.water; ctx.fill();
  // río Suquía con costanera verde
  ctx.beginPath(); linePath(RIVER); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.strokeStyle = '#d3ead3'; ctx.lineWidth = Math.max(0.1, 13 * px); ctx.stroke();
  ctx.strokeStyle = C.water; ctx.lineWidth = Math.max(0.045, 6 * px); ctx.stroke();
  // avenidas (blancas anchas y principales amarillas); los puentes cruzan el río
  for (const pass of ['w', 'y']) {
    ctx.beginPath(); for (const a of AVS) if (a.t === pass) linePath(a.pts);
    const w = (pass === 'y' ? 2.4 : 2.0) * sw;
    ctx.lineCap = 'round';
    ctx.strokeStyle = pass === 'y' ? C.yellowB : C.avCasing; ctx.lineWidth = w + 2 * px; ctx.stroke();
    ctx.strokeStyle = pass === 'y' ? C.yellow : C.street; ctx.lineWidth = w; ctx.stroke();
  }
  baseLabels();
}
function txt(t, x, y, size, color, o = {}) {
  ctx.font = `${o.w || 500} ${size}px ${o.f || FONT_T}`;
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle';
  if (o.ls) { try { ctx.letterSpacing = o.ls; } catch (e) { } }
  if (o.halo !== false) { ctx.lineJoin = 'round'; ctx.lineWidth = o.hw || 5; ctx.strokeStyle = o.haloC || 'rgba(255,255,255,.92)'; ctx.strokeText(t, x, y); }
  ctx.fillStyle = color; ctx.fillText(t, x, y);
  if (o.ls) { try { ctx.letterSpacing = '0px'; } catch (e) { } }
}
function baseLabels() {
  screenTf();
  const fs = Math.round(2.2 * REM);
  // nombres de calles, siguiendo el ángulo de la calle
  for (const a of AVS) {
    if (!a.name || !a.lab) continue;
    let k = 0, best = 1e9;
    for (let i = 1; i < a.pts.length; i++) { const mx = (a.pts[i][0] + a.pts[i - 1][0]) / 2, my = (a.pts[i][1] + a.pts[i - 1][1]) / 2; const d = Math.hypot(mx - a.lab[0], my - a.lab[1]); if (d < best) { best = d; k = i; } }
    let ang = Math.atan2(-(a.pts[k][1] - a.pts[k - 1][1]), a.pts[k][0] - a.pts[k - 1][0]);
    if (ang > Math.PI / 2) ang -= Math.PI; if (ang < -Math.PI / 2) ang += Math.PI;
    ctx.save(); ctx.translate(sx(a.lab[0]), sy(a.lab[1])); ctx.rotate(ang);
    txt(a.name, 0, 0, fs, C.stLabel, { w: 500, hw: 6 });
    ctx.restore();
  }
  // río
  ctx.save(); ctx.translate(sx(1.3), sy(0.3)); ctx.rotate(Math.PI / 2 - 0.05);
  txt('Río Suquía', 0, 0, fs, '#4f93c9', { w: 500, hw: 6 });
  ctx.restore();
  // barrios de referencia (mayúsculas espaciadas, como Google Maps)
  for (const [t, x, y] of BARRIOS) txt(t, sx(x), sy(y), fs, C.label, { w: 600, ls: '3px', hw: 6 });
  // hitos
  for (const h of HITOS) {
    const x = sx(h.x), y = sy(h.y);
    if (h.kind === 'park') txt(h.t, x + (h.dx || 0) * S, y - (h.dy || 0) * S, fs, '#2f8f4e', { w: 600, hw: 6 });
    else {
      const r = 1.5 * REM;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = '#7d8795'; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.stroke();
      if (h.kind === 'uni') { ctx.save(); ctx.translate(x - r * 0.62, y - r * 0.62); ctx.scale(r * 1.24 / 256, r * 1.24 / 256); ctx.fillStyle = '#fff'; ctx.fill(icon('graduation-cap')); ctx.restore(); }
      else { ctx.beginPath(); ctx.arc(x, y, r * 0.38, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); }
      if (h.side === 'r') txt(h.t, x + r + 0.9 * REM, y, fs, '#5b6573', { w: 500, align: 'left', hw: 6 });
      else txt(h.t, x - r - 0.9 * REM, y, fs, '#5b6573', { w: 500, align: 'right', hw: 6 });
    }
  }
  // hospitales: pin con H
  for (const [x0, y0] of HOSP) {
    const x = sx(x0), y = sy(y0) - 0.4 * REM, r = 1.15 * REM;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = '#e04a4f'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#fff'; ctx.stroke();
    ctx.font = `700 ${Math.round(r * 1.25)}px ${FONT_T}`; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('H', x, y + 1);
  }
}

/* ---------------- capa dinámica ---------------- */
function drawZones() {
  worldTf();
  const px = 1 / S, a = vis.zoneA;
  for (const z of ZONES) {
    const show = state.scene === 'zonas' ? z.show : 1;
    if (show < 0.01 || a < 0.01) continue;
    const al = a * show;
    polyPath(z.poly);
    if (z.type === 'crit') {
      ctx.fillStyle = `rgba(229,72,77,${0.07 * al})`; ctx.fill();
      ctx.setLineDash([]); ctx.strokeStyle = `rgba(229,72,77,${0.85 * al})`; ctx.lineWidth = 3 * px;
    } else if (z.type === 'res') {
      ctx.fillStyle = `rgba(90,100,114,${0.06 * al})`; ctx.fill();
      ctx.setLineDash([9 * px, 7 * px]); ctx.strokeStyle = `rgba(90,100,114,${0.75 * al})`; ctx.lineWidth = 2.6 * px;
    } else {
      ctx.fillStyle = `rgba(16,185,129,${0.05 * al})`; ctx.fill();
      ctx.setLineDash([9 * px, 7 * px]); ctx.strokeStyle = `rgba(16,150,100,${0.8 * al})`; ctx.lineWidth = 2.6 * px;
    }
    ctx.stroke();
  }
  ctx.setLineDash([]);
  // objetivo: demanda anticipada sobre las zonas críticas, antes del pico (M02)
  if (vis.pred > 0.01) {
    const pulse = reduced ? 1 : 0.85 + 0.15 * Math.sin(clockT * 2.2);
    for (const z of ZONES) {
      if (z.type !== 'crit') continue;
      const r = Math.max(z.bb[2] - z.bb[0], z.bb[1] - z.bb[3]) * 0.55;
      const g = ctx.createRadialGradient(z.cx, z.cy, 0, z.cx, z.cy, r);
      g.addColorStop(0, `rgba(124,92,255,${0.32 * vis.pred * pulse})`); g.addColorStop(0.7, `rgba(124,92,255,${0.12 * vis.pred * pulse})`); g.addColorStop(1, 'rgba(124,92,255,0)');
      ctx.fillStyle = g; ctx.fillRect(z.cx - r, z.cy - r, 2 * r, 2 * r);
    }
  }
}
function drawTruckPaths() {
  const s = SCN[state.scene];
  if (s.trucks === 'wander') {
    worldTf(); const px = 1 / S;
    ctx.beginPath(); for (const t of trucks) if (t.trace.length > 1) linePath(t.trace);
    ctx.setLineDash([4 * px, 6 * px]); ctx.strokeStyle = 'rgba(75,85,99,.75)'; ctx.lineWidth = 2.4 * px; ctx.lineCap = 'round'; ctx.stroke(); ctx.setLineDash([]);
  } else if (s.trucks === 'planned') {
    worldTf(); const px = 1 / S;
    ctx.beginPath(); for (const t of trucks) if (t.plan && t.path) { const p = along(t.path, t.d); ctx.moveTo(p[0], p[1]); for (let i = 1; i < t.path.length; i++) { let L = 0; for (let k = 1; k <= i; k++) L += Math.hypot(t.path[k][0] - t.path[k - 1][0], t.path[k][1] - t.path[k - 1][1]); if (L > t.d) ctx.lineTo(t.path[i][0], t.path[i][1]); } }
    ctx.strokeStyle = 'rgba(124,92,255,.85)'; ctx.lineWidth = 3.4 * px; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  }
}
function drawTrails() {
  worldTf(); const px = 1 / S;
  ctx.lineCap = 'round';
  for (let k = 0; k < TRAIL - 1; k++) {
    ctx.beginPath(); let any = false;
    for (const u of units) {
      if (u.st !== TRIP) continue;
      const x0 = u.tx[k], y0 = u.ty[k], x1 = u.tx[k + 1], y1 = u.ty[k + 1];
      if (x0 === x1 && y0 === y1) continue;
      ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); any = true;
    }
    if (!any) continue;
    const f = 1 - k / (TRAIL - 1);
    ctx.strokeStyle = `rgba(59,108,246,${0.5 * f * f * vis.dim})`; ctx.lineWidth = (1.2 + 3 * f) * px; ctx.stroke();
  }
}
function drawUnits() {
  screenTf();
  const r = clamp(0.035 * S, 3.4, 6.5);
  const s = SCN[state.scene];
  for (let st = 0; st < ST_COL.length; st++) {
    if (!ST_COL[st]) continue;
    for (const kind of ['s', 'b']) {
      ctx.beginPath(); let any = false;
      for (const u of units) {
        if (u.script || u.kind !== kind) continue;
        let ust = u.st;
        if (u.fake && ust === AV) ust = AV;          // figura "Disponible" aunque no tiene batería
        if (ust !== st) continue;
        let x = sx(u.x), y = sy(u.y);
        if (st === DEP) { const a = (u.i * 2.399) % 6.283; x += Math.cos(a) * (1.6 + (u.i % 3)) * REM; y += Math.sin(a) * (1.6 + (u.i % 3)) * REM; }
        ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2); any = true;
      }
      if (!any) continue;
      ctx.globalAlpha = vis.dim;
      if (kind === 's') { ctx.fillStyle = ST_COL[st]; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.stroke(); }
      else { ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = r * 0.75; ctx.strokeStyle = ST_COL[st]; ctx.stroke(); }
      ctx.globalAlpha = 1;
    }
  }
}
function drawDepots() {
  screenTf();
  const sz = 2.6 * REM;
  DEPOTS.forEach(([x0, y0]) => {
    const x = sx(x0), y = sy(y0);
    if (x < -60 || y < -60 || x > W + 60 || y > H + 60) return;
    ctx.fillStyle = '#ffffff'; roundRect(x - sz / 2 - 6, y - sz / 2 - 6, sz + 12, sz + 12, 10); ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = '#6b7684'; ctx.stroke();
    ctx.save(); ctx.translate(x - sz / 2, y - sz / 2); ctx.scale(sz / 256, sz / 256); ctx.fillStyle = '#4b5563'; ctx.fill(icon('warehouse')); ctx.restore();
  });
}
function drawTruck(x, y, dir) {
  const sz = 3.2 * REM;
  ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);
  ctx.beginPath(); ctx.arc(0, 0, sz * 0.62, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = '#4b5563'; ctx.stroke();
  ctx.translate(-sz * 0.4, -sz * 0.4); ctx.scale(sz * 0.8 / 256, sz * 0.8 / 256); ctx.fillStyle = '#374151'; ctx.fill(icon('van'));
  ctx.restore();
}
function drawTrucks() {
  screenTf();
  const s = SCN[state.scene];
  if (s.trucks !== 'none' && s.trucks) for (const t of trucks) drawTruck(sx(t.x), sy(t.y), t.dir);
  const S2 = state.script;
  if (S2 && S2.kind === 'ciclo' && S2.truck.vis) drawTruck(sx(S2.truck.x), sy(S2.truck.y), S2.truck.dir);
}
function drawFx(dt) {
  screenTf();
  for (let i = fx.length - 1; i >= 0; i--) {
    const e = fx[i]; e.t += dt;
    if (e.t > e.life) { fx.splice(i, 1); continue; }
    const k = e.t / e.life, x = sx(e.x), y = sy(e.y);
    if (e.type === 'puff') {
      ctx.beginPath(); ctx.arc(x, y - k * 1.4 * REM, (0.4 + k * 1.1) * REM, 0, Math.PI * 2); ctx.fillStyle = `rgba(100,108,118,${0.32 * (1 - k)})`; ctx.fill();
    } else if (e.type === 'x') {   // viaje no concretado
      const a = k < 0.12 ? k / 0.12 : 1 - smooth((k - 0.7) / 0.3), r = 1.5 * REM;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = `rgba(229,72,77,${a})`; ctx.fill();
      ctx.strokeStyle = `rgba(255,255,255,${a})`; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x - r * .42, y - r * .42); ctx.lineTo(x + r * .42, y + r * .42); ctx.moveTo(x + r * .42, y - r * .42); ctx.lineTo(x - r * .42, y + r * .42); ctx.stroke();
    } else if (e.type === 'ping') {
      ctx.beginPath(); ctx.arc(x, y, (0.6 + k * 2.6) * REM, 0, Math.PI * 2); ctx.strokeStyle = `rgba(59,108,246,${0.7 * (1 - k)})`; ctx.lineWidth = 2.5; ctx.stroke();
    } else if (e.type === 'geo') {   // cierre validado en zona permitida
      const a = 1 - smooth((k - 0.6) / 0.4), r = 1.2 * REM;
      ctx.beginPath(); ctx.arc(x, y, r + k * 0.8 * REM, 0, Math.PI * 2); ctx.strokeStyle = `rgba(16,185,129,${0.9 * a})`; ctx.lineWidth = 3; ctx.stroke();
    } else if (e.type === 'off') {
      const a = 1 - k, r = 1.3 * REM;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.strokeStyle = `rgba(139,149,161,${a})`; ctx.lineWidth = 3; ctx.stroke();
    }
  }
}
function badge(x, y, text, color, ic) {
  const fs = Math.round(2.4 * REM);
  ctx.font = `600 ${fs}px ${FONT_T}`;
  const tw = ctx.measureText(text).width, ph = 1.4 * REM, h = 4.6 * REM, iw = ic ? 3.2 * REM : 0;
  const w = tw + ph * 2 + iw;
  let bx = x - w / 2, by = y - h - 2.6 * REM;
  bx = clamp(bx, 8, W - w - 8);
  ctx.fillStyle = '#fff'; roundRect(bx, by, w, h, h / 2); ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = color; ctx.stroke();
  if (ic) { const s = 2.6 * REM; ctx.save(); ctx.translate(bx + ph * 0.8, by + (h - s) / 2); ctx.scale(s / 256, s / 256); ctx.fillStyle = color; ctx.fill(icon(ic)); ctx.restore(); }
  ctx.fillStyle = C.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(text, bx + ph + iw, by + h / 2 + 1);
}
function drawScript() {
  const S2 = state.script; if (!S2) return;
  screenTf();
  const u = S2.u, x = sx(u.x), y = sy(u.y);
  const R = 1.1 * REM;
  if (S2.kind === 'viaje') {
    const f = state.frag;
    if (f >= 3) {   // recorrido
      worldTf(); const px = 1 / S;
      ctx.beginPath(); linePath(S2.path); ctx.setLineDash([10 * px, 9 * px]); ctx.strokeStyle = 'rgba(59,108,246,.55)'; ctx.lineWidth = 3.4 * px; ctx.lineJoin = 'round'; ctx.stroke(); ctx.setLineDash([]);
      screenTf();
    }
    if (f >= 4) {   // geocerca
      worldTf(); const px = 1 / S; polyPath(ZONES[ZK.cu].poly); ctx.fillStyle = 'rgba(16,185,129,.12)'; ctx.fill(); ctx.strokeStyle = C.green; ctx.lineWidth = 4 * px; ctx.stroke(); screenTf();
    }
    // unidad destacada
    ctx.beginPath(); ctx.arc(x, y, R * 1.9, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.fillStyle = u.st === TRIP ? C.blue : C.green; ctx.fill();
    if (f === 1) { const b = reduced ? 0 : Math.abs(Math.sin(clockT * 4)) * 0.8 * REM; drawPin(x, y - R * 2 - b); badge(x, y - 3 * REM - b, 'Localizar', C.green, 'map-pin'); }
    if (f === 2) { if (!reduced) for (let k = 0; k < 3; k++) { const ph = (clockT * 0.9 + k / 3) % 1; ctx.beginPath(); ctx.arc(x, y, R * 1.6 + ph * 4.2 * REM, 0, Math.PI * 2); ctx.strokeStyle = `rgba(16,185,129,${0.8 * (1 - ph)})`; ctx.lineWidth = 3; ctx.stroke(); }
      badge(x, y, 'Desbloquear con QR', C.green, 'qr-code'); }
    if (f === 3 && u.st === TRIP) badge(x, y, 'Telemetría IoT', C.blue, 'lightning');
    if (f === 4) badge(x, y, 'Zona permitida', C.green, 'check-circle');
    if (f >= 5) badge(x, y, 'Cobro registrado', C.green, 'check-circle');
  } else if (S2.kind === 'ciclo') {
    if (u.st === CARRY) return;
    let col = [C.green, C.blue, C.amber, C.gray, C.gray, C.gray][u.st];
    ctx.beginPath(); ctx.arc(x, y, R * 1.9, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill();
    if (u.st === DEP) {   // recarga en depósito
      const k = reduced ? 0.7 : (clockT * 0.5) % 1;
      ctx.beginPath(); ctx.arc(x, y, R * 1.9, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); ctx.strokeStyle = C.green; ctx.lineWidth = 4; ctx.stroke();
    }
    const step = S2.step;
    const LAB = ['Solicitud', 'Localizar y desbloquear', 'Viaje monitoreado', 'Cierre y cobro', 'Recuperación', 'Redistribución', 'Disponible otra vez'];
    const lc = [C.green, C.green, C.blue, C.green, C.gray, C.violet, C.green][step] || C.green;
    if (step === 0) drawPin(x, y - R * 2);
    if (step === 3 && u.st === LOW) badge(x, y, 'Batería baja', C.amber, 'battery-warning');
    else badge(x, y, LAB[step] || '', lc, step === 2 ? 'lightning' : step === 3 || step === 6 ? 'check-circle' : step === 1 ? 'qr-code' : null);
  }
}
function drawPin(x, y) {
  const s = 3.4 * REM;
  ctx.save(); ctx.translate(x - s / 2, y - s); ctx.scale(s / 256, s / 256); ctx.fillStyle = C.ink; ctx.fill(icon('map-pin')); ctx.restore();
}
function drawZoneLabels() {
  const la = vis.lab; if (la < 0.02) return;
  screenTf();
  const fs = Math.round(2.6 * REM), fs2 = Math.round(2.2 * REM);
  const detail = state.scene === 'zonas' || state.scene === 'hoy' || state.scene === 'objetivo';
  for (const z of ZONES) {
    const show = (state.scene === 'zonas' ? z.show : 1) * la;
    if (show < 0.02) continue;
    if (z.k === 'pk' && (state.scene === 'ambiente' || state.scene === 'fondo')) { txt('Parque Sarmiento', sx(z.lab[0]), sy(z.lab[1]), fs2, `rgba(47,143,78,${show})`, { w: 600, hw: 6 }); continue; }
    const x = sx(z.lab[0]), y = sy(z.lab[1]);
    const col = z.type === 'crit' ? `rgba(22,32,44,${show})` : `rgba(70,78,90,${show})`;
    txt(state.scene === 'ambiente' || state.scene === 'fondo' ? z.name.toUpperCase() : z.name, x, y - (detail ? 1.4 * REM : 0), state.scene === 'ambiente' ? fs2 : fs, col,
      { w: state.scene === 'ambiente' ? 600 : 700, ls: state.scene === 'ambiente' ? '3px' : '0px', hw: 7 });
    if (detail) {
      const tc = z.type === 'crit' ? `rgba(196,40,46,${show})` : z.type === 'res' ? `rgba(90,100,114,${show})` : `rgba(11,122,86,${show})`;
      txt(TYPE_TXT[z.type], x, y + 1.6 * REM, fs2, tc, { w: 600, f: FONT_M, hw: 6 });
    }
  }
}

/* ---------------- bucle ---------------- */
let last = performance.now(), frames = 0, slow = 0, trailAcc = 0, idle = false;
const dbg = { base: 0, baseMs: 0, frameMs: 0 };
const fpsLog = [];
function frame(now) {
  let dt = (now - last) / 1000; last = now;
  if (dt > 0.1) dt = 0.1;
  clockT += dt;
  frames++; if (dt > 0.024) slow++;
  if (frames === 150) { if (slow > 60 && DPR > 1) { DPR_MAX = 1; resize(); } frames = 0; slow = 0; }
  fpsLog.push(dt); if (fpsLog.length > 120) fpsLog.shift();
  const s = SCN[state.scene];
  const paused = s.paused || reduced;
  // simulación
  if (!paused) {
    state.sceneT += dt;
    if (s.loop && state.sceneT > s.loop) resetScene();
    spawnTrips(dt, s);
    for (const u of units) stepUnit(u, dt, s);
    if (s.trucks && s.trucks !== 'none') for (const t of trucks) stepTruck(t, dt, s);
    stepDepot(dt, s);
    trailAcc += dt;
    if (trailAcc > 0.06) { trailAcc = 0; for (const u of units) { u.tx.copyWithin(1, 0, TRAIL - 1); u.ty.copyWithin(1, 0, TRAIL - 1); u.tx[0] = u.x; u.ty[0] = u.y; } }
    else for (const u of units) { u.tx[0] = u.x; u.ty[0] = u.y; }
    if (state.scene === 'zonas') ZONES.forEach((z, i) => { z.show = smooth((state.sceneT - 0.3 - i * 0.55) / 0.6); });
  } else if (state.scene === 'zonas') ZONES.forEach(z => { z.show = 1; });
  if (state.script) runScript(paused && reduced ? 0 : dt);
  // cámara y capas
  const tg = camTarget();
  let moving = false;
  if (!camInit || reduced) { cam.x = tg.x; cam.y = tg.y; cam.s = tg.s; vpc.x = tg.vx; vpc.y = tg.vy; camInit = true; }
  else {
    const k = 1 - Math.exp(-dt * 2.3);
    cam.x = lerp(cam.x, tg.x, k); cam.y = lerp(cam.y, tg.y, k);
    cam.s = Math.exp(lerp(Math.log(cam.s), Math.log(tg.s), k));
    vpc.x = lerp(vpc.x, tg.vx, k); vpc.y = lerp(vpc.y, tg.vy, k);
    const err = Math.abs(cam.x - tg.x) * cam.s + Math.abs(cam.y - tg.y) * cam.s + Math.abs(cam.s / tg.s - 1) * W + Math.abs(vpc.x - tg.vx) + Math.abs(vpc.y - tg.vy);
    if (err < 0.6) { cam.x = tg.x; cam.y = tg.y; cam.s = tg.s; vpc.x = tg.vx; vpc.y = tg.vy; } else moving = true;
  }
  const kf = reduced ? 1 : 1 - Math.exp(-dt * 3.2);
  const tgtZ = s.zoneA, tgtL = s.lab, tgtD = s.dim || 1, tgtP = s.predict ? 1 : 0;
  vis.zoneA = lerp(vis.zoneA, tgtZ, kf); vis.lab = lerp(vis.lab, tgtL, kf); vis.dim = lerp(vis.dim, tgtD, kf); vis.pred = lerp(vis.pred, tgtP, kf);
  const settled = !moving && Math.abs(vis.zoneA - tgtZ) < 0.005 && Math.abs(vis.lab - tgtL) < 0.005;
  // escenas quietas: no se redibuja (se pausa el trabajo del mapa)
  if (paused && settled && !MAP.dirty && !state.script) { idle = true; requestAnimationFrame(frame); return; }
  idle = false; MAP.dirty = false;
  S = cam.s; ox = vpc.x - cam.x * S; oy = vpc.y + cam.y * S;
  const key = `${S.toFixed(3)}|${cv.width}x${cv.height}|${REM}`;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // durante la transición se escala la capa base ya dibujada (barato); al quedar quieta se redibuja nítida
  const kS = S / bS, sdx = ox - (bx0 + BM) * kS, sdy = oy - (by0 + BM) * kS;
  const covers = sdx <= 0 && sdy <= 0 && sdx + (W + 2 * BM) * kS >= W && sdy + (H + 2 * BM) * kS >= H;
  if (moving && baseKey && baseKey.endsWith(`|${cv.width}x${cv.height}|${REM}`) && kS > 0.55 && kS < 1.8 && covers) {
    ctx.fillStyle = C.land; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.drawImage(baseCv, sdx * DPR, sdy * DPR, baseCv.width * kS, baseCv.height * kS);
  } else {
    if (key !== baseKey || Math.abs(ox - bx0) > BM - 4 || Math.abs(oy - by0) > BM - 4) {
      const sv = [W, H, ox, oy];
      W += 2 * BM; H += 2 * BM; ox += BM; oy += BM;
      const tb = performance.now(); ctx = baseCtx; drawBase(); ctx = ctxMain; dbg.base++; dbg.baseMs = performance.now() - tb;
      [W, H, ox, oy] = sv; bx0 = ox; by0 = oy; bS = S; baseKey = key;
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(baseCv, (ox - bx0 - BM) * DPR, (oy - by0 - BM) * DPR);
  }
  drawZones();
  drawTruckPaths();
  drawTrails();
  drawDepots();
  drawUnits();
  drawTrucks();
  drawFx(paused ? 0 : dt);
  drawScript();
  drawZoneLabels();
  if (MAP.onFrame) MAP.onFrame(dt, state);
  dbg.frameMs = performance.now() - now;
  requestAnimationFrame(frame);
}

return {
  dirty: true, onCycle: null, onFrame: null, state, ZONES, SCN,
  set(o) {
    const prevScene = state.scene;
    Object.assign(state, o);
    if (o.scene && (o.scene !== prevScene || o.force)) resetScene();
    MAP.dirty = true;
  },
  resize,
  start() { resize(); addEventListener('resize', resize); distribute(BASE_DIST); state._warm = true; requestAnimationFrame(t => { last = t; frame(t); }); },
  fps() { const a = fpsLog.slice(-90); return a.length ? a.length / a.reduce((x, y) => x + y, 0) : 0; },
  get idle() { return idle; },
  debug: { units, trucks, fx, cam, dbg }
};
})();

/* =====================================================================
   BPMN · redibujo en SVG de la transcripción B.12 (pool, 4 carriles,
   35 tareas, 9 compuertas XOR, 4 eventos, almacenes y objetos de datos).
   Numeración T01–T35 / G01–G09 tal como figura en B.12.
   ===================================================================== */
const BPMN = (() => {
const NS = 'http://www.w3.org/2000/svg';
const TW = 230, TH = 126, GH = 36, ER = 26;
// carriles: [id, nombre, y0, y1]
const LANES = [
  ['L1', 'Cliente', 0, 150],
  ['L2', 'Responsable de alquiler automatizado', 150, 588],
  ['L3', 'Colaborador', 588, 738],
  ['L4', 'Supervisor de logística', 738, 888]
];
const Y = { L1: 75, u: 222, m: 368, l: 514, L3: 663, L4: 813 };
const LANE_OF = { L1: 'L1', u: 'L2', m: 'L2', l: 'L2', L3: 'L3', L4: 'L4' };
const WIDTH = 6720, HEIGHT = 888;
// tipo según el ícono de la tarea (B.12): svc = servicio, usr = usuario, man = manual
const EL = {
  E01: { k: 'start', r: 'm', x: 170, t: 'Solicitud de|movilidad urbana' },
  T01: { k: 'task', r: 'm', x: 360, ty: 'svc', t: 'Localizar|vehículo' },
  T02: { k: 'task', r: 'm', x: 640, ty: 'svc', t: 'Verificar si la|batería tiene|suficiente carga' },
  G01: { k: 'gw', r: 'm', x: 830 },
  T03: { k: 'task', r: 'l', x: 830, ty: 'svc', t: 'Registrar|necesidad de|recarga' },
  T04: { k: 'task', r: 'L3', x: 830, ty: 'man', t: 'Enviar vehículo|a recarga' },
  E02: { k: 'end', r: 'L3', x: 1010, t: 'Viaje cancelado' },
  T05: { k: 'task', r: 'L1', x: 830, ty: 'man', t: 'Verificar si el|vehículo presenta|daños visibles' },
  G02: { k: 'gw', r: 'L1', x: 1020 },
  T06: { k: 'task', r: 'L1', x: 1210, ty: 'usr', t: 'Registrar|reporte de daño' },
  T07: { k: 'task', r: 'm', x: 1210, ty: 'svc', t: 'Verificar validez|medio de pago' },
  G03: { k: 'gw', r: 'm', x: 1400 },
  T08: { k: 'task', r: 'l', x: 1400, ty: 'svc', t: 'Informar|problema y|cancelar viaje' },
  E03: { k: 'end', r: 'l', x: 1580, t: 'Viaje cancelado' },
  T09: { k: 'task', r: 'm', x: 1590, ty: 'svc', t: 'Desbloquear|vehículo y|registrar inicio|de viaje' },
  T10: { k: 'task', r: 'm', x: 1870, ty: 'svc', t: 'Monitorear|el viaje' },
  T11: { k: 'task', r: 'L1', x: 1870, ty: 'usr', t: 'Registrar|finalización|de viaje' },
  T12: { k: 'task', r: 'm', x: 2150, ty: 'svc', t: 'Verificar si está|correctamente|estacionado' },
  G04: { k: 'gw', r: 'm', x: 2340 },
  T13: { k: 'task', r: 'l', x: 2530, ty: 'svc', t: 'Informar al|cliente y|continuar|facturando' },
  T14: { k: 'task', r: 'm', x: 2530, ty: 'svc', t: 'Verificar si es|cliente|corporativo' },
  G05: { k: 'gw', r: 'm', x: 2720 },
  T15: { k: 'task', r: 'u', x: 2910, ty: 'svc', t: 'Verificar si|existe algún|reclamo' },
  G06: { k: 'gw', r: 'u', x: 3100 },
  T16: { k: 'task', r: 'u', x: 3290, ty: 'svc', t: 'Dejar cobro|pendiente a|revisión' },
  T17: { k: 'task', r: 'm', x: 3290, ty: 'svc', t: 'Realizar y|registrar cobro' },
  T18: { k: 'task', r: 'l', x: 2910, ty: 'svc', t: 'Registrar viaje|en facturación|mensual' },
  T19: { k: 'task', r: 'l', x: 3190, ty: 'svc', t: 'Verificar si|supera el cupo|mensual' },
  G07: { k: 'gw', r: 'l', x: 3380 },
  T20: { k: 'task', r: 'l', x: 3570, ty: 'svc', t: 'Facturar|excedente a|tarifa individual' },
  T21: { k: 'task', r: 'm', x: 3570, ty: 'svc', t: 'Verificar si|requiere recarga' },
  G08: { k: 'gw', r: 'm', x: 3760 },
  T22: { k: 'task', r: 'l', x: 3950, ty: 'svc', t: 'Informar|necesidad de|recarga' },
  T23: { k: 'task', r: 'L3', x: 3950, ty: 'man', t: 'Recargar|batería' },
  T24: { k: 'task', r: 'L3', x: 4230, ty: 'usr', t: 'Registrar|correcta recarga' },
  T25: { k: 'task', r: 'm', x: 4230, ty: 'svc', t: 'Verificar si|tiene daños|registrados' },
  G09: { k: 'gw', r: 'm', x: 4420 },
  T26: { k: 'task', r: 'l', x: 4610, ty: 'svc', t: 'Informar|necesidad de|reparación' },
  T27: { k: 'task', r: 'L3', x: 4610, ty: 'man', t: 'Realizar las|reparaciones|pertinentes' },
  T28: { k: 'task', r: 'L3', x: 4890, ty: 'usr', t: 'Registrar la|reparación' },
  T29: { k: 'task', r: 'm', x: 4890, ty: 'svc', t: 'Generar reportes|de ocupación|territorial' },
  T30: { k: 'task', r: 'L4', x: 5170, ty: 'usr', t: 'Consultar|reporte de|ocupación' },
  T31: { k: 'task', r: 'L4', x: 5450, ty: 'usr', t: 'Asignar rutas de|redistribución' },
  T32: { k: 'task', r: 'L3', x: 5730, ty: 'usr', t: 'Consultar|vehículos a|redistribuir' },
  T33: { k: 'task', r: 'L3', x: 6010, ty: 'man', t: 'Redistribuir|vehículo' },
  T34: { k: 'task', r: 'L3', x: 6290, ty: 'usr', t: 'Registrar|correcta|redistribución' },
  T35: { k: 'task', r: 'm', x: 6290, ty: 'svc', t: 'Registrar|vehículo como|disponible' },
  E04: { k: 'end', r: 'm', x: 6470, t: 'Unidad disponible|para un nuevo uso' }
};
// almacenes (ds) y objetos de datos (do) — B.12; algunos se repiten como en el diagrama original
const DATA = {
  DS01a: { k: 'ds', r: 'u', x: 500, t: 'Scooters' }, DS02a: { k: 'ds', r: 'l', x: 360, t: 'Bicicletas' }, DS03a: { k: 'ds', r: 'l', x: 600, t: 'Baterías' },
  DS04: { k: 'ds', r: 'l', x: 1170, t: 'Medios de pago' }, DO01: { k: 'do', r: 'L1', x: 1360, t: 'Reporte de daño' }, DS05: { k: 'ds', r: 'L1', x: 1600, t: 'Reportes de daños' },
  DS06a: { k: 'ds', r: 'u', x: 1730, t: 'Viajes' }, DS06b: { k: 'ds', r: 'l', x: 1900, t: 'Viajes' },
  DS07a: { k: 'ds', r: 'L1', x: 2500, t: 'Cuentas corporativas' }, DS08: { k: 'ds', r: 'L1', x: 2910, t: 'Reclamos' }, DS09: { k: 'ds', r: 'L1', x: 3290, t: 'Cobros' },
  DS07b: { k: 'ds', r: 'L3', x: 3190, t: 'Cuentas corporativas' },
  DS10a: { k: 'ds', r: 'u', x: 3950, t: 'Tareas' }, DS03b: { k: 'ds', r: 'L3', x: 3690, t: 'Baterías' },
  DS01b: { k: 'ds', r: 'u', x: 4420, t: 'Scooters' }, DS02b: { k: 'ds', r: 'u', x: 4650, t: 'Bicicletas' },
  DS11: { k: 'ds', r: 'l', x: 5330, t: 'Reparaciones' }, DO02: { k: 'do', r: 'u', x: 5170, t: 'Reporte de ocupación|territorial' },
  DS10b: { k: 'ds', r: 'l', x: 5600, t: 'Tareas' }, DS01c: { k: 'ds', r: 'u', x: 6180, t: 'Scooters' }, DS02c: { k: 'ds', r: 'u', x: 6400, t: 'Bicicletas' }
};
// flujo de secuencia (B.12, columna "Flujo siguiente")
const FLOWS = [
  ['E01', 'T01'], ['T01', 'T02'], ['T02', 'G01'], ['G01', 'T05', 'v', 'sí'], ['G01', 'T03', 'v', 'no'], ['T03', 'T04', 'v'], ['T04', 'E02'],
  ['T05', 'G02'], ['G02', 'T06', 'h', 'sí'], ['G02', 'T07', 'vh', 'no'], ['T06', 'T07', 'v'], ['T07', 'G03'], ['G03', 'T09'], ['G03', 'T08', 'v'], ['T08', 'E03'],
  ['T09', 'T10'], ['T10', 'T11', 'v'], ['T11', 'T12', 'hv'], ['T12', 'G04'], ['G04', 'T14', 'h', 'sí'], ['G04', 'T13', 'vh', 'no'], ['T13', 'T14', 'v'],
  ['T14', 'G05'], ['G05', 'T15', 'vh', 'no'], ['G05', 'T18', 'vh', 'sí'], ['T15', 'G06'], ['G06', 'T16', 'h', 'sí'], ['G06', 'T17', 'vh', 'no'],
  ['T16', 'T21', 'hv'], ['T17', 'T21'], ['T18', 'T19'], ['T19', 'G07'], ['G07', 'T20', 'h', 'sí'], ['G07', 'T21', 'g7', 'no'], ['T20', 'T21', 'v'],
  ['T21', 'G08'], ['G08', 'T25', 'h', 'no'], ['G08', 'T22', 'vh', 'sí'], ['T22', 'T23', 'v'], ['T23', 'T24'], ['T24', 'T25', 'v'],
  ['T25', 'G09'], ['G09', 'T29', 'h', 'no'], ['G09', 'T26', 'vh', 'sí'], ['T26', 'T27', 'v'], ['T27', 'T28'], ['T28', 'T29', 'v'],
  ['T29', 'T30', 'down'], ['T30', 'T31'], ['T31', 'T32', 'up'], ['T32', 'T33'], ['T33', 'T34'], ['T34', 'T35', 'v'], ['T35', 'E04']
];
// asociaciones de datos: [almacén, tarea, 'r' lee | 'w' escribe]
const ASSOC = [
  ['DS01a', 'T01', 'r'], ['DS02a', 'T01', 'r'], ['DS01a', 'T02', 'r'], ['DS01a', 'T03', 'w'], ['DS02a', 'T03', 'w'], ['DS03a', 'T03', 'w'],
  ['DS04', 'T07', 'r'], ['DO01', 'T06', 'w'], ['DS05', 'T06', 'w'], ['DS06a', 'T09', 'w'], ['DS06a', 'T10', 'w'], ['DS06a', 'T11', 'w'],
  ['DS06b', 'T08', 'w'], ['DS06b', 'T12', 'r'], ['DS06b', 'T13', 'w'], ['DS06b', 'T14', 'r'], ['DS07a', 'T14', 'r'], ['DS08', 'T15', 'r'],
  ['DS09', 'T16', 'w'], ['DS09', 'T17', 'w'], ['DS07b', 'T18', 'w'], ['DS07b', 'T19', 'r'], ['DS07b', 'T20', 'w'],
  ['DS01b', 'T21', 'r'], ['DS10a', 'T22', 'w'], ['DS03b', 'T22', 'w'], ['DS10a', 'T24', 'w'], ['DS03b', 'T24', 'w'], ['DS01b', 'T25', 'r'], ['DS02b', 'T25', 'r'],
  ['DS10b', 'T26', 'w'], ['DS11', 'T26', 'w'], ['DS11', 'T28', 'w'], ['DS10b', 'T28', 'w'], ['DS01b', 'T29', 'r'], ['DS02b', 'T29', 'r'], ['DO02', 'T29', 'w'],
  ['DO02', 'T30', 'r'], ['DS10b', 'T31', 'w'], ['DS10b', 'T32', 'r'], ['DS10b', 'T34', 'w'], ['DS01c', 'T35', 'w'], ['DS02c', 'T35', 'w']
];
// fases para la recorrida (slide 6)
const PHASES = [
  { ids: 'E01 T01 T02 G01 T03 T04 E02 T05 G02 T06 T07 G03 T08 E03 T09 DS01a DS02a DS03a DS04 DO01 DS05', path: 'E01 T01 T02 G01 T05 G02 T07 G03 T09', box: [110, 0, 1730, 738] },
  { ids: 'T10 T11 T12 G04 T13 DS06a DS06b', path: 'T09 T10 T11 T12 G04 T14', box: [1440, 0, 2690, 588] },
  { ids: 'T14 G05 T15 G06 T16 T17 T18 T19 G07 T20 DS07a DS08 DS09 DS07b', path: 'T14 G05 T15 G06 T17 T21', box: [2380, 0, 3720, 738] },
  { ids: 'T21 G08 T22 T23 T24 T25 G09 T26 T27 T28 DS10a DS03b DS01b DS02b DS11', path: 'T21 G08 T22 T23 T24 T25 G09 T26 T27 T28 T29', box: [3420, 150, 5060, 738] },
  { ids: 'T29 T30 T31 T32 T33 T34 T35 E04 DO02 DS10b DS01c DS02c', path: 'T29 T30 T31 T32 T33 T34 T35 E04', box: [4760, 150, 6600, 888] }
];
const ALL_BOX = [0, 0, WIDTH, HEIGHT];

function pos(id) { const e = EL[id] || DATA[id]; return [e.x, Y[e.r]]; }
function half(id) { const e = EL[id]; return e.k === 'task' ? [TW / 2, TH / 2] : e.k === 'gw' ? [GH, GH] : [ER, ER]; }
function port(id, side) { const [x, y] = pos(id), [hw, hh] = half(id); return side === 'l' ? [x - hw, y] : side === 'r' ? [x + hw, y] : side === 't' ? [x, y - hh] : [x, y + hh]; }
function flowPts(a, b, kind) {
  const [ax, ay] = pos(a), [bx, by] = pos(b);
  switch (kind) {
    case 'v': return by < ay ? [port(a, 't'), port(b, 'b')] : [port(a, 'b'), port(b, 't')];
    case 'vh': { const p = by < ay ? port(a, 't') : port(a, 'b'); const q = port(b, 'l'); return [p, [p[0], q[1]], q]; }
    case 'hv': { const p = port(a, 'r'); const q = by < ay ? port(b, 'b') : port(b, 't'); return [p, [q[0], p[1]], q]; }
    case 'g7': { const p = port(a, 't'); const q = [bx - TW / 2, by + 30]; return [p, [p[0], q[1]], q]; }
    case 'down': { const p = port(a, 'r'); const q = port(b, 'l'); return [p, [5030, p[1]], [5030, q[1]], q]; }
    case 'up': { const p = port(a, 'r'); const q = port(b, 'l'); return [p, [5600, p[1]], [5600, q[1]], q]; }
    default: return [port(a, 'r'), port(b, 'l')];
  }
}
const ptsStr = pts => pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
const pathD = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
function mk(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
function textLines(g, s, x, y, cls, lh) {
  const lines = s.split('|'); const t = mk('text', { x, y: y - (lines.length - 1) * lh / 2, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: cls || '' }, g);
  lines.forEach((l, i) => { const ts = mk('tspan', { x, dy: i ? lh : 0 }, t); ts.textContent = l; });
  return t;
}
const TYPE_ICON = { svc: 'gear-six', usr: 'user', man: 'hand' };

function build(host, opts = {}) {
  const svg = mk('svg', { class: 'bp', viewBox: ALL_BOX.join(' '), preserveAspectRatio: 'xMidYMid meet', role: 'img',
    'aria-label': 'Diagrama BPMN del proceso Gestionar el servicio de movilidad urbana' }, host);
  mk('title', {}, svg).textContent = 'BPMN · Gestionar el servicio de movilidad urbana';
  const defs = mk('defs', {}, svg);
  const m1 = mk('marker', { id: (opts.id || 'b') + '-ar', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 9, markerHeight: 9, orient: 'auto-start-reverse' }, defs);
  mk('path', { d: 'M0,0 L10,5 L0,10 z', fill: '#3b4552' }, m1);
  const m2 = mk('marker', { id: (opts.id || 'b') + '-ao', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 8, markerHeight: 8, orient: 'auto-start-reverse' }, defs);
  mk('path', { d: 'M0,1 L9,5 L0,9', fill: 'none', stroke: '#9aa3ae', 'stroke-width': 1.6 }, m2);
  // pool y carriles
  const gl = mk('g', {}, svg);
  mk('rect', { x: 0, y: 0, width: 50, height: HEIGHT, class: 'lane-h' }, gl);
  const pt = mk('text', { x: 25, y: HEIGHT / 2, transform: `rotate(-90 25 ${HEIGHT / 2})`, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'pool-t' }, gl);
  pt.textContent = 'Proceso: Gestionar el servicio de movilidad urbana';
  for (const [, name, y0, y1] of LANES) {
    mk('rect', { x: 50, y: y0, width: 60, height: y1 - y0, class: 'lane-h' }, gl);
    mk('rect', { x: 110, y: y0, width: WIDTH - 110, height: y1 - y0, class: 'lane' }, gl);
    const words = name.length > 18 ? name.replace('de alquiler', 'de alquiler|').split('|') : [name];
    const tx = mk('text', { x: 80, y: (y0 + y1) / 2, transform: `rotate(-90 80 ${(y0 + y1) / 2})`, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'lane-t' }, gl);
    words.forEach((w, i) => { const s = mk('tspan', { x: 80, dy: i ? 26 : (words.length > 1 ? -13 : 0) }, tx); s.textContent = w.trim(); });
    // nombre del carril repetido a lo largo (para las vistas con zoom)
    for (const rx of [1460, 2400, 3440, 4760]) {
      const r = mk('text', { x: rx, y: y0 + 22, class: 'lane-t', 'font-size': 22, 'dominant-baseline': 'central', opacity: .55 }, gl);
      r.textContent = name;
    }
  }
  const nodes = {};
  // asociaciones de datos
  const ga = mk('g', {}, svg);
  for (const [d, t, dir] of ASSOC) {
    const [dx, dy] = pos(d), [tx, ty] = pos(t), [hw, hh] = half(t);
    // punto de contacto en el borde de la tarea
    const ang = Math.atan2(dy - ty, dx - tx);
    let ex = tx + Math.cos(ang) * hw * 1.4, ey = ty + Math.sin(ang) * hh * 1.4;
    ex = Math.max(tx - hw, Math.min(tx + hw, ex)); ey = Math.max(ty - hh, Math.min(ty + hh, ey));
    const sx = dx + Math.cos(ang + Math.PI) * 30, sy = dy + Math.sin(ang + Math.PI) * 34;
    const a = dir === 'r' ? [[sx, sy], [ex, ey]] : [[ex, ey], [sx, sy]];
    const l = mk('polyline', { points: ptsStr(a), class: 'assoc el', 'marker-end': `url(#${opts.id || 'b'}-ao)` }, ga);
    l.dataset.ids = d + ' ' + t;
  }
  // flujos
  const gf = mk('g', {}, svg);
  const FLOW_PTS = {};
  for (const [a, b, kind, lab] of FLOWS) {
    const pts = flowPts(a, b, kind); FLOW_PTS[a + '>' + b] = pts;
    const pl = mk('polyline', { points: ptsStr(pts), class: 'flow el', 'marker-end': `url(#${opts.id || 'b'}-ar)` }, gf);
    pl.dataset.ids = a + ' ' + b;
    if (lab) {
      const p0 = pts[0], p1 = pts[1];
      const vx = p1[0] - p0[0], vy = p1[1] - p0[1];
      const horiz = Math.abs(vx) > Math.abs(vy);
      const lx = horiz ? p0[0] + 6 : p0[0] + 14;
      const ly = horiz ? p0[1] - 22 : p0[1] + 28 * Math.sign(vy);
      const tl = mk('text', { x: lx, y: ly, class: 'fl-t el', 'text-anchor': 'start', 'dominant-baseline': 'central' }, gf);
      tl.textContent = lab; tl.dataset.ids = a;
    }
  }
  // almacenes y objetos de datos
  const gd = mk('g', {}, svg);
  for (const id in DATA) {
    const d = DATA[id], [x, y] = pos(id);
    const g = mk('g', { class: 'ds el' }, gd); g.dataset.ids = id; nodes[id] = g;
    if (d.k === 'ds') {
      mk('path', { d: `M${x - 28} ${y - 26} a28 9 0 0 0 56 0 a28 9 0 0 0 -56 0 v44 a28 9 0 0 0 56 0 v-44 M${x - 28} ${y - 18} a28 9 0 0 0 56 0 M${x - 28} ${y - 10} a28 9 0 0 0 56 0` }, g);
    } else {
      mk('path', { d: `M${x - 24} ${y - 32} h34 l14 14 v50 h-48 z M${x + 10} ${y - 32} v14 h14` }, g);
    }
    textLines(g, d.t, x, y + 52 + (d.t.includes('|') ? 13 : 0), '', 24);
  }
  // nodos
  const gn = mk('g', {}, svg);
  for (const id in EL) {
    const e = EL[id], [x, y] = pos(id);
    const g = mk('g', { class: 'el ' + (e.k === 'task' ? 'task' : e.k === 'gw' ? 'gw' : 'ev') }, gn); g.dataset.ids = id; nodes[id] = g;
    if (e.k === 'task') {
      mk('rect', { x: x - TW / 2, y: y - TH / 2, width: TW, height: TH, rx: 16 }, g);
      const u = mk('use', { href: '#i-' + TYPE_ICON[e.ty], x: x - TW / 2 + 9, y: y - TH / 2 + 8, width: 26, height: 26, class: 'ty' }, g);
      u.setAttribute('style', 'color:#3b5bb5;stroke:#3b5bb5');
      textLines(g, e.t, x + 4, y + 4, '', 26);
      mk('title', {}, g).textContent = id + ' · ' + e.t.replace(/\|/g, ' ') + ' (' + { svc: 'servicio', usr: 'usuario', man: 'manual' }[e.ty] + ')';
    } else if (e.k === 'gw') {
      mk('path', { d: `M${x} ${y - GH} L${x + GH} ${y} L${x} ${y + GH} L${x - GH} ${y} Z` }, g);
      mk('path', { d: `M${x - 11} ${y - 11} L${x + 11} ${y + 11} M${x + 11} ${y - 11} L${x - 11} ${y + 11}`, class: 'x' }, g);
      mk('title', {}, g).textContent = id + ' · compuerta XOR';
    } else {
      mk('circle', { cx: x, cy: y, r: ER, class: e.k === 'start' ? 'ev-s' : 'ev-e' }, g);
      textLines(g, e.t, x, y + ER + 34 + (e.t.includes('|') ? 12 : 0), 'ev-t' + (e.k === 'end' ? ' end' : ''), 25);
    }
  }
  const tokenG = mk('g', {}, svg);
  const token = mk('circle', { r: 17, class: 'token', opacity: 0 }, tokenG);
  const markG = mk('g', {}, svg);

  // ---------- cámara (viewBox animado) ----------
  let vb = ALL_BOX.slice(), vbT = ALL_BOX.slice(), raf = 0;
  function fit(box) {
    const r = host.getBoundingClientRect(); const ar = r.width && r.height ? r.width / r.height : 16 / 7;
    let [x0, y0, x1, y1] = box; let w = x1 - x0, h = y1 - y0;
    const pad = 12; x0 -= pad; y0 -= pad; w += pad * 2; h += pad * 2;
    if (w / h > ar) { const nh = w / ar; y0 -= (nh - h) / 2; h = nh; } else { const nw = h * ar; x0 -= (nw - w) / 2; w = nw; }
    return [x0, y0, w, h];
  }
  function apply() { svg.setAttribute('viewBox', vb.map(v => v.toFixed(1)).join(' ')); }
  function view(box, instant) {
    vbT = fit(box);
    if (instant || reduced) { vb = vbT.slice(); apply(); return; }
    const from = vb.slice(), t0 = performance.now(), dur = 1100;
    cancelAnimationFrame(raf);
    const stepA = now => {
      const k = smooth((now - t0) / dur);
      vb = from.map((v, i) => lerp(v, vbT[i], k)); apply();
      if (k < 1) raf = requestAnimationFrame(stepA);
    };
    raf = requestAnimationFrame(stepA);
  }
  function highlight(ids) {
    const set = ids ? new Set(ids.split(' ')) : null;
    svg.classList.toggle('dimmed', !!set);
    svg.querySelectorAll('.el').forEach(el => {
      const its = (el.dataset.ids || '').split(' ');
      el.classList.toggle('hl', !!set && its.every(i => set.has(i) || !(EL[i] || DATA[i])) && its.some(i => set.has(i)));
    });
  }
  // ---------- token que recorre el flujo ----------
  let tokRaf = 0;
  function tokenRun(seq) {
    cancelAnimationFrame(tokRaf);
    if (!seq) { token.setAttribute('opacity', 0); return; }
    const ids = seq.split(' '); let pts = [];
    for (let i = 1; i < ids.length; i++) { const p = FLOW_PTS[ids[i - 1] + '>' + ids[i]]; if (p) pts = pts.concat(i > 1 ? p.slice(1) : p); }
    if (pts.length < 2) return;
    const path = mk('path', { d: pathD(pts) }); const L = (() => { let s = 0; for (let i = 1; i < pts.length; i++) s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return s; })();
    const at = d => { for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (d <= l) { const k = l ? d / l : 0; return [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)]; } d -= l; } return pts[pts.length - 1]; };
    token.setAttribute('opacity', 1);
    if (reduced) { const p = at(L); token.setAttribute('cx', p[0]); token.setAttribute('cy', p[1]); return; }
    const t0 = performance.now(), dur = Math.max(3500, L * 2.2);
    const run = now => { const k = ((now - t0) % (dur + 900)) / dur; const p = at(L * Math.min(1, k)); token.setAttribute('cx', p[0]); token.setAttribute('cy', p[1]); tokRaf = requestAnimationFrame(run); };
    tokRaf = requestAnimationFrame(run);
  }
  // ---------- marcadores de falla (slide 7) ----------
  const marks = [];
  function addMarker(n, ids, anchor, card) {
    const g = mk('g', { class: 'mk' }, markG);
    for (const id of ids) { const [x, y] = pos(id), [hw, hh] = half(id); mk('rect', { x: x - hw - 10, y: y - hh - 10, width: hw * 2 + 20, height: hh * 2 + 20, rx: 22, class: 'hal' }, g); }
    const [ax, ay] = anchor;
    const cg = mk('g', { class: 'mk-card' }, g);
    const [cx, cy, cw] = card;
    const tx = Math.max(cx, Math.min(cx + cw, ax)), ty = ay < cy ? cy : ay > cy + 134 ? cy + 134 : cy + 67;
    mk('line', { x1: ax, y1: ay, x2: ay >= cy && ay <= cy + 134 ? (ax < cx ? cx : cx + cw) : tx, y2: ty, stroke: '#e5484d', 'stroke-width': 3 }, cg);
    mk('rect', { x: cx, y: cy, width: cw, height: 134, rx: 18 }, cg);
    g._card = cg; g._cardBox = [cx, cy, cw];
    mk('circle', { cx: ax, cy: ay, r: 30 }, g);
    const t = mk('text', { x: ax, y: ay + 1, 'text-anchor': 'middle', 'dominant-baseline': 'central', class: 'mn' }, g); t.textContent = n;
    marks.push(g); return g;
  }
  function markerText(g, t1, t3, t2) {
    const [cx, cy, cw] = g._cardBox;
    const a = mk('text', { x: cx + 24, y: cy + 38, class: 't1' }, g._card); a.textContent = t1;
    const b = mk('text', { x: cx + 24, y: cy + 86, class: 't3' }, g._card); b.textContent = t3;
    const c = mk('text', { x: cx + 24, y: cy + 120, class: 't2' }, g._card); c.textContent = t2;
  }
  function showMarkers(n) { marks.forEach((m, i) => m.classList.toggle('on', i < n)); }
  return { svg, view, highlight, tokenRun, addMarker, markerText, showMarkers, PHASES, ALL_BOX, pos, fit, refit() { vb = fit(vbT.length === 4 ? [vbT[0], vbT[1], vbT[0] + vbT[2], vbT[1] + vbT[3]] : ALL_BOX); apply(); } };
}
return { build, PHASES, ALL_BOX, EL };
})();

/* =====================================================================
   MOTOR · diapositivas definidas en el DOM (<section class="slide" data-*>),
   fragmentos, notas con cronómetro, vista del orador, vista general, hash.
   ===================================================================== */
const CFG = window.EMOVE_CONFIG || { DURACION_MIN: 20, INTEGRANTES: [], PORTADA: {} };
const pad2 = n => String(n).padStart(2, '0');
const NF = new Intl.NumberFormat('es-AR');
const fmtT = s => { const neg = s < 0; s = Math.abs(Math.round(s)); return (neg ? '−' : '') + Math.floor(s / 60) + ':' + pad2(s % 60); };

// ---------- portada desde la configuración ----------
(function portada() {
  const P = CFG.PORTADA || {};
  if (P.titulo) $('cvTitle').textContent = P.titulo;
  if (P.subtitulo) $('cvSub').textContent = P.subtitulo;
  if (P.curso) $('cvCourse').textContent = P.curso;
  const team = $('team');
  team.innerHTML = (CFG.INTEGRANTES || []).map(p => `<div><span>${p.legajo}</span>${p.nombre}</div>`).join('');
})();

// ---------- lectura de diapositivas ----------
const SLIDES = [...document.querySelectorAll('#deck > .slide')].map((el, i) => {
  const fr = [...el.querySelectorAll('[data-f]')].filter(n => !n.closest('.nota')).map(n => +n.dataset.f);
  const notes = [...el.querySelectorAll('.nota [data-f]')].map(p => ({ f: +p.dataset.f, html: p.innerHTML }));
  [...el.querySelectorAll('.rv')].forEach((n, k) => n.style.setProperty('--i', k));
  return {
    el, i, id: el.dataset.id, num: el.dataset.num, parte: el.dataset.parte, layout: el.dataset.layout, escena: el.dataset.escena,
    title: el.dataset.title, min: parseFloat(el.dataset.min || '0'),
    frags: el.dataset.frags ? +el.dataset.frags : (fr.length ? Math.max(...fr) : 0), notes
  };
});
const MAIN = SLIDES.filter(s => s.parte !== 'a');
const PLAN_TOTAL = MAIN.reduce((a, s) => a + s.min, 0);
let cur = 0, frag = 0;

// ---------- barra de progreso agrupada ----------
const GROUPS = [
  { k: 'p0', label: '', f: s => s.parte === '0' },
  { k: 'p1', label: 'Parte 1', f: s => s.parte === '1' },
  { k: 'p2', label: 'Parte 2 · El proceso y su mejora', f: s => s.parte === '2' },
  { k: 'p3', label: '', f: s => s.parte === '3' },
  { k: 'pa', label: 'Anexos', f: s => s.parte === 'a' }
];
const segBtns = [];
for (const g of GROUPS) {
  const wrap = document.createElement('div'); wrap.className = 'grp ' + g.k;
  wrap.innerHTML = `<span>${g.label}</span><div class="segs"></div>`;
  const segs = wrap.querySelector('.segs');
  SLIDES.filter(g.f).forEach(s => {
    const b = document.createElement('button');
    b.title = `${s.num} · ${s.title}`; b.setAttribute('aria-label', `Ir a ${s.num}: ${s.title}`);
    b.addEventListener('click', () => go(s.i, 0));
    segs.appendChild(b); segBtns[s.i] = b;
  });
  $('prog').appendChild(wrap);
}

// ---------- pistas de objetivos a escala (hoy arriba, meta abajo) ----------
document.querySelectorAll('.goal .track[data-max]').forEach(t => {
  const max = +t.dataset.max, h = +t.dataset.h, m = +t.dataset.m;
  const pc = v => (v / max * 100);
  const al = v => pc(v) < 7 ? ' l' : pc(v) > 93 ? ' r' : '';
  const ap = v => pc(v) > 88 ? 'transform:translateX(-100%)' : '';
  const lo = Math.min(h, m), hi = Math.max(h, m), down = m < h;
  let html = `<div class="tbar"></div><div class="tfill${down ? ' down' : ''}" style="left:${pc(lo)}%;right:${100 - pc(hi)}%;transform-origin:${down ? 'right' : 'left'}"></div>`;
  if (t.dataset.p) html += `<div class="tick" style="left:${pc(+t.dataset.p)}%"></div><div class="ante" style="left:${pc(+t.dataset.p)}%;${ap(+t.dataset.p)}">${t.dataset.pt}</div>`;
  html += `<div class="dot h" style="left:${pc(h)}%"></div><div class="dot m" style="left:${pc(m)}%"></div>`;
  html += `<div class="pt h${al(h)}" style="left:${pc(h)}%"><span class="num">${t.dataset.ht}</span></div><div class="pt m${al(m)}" style="left:${pc(m)}%"><span class="num">${t.dataset.mt}</span></div>`;
  t.innerHTML = html;
});

// ---------- contadores numéricos ----------
function countUp(root) {
  root.querySelectorAll('[data-count]').forEach(el => {
    const to = +el.dataset.count, pre = el.dataset.pre || '', suf = el.dataset.suf || '';
    const final = pre + NF.format(to) + suf;
    if (reduced) { el.textContent = final; return; }
    const t0 = performance.now() + 250, dur = 1300;
    const step = now => {
      const k = smooth((now - t0) / dur);
      el.textContent = pre + NF.format(Math.round(to * k)) + suf;
      if (k < 1) requestAnimationFrame(step); else el.textContent = final;
    };
    el.textContent = pre + '0' + suf; requestAnimationFrame(step);
  });
}

// ---------- ganchos por diapositiva ----------
const HOOKS = {};
const later = [];
function clearLater() { while (later.length) clearTimeout(later.pop()); }

// 4 · mapa de procesos: aparecen las bandas y se destaca el proceso elegido
HOOKS['mapa-procesos'] = {
  enter() { const bands = [...$('pmap4').querySelectorAll('.band')]; bands.forEach(b => b.classList.remove('on')); bands.forEach((b, k) => later.push(setTimeout(() => b.classList.add('on'), reduced ? 0 : 250 + k * 380))); },
  frag(f) { $('pmap4').classList.toggle('focus', f >= 1); }
};
// 5 · ciclo del proceso (sincronizado con la escena del mapa)
const CYCLE_STEPS = ['Solicitud', 'Localizar y desbloquear', 'Viaje monitoreado', 'Cierre y cobro', 'Recuperación', 'Redistribución', 'Disponible otra vez'];
(function buildCycle() {
  // circuito cerrado: 1–4 arriba (izq. → der.), 5–7 abajo (der. → izq.)
  const svg = $('cycle');
  const TOP = 112, BOT = 338, XL = 92, XR = 552;
  const P = [[XL, TOP], [245, TOP], [399, TOP], [XR, TOP], [XR, BOT], [322, BOT], [XL, BOT]];
  const LAB = [['Solicitud'], ['Localizar y', 'desbloquear'], ['Viaje', 'monitoreado'], ['Cierre y', 'cobro'], ['Recuperación'], ['Redistribución'], ['Disponible', 'otra vez']];
  const segD = k => {
    const a = P[k], b = P[(k + 1) % 7];
    if (k === 3) return `M${a[0] + 27} ${a[1]} C${XR + 92} ${TOP} ${XR + 92} ${BOT} ${b[0] + 27} ${b[1]}`;
    if (k === 6) return `M${a[0] - 27} ${a[1]} C${XL - 92} ${BOT} ${XL - 92} ${TOP} ${b[0] - 27} ${b[1]}`;
    const dir = Math.sign(b[0] - a[0]);
    return `M${a[0] + dir * 29} ${a[1]} L${b[0] - dir * 33} ${b[1]}`;
  };
  let h = `<defs><marker id="cyA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c9cdd3"/></marker>
    <marker id="cyB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#10b981"/></marker></defs>`;
  for (let k = 0; k < 7; k++) h += `<path class="seg" data-k="${k}" d="${segD(k)}" fill="none" stroke="#d5d9df" stroke-width="5" stroke-linecap="round" marker-end="url(#cyA)"/>`;
  P.forEach(([x, y], k) => {
    const up = y === TOP, lines = LAB[k];
    const ly = up ? y - 46 - (lines.length - 1) * 27 : y + 50;
    h += `<g class="node" data-k="${k}"><circle cx="${x}" cy="${y}" r="27"/><text class="n" x="${x}" y="${y + 1}" text-anchor="middle" dominant-baseline="central">${k + 1}</text>` +
      `<text class="l" x="${x}" y="${ly}" text-anchor="middle" dominant-baseline="central">${lines.map((w, i) => `<tspan x="${x}" dy="${i ? 27 : 0}">${w}</tspan>`).join('')}</text></g>`;
  });
  svg.setAttribute('viewBox', '0 0 644 430');
  svg.innerHTML = h;
})();
function setCycle(k) {
  $('cycle').querySelectorAll('.node').forEach(n => n.classList.toggle('cur', +n.dataset.k === k));
  $('cycle').querySelectorAll('.seg').forEach(g => { const done = +g.dataset.k < k; g.setAttribute('stroke', done ? '#10b981' : '#d5d9df'); g.setAttribute('marker-end', done ? 'url(#cyB)' : 'url(#cyA)'); });
}
MAP.onCycle = k => { if (SLIDES[cur].id === 'proceso') setCycle(k); };

// 6 · BPMN: recorrida por fases
let bp6 = null, bp7 = null;
const PHASE_TXT = [
  ['Fase 1 · T01–T09', 'Validaciones antes del viaje: batería, daños, pago'],
  ['Fase 2 · T10–T13', 'Viaje monitoreado y control del estacionamiento'],
  ['Fase 3 · T14–T20', 'Cobro: reclamos, convenio corporativo, cupo'],
  ['Fase 4 · T21–T28', 'Recarga y reparación'],
  ['Fase 5 · T29–T35', 'Redistribución hasta quedar disponible'],
  ['Vista general', '35 tareas · 9 compuertas · 4 carriles']
];
HOOKS['bpmn'] = {
  enter() { if (!bp6) bp6 = BPMN.build($('bpmn6'), { id: 'b6' }); },
  frag(f, first) {
    const b = bp6; const P = BPMN.PHASES[f];
    $('phase6').innerHTML = `<b>${PHASE_TXT[f][0]}</b>${PHASE_TXT[f][1]}`;
    if (P) { b.view(P.box, first); b.highlight(P.ids); b.tokenRun(P.path); }
    else { b.view(BPMN.ALL_BOX, first); b.highlight(null); b.tokenRun(null); }
  },
  leave() { if (bp6) bp6.tokenRun(null); }
};
// 7 · dónde se rompe: marcadores numerados con evidencia
const MARKS = [   // tarjeta = [x, y, ancho], ubicada en un hueco libre del carril vecino
  { ids: ['T01', 'T02', 'G01'], a: [640, 284], card: [150, 8, 600], t1: 'Figura disponible, pero no anda', t3: '22 %', t2: 'de viajes no concretados', box: [110, 0, 1250, 600] },
  { ids: ['T15'], a: [2990, 142], card: [2410, 596, 640], t1: 'Soporte sin telemetría', t3: '+35 %', t2: 'reclamos de usuarios', box: [2380, 100, 3420, 760] },
  { ids: ['T23', 'T24', 'T27', 'T28'], a: [4420, 663], card: [4040, 746, 700], t1: 'Cuaderno → Excel', t3: 'a mano', t2: 'recargas y reparaciones', box: [3480, 440, 5060, 888] },
  { ids: ['T29'], a: [4970, 290], card: [4560, 8, 660], t1: 'Reporte cada 4 horas', t3: '10:00', t2: 'la necesidad ya pasó', box: [4500, 0, 5520, 500] },
  { ids: ['T30', 'T31'], a: [5310, 742], card: [5640, 746, 640], t1: 'Rutas a ojo, por teléfono', t3: 'radio', t2: 'o WhatsApp', box: [5040, 560, 6300, 888] },
  { ids: ['T33'], a: [6010, 728], card: [5770, 746, 640], t1: 'Camioneta diésel, km en vacío', t3: '35 %', t2: 'de los costos: logística', box: [5600, 440, 6600, 888] },
  { ids: ['T35', 'E04'], a: [6400, 290], card: [5900, 8, 700], t1: 'Huella en Excel estimado a mano', t3: 'OUT-01', t2: 'sin datos auditables', box: [5700, 0, 6720, 560] }
];
const SRC7 = ['A.7.4 · A.7.5 · A.5.4', 'A.5.4 · A.7.5', 'A.7.4', 'A.5.2 · A.7.2', 'A.7.2 · A.7.3', 'A.7.3 · A.5.4', 'A.7.1 · B.6.2'];
HOOKS['rompe'] = {
  enter() {
    if (!bp7) {
      bp7 = BPMN.build($('bpmn7'), { id: 'b7' });
      MARKS.forEach((m, i) => { const g = bp7.addMarker(i + 1, m.ids, m.a, m.card); bp7.markerText(g, m.t1, m.t3, m.t2); g.dataset.fuente = SRC7[i]; });
    }
    bp7.svg.classList.add('dim-all');
  },
  frag(f, first) {
    const b = bp7;
    b.showMarkers(f);
    if (f === 0) { b.view(BPMN.ALL_BOX, first); $('phase7').innerHTML = '<b>Proceso actual</b>Siete puntos de falla, con evidencia del caso'; }
    else if (f <= 7) { const m = MARKS[f - 1]; b.view(m.box, first); $('phase7').innerHTML = `<b>Falla ${f} de 7</b>${m.t1}`; }
    else { b.view(BPMN.ALL_BOX, first); $('phase7').innerHTML = '<b>Patrón común</b>Información tardía, decisiones manuales, sistemas aislados'; }
  }
};
// 11 · stakeholders en disposición radial
function layoutRadial() {
  const box = $('radial'); if (!box) return;
  const r = box.getBoundingClientRect(); if (!r.width) return;
  const cards = [...box.querySelectorAll('.stk')]; const cx = r.width / 2, cy = r.height / 2;
  const rx = r.width / 2 - 25 * REMpx(), ry = r.height / 2 - 8.6 * REMpx();
  let lines = '';
  cards.forEach((c, k) => {
    const a = -Math.PI / 2 + k * 2 * Math.PI / cards.length;
    const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
    c.style.left = x + 'px'; c.style.top = y + 'px';
    lines += `<line data-k="${k + 1}" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`;
  });
  $('radialLinks').innerHTML = lines;
}
const REMpx = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 10;
HOOKS['stakeholders'] = {
  enter() { requestAnimationFrame(layoutRadial); },
  frag(f) {
    const box = $('radial');
    box.classList.toggle('focus', f > 0);
    box.querySelectorAll('.stk').forEach(c => c.classList.toggle('on', +c.dataset.k === f));
    box.querySelectorAll('line').forEach(l => l.classList.toggle('on', +l.dataset.k === f));
  }
};
// 17 · procesos involucrados
HOOKS['procesos'] = {
  frag(f) { $('pmap17').querySelectorAll('.proc').forEach(p => { const k = +p.dataset.f; p.classList.toggle('on', k === 7 ? f >= 7 : f >= k); }); }
};

// ---------- interfaz del mapa por escena ----------
const MAP_SCENES = ['ambiente', 'zonas', 'viaje', 'ciclo', 'hoy', 'objetivo'];
function sceneUI(s) {
  const b = document.body.classList;
  const isMap = s.layout === 'mapa';
  b.toggle('veil', s.escena === 'fondo');
  b.toggle('ui-map', isMap);
  b.toggle('ui-tag', isMap || s.layout === 'portada' || s.layout === 'cierre');
  b.toggle('ui-clock', s.escena === 'hoy' || s.escena === 'objetivo');
  b.toggle('ui-rep', s.escena === 'hoy');
  b.toggle('ui-meter', s.escena === 'hoy' || s.escena === 'objetivo');
  b.toggle('ui-obj', s.escena === 'objetivo');
  if (!(s.escena === 'hoy' || s.escena === 'objetivo')) $('toast').classList.remove('on');
}
// reloj, medidor y aviso: animación ilustrativa; solo muestra cifras del caso (< 60 %, 85 %, 4 h, 10:00)
let toastShown = false;
MAP.onFrame = (dt, st) => {
  if (st.scene !== 'hoy' && st.scene !== 'objetivo') return;
  const T = reduced ? 22 : st.sceneT;
  const k = Math.min(1, T / 20);
  const mins = 6 * 60 + Math.round(k * 240);
  $('clk').textContent = pad2(Math.floor(mins / 60)) + ':' + pad2(mins % 60);
  let v;
  if (st.scene === 'hoy') {
    v = lerp(0.8, 0.53, smooth(T / 18));
    $('mfil').style.background = v < 0.6 ? 'var(--red)' : 'var(--amber)';
    $('mval').innerHTML = v < 0.6 ? '<span style="color:var(--red)">&lt; 60 %</span>' : '';
    $('rep').textContent = 'Reporte de ocupación: cada 4 h';
    if (T >= 20 && !toastShown) { toastShown = true; $('toastK').textContent = 'Reporte de las 10:00'; $('toastT').textContent = 'La zona universitaria quedó sin unidades: la necesidad ya pasó.'; $('toast').classList.add('on'); }
    if (T < 1 && toastShown) { toastShown = false; $('toast').classList.remove('on'); }
  } else {
    v = lerp(0.53, 0.87, smooth(T / 18));
    $('mfil').style.background = v >= 0.85 ? 'var(--green)' : 'var(--violet)';
    $('mval').innerHTML = v >= 0.85 ? '<span style="color:var(--green)">≥ 85 %</span>' : '';
    $('rep').textContent = 'Faltantes anticipados por zona y franja';
    $('toast').classList.remove('on');
  }
  $('mfil').style.width = (v * 100).toFixed(1) + '%';
};

// ---------- navegación ----------
const CAMS_SLIDE = {};   // cámaras específicas por diapositiva (opcional)
function applyFrags(s, f) {
  s.el.querySelectorAll('.frag[data-f]').forEach(n => n.classList.toggle('on', f >= +n.dataset.f));
  s.el.querySelectorAll('.flip[data-f]').forEach(n => n.classList.toggle('on', f >= +n.dataset.f));
}
function go(i, f = 0, opts = {}) {
  i = clamp(i, 0, SLIDES.length - 1);
  const s = SLIDES[i];
  f = clamp(f, 0, s.frags);
  const changed = i !== cur || opts.force;
  if (changed) {
    const prevS = SLIDES[cur];
    if (HOOKS[prevS.id] && HOOKS[prevS.id].leave) HOOKS[prevS.id].leave();
    clearLater();
    prevS.el.classList.remove('active');
    cur = i;
    void s.el.offsetWidth;
    s.el.classList.add('active');
    sceneUI(s);
    MAP.set({ scene: s.escena, layout: s.layout, drift: s.escena === 'ambiente', cam: CAMS_SLIDE[s.id] || null, frag: f, force: true });
    if (HOOKS[s.id] && HOOKS[s.id].enter) HOOKS[s.id].enter();
    countUp(s.el);
    if (s.id === 'proceso') setCycle(0);
  }
  frag = f;
  applyFrags(s, f);
  MAP.set({ frag: f });
  if (HOOKS[s.id] && HOOKS[s.id].frag) HOOKS[s.id].frag(f, changed);
  // barra y contador
  segBtns.forEach((b, k) => { if (!b) return; b.classList.toggle('on', k === cur); b.classList.toggle('done', k < cur); });
  const lastMain = MAIN[MAIN.length - 1].num;
  $('count').innerHTML = s.parte === 'a' ? `<b>${s.num}</b> · anexo` : `<b>${pad2(s.num)}</b> / ${pad2(lastMain)}`;
  $('prev').disabled = cur === 0 && frag === 0;
  $('next').disabled = cur === SLIDES.length - 1 && frag === s.frags;
  try { history.replaceState(null, '', '#' + s.num + (frag ? '.' + frag : '')); } catch (e) { }
  renderNotes();
  syncSpeaker();
}
function next() { const s = SLIDES[cur]; if (frag < s.frags) go(cur, frag + 1); else if (cur < SLIDES.length - 1) go(cur + 1, 0); }
function prev() { if (frag > 0) go(cur, frag - 1); else if (cur > 0) go(cur - 1, SLIDES[cur - 1].frags); }
$('next').addEventListener('click', next); $('prev').addEventListener('click', prev);

// ---------- notas y cronómetro ----------
let t0 = performance.now();
function plannedBefore(i) { let a = 0; for (const s of MAIN) { if (s.i >= i) break; a += s.min; } return a * 60; }
function noteFor(s, f) { let n = s.notes[0]; for (const x of s.notes) if (x.f <= f) n = x; return n ? n.html : ''; }
function timerHTML() {
  const s = SLIDES[cur], el = (performance.now() - t0) / 1000;
  const dev = s.parte === 'a' ? null : el - plannedBefore(cur);
  return `<span>Transcurrido<b>${fmtT(el)}</b></span><span>Esta diapositiva<b>${s.parte === 'a' ? '—' : fmtT(s.min * 60)}</b></span>` +
    (dev === null ? '' : `<span class="${dev > 15 ? 'late' : 'ok'}">Desvío<b>${dev >= 0 ? '+' : ''}${fmtT(dev)}</b></span>`) +
    `<span>Plan<b>${fmtT(PLAN_TOTAL * 60)}</b> / ${CFG.DURACION_MIN}:00</span>`;
}
function renderNotes() {
  const s = SLIDES[cur];
  $('notesT').textContent = `${s.num} · ${s.title}${s.frags ? ` · paso ${frag}/${s.frags}` : ''}`;
  $('notesB').innerHTML = noteFor(s, frag);
  $('timer').innerHTML = timerHTML();
}
setInterval(() => { if ($('notes').classList.contains('on')) $('timer').innerHTML = timerHTML(); syncSpeaker(true); }, 500);

// ---------- vista del orador (P): otra ventana sincronizada por postMessage ----------
let spk = null;
function openSpeaker() {
  try { spk = window.open('', 'emove-orador', 'width=1280,height=760'); } catch (e) { spk = null; }
  if (!spk) { alert('El navegador bloqueó la ventana emergente. Permitila para usar la vista del orador.'); return; }
  const css = document.querySelector('style').textContent;
  const sprite = $('sprite').outerHTML;
  const fonts = document.querySelector('link[rel=stylesheet]') ? document.querySelector('link[rel=stylesheet]').outerHTML : '';
  spk.document.open();
  spk.document.write(`<!doctype html><html lang="es-AR"><head><meta charset="utf-8"><title>Vista del orador · E-MOVE</title>${fonts}<style>${css}
html{font-size:10px!important} body{overflow:auto;background:#eceae5;font-size:16px}
.sv{display:grid;grid-template-columns:1.55fr 1fr;grid-template-rows:auto 1fr;gap:16px;padding:16px;height:100vh;box-sizing:border-box}
.box{background:#fff;border-radius:14px;box-shadow:0 6px 20px rgba(22,32,44,.08);overflow:hidden;position:relative}
.lbl{font:600 13px/1.2 'IBM Plex Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:#5a6472;padding:10px 14px}
.frame{position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;background:#f2f1ee}
.frame .slide{visibility:visible!important;width:1920px;height:1080px;transform-origin:0 0;position:absolute;left:0;top:0}
.frame .slide .frag{transition:none}
.side{display:flex;flex-direction:column;gap:16px;min-height:0;grid-row:1 / span 2;grid-column:2}
.notes{flex:1;overflow:auto;padding:4px 18px 18px;font:400 19px/1.45 'Instrument Sans',system-ui,sans-serif;color:#16202c}
.notes .src{color:#0b7a56;font:500 14px 'IBM Plex Mono',monospace}
.tm{display:flex;gap:18px;flex-wrap:wrap;padding:12px 18px;font:500 14px 'IBM Plex Mono',monospace;color:#5a6472}
.tm b{display:block;font:700 30px 'Bricolage Grotesque',system-ui,sans-serif;color:#16202c}
.tm .late b{color:#e5484d} .tm .ok b{color:#0b7a56}
.ctr{display:flex;gap:10px;padding:0 18px 14px}
.ctr button{flex:1;padding:12px;border:0;border-radius:10px;background:#16202c;color:#fff;font:600 16px system-ui;cursor:pointer}
.ttl{font:700 20px 'Bricolage Grotesque',system-ui,sans-serif;padding:0 14px 10px}
</style></head><body>${sprite}
<div class="sv"><div class="box"><div class="lbl" id="cl">Actual</div><div class="frame" id="cur"></div></div>
<div class="side"><div class="box"><div class="lbl">Próxima</div><div class="ttl" id="nt"></div><div class="frame" id="nxt"></div></div>
<div class="box"><div class="tm" id="tm"></div><div class="ctr"><button id="bp">◀ Anterior</button><button id="bn">Siguiente ▶</button></div>
<div style="padding:0 18px 14px;font:500 13px 'IBM Plex Mono',monospace;color:#5a6472">→ / ← avanzan · R reinicia el cronómetro · la presentación sigue esta ventana</div></div></div>
<div class="box" style="grid-column:1;display:flex;flex-direction:column;min-height:0"><div class="lbl">Notas</div><div class="notes" id="nb" style="font-size:22px"></div></div></div>
<script>
const send = m => { try { window.opener && window.opener.postMessage(Object.assign({ emove: 1 }, m), '*'); } catch (e) {} };
document.getElementById('bn').onclick = () => send({ cmd: 'next' });
document.getElementById('bp').onclick = () => send({ cmd: 'prev' });
addEventListener('keydown', e => {
  if (['ArrowRight','ArrowDown','PageDown',' ','Enter'].includes(e.key)) { e.preventDefault(); send({ cmd: 'next' }); }
  else if (['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(e.key)) { e.preventDefault(); send({ cmd: 'prev' }); }
  else if (e.key === 'r' || e.key === 'R') send({ cmd: 'reset' });
});
function fit() { document.querySelectorAll('.frame').forEach(f => { const s = f.querySelector('.slide'); if (s) s.style.transform = 'scale(' + (f.clientWidth / 1920) + ')'; }); }
addEventListener('resize', fit);
addEventListener('message', e => {
  const d = e.data; if (!d || !d.emove) return;
  if (d.cur !== undefined) { document.getElementById('cur').innerHTML = d.cur; document.getElementById('nxt').innerHTML = d.next || ''; document.getElementById('nt').textContent = d.nextTitle || '—'; document.getElementById('cl').textContent = 'Actual · ' + d.title; document.getElementById('nb').innerHTML = d.notes; fit(); }
  if (d.timer) document.getElementById('tm').innerHTML = d.timer;
});
send({ cmd: 'hello' });
<\/script></body></html>`);
  spk.document.close();
  setTimeout(() => syncSpeaker(), 150);
}
function slideSnapshot(s, f) {
  const c = s.el.cloneNode(true);
  c.classList.add('active'); c.querySelectorAll('.nota').forEach(n => n.remove());
  c.querySelectorAll('.rv').forEach(n => { n.style.animation = 'none'; });
  c.querySelectorAll('.frag[data-f], .flip[data-f]').forEach(n => n.classList.toggle('on', f >= +n.dataset.f));
  c.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
  return c.outerHTML;
}
function syncSpeaker(timerOnly) {
  if (!spk || spk.closed) return;
  const s = SLIDES[cur];
  let ni = cur, nf = frag + 1; if (nf > s.frags) { ni = cur + 1; nf = 0; }
  const n = SLIDES[ni];
  const msg = { emove: 1, timer: timerHTML() };
  if (!timerOnly) Object.assign(msg, { cur: slideSnapshot(s, frag), next: n ? slideSnapshot(n, nf) : '', nextTitle: n ? `${n.num} · ${n.title}${nf ? ' · paso ' + nf : ''}` : 'Fin',
    title: `${s.num} · ${s.title}${s.frags ? ' · paso ' + frag + '/' + s.frags : ''}`, notes: noteFor(s, frag) });
  try { spk.postMessage(msg, '*'); } catch (e) { }
}
addEventListener('message', e => {
  const d = e.data; if (!d || !d.emove || !d.cmd) return;
  if (d.cmd === 'next') next(); else if (d.cmd === 'prev') prev(); else if (d.cmd === 'reset') { t0 = performance.now(); renderNotes(); } else if (d.cmd === 'hello') syncSpeaker();
});

// ---------- vista general (O) ----------
function openOverview() {
  const og = $('og'); og.innerHTML = '';
  const W0 = innerWidth, H0 = innerHeight;
  SLIDES.forEach(s => {
    const b = document.createElement('button'); b.className = 'ot' + (s.i === cur ? ' cur' : '');
    b.innerHTML = `<div class="thumb"></div><div class="ol"><b>${s.num}</b><span>${s.title}</span></div>`;
    const th = b.querySelector('.thumb');
    th.innerHTML = slideSnapshot(s, s.frags);
    const c = th.firstElementChild; c.style.width = W0 + 'px'; c.style.height = H0 + 'px'; c.style.position = 'absolute';
    b.addEventListener('click', () => { closeOverview(); go(s.i, 0); });
    og.appendChild(b);
  });
  $('overview').classList.add('on');
  requestAnimationFrame(() => og.querySelectorAll('.thumb').forEach(th => { const c = th.firstElementChild; if (c) c.style.transform = `scale(${th.clientWidth / W0})`; }));
}
function closeOverview() { $('overview').classList.remove('on'); $('og').innerHTML = ''; }

// ---------- teclado y gestos ----------
function toggleFull() {
  const d = document;
  if (!d.fullscreenElement && !d.webkitFullscreenElement) { const el = d.documentElement; (el.requestFullscreen || el.webkitRequestFullscreen || (() => { })).call(el); }
  else (d.exitFullscreen || d.webkitExitFullscreen).call(d);
}
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key;
  if ($('overview').classList.contains('on') && k !== 'Escape' && k !== 'o' && k !== 'O') return;
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Spacebar', 'Enter'].includes(k)) {
    if (k === 'Enter' && e.target.closest && e.target.closest('button')) return;
    e.preventDefault(); next();
  } else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); prev(); }
  else if (k === 'Home') { e.preventDefault(); go(0, 0); }
  else if (k === 'End') { e.preventDefault(); go(MAIN[MAIN.length - 1].i, 0); }
  else if (k === 'h' || k === 'H') { document.body.classList.toggle('nopanel'); MAP.dirty = true; }
  else if (k === 'n' || k === 'N') { $('notes').classList.toggle('on'); renderNotes(); }
  else if (k === 'p' || k === 'P') openSpeaker();
  else if (k === 'o' || k === 'O') { $('overview').classList.contains('on') ? closeOverview() : openOverview(); }
  else if (k === 'f' || k === 'F') toggleFull();
  else if (k === 'r' || k === 'R') { t0 = performance.now(); renderNotes(); }
  else if (k === 'Escape') { $('notes').classList.remove('on'); closeOverview(); }
});
let tStart = null;
addEventListener('touchstart', e => { const t = e.changedTouches[0]; tStart = { x: t.clientX, y: t.clientY, at: performance.now() }; }, { passive: true });
addEventListener('touchend', e => {
  if (!tStart) return;
  const t = e.changedTouches[0], dx = t.clientX - tStart.x, dy = t.clientY - tStart.y;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3 && performance.now() - tStart.at < 800) { dx < 0 ? next() : prev(); }
  tStart = null;
}, { passive: true });

// ---------- hash (#9.2 = diapositiva 9, paso 2) ----------
function fromHash() {
  const m = (location.hash || '').slice(1).match(/^([A-Za-z]?\d+)(?:\.(\d+))?$/);
  if (!m) return null;
  const s = SLIDES.find(x => x.num.toLowerCase() === m[1].toLowerCase());
  return s ? [s.i, m[2] ? +m[2] : 0] : null;
}
addEventListener('hashchange', () => { const h = fromHash(); if (h && (h[0] !== cur || h[1] !== frag)) go(h[0], h[1]); });
addEventListener('resize', () => {
  if (SLIDES[cur].id === 'stakeholders') layoutRadial();
  if (bp6 && SLIDES[cur].id === 'bpmn') HOOKS.bpmn.frag(frag, true);
  if (bp7 && SLIDES[cur].id === 'rompe') HOOKS.rompe.frag(frag, true);
});

// ---------- arranque ----------
MAP.start();
const h0 = fromHash() || [0, 0];
SLIDES[0].el.classList.add('active');
go(h0[0], h0[1], { force: true });
window.__emove = { go, next, prev, SLIDES, MAP, BPMN, get cur() { return cur; }, get frag() { return frag; }, fps: () => MAP.fps() };

})();
