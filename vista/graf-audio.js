// SYSTEMS · gráficas del módulo AUDIO (curvas, polar, planta, DIP, esquema de carga, conector, matriz de red y mapa de cobertura).
// Cada gráfica es una función que recibe sus datos y devuelve HTML/SVG ya escapado; GRAFICAS las registra por tipo. GPL-3.0 · mediaservi.com
import { ESTADOS_CARGA, CONEXIONES } from '../calculos.js';
import { RED_EQ, RED_TX, RED_RX } from '../comun/red-audio.js';
import { idioma } from '../textos.js';
import { T, esc } from './util.js';

export const F = (x, d = 2) => {
  if (typeof x !== 'number' || !isFinite(x)) return '—';
  const en = idioma() === 'en';
  return Number(x)
    .toLocaleString(en ? 'en-GB' : 'es-ES', { maximumFractionDigits: d, useGrouping: !en })
    .replace(/^-(?=0(?:[.,]0+)?$)/, '')
    .replace('-', '−');
};
/* ---------- gráficas (las de la versión clásica, sin cambios) ---------- */
function grafLinea(g) {
  const NAR = typeof matchMedia === 'function' && matchMedia('(max-width: 600px)').matches,
    W = NAR ? 400 : 360,
    H = NAR ? 250 : 290,
    ml = 50,
    mr = 12,
    mt = 24,
    mb = 38,
    /* v0.20 · en el móvil el dibujo es más estrecho, así la letra no baja de unos 10 px, y el rótulo del eje va encima de la gráfica */ xs = g.xs,
    x0 = xs[0],
    x1 = xs[xs.length - 1];
  const todos = g.series.flatMap((s) => s.ys).filter(isFinite);
  let y0 = g.ymin != null ? g.ymin : Math.min(...todos),
    y1 = g.ymax != null ? g.ymax : Math.max(...todos);
  const paso = [0.5, 1, 2, 3, 5, 6, 10, 12, 20, 50].find((p) => (y1 - y0) / p <= 7) || 100;
  y0 = Math.floor(y0 / paso) * paso;
  y1 = Math.ceil(y1 / paso) * paso;
  if (y1 === y0) y1 = y0 + paso;
  const X = (x) => ml + (g.log ? Math.log(x / x0) / Math.log(x1 / x0) : (x - x0) / (x1 - x0)) * (W - ml - mr),
    Y = (y) => mt + (1 - (Math.min(y1, Math.max(y0, y)) - y0) / (y1 - y0)) * (H - mt - mb);
  let h = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T(g.tit))}">`;
  for (let y = y0; y <= y1 + 1e-9; y += paso)
    h += `<line x1="${ml}" x2="${W - mr}" y1="${Y(y)}" y2="${Y(y)}" stroke="rgba(255,255,255,.08)"/><text x="${ml - 6}" y="${Y(y) + 4}" font-size="13" text-anchor="end" style="fill:var(--txt)">${F(y, 1)}</text>`;
  const marcas = [];
  if (g.log) {
    for (let d = Math.pow(10, Math.floor(Math.log10(x0))); d <= x1; d *= 10)
      [1, 2, 5].forEach((m) => {
        if (d * m >= x0 * 0.999 && d * m <= x1 * 1.001) marcas.push(d * m);
      });
  } else if (Number.isInteger(x0) && Number.isInteger(x1) && x1 - x0 >= 5) { const st = Math.max(1, Math.round((x1 - x0) / 5)); for (let m = x0; m <= x1; m += st) marcas.push(m); if (marcas[marcas.length - 1] !== x1 && x1 - marcas[marcas.length - 1] >= st * 0.6) marcas.push(x1); }   /* v3.55 · ejes con números enteros cuando los datos lo son */
  else for (let i = 0; i <= 5; i++) marcas.push(x0 + ((x1 - x0) * i) / 5);
  marcas.forEach((x) => {
    h += `<line x1="${X(x)}" x2="${X(x)}" y1="${mt}" y2="${H - mb}" stroke="rgba(255,255,255,.08)"/><text x="${X(x)}" y="${H - mb + 15}" font-size="13" text-anchor="middle" style="fill:var(--txt)">${x >= 1000 ? F(x / 1000, 1) + 'k' : F(x, 1)}</text>`;
  });
  if (g.marca && g.marca >= x0 && g.marca <= x1)
    h += `<line x1="${X(g.marca)}" x2="${X(g.marca)}" y1="${mt}" y2="${H - mb}" stroke="#9900ff" stroke-width="1.5" stroke-dasharray="4 4"/>`;
  g.series.forEach((s) => {
    h += `<polyline fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round" points="${s.ys.map((y, i) => X(xs[i]).toFixed(1) + ',' + Y(y).toFixed(1)).join(' ')}"/>`;
  });
  h += `<text x="${W - mr}" y="${H - 4}" font-size="13" text-anchor="end" style="fill:var(--txt)">${esc(T(g.xlab || ''))}</text><text x="6" y="${mt - 9}" font-size="13" style="fill:var(--txt)">${esc(T(g.ylab || ''))}</text></svg>`;
  if (g.series.length > 1) h += `<div class="ley">${g.series.map((s) => `<span><i style="background:${s.color}"></i>${esc(T(s.nom))}</span>`).join('')}</div>`;
  return h;
}
function grafPolar(g) {
  const S = 320,
    c = S / 2,
    R = 126,
    min = g.min || -30;
  let h = `<svg viewBox="0 0 ${S} ${S}" role="img" aria-label="${esc(T(g.tit))}">`;
  for (let d = 0; d >= min; d -= 6) {
    const r = (R * (d - min)) / -min;
    if (r > 0)
      h +=
        `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="rgba(255,255,255,${d === 0 ? 0.28 : 0.09})"/>` +
        (d < 0 && d > min ? `<text x="${c + 3}" y="${c - r + 11}" font-size="9" style="fill:var(--txt)">${d}</text>` : '');
  }
  for (let a = 0; a < 360; a += 30) {
    const s = Math.sin((a * Math.PI) / 180),
      k = Math.cos((a * Math.PI) / 180);
    h += `<line x1="${c}" y1="${c}" x2="${c + R * s}" y2="${c - R * k}" stroke="rgba(255,255,255,.08)"/><text x="${c + (R + 15) * s}" y="${c - (R + 15) * k + 4}" font-size="10" text-anchor="middle" style="fill:var(--txt)">${a > 180 ? a - 360 : a}°</text>`;
  }
  g.series.forEach((s) => {
    const p = s.pts.map((d, a) => {
      const r = R * Math.max(0, (Math.min(0, d) - min) / -min),
        t = (a * Math.PI) / 180;
      return (c + r * Math.sin(t)).toFixed(1) + ',' + (c - r * Math.cos(t)).toFixed(1);
    });
    h += `<polygon points="${p.join(' ')}" fill="${s.color}22" stroke="${s.color}" stroke-width="2" stroke-linejoin="round"/>`;
  });
  return h + `<text x="${c}" y="${S - 4}" font-size="10" text-anchor="middle" style="fill:var(--txt)">dB · 0° = ${esc(T('delante'))}</text></svg>`;
}
function grafPlanta(g) {
  const W = 600,
    k = Math.min((W - 20) / g.L, 300 / g.W),
    w = g.L * k,
    hh = g.W * k,
    H = hh + 20,
    ox = (W - w) / 2,
    oy = 10;
  let h = `<svg viewBox="0 0 ${W} ${H.toFixed(0)}" role="img" aria-label="${esc(T(g.tit))}"><rect x="${ox}" y="${oy}" width="${w}" height="${hh}" fill="#17171a" stroke="#74747b" stroke-width="1.5"/><clipPath id="hw-sala"><rect x="${ox}" y="${oy}" width="${w}" height="${hh}"/></clipPath><g clip-path="url(#hw-sala)">`;
  if (g.nx * g.ny <= 600)
    for (let i = 0; i < g.nx; i++)
      for (let j = 0; j < g.ny; j++) {
        const x = ox + ((i + 0.5) * w) / g.nx,
          y = oy + ((j + 0.5) * hh) / g.ny;
        h += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(g.r * k).toFixed(1)}" fill="rgba(0,255,4,.10)" stroke="rgba(0,255,4,.45)"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="#00ff04"/>`;
      }
  return h + `</g><text x="${W / 2}" y="${H - 1}" font-size="11" text-anchor="middle" style="fill:var(--txt)">${F(g.L, 1)} × ${F(g.W, 1)} m</text></svg>`;
}
/* v3.44 · esquema de conexión de los altavoces (serie, paralelo o serie-paralelo) y de la carga que ve el amplificador */
/* v3.45 · matriz de suscripciones: filas = receptores, columnas = emisores; cada casilla es un botón con estado (aria-pressed) */
function grafMatriz(g) {
  const on = new Set(g.m.map((x) => x.join('>'))),
    nt = RED_TX.length,
    nr = RED_RX.length,
    primero = (L, i) => !i || L[i - 1][0] !== L[i][0];
  const rxL = RED_RX.map(([d, n]) => T(RED_EQ[d]) + ' · ' + T(n)),
    txL = RED_TX.map(([d, n]) => T(RED_EQ[d]) + ' · ' + T(n));
  let h = `<div class="dm" role="group" aria-label="${esc(T(g.tit))}" style="--nt:${nt};--nr:${nr}">`;
  RED_TX.forEach(([d], i) => {
    if (!primero(RED_TX, i)) return;
    let n = 1;
    while (RED_TX[i + n] && RED_TX[i + n][0] === d) n++;
    h += `<div class="dm-h dm-eq${n > 1 ? '' : ' uno'}" style="grid-column:${i + 2}/span ${n};grid-row:1" title="${esc(T(RED_EQ[d]))}">${esc(T(RED_EQ[d]))}</div>`;
  });
  RED_TX.forEach(([, nom], i) => {
    h += `<div class="dm-h dm-tx" style="grid-column:${i + 2};grid-row:2"><span>${esc(T(nom))}</span></div>`;
  });
  RED_RX.forEach(([dr, nom], r) => {
    const pr = primero(RED_RX, r),
      cl = pr ? ' dm-1' : '';
    h += `<div class="dm-h dm-rx${cl}" style="grid-row:${r + 3};grid-column:1">${pr ? `<small>${esc(T(RED_EQ[dr]))}</small>` : ''}<span>${esc(T(nom))}</span></div>`;
    RED_TX.forEach(([dt, tn], t) => {
      const st = `style="grid-row:${r + 3};grid-column:${t + 2}"`;
      if (dr === dt) h += `<div class="dm-c no${cl}" ${st} aria-hidden="true"></div>`;
      else {
        const a = on.has(r + '>' + t);
        h += `<button type="button" class="dm-c${a ? ' on' : ''}${cl}" ${st} data-acc="dm:${r}:${t}" aria-pressed="${a}" aria-label="${esc(rxL[r] + ' ← ' + txL[t])}">${a ? '●' : ''}</button>`;
      }
    });
  });
  return h + '</div>';
}
function grafCircuito(g) {
  const col = { P: 'var(--rojo)', L: 'var(--ambar)', I: 'var(--verde-txt)', H: 'var(--verde-txt)' }[g.est] || 'var(--verde-txt)',
    MAXD = 5,
    W = 380,
    TOP = 46,
    BOT = 204,
    X0 = 134;
  const sp = (x, y, z, lado) =>
    `<g><rect x="${x - 13}" y="${y - 17}" width="26" height="34" rx="5" fill="var(--blk)" stroke="${col}" stroke-width="2"/><circle cx="${x}" cy="${y + 4}" r="7" fill="none" stroke="${col}" stroke-width="2"/><circle cx="${x}" cy="${y - 8}" r="2.5" fill="${col}"/><text x="${lado ? x + 18 : x}" y="${lado ? y + 4 : y + 33}" font-size="15" font-weight="700" text-anchor="${lado ? 'start' : 'middle'}" style="fill:var(--txt);paint-order:stroke;stroke:var(--blk);stroke-width:4px">${esc(String(z))} Ω</text></g>`;
  const ln = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--tenue)" stroke-width="2.5" stroke-linecap="round"/>`;
  const n = Math.max(1, Math.round(g.n)),
    z = g.z;
  let h = '',
    mx = W,
    mas = '';
  const amp = `<rect x="8" y="84" width="90" height="82" rx="9" fill="var(--blk)" stroke="${col}" stroke-width="2.5"/><text x="52" y="112" font-size="18" font-weight="800" text-anchor="middle" style="fill:var(--txt)">${esc(T('AMPLI'))}</text><text x="52" y="136" font-size="17" font-weight="800" text-anchor="middle" style="fill:${col}">${esc(F(g.zt, 2))} Ω</text><text x="52" y="157" font-size="14" font-weight="800" text-anchor="middle" style="fill:${col}">${g.est === 'P' ? '▲ ' : g.est === 'L' ? '! ' : '✓ '}${esc(T(ESTADOS_CARGA[g.est] || ''))}</text><text x="104" y="100" font-size="16" font-weight="800" style="fill:var(--txt)">+</text><text x="104" y="154" font-size="16" font-weight="800" style="fill:var(--txt)">−</text>`;
  h += ln(98, 106, 118, 106) + ln(118, 106, 118, TOP) + ln(118, TOP, X0, TOP) + ln(98, 144, 118, 144) + ln(118, 144, 118, BOT) + ln(118, BOT, X0, BOT);
  if (g.con === 's') {
    const k = Math.min(n, MAXD),
      dx = (W - X0 - 40) / k,
      xe = X0 + dx * k;
    mx = Math.ceil(xe + 22);
    h += ln(X0, TOP, xe, TOP) + ln(xe, TOP, xe, BOT) + ln(X0, BOT, xe, BOT);
    for (let i = 0; i < k; i++) h += sp(X0 + dx * (i + 0.5), TOP, z, 0).replace(`y="${TOP + 33}"`, `y="${TOP + 41}"`);
    if (n > k) mas = `+${n - k}`;
  } else if (g.con === 'sp') {
    const nr = Math.min(Math.floor(n / 2), 4),
      ramas = Array.from({ length: nr }, () => 2);
    if (n % 2 && nr < 4) ramas.push(1);
    const k = Math.min(ramas.length, 4),
      dx = (W - X0 - 40) / k,
      xe = X0 + dx * (k - 0.5);
    mx = Math.ceil(xe + 50);
    h += ln(X0, TOP, xe, TOP) + ln(X0, BOT, xe, BOT);
    for (let i = 0; i < k; i++) {
      const x = X0 + dx * (i + 0.5),
        m = ramas[i],
        ys = m === 2 ? [(TOP + BOT) / 2 - 36, (TOP + BOT) / 2 + 40] : [(TOP + BOT) / 2];
      h += ln(x, TOP, x, BOT) + ys.map((y) => sp(x, y, z, 0)).join('');
    }
    if (Math.floor(n / 2) + (n % 2) > ramas.length) mas = `+${Math.floor(n / 2) + (n % 2) - ramas.length}`;
  } else {
    const k = Math.min(n, 4),
      dx = (W - X0 - 40) / k,
      xe = X0 + dx * (k - 0.5);
    mx = Math.ceil(xe + 40);
    h += ln(X0, TOP, xe, TOP) + ln(X0, BOT, xe, BOT);
    for (let i = 0; i < k; i++) {
      const x = X0 + dx * (i + 0.5);
      h += ln(x, TOP, x, (TOP + BOT) / 2 - 17) + ln(x, (TOP + BOT) / 2 + 36, x, BOT) + sp(x, (TOP + BOT) / 2, z, 0);
    }
    if (n > k) mas = `+${n - k}`;
  }
  if (mas) mx = W;
  if (mas) h += `<text x="${W - 16}" y="${(TOP + BOT) / 2 + 4}" font-size="17" font-weight="800" text-anchor="end" style="fill:var(--tenue)">${mas}</text>`;
  return `<svg viewBox="0 0 ${Math.min(W, Math.max(mx, 250))} 236" role="img" aria-label="${esc(T(g.tit) + ': ' + n + ' × ' + z + ' Ω · ' + T(CONEXIONES[g.con] || '') + ' = ' + F(g.zt, 2) + ' Ω · ' + T(ESTADOS_CARGA[g.est] || ''))}">` + h + amp + `</svg>`;
}
/* v3.53 · esquema de una línea de 70/100 V: amplificador, línea y un bloque por tipo de altavoz (cantidad, toma del transformador y suma) */
function grafLinea100(g) {
  const col = 'var(--verde-txt)', ln = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--tenue)" stroke-width="2.5" stroke-linecap="round"/>`;
  const L = (g.tipos || []).filter((t) => t.n > 0).slice(0, 3), k = L.length, cx = (i) => 150 + i * 90, xe = k ? cx(k - 1) : 120;
  let h = `<svg viewBox="0 66 ${k >= 3 ? 380 : 300} 156" role="img" aria-label="${esc(T(g.tit) + ': ' + g.u + ' V · ' + L.map((t) => t.n + ' × ' + F(t.w, 1) + ' W').join(' + ') + ' = ' + F(g.tot, 0) + ' W')}">`;
  h += ln(98, 106, xe, 106);
  h += `<text x="${k > 1 ? (cx(0) + cx(1)) / 2 : 214}" y="94" font-size="17" font-weight="800" text-anchor="middle" style="fill:var(--txt)">${esc(String(g.u))} V</text>`;
  L.forEach((t, i) => {
    const x = cx(i);
    h += ln(x, 106, x, 130) + `<circle cx="${x}" cy="106" r="3.5" fill="var(--tenue)"/><rect x="${x - 38}" y="130" width="76" height="86" rx="7" fill="var(--blk)" stroke="${col}" stroke-width="2"/>`
      + `<text x="${x}" y="156" font-size="20" font-weight="800" text-anchor="middle" style="fill:var(--txt)">${esc(String(t.n))} ×</text>`
      + `<text x="${x}" y="180" font-size="18" font-weight="800" text-anchor="middle" style="fill:${col}">${esc(F(t.w, 1))} W</text>`
      + `<text x="${x}" y="203" font-size="15" font-weight="700" text-anchor="middle" style="fill:var(--txt)">= ${esc(F(t.n * t.w, 0))} W</text>`;
  });
  h += `<rect x="8" y="76" width="90" height="82" rx="9" fill="var(--blk)" stroke="${col}" stroke-width="2.5"/><text x="52" y="102" font-size="18" font-weight="800" text-anchor="middle" style="fill:var(--txt)">${esc(T('AMPLI'))}</text>`
    + `<text x="52" y="127" font-size="17" font-weight="800" text-anchor="middle" style="fill:${col}">${esc(g.eta ? F(g.eta, 0) + ' W' : '—')}</text><text x="52" y="148" font-size="15" font-weight="700" text-anchor="middle" style="fill:var(--txt)">Σ ${esc(F(g.tot, 0))} W</text>`;
  return h + '</svg>';
}
function grafDip(g) {
  let h = `<svg viewBox="0 0 400 110" role="img" aria-label="${esc(T(g.tit))}"><rect x="8" y="8" width="384" height="94" rx="8" fill="#1b2a6b" stroke="#000"/><text x="20" y="26" font-size="11" style="fill:#fff">ON</text>`;
  g.bits.forEach((b, i) => {
    const x = 28 + i * 40;
    h += `<rect x="${x}" y="32" width="24" height="44" rx="3" fill="#0c1233" stroke="#000"/><rect x="${x + 3}" y="${b ? 35 : 55}" width="18" height="18" rx="2" fill="${b ? '#00ff04' : '#e8e8ec'}"/><text x="${x + 12}" y="92" font-size="11" text-anchor="middle" style="fill:#fff">${1 << i}</text>`;
  });
  return h + `</svg>`;
}
function grafConector(g) {
  if (['trs', 'ts', 'mini'].includes(g.con)) {
    const n = g.con === 'ts' ? 2 : 3,
      et = n === 3 ? ['Punta', 'Anillo', 'Cuerpo'] : ['Punta', 'Cuerpo'];
    let h = `<svg viewBox="0 0 600 150" role="img" aria-label="${esc(T(g.tit))}"><rect x="330" y="35" width="250" height="70" rx="10" fill="#2d2d31" stroke="#000"/><rect x="${n === 3 ? 150 : 110}" y="52" width="${n === 3 ? 180 : 220}" height="36" fill="#c9c9ce" stroke="#000"/>`;
    if (n === 3) h += `<rect x="96" y="52" width="46" height="36" fill="#c9c9ce" stroke="#000"/><rect x="142" y="52" width="8" height="36" fill="#111"/>`;
    h += `<path d="M${n === 3 ? 88 : 102} 52h-44l-22 10v16l22 10h44z" fill="#c9c9ce" stroke="#000"/><rect x="${n === 3 ? 88 : 102}" y="52" width="8" height="36" fill="#111"/>`;
    const xs = n === 3 ? [50, 119, 240] : [56, 220];
    et.forEach((e, i) => {
      h += `<line x1="${xs[i]}" y1="92" x2="${xs[i]}" y2="118" stroke="#00ff04"/><text x="${xs[i]}" y="134" font-size="13" text-anchor="middle" style="fill:#f2f2f3">${esc(T(e))}</text>`;
    });
    return h + `</svg>`;
  }
  if (g.con === 'rj45') {
    const col = ['#ff9a2e', '#ff9a2e', '#2fd23a', '#2a7cff', '#2a7cff', '#2fd23a', '#9a6a3c', '#9a6a3c'];
    let h = `<svg viewBox="0 0 600 150" role="img" aria-label="${esc(T(g.tit))}"><rect x="130" y="14" width="340" height="104" rx="8" fill="#2d2d31" stroke="#000"/>`;
    col.forEach((c, i) => {
      const x = 150 + i * 38,
        raya = i % 2 === 0;
      h += `<rect x="${x}" y="28" width="26" height="62" rx="3" fill="${raya ? '#f2f2f3' : c}" stroke="#000"/>${raya ? `<rect x="${x + 9}" y="28" width="8" height="62" fill="${c}"/>` : ''}<text x="${x + 13}" y="108" font-size="12" text-anchor="middle" style="fill:#f2f2f3">${i + 1}</text>`;
    });
    return (
      h +
      `<text x="300" y="140" font-size="11.5" text-anchor="middle" style="fill:var(--txt)">${esc(T('Pestaña hacia abajo y contactos hacia ti: el 1, a la izquierda'))}</text></svg>`
    );
  }
  return '';
}
// mapa de cobertura: suma coherente de las fuentes con caída 1/r; 0 dB = las fuentes en fase a 10 m
const PALETA = [
  [11, 16, 48],
  [18, 68, 196],
  [0, 180, 255],
  [0, 255, 4],
  [255, 225, 0],
  [255, 77, 94],
];
export function pintarMapa(cv, g) {
  const n = 110,
    ctx = cv.getContext('2d'),
    img = ctx.createImageData(n, n),
    k = (2 * Math.PI * g.f) / g.c,
    w = 2 * Math.PI * g.f,
    ref = g.fuentes.length / 10,
    cx = g.fuentes.reduce((a, q) => a + q.x, 0) / g.fuentes.length,
    cy = g.fuentes.reduce((a, q) => a + q.y, 0) / g.fuentes.length;
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const x = cx + ((i + 0.5 - n / 2) * g.lado) / n,
        y = cy - ((j + 0.5 - n / 2) * g.lado) / n;
      let re = 0,
        im = 0;
      for (const q of g.fuentes) {
        const r = Math.max(0.5, Math.hypot(x - q.x, y - q.y)),
          ph = -k * r - w * q.tau;
        re += (q.pol * Math.cos(ph)) / r;
        im += (q.pol * Math.sin(ph)) / r;
      }
      const d = 20 * Math.log10(Math.max(1e-9, Math.hypot(re, im) / ref)),
        t = Math.min(1, Math.max(0, (d + 30) / 36)) * (PALETA.length - 1),
        a = Math.floor(Math.min(PALETA.length - 2, t)),
        fr = t - a,
        o = (j * n + i) * 4;
      for (let c = 0; c < 3; c++) img.data[o + c] = PALETA[a][c] + (PALETA[a + 1][c] - PALETA[a][c]) * fr;
      img.data[o + 3] = 255;
    }
  const tmp = document.createElement('canvas');
  tmp.width = tmp.height = n;
  tmp.getContext('2d').putImageData(img, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(tmp, 0, 0, cv.width, cv.height);
  const s = cv.width / g.lado;
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = '#000';
  g.fuentes.forEach((q) => {
    ctx.beginPath();
    ctx.arc(cv.width / 2 + (q.x - cx) * s, cv.height / 2 - (q.y - cy) * s, 4, 0, 7);
    ctx.fill();
    ctx.stroke();
  });
  ctx.font = '700 15px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fff';
  ctx.shadowColor = '#000';
  ctx.shadowBlur = 4;
  ctx.fillText('▲ ' + T('público'), cv.width / 2, 22);
  ctx.shadowBlur = 0;
}

/* registro de gráficas por tipo: fn = dibujo, corto = rótulo de la pestaña, sinCab = sin título propio dentro del bloque */
export const GRAFICAS = {
  linea: { fn: grafLinea, corto: 'Curva' },
  polar: { fn: grafPolar, corto: 'Polar' },
  planta: { fn: grafPlanta, corto: 'Planta' },
  dip: { fn: grafDip, corto: 'DIP' },
  circuito: { fn: grafCircuito, corto: 'Esquema' },
  linea100: { fn: grafLinea100, corto: 'Esquema' },
  conector: { fn: grafConector, corto: 'Conector' },
  matriz: { fn: grafMatriz, corto: 'Matriz', sinCab: true },
  mapa: { corto: 'Mapa' },
  color: { corto: 'Color' },
};
