// SYSTEMS · enlace para compartir un cálculo (v3.33): el estado del módulo viaja en la dirección (?mod=…&s=…), sin cuenta ni servidor.
// Al abrirlo, cada valor se valida con el rango y la lista de opciones del propio módulo (su «estado»); lo que no vale se descarta
// y el resto parte de los valores de fábrica. GPL-3.0 · mediaservi.com
const MAX = 6000;   // largo máximo del parámetro s que se acepta

const b64 = (txt) => { const by = new TextEncoder().encode(txt); let s = ''; by.forEach((c) => { s += String.fromCharCode(c); }); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const deB64 = (s) => { const t = atob(String(s).replace(/-/g, '+').replace(/_/g, '/')); return new TextDecoder().decode(Uint8Array.from(t, (c) => c.charCodeAt(0))); };
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* lo que se comparte: solo lo que difiere de los valores de fábrica (o lo que el módulo decida) */
export function estadoCompartido(m) {
  const E = m.estado, x = m.foto ? m.foto() : null; if (!E || !x) return null;
  if (E.reduce) return E.reduce(x);
  const o = {}; Object.keys(x).forEach((k) => { if (!E.DEF || !igual(x[k], E.DEF[k])) o[k] = x[k]; }); return o;
}
export function enlaceDe(m, base) {
  const o = estadoCompartido(m); const u = new URL(base);
  u.search = ''; u.hash = ''; u.searchParams.set('mod', m.id);
  if (o && Object.keys(o).length) u.searchParams.set('s', b64(JSON.stringify(o)));
  return u.href;
}

/* un valor de la dirección, validado con el rango y la lista del módulo; undefined = se descarta */
function valor(E, k, v) {
  const N = E.NUMS || {}, O = E.OPS || {}, B = E.BOOL || [], X = E.TXT || {}, P = E.PARES || {}, D = E.DEF || {};
  if (N[k]) { const n = typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? +v : NaN; if (!isFinite(n) || n < N[k][0] || n > N[k][1]) return undefined;
    const d = N[k][2] != null ? N[k][2] : (Number.isInteger(D[k]) ? 0 : 2); return +n.toFixed(d); }
  if (O[k]) { const hit = O[k].find((o) => String(o) === String(v)); return hit === undefined || (typeof v !== 'string' && typeof v !== 'number') ? undefined : hit; }
  if (B.includes(k)) return typeof v === 'boolean' ? v : v === 'true' ? true : v === 'false' ? false : undefined;
  if (X[k]) return typeof v === 'string' && X[k].test(v) ? v : undefined;
  if (P[k]) { const [a, b, max] = P[k]; if (!Array.isArray(v) || !v.length || v.length > max) return undefined;
    const ok = v.every((p) => Array.isArray(p) && p.length === 2 && [a, b].every((c, i) => { const n = +p[i]; return Number.isInteger(n) && n >= N[c][0] && n <= N[c][1]; }));
    return ok ? v.map((p) => [+p[0], +p[1]]) : undefined; }
  return undefined;
}
/* v3.48 · el estado guardado en el navegador pasa por las mismas reglas que un enlace: lo que no vale vuelve al valor de fábrica.
   Las claves sin regla se conservan solo si son del mismo tipo simple que su valor de fábrica. Devuelve el estado limpio o null si el módulo no se puede comprobar. */
export function saneaEstado(m, x) {
  const E = m && m.estado; if (!E || !E.DEF || E.valida || !x || typeof x !== 'object' || Array.isArray(x)) return null;
  const N = E.NUMS || {}, O = E.OPS || {}, B = E.BOOL || [], X = E.TXT || {}, P = E.PARES || {}, o = JSON.parse(JSON.stringify(E.DEF));
  const claves = new Set([...Object.keys(o), ...Object.keys(N), ...Object.keys(O), ...B, ...Object.keys(X), ...Object.keys(P)]);
  claves.forEach((k) => {
    if (!Object.prototype.hasOwnProperty.call(x, k)) return;
    if (N[k] || O[k] || B.includes(k) || X[k] || P[k]) { const v = valor(E, k, x[k]); if (v !== undefined) o[k] = v; }
    else if (Object.prototype.hasOwnProperty.call(o, k) && typeof x[k] === typeof o[k] && (typeof o[k] !== 'number' || isFinite(x[k])) && (typeof o[k] !== 'string' || x[k].length <= 300) && (typeof o[k] !== 'object' || (x[k] !== null && Array.isArray(x[k]) === Array.isArray(o[k]) && JSON.stringify(x[k]).length <= 6000))) o[k] = x[k];
  });
  return o;
}
/* lee el parámetro s; devuelve { estado, descartados } o null si no se puede leer */
export function leeEnlace(m, s) {
  const E = m && m.estado; if (!E || !s || String(s).length > MAX || !/^[\w-]+$/.test(s)) return null;
  let x; try { x = JSON.parse(deB64(s)); } catch (e) { return null; }
  if (!x || typeof x !== 'object' || Array.isArray(x)) return null;
  if (E.valida) { const r = E.valida(x); return r ? { estado: r.estado, descartados: r.descartados || 0 } : null; }
  const o = JSON.parse(JSON.stringify(E.DEF || {})); let fuera = 0;
  Object.keys(x).forEach((k) => { if (k === '__proto__' || k === 'constructor' || k === 'prototype') { fuera++; return; } const v = valor(E, k, x[k]); if (v === undefined) fuera++; else o[k] = v; });
  return { estado: o, descartados: fuera };
}
