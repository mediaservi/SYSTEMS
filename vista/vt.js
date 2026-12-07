// SYSTEMS · vistas técnicas (v2.3): las mismas piezas que screens/vistas.js de SCREENS (v11.49) para que los planos de las dos apps
// se vean iguales: fondo oscuro, cotas con topes, escala en metros, la silueta oficial de 1,75 m y los mismos colores. GPL-3.0 · mediaservi.com
import { T, N, esc, textos } from './util.js';
import { figuraSVG } from './figura.js';
textos({ 'Planta': ['Plan', 'Planta'], 'Lateral': ['Side', 'Lateral'], 'Frontal': ['Front', 'Frontal'], 'Vistas técnicas': ['Technical views', 'Vistes tècniques'] });

export const COL = { linea: '#6a6a75', suelo: '#9a9aa6', pared: '#e9e9ec', imagen: 'rgba(255,214,0,.38)', imagenB: '#ffd600', haz: 'rgba(255,214,0,.13)', rango: 'rgba(0,180,255,.16)',
  rangoB: '#00b4ff', fuera: 'rgba(255,0,170,.30)', proy: '#b566ff', lente: '#00ff04', cota: '#c9c9ce', persona: '#8d8d96', equipo: '#2b2b31', mic: '#00ff04', retardo: '#ffb000' };
export const fmt = (v, d = 2) => N(Number(v || 0), d);
/* metros → píxeles dentro de un recuadro con márgenes para las cotas (igual que SCREENS) */
export function escala(W, H, m, xMin, xMax, yMin, yMax) {
  const k = Math.min((W - m.l - m.r) / Math.max(0.1, xMax - xMin), (H - m.t - m.b) / Math.max(0.1, yMax - yMin));
  const ox = m.l + ((W - m.l - m.r) - (xMax - xMin) * k) / 2, oy = H - m.b - ((H - m.t - m.b) - (yMax - yMin) * k) / 2;
  return { k, X: (x) => ox + (x - xMin) * k, Y: (y) => oy - (y - yMin) * k };
}
/* cota: línea con topes y el valor centrado */
/* v3.31 · z (opcional, 1 = como siempre): la letra ha crecido z veces y el texto se separa de la línea en proporción */
export function cota(x1, y1, x2, y2, txt, lado = -1, z = 1) {
  const hor = Math.abs(y2 - y1) < Math.abs(x2 - x1), mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const tope = (x, y) => hor ? `<line x1="${x}" y1="${y - 5}" x2="${x}" y2="${y + 5}"/>` : `<line x1="${x - 5}" y1="${y}" x2="${x + 5}" y2="${y}"/>`;
  const tx = hor ? `<text x="${mx}" y="${my + (lado < 0 ? -6 : 16) * z}" text-anchor="middle">${esc(txt)}</text>` : `<text x="${mx + (lado < 0 ? -8 : 8) * z}" y="${my + 5 * z}" text-anchor="${lado < 0 ? 'end' : 'start'}">${esc(txt)}</text>`;
  return `<g class="vt-cota"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>${tope(x1, y1)}${tope(x2, y2)}${tx}</g>`;
}
/* la silueta oficial de 1,75 m, con los pies en el suelo */
export const persona = (X, Y, x, k, op = 0.8) => figuraSVG(X(x), Y(0), k, `class="vt-persona" fill="${COL.persona}" fill-opacity="${op}" stroke="none"`);
export const suelo = (X, Y, x1, x2) => `<line x1="${X(x1)}" y1="${Y(0)}" x2="${X(x2)}" y2="${Y(0)}" stroke="${COL.suelo}" stroke-width="2"/>`;
export const techo = (X, Y, x1, x2, h) => `<line x1="${X(x1)}" y1="${Y(h)}" x2="${X(x2)}" y2="${Y(h)}" stroke="${COL.linea}" stroke-dasharray="6 5"/>`;
export const etiqueta = (x, y, t, a = 'middle', cls = '') => `<text x="${x}" y="${y}" text-anchor="${a}"${cls ? ` class="${cls}"` : ''}>${esc(t)}</text>`;
/* el lienzo: fondo oscuro de SCREENS y la unidad arriba a la derecha */
/* v3.31 · f (opcional): letra mínima en unidades del dibujo para que ningún texto baje de 11 px en pantalla (sin f, como siempre) */
export const lienzo = (W, H, g, lab, f = 0) => `<svg class="vt-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T(lab))}" preserveAspectRatio="xMidYMid meet"${f ? ` style="--vtm:${f.toFixed(1)}px"` : ''}><rect x="0" y="0" width="${W}" height="${H}" class="vt-fondo"/>${g}<text x="${W - 10}" y="${f ? Math.round(Math.max(20, Math.max(15, f) + 4)) : 20}" text-anchor="end" class="vt-uni">(m)</text></svg>`;
/* v3.31 · dibujos a la medida de su caja (opcional; hoy solo FRONTAL y LATERAL de DISPLAYS): el módulo pasa fn(med), que dibuja con
   med = { w, h } (píxeles reales del dibujo) o null (la primera vez, o en el PDF); al medir la caja se vuelve a dibujar a su forma exacta */
export const VT_MIN = 11.5;
const MEDVT = {}, DIBS = new Map(); let nDib = 0;
export function aMedida(clave, o, fn) {
  if (!o || !('vertical' in o)) return fn(null);   /* el PDF (sin caja): el dibujo de siempre */
  const id = 'vt' + (++nDib), k = clave + (o.vertical ? ':v' : ':h'), med = MEDVT[k] || null; DIBS.set(id, { k, fn }); if (DIBS.size > 12) DIBS.delete(DIBS.keys().next().value);
  return marca(fn(med), id, med);
}
const marca = (svg, id, med) => svg.replace('<svg class="vt-svg"', `<svg class="vt-svg" data-vtd="${id}" data-med="${med ? med.w + 'x' + med.h : ''}"`);
/* el lienzo que pide la caja: si con el de siempre (VW × VH) la letra no baja de 11 px, el de siempre; si no, la forma de la caja
   (mismo alto, el ancho que dé) y una letra mínima f; z = cuánto crece la letra normal (19), para separar de las líneas lo que crece */
export function medidaVT(med, VW, VH) {
  if (!med || !med.w || !med.h) return { VW, VH, f: 0, z: 1 };
  if (15 * Math.min(med.w / VW, med.h / VH) >= VT_MIN) return { VW, VH, f: 0, z: 1 };
  const W2 = Math.max(360, Math.round(VH * med.w / med.h)), f = VT_MIN / Math.min(med.w / W2, med.h / VH);
  return { VW: W2, VH, f, z: Math.max(1, f / 19) };
}
function ajustaVT() {
  document.querySelectorAll('svg.vt-svg[data-vtd]').forEach((s) => {
    const d = DIBS.get(s.dataset.vtd), R = s.getBoundingClientRect(); if (!d || !R.width || !R.height) return;
    const med = { w: Math.round(R.width), h: Math.round(R.height) }; if (s.dataset.med === med.w + 'x' + med.h) return;
    MEDVT[d.k] = med; const t = document.createElementNS('http://www.w3.org/1999/xhtml', 'div'); t.innerHTML = marca(d.fn(med), s.dataset.vtd, med); if (t.firstElementChild) s.replaceWith(t.firstElementChild);
  });
}
let AJVT = 0; const ajVT = () => { cancelAnimationFrame(AJVT); AJVT = requestAnimationFrame(() => { ajustaVT(); AJVT = requestAnimationFrame(ajustaVT); }); };
if (typeof document !== 'undefined') {
  new MutationObserver((ms) => { if (ms.some((m) => [...m.addedNodes].some((n) => n.nodeType === 1 && (n.matches('svg.vt-svg[data-vtd]') || n.querySelector('svg.vt-svg[data-vtd]'))))) ajVT(); }).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('resize', ajVT);
}
/* los botones de vista en la cabecera del bloque (PLANTA · LATERAL · FRONTAL) */
export const pestanas = (L, act) => L.length > 1 ? `<span class="vistas" role="group" aria-label="${esc(T('Vistas técnicas'))}">${L.map((k) => `<button type="button" data-acc="vt:${k}" aria-pressed="${k === act}">${esc(T({ planta: 'Planta', lateral: 'Lateral', frontal: 'Frontal', '3d': '3D', escala: 'A escala' }[k] || k))}</button>`).join('')}</span>` : '';
/* v2.5 · el lienzo de la simulación 3D (lo monta casa.js con vista/sim3d.js) */
export const lienzo3D = () => `<div class="sim3d-caja"><canvas data-sim3d aria-label="${esc(T('Simulación 3D'))}"></canvas><p class="sim3d-ayuda">${esc(T('Arrastra para girar · rueda o + − para acercar · 0 para volver'))}</p></div>`;
textos({ 'Simulación 3D': ['3D simulation', 'Simulació 3D'], 'Arrastra para girar · rueda o + − para acercar · 0 para volver': ['Drag to orbit · wheel or + − to zoom · 0 to reset', 'Arrossega per girar · roda o + − per apropar · 0 per tornar'], 'La simulación 3D no está disponible en este navegador.': ['3D simulation is not available in this browser.', 'La simulació 3D no està disponible en aquest navegador.'] });
export const vistaDe = (L, v) => (L.includes(v) ? v : L[0]);
