// SYSTEMS · matriz de audio en red (suscripciones tipo Dante): equipos genéricos, estado y reglas. GPL-3.0 · mediaservi.com
// Cada receptor escucha a un solo emisor; un emisor puede llegar a muchos receptores; un equipo no se escucha a sí mismo.
export const RED_EQ = ['Reproductor de vídeo', 'Micrófono de sala', 'Procesador DSP', 'Grabador', 'Amplificador A', 'Amplificador B'];
export const RED_TX = [[0, 'Vídeo L'], [0, 'Vídeo R'], [1, 'Micro sala'], [2, 'Sala A L'], [2, 'Sala A R'], [2, 'Sala B'], [2, 'Mezcla grab.']];
export const RED_RX = [[2, 'Entrada 1'], [2, 'Entrada 2'], [2, 'Entrada 3'], [2, 'Entrada 4'], [3, 'Grabación L'], [3, 'Grabación R'], [4, 'Altavoz izq.'], [4, 'Altavoz der.'], [5, 'Altavoz']];
const RED_ESC = { l: [], v: [[6, 0], [7, 1]], s: [[0, 0], [1, 1], [2, 2], [6, 3], [7, 4]], d: [[0, 0], [1, 1], [2, 2], [6, 3], [7, 4], [8, 5]], g: [[0, 0], [1, 1], [2, 2], [6, 3], [7, 4], [8, 5], [4, 6], [5, 6]] };
const valido = (x) => typeof x === 'string' && /^(0|[1-9]\d?)>(0|[1-9]\d?)$/.test(x) && (([r, t]) => r < RED_RX.length && t < RED_TX.length && RED_RX[r][0] !== RED_TX[t][0])(x.split('>').map(Number));
/* limpia una lista de «rx>tx»: solo válidas y un emisor por receptor */
const limpia = (L) => { const vistos = new Set(); return L.filter((x) => valido(x) && !vistos.has(x.split('>')[0]) && vistos.add(x.split('>')[0])); };
/* lista vigente (función pura): la guardada si es válida y del escenario actual; si no, el preajuste del escenario */
export function matrizDe(v) {
  if (Array.isArray(v.m) && (v.mEsc === undefined || v.mEsc === v.esc)) return limpia(v.m);
  return limpia((Object.hasOwn(RED_ESC, v.esc) ? RED_ESC[v.esc] : []).map(([r, t]) => r + '>' + t));
}
/* guarda en v la lista vigente (lo llama la vista al leer los valores, no el cálculo) */
export function normaliza(v) { v.m = matrizDe(v); v.mEsc = v.esc; }
/* acción «dm:r:t»: suscribe o quita una casilla; true si la acción era de la matriz */
export function accionMatriz(a, v) {
  if (!a.startsWith('dm:')) return false;
  const [r, t] = a.slice(3).split(':').map(Number); normaliza(v);
  if (RED_RX[r] && RED_TX[t] && RED_RX[r][0] !== RED_TX[t][0]) { const k = r + '>' + t; v.m = v.m.includes(k) ? v.m.filter((x) => x !== k) : v.m.filter((x) => x.split('>')[0] !== String(r)).concat(k); }
  return true;
}
/* validadores de las claves extra del estado (enlaces compartidos y estado guardado); undefined = se descarta */
export const REDEXTRA = {
  m: (y) => (Array.isArray(y) && y.length <= 64 && y.every((z) => typeof z === 'string' && z.length <= 6) ? limpia(y) : undefined),
  mEsc: (y) => (typeof y === 'string' && y.length < 3 ? y : undefined),
};
