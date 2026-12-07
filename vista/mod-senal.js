// SYSTEMS · módulo SEÑAL Y CONECTIVIDAD: fuentes → selector, distribuidor o matriz → destinos, con el cable o extensor de cada tramo
// (reglas de conocimiento/systems-conectividad-reglas.md). Pregunta siempre si las salidas son iguales (espejo) o independientes.
// Solo con equipos de las listas del servidor. GPL-3.0 · mediaservi.com
import { traduceDes } from './fichaprod.js';
import { T, N, esc, textos, lee, guarda, togs, num, etq, lang } from './util.js';
import { equipos, P } from './listas.js';
import { tramo, conmutador, RES, gbpsFormato, capTramo } from './conectividad.js';
textos({ 'Hasta los destinos': ['To the destinations', 'Fins als destins'],
  'SEÑAL': ['SIGNAL', 'SENYAL'], 'Con USB': ['With USB', 'Amb USB'], '4K60': ['4K60', '4K60'], '8K': ['8K', '8K'], 'Señal y conectividad': ['Signal and connectivity', 'Senyal i connectivitat'],
  'Selector, distribuidor o matriz, y el cable o extensor de cada tramo según la distancia y la resolución.': ['Selector, splitter or matrix, and the cable or extender for each run according to distance and resolution.', 'Selector, distribuïdor o matriu, i el cable o extensor de cada tram segons la distància i la resolució.'],
  'Escríbela: «4 portátiles a 2 pantallas, distintas, 4K, a 30 m»': ['Type it: “4 laptops to 2 screens, different, 4K, 30 m away”', 'Escriu-la: «4 portàtils a 2 pantalles, diferents, 4K, a 30 m»'],
  'Fuentes': ['Sources', 'Fonts'], 'Destinos': ['Destinations', 'Destinacions'], 'Salidas': ['Outputs', 'Sortides'], 'Iguales (espejo)': ['The same (mirror)', 'Iguals (mirall)'], 'Independientes': ['Independent', 'Independents'],
  'Tipo de fuente': ['Source type', 'Tipus de font'], 'USB y KVM': ['USB and KVM', 'USB i KVM'], 'Sin USB': ['No USB', 'Sense USB'], 'Con USB (cámara y micro de la sala)': ['With USB (room camera and mic)', 'Amb USB (càmera i micro de la sala)'],
  'Distancias': ['Distances', 'Distàncies'], 'Fuente → equipo (m)': ['Source → unit (m)', 'Font → equip (m)'], 'Equipo → destino (m)': ['Unit → destination (m)', 'Equip → destinació (m)'],
  'Resolución': ['Resolution', 'Resolució'], 'Esquema de la señal': ['Signal diagram', 'Esquema del senyal'], 'Conmutador': ['Switcher', 'Commutador'],
  'Ida': ['In', 'Anada'], 'Vuelta': ['Out', 'Tornada'], 'Tramos': ['Runs', 'Trams'], 'Tramo': ['Run', 'Tram'], 'Cable o extensor': ['Cable or extender', 'Cable o extensor'],
  'Con más de {n} fuentes o destinos, o distancias de edificio: AV sobre IP (JUST ADD POWER), un emisor por fuente y un receptor por destino.': ['With more than {n} sources or destinations, or building-wide distances: AV over IP (JUST ADD POWER), one encoder per source and one decoder per destination.', 'Amb més de {n} fonts o destinacions, o distàncies d\'edifici: AV sobre IP (JUST ADD POWER), un emissor per font i un receptor per destinació.'],
  'Un selector no es una matriz: si cada destino ve una fuente distinta, hace falta matriz.': ['A selector is not a matrix: if each destination shows a different source, a matrix is needed.', 'Un selector no és una matriu: si cada destinació mostra una font diferent, cal matriu.'],
  'HDCP y EDID: si alguna fuente no se ve, fija el EDID del conmutador a la resolución del destino.': ['HDCP and EDID: if a source is not shown, set the switcher EDID to the destination resolution.', 'HDCP i EDID: si alguna font no es veu, fixa l\'EDID del commutador a la resolució de la destinació.'],
  'Directo, sin conmutador': ['Direct, no switcher', 'Directe, sense commutador'], 'fuentes': ['sources', 'fonts'], 'destinos': ['destinations', 'destinacions'],
  '¿Cuántas fuentes?': ['How many sources?', 'Quantes fonts?'], '¿Cuántos destinos?': ['How many destinations?', 'Quantes destinacions?'], 'Pantallas, proyectores o monitores': ['Screens, projectors or monitors', 'Pantalles, projectors o monitors'],
  '¿Cada destino ve lo mismo?': ['Does each destination show the same?', 'Cada destinació mostra el mateix?'], 'Sí: todos lo mismo': ['Yes: all the same', 'Sí: totes el mateix'], 'No: cada uno lo suyo': ['No: each its own', 'No: cadascuna la seva'],
  'Selector o distribuidor': ['Selector or splitter', 'Selector o distribuïdor'], 'Matriz': ['Matrix', 'Matriu'], '¿Qué resolución?': ['Which resolution?', 'Quina resolució?'],
  '¿A qué distancia están los destinos?': ['How far are the destinations?', 'A quina distància són les destinacions?'], '¿Hace falta USB?': ['Is USB needed?', 'Cal USB?'], 'Para la cámara y el micro de la sala en el portátil': ['For the room camera and mic on the laptop', 'Per a la càmera i el micro de la sala al portàtil'],
  'Portátiles o PC': ['Laptops or PCs', 'Portàtils o PC'], 'Metros': ['Metres', 'Metres'],
  /* v3.36 · HDCP y cableado */
  'Cadena HDCP': ['HDCP chain', 'Cadena HDCP'], 'pide HDCP {r}': ['requires HDCP {r}', 'demana HDCP {r}'], 'Equipo': ['Unit', 'Equip'], 'sin dato en la lista': ['not in the list', 'sense dada a la llista'],
  'HDCP: {e} solo admite HDCP {v} y el contenido protegido a esta resolución pide HDCP {r}: no se verá.': ['HDCP: {e} only supports HDCP {v} and protected content at this resolution needs HDCP {r}: it will not be shown.', 'HDCP: {e} només admet HDCP {v} i el contingut protegit a aquesta resolució demana HDCP {r}: no es veurà.'],
  'HDCP: la lista no da la versión de {e}. Comprueba en su ficha, y en la de la fuente y el destino, que admiten HDCP {r}.': ['HDCP: the list does not give the version for {e}. Check in its datasheet, and in those of the source and destination, that they support HDCP {r}.', 'HDCP: la llista no dona la versió de {e}. Comprova a la seva fitxa, i a la de la font i la destinació, que admeten HDCP {r}.'],
  'Tramos HDBaseT: cable directo de punta a punta, sin empalmes ni rosetas pasantes, en Cat6A de hilo rígido.': ['HDBaseT runs: one direct cable end to end, with no joints or pass-through wall sockets, in solid-core Cat6A.', 'Trams HDBaseT: cable directe de punta a punta, sense empalmaments ni rosetes passants, en Cat6A de fil rígid.'],
  'Fuentes USB-C: el puerto ha de dar vídeo (modo DisplayPort) y el adaptador a HDMI, HDCP {r}; con adaptadores sencillos, la imagen suele fallar en 4K o tras un extensor.': ['USB-C sources: the port must carry video (DisplayPort mode) and the HDMI adapter must support HDCP {r}; with basic adapters the picture often fails at 4K or after an extender.', 'Fonts USB-C: el port ha de donar vídeo (mode DisplayPort) i l\'adaptador a HDMI, HDCP {r}; amb adaptadors senzills, la imatge sol fallar en 4K o després d\'un extensor.'],
  /* v3.35 · croma, bit y margen */
  'Croma': ['Chroma', 'Croma'], '12 bit': ['12 bit', '12 bit'], 'Profundidad de color': ['Colour depth', 'Profunditat de color'], 'Margen': ['Headroom', 'Marge'], 'usa el {p} % de {c} Gbps': ['uses {p} % of {c} Gbps', 'fa servir el {p} % de {c} Gbps'],
  'Ningún conmutador de las listas pasa {g} Gbps: baja a 4:2:2 o 4:2:0, o a 8 bit.': ['No switcher in the lists passes {g} Gbps: drop to 4:2:2 or 4:2:0, or to 8 bit.', 'Cap commutador de les llistes passa {g} Gbps: baixa a 4:2:2 o 4:2:0, o a 8 bit.'],
  '{f} pide {g} Gbps: más de lo que pasa HDMI 2.1 sin compresión (48 Gbps). Hace falta DSC en la fuente y el destino, o bajar a 4:2:0.': ['{f} needs {g} Gbps: more than HDMI 2.1 carries uncompressed (48 Gbps). DSC is needed at source and destination, or drop to 4:2:0.', '{f} demana {g} Gbps: més del que passa HDMI 2.1 sense compressió (48 Gbps). Cal DSC a la font i a la destinació, o baixar a 4:2:0.'],
  'Por HDBaseT pasan sin compresión hasta {m} Gbps y {f} pide {g} Gbps: usa 4:2:0 a 8 bit o fibra en ese tramo.': ['HDBaseT carries up to {m} Gbps uncompressed and {f} needs {g} Gbps: use 4:2:0 at 8 bit or fibre on that run.', 'Per HDBaseT passen sense compressió fins a {m} Gbps i {f} demana {g} Gbps: fes servir 4:2:0 a 8 bit o fibra en aquest tram.'],
  '{t}: {g} Gbps no caben en sus {c} Gbps. Baja el croma o los bits, o usa fibra.': ['{t}: {g} Gbps do not fit in its {c} Gbps. Lower the chroma or bit depth, or use fibre.', '{t}: {g} Gbps no hi caben en els seus {c} Gbps. Baixa el croma o els bits, o fes servir fibra.'],
});
const DEF = { nf: 4, nd: 2, modo: 'independiente', tipo: 'HDMI', res: '4k', croma: '444', bit: 8, dF: 5, dD: 20, usb: false };
let S = Object.assign({}, DEF, lee('systems_senal') || {});
const NUMS = { nf: [1, 32], nd: [1, 32], dF: [1, 1000], dD: [1, 1000] };
const COLS = ['#c6e04a', '#00b4ff', '#a033ff', '#ffb000', '#4fdc62', '#ff4d5e'];

function calcula() {
  /* v3.35 · los Gbps reales del formato (croma y bit) mandan en la elección del conmutador y en el margen de cada tramo */
  const F = gbpsFormato(S.res, S.croma, +S.bit), gb = Math.min(F.gbps, 48), av = [], r = { av, ida: [], vuelta: [], gbps: F.gbps, lineaF: F.linea };
  const NIP = P('senal.avoipDesde', 8); r.ip = S.nf > NIP || S.nd > NIP;   /* v2.4 · parámetros */
  if (r.ip) { r.enc = equipos('avoip', 'JUST ADD POWER')[0] || null; av.push(['', T('Con más de {n} fuentes o destinos, o distancias de edificio: AV sobre IP (JUST ADD POWER), un emisor por fuente y un receptor por destino.', { n: NIP })]); }
  if (S.modo === 'espejo' && S.nf > 2 && S.nd > 1) { r.sel = conmutador(S.nf, 1, 'espejo', { gbps: gb, kvm: S.usb }); r.dist = conmutador(1, S.nd, 'espejo', { gbps: gb }); }
  else r.conm = conmutador(S.nf, S.nd, S.modo, { gbps: gb, kvm: S.usb, lejos: S.dD > P('senal.hdbtLejos', 15) });
  const c = r.conm || r.dist;
  if (!r.ip && !c && !r.sel && (S.nf > 1 || S.nd > 1)) r.error = F.gbps > RES[S.res].gbps + 0.5 && F.gbps <= 48 ? T('Ningún conmutador de las listas pasa {g} Gbps: baja a 4:2:2 o 4:2:0, o a 8 bit.', { g: N(F.gbps, 1) }) : T('Ninguna matriz de las listas llega a {a} × {b}: con tantas fuentes y destinos va AV sobre IP.', { a: S.nf, b: S.nd });
  for (let i = 0; i < S.nf; i++) r.ida.push(tramo(S.dF, S.res, { usb: S.usb, dp: S.tipo === 'DP' }));
  const hd = !!(c && c.hdbt && S.dD > P('senal.hdbtLejos', 15));
  for (let i = 0; i < S.nd; i++) r.vuelta.push(tramo(S.dD, S.res, { hdbtSale: hd }));
  /* v3.35 · margen de cada tramo y avisos del formato */
  const HB = P('senal.hdbtMaxGbps', 10.2); let hdbtMal = false, corto = null;
  r.ida.concat(r.vuelta).forEach((t) => { if (!t) return; t.cap = capTramo(t); t.uso = t.cap ? 100 * F.gbps / t.cap : null; if (/^hdbt/.test(t.tipo) && F.gbps > HB) hdbtMal = true; else if (t.uso > 100 && !corto) corto = t; });
  if (F.gbps > 48) av.push(['', T('{f} pide {g} Gbps: más de lo que pasa HDMI 2.1 sin compresión (48 Gbps). Hace falta DSC en la fuente y el destino, o bajar a 4:2:0.', { f: fmtTxt(), g: N(F.gbps, 1) })]);
  if (hdbtMal) av.push(['', T('Por HDBaseT pasan sin compresión hasta {m} Gbps y {f} pide {g} Gbps: usa 4:2:0 a 8 bit o fibra en ese tramo.', { m: N(HB, 1), f: fmtTxt(), g: N(F.gbps, 1) })]);
  if (corto) av.push(['', T('{t}: {g} Gbps no caben en sus {c} Gbps. Baja el croma o los bits, o usa fibra.', { t: T(corto.txt), g: N(F.gbps, 1), c: N(corto.cap, 1) })]);
  /* v3.36 · HDCP en toda la cadena (fuente → conmutador → extensores → destino), con la versión que dé la lista de cada equipo */
  const req = S.res === '1080' ? 1.4 : P('senal.hdcpMin4k', 2.2), act = [];
  [r.sel, r.conm || r.dist].filter(Boolean).forEach((x) => act.push([x, T('Conmutador')]));
  r.ida.concat(r.vuelta).forEach((t, i) => { if (!t || !/^(hdbt|fibra$)/.test(t.tipo)) return; [t.eq, t.eq2].filter((x) => x && x.tipo === 'extensor').forEach((x) => { if (!act.some((a) => a[0] === x)) act.push([x, T(i < r.ida.length ? 'Ida' : 'Vuelta')]); }); });
  r.hdcp = act.map(([x, papel]) => { const v = parseFloat(String(x.hdcp || '').replace(',', '.')); return { x, papel, v: isFinite(v) ? v : null, ok: isFinite(v) ? v >= req : null }; }); r.hdcpReq = req;
  const bajo = r.hdcp.filter((h) => h.ok === false), sin = r.hdcp.filter((h) => h.ok === null);
  if (bajo.length) av.push(['', T('HDCP: {e} solo admite HDCP {v} y el contenido protegido a esta resolución pide HDCP {r}: no se verá.', { e: bajo.map((h) => h.x.modelo).join(', '), v: N(bajo[0].v, 1), r: N(req, 1) })]);
  if (sin.length) av.push(['info', T('HDCP: la lista no da la versión de {e}. Comprueba en su ficha, y en la de la fuente y el destino, que admiten HDCP {r}.', { e: sin.map((h) => h.x.modelo).join(', '), r: N(req, 1) })]);
  if (r.ida.concat(r.vuelta).some((t) => t && /^hdbt/.test(t.tipo))) av.push(['info', T('Tramos HDBaseT: cable directo de punta a punta, sin empalmes ni rosetas pasantes, en Cat6A de hilo rígido.')]);
  if (S.tipo === 'USB-C') av.push(['info', T('Fuentes USB-C: el puerto ha de dar vídeo (modo DisplayPort) y el adaptador a HDMI, HDCP {r}; con adaptadores sencillos, la imagen suele fallar en 4K o tras un extensor.', { r: N(req, 1) })]);
  if (S.modo === 'espejo' && S.nd > 1 && S.nf > 1) av.push(['info', T('Un selector no es una matriz: si cada destino ve una fuente distinta, hace falta matriz.')]);
  av.push(['info', T('HDCP y EDID: si alguna fuente no se ve, fija el EDID del conmutador a la resolución del destino.')]);
  [r.ida[0], r.vuelta[0]].filter((t) => t && t.nota).forEach((t) => av.push(['info', T(t.nota)]));
  r.sem = r.error ? 'R' : av.some((a) => !a[0]) ? 'A' : 'V';
  r.semTxt = r.error ? T('No hay solución con estos datos') : r.sem === 'A' ? T('Hay solución, con avisos') : T('Hay solución');
  const nom = r.sel ? r.sel.modelo + ' + ' + (r.dist ? r.dist.modelo : '') : c ? c.modelo : T('Directo, sin conmutador');
  r.lineaTxt = r.error || nom + ' · ' + S.nf + ' ' + T('fuentes') + ' → ' + S.nd + ' ' + T('destinos') + ' · ' + T(r.vuelta[0].txt);
  r.linea = r.error ? esc(r.error) : `<b>${esc(nom)}</b> · ${esc(S.nf + ' → ' + S.nd)} · ${esc(T(r.vuelta[0].txt))}`;
  guarda('systems_senal', S); return r;
}
function esquema(r, o = {}) {
  const mov = !!o.vertical, VW = mov ? 420 : 960, VH = mov ? 620 : 520, nf = Math.min(S.nf, 8), nd = Math.min(S.nd, 8), c = r.conm || r.dist;
  let s = '';
  const caja = (x, y, w, h, t, sub, col) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="var(--blk2)" stroke="${col || 'var(--linea)'}" stroke-width="2"/><text x="${x + w / 2}" y="${y + h / 2 - (sub ? 4 : -6)}" text-anchor="middle" font-size="${t.length > 14 ? 15 : 19}" font-weight="800" class="t">${esc(t)}</text>${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 18}" text-anchor="middle" font-size="12" class="t-mono t-ten"${sub.length * 12 * 0.56 > w - 20 ? ` textLength="${w - 20}" lengthAdjust="spacingAndGlyphs"` : ''}>${esc(sub)}</text>` : ''}`;
  const raya = (t) => t.tipo === 'fibra' || t.tipo === 'fibra-c' ? 'stroke-dasharray="10 6"' : '';
  /* v3.26 · rótulo de un tramo en el esquema vertical: se parte en líneas (hasta 3) para que quepa entero en el ancho libre, sin cortarse */
  const rotulo = (x, y0, txt, fs = 13) => { const ancho = VW - x - 8, cab = Math.max(8, Math.floor(ancho / (fs * 0.56))), L = [];
    String(txt).split(' ').forEach((w) => { const u = L.length - 1; if (u >= 0 && (L[u] + ' ' + w).length <= cab) L[u] += ' ' + w; else L.push(w); });
    const n = Math.min(3, L.length), lh = fs + 2, lin = L.slice(0, n); if (L.length > n) lin[n - 1] = lin[n - 1] + ' ' + L.slice(n).join(' ');
    return { alto: Math.max(40, n * lh + 12), svg: `<text font-size="${fs}" class="t-mono">${lin.map((l, i) => `<tspan x="${x}" y="${y0 + fs + 4 + i * lh}"${l.length > cab ? ` textLength="${ancho}" lengthAdjust="spacingAndGlyphs"` : ''}>${esc(l)}</tspan>`).join('')}</text>` }; };
  if (mov) {
    let y = 10; const cw = (VW - 40) / Math.min(nf, 4) - 8;
    for (let i = 0; i < nf; i++) { const x = 20 + (i % 4) * (cw + 8), yy = y + Math.floor(i / 4) * 54; s += `<rect x="${x}" y="${yy}" width="${cw}" height="46" rx="8" fill="var(--blk2)" stroke="${COLS[i % 6]}" stroke-width="2"/><text x="${x + cw / 2}" y="${yy + 29}" text-anchor="middle" font-size="14" class="t-mono">${esc(S.tipo)} ${i + 1}</text>`; }
    y += Math.ceil(nf / 4) * 54 + 6; const rI = rotulo(VW / 2 + 10, y, T(r.ida[0].txt) + ' · ' + S.dF + ' m · ' + margen(r.ida[0])); s += `<path d="M${VW / 2} ${y} L ${VW / 2} ${y + rI.alto}" stroke="var(--verde-txt)" stroke-width="4" ${raya(r.ida[0])}/>${rI.svg}`; y += rI.alto;
    if (r.sel) { s += caja(60, y, VW - 120, 64, r.sel.modelo, T('Conmutador'), 'var(--verde-txt)'); y += 84; }
    s += caja(40, y, VW - 80, 80, c ? c.modelo : T('Directo, sin conmutador'), c ? ((d) => d.length > 66 ? d.slice(0, d.lastIndexOf(' ', 64)) + '…' : d)(traduceDes(c.descripcion, lang())) : '', 'var(--verde-txt)'); y += 80;
    const rV = rotulo(VW / 2 + 10, y, T(r.vuelta[0].txt) + ' · ' + S.dD + ' m · ' + margen(r.vuelta[0])); s += `<path d="M${VW / 2} ${y} L ${VW / 2} ${y + rV.alto}" stroke="var(--azul)" stroke-width="4" ${raya(r.vuelta[0])}/>${rV.svg}`; y += rV.alto + 6;
    const dw = (VW - 40) / Math.min(nd, 4) - 8;
    for (let i = 0; i < nd; i++) { const x = 20 + (i % 4) * (dw + 8), yy = y + Math.floor(i / 4) * 64; s += `<rect x="${x}" y="${yy}" width="${dw}" height="54" rx="4" fill="${COLS[i % 6]}" fill-opacity=".2" stroke="${COLS[i % 6]}" stroke-width="2"/><text x="${x + dw / 2}" y="${yy + 33}" text-anchor="middle" font-size="15" class="t-mono">${i + 1}</text>`; }
    y += Math.ceil(nd / 4) * 64 + 10;
    return `<svg viewBox="0 0 ${VW} ${y}" role="img" aria-label="${esc(T('Esquema de la señal'))}" preserveAspectRatio="xMidYMid meet">${s}</svg>`;
  }
  const cy = VH / 2, hF = Math.min(60, (VH - 40) / nf - 10), hD = Math.min(70, (VH - 40) / nd - 10), cx = r.sel ? 470 : 380, cw = 200;
  const yF = [], yD = [];
  for (let i = 0; i < nf; i++) { const y = cy - nf * (hF + 10) / 2 + i * (hF + 10); yF.push(y + hF / 2); s += `<rect x="8" y="${y}" width="130" height="${hF}" rx="8" fill="var(--blk2)" stroke="${COLS[i % 6]}" stroke-width="2"/><text x="73" y="${y + hF / 2 + 6}" text-anchor="middle" font-size="16" class="t-mono">${esc(S.tipo)} ${i + 1}</text>`; }
  if (r.sel) { s += caja(250, cy - 50, 150, 100, r.sel.modelo, T('Conmutador'), 'var(--verde-txt)'); s += `<path d="M400 ${cy} L ${cx} ${cy}" stroke="var(--verde-txt)" stroke-width="4"/>`; }
  s += caja(cx, cy - 75, cw, 150, c ? c.modelo : T('Directo, sin conmutador'), c ? (c.clase === 'matriz' ? c.inp + ' × ' + c.out : c.inp + ':' + c.out) + (c.hdbt ? ' · HDBaseT' : '') + (c.kvm ? ' · KVM' : '') : '', c ? 'var(--verde-txt)' : 'var(--linea)');
  const x1 = r.sel ? 250 : cx;
  yF.forEach((y, i) => { s += `<path d="M138 ${y} C ${x1 - 60} ${y}, ${x1 - 60} ${cy}, ${x1} ${cy}" fill="none" stroke="${COLS[i % 6]}" stroke-width="3" ${raya(r.ida[0])}/>`; });
  s += `<text x="${(138 + x1) / 2}" y="${VH - 30}" text-anchor="middle" font-size="13" class="t-mono">${esc(T(r.ida[0].txt) + ' · ' + S.dF + ' m')}</text><text x="${(138 + x1) / 2}" y="${VH - 12}" text-anchor="middle" font-size="13" class="t-mono${r.ida[0].uso > 100 ? '' : ' t-ten'}"${r.ida[0].uso > 100 ? ' fill="var(--rojo)"' : ''}>${esc(margen(r.ida[0]))}</text>`;
  const dx = 760;
  for (let i = 0; i < nd; i++) { const y = cy - nd * (hD + 10) / 2 + i * (hD + 10); yD.push(y + hD / 2); s += `<rect x="${dx}" y="${y}" width="${VW - dx - 10}" height="${hD}" rx="4" fill="${COLS[i % 6]}" fill-opacity=".2" stroke="${COLS[i % 6]}" stroke-width="2"/><text x="${dx + (VW - dx - 10) / 2}" y="${y + hD / 2 + 6}" text-anchor="middle" font-size="16" class="t-mono">${i + 1}</text>`; }
  yD.forEach((y) => { s += `<path d="M${cx + cw} ${cy} C ${cx + cw + 70} ${cy}, ${dx - 70} ${y}, ${dx} ${y}" fill="none" stroke="var(--azul)" stroke-width="3" ${raya(r.vuelta[0])}/>`; });
  const vMal = r.vuelta[0].uso > 100 || (/^hdbt/.test(r.vuelta[0].tipo) && r.gbps > P('senal.hdbtMaxGbps', 10.2));
  s += `<text x="${(cx + cw + dx) / 2}" y="${VH - 30}" text-anchor="middle" font-size="13" class="t-mono">${esc(T(r.vuelta[0].txt) + ' · ' + S.dD + ' m')}</text><text x="${(cx + cw + dx) / 2}" y="${VH - 12}" text-anchor="middle" font-size="13" class="t-mono${vMal ? '' : ' t-ten'}"${vMal ? ' fill="var(--rojo)"' : ''}>${esc(margen(r.vuelta[0]))}</text>`;
  if (S.nf > 8 || S.nd > 8) s += `<text x="${VW / 2}" y="22" text-anchor="middle" font-size="14" class="t-mono t-ten">${esc(S.nf + ' → ' + S.nd)}</text>`;
  return `<svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="${esc(T('Esquema de la señal'))}" preserveAspectRatio="xMidYMid meet">${s}</svg>`;
}
const eq = (x, n, tit, rec) => x ? `<div class="equipo${rec ? ' rec' : ''}"><div class="eq-cab"><b>${esc(x.modelo)}</b><span class="serie">${esc(x.marca)}${tit ? ' · ' + esc(T(tit)) : ''}</span>${rec ? `<span class="etq">${T('Recomendado').toUpperCase()}</span>` : ''}</div><table class="despiece"><tr><td>${n}×</td><td class="ref">${esc(x.id)}</td><td class="des">${esc(x.descripcion || '')}</td></tr></table></div>` : '';
/* v3.35 · el formato en texto y la etiqueta de margen de un tramo («usa el 72 % de 18 Gbps») */
const CROMA = [['444', '4:4:4'], ['422', '4:2:2'], ['420', '4:2:0']];
const fmtTxt = () => RES[S.res].nom + ' ' + (CROMA.find((c) => c[0] === S.croma) || CROMA[0])[1] + ' ' + S.bit + ' bit';
const margen = (t) => (t && t.cap ? T('usa el {p} % de {c} Gbps', { p: N(Math.min(999, t.uso), 0), c: N(t.cap, 1) }) : '—');
function tabla(r) {
  const fila = (L, nom, d) => { const g = {}; L.forEach((t) => { const k = t.txt; g[k] = g[k] || { t, n: 0 }; g[k].n++; }); return Object.values(g).map((x) => `<tr${x.t.uso > 100 || (/^hdbt/.test(x.t.tipo) && r.gbps > P('senal.hdbtMaxGbps', 10.2)) ? ' class="mal"' : ''}><td>${esc(T(nom))}</td><td class="m">${x.n} × ${d} m</td><td>${esc(T(x.t.txt))}</td><td class="m">${x.t.eq && x.t.eq.prioritario ? '⭐ ' : ''}${esc([x.t.eq && x.t.eq.id, x.t.eq2 && x.t.eq2.id, x.t.cat ? 'MC1000' : ''].filter(Boolean).join(' + '))}</td><td class="m">${esc(margen(x.t))}</td></tr>`).join(''); };
  return `<p class="alt-t">${esc(T('Tramos'))}</p><table class="tabla-v" data-pdf-tabla="${esc(T('Tramos') + ' · ' + fmtTxt() + ' · ' + N(r.gbps, 1) + ' Gbps')}"><tr><th></th><th>${esc(T('Tramo'))}</th><th>${esc(T('Cable o extensor'))}</th><th></th><th>${esc(T('Margen'))}</th></tr>${fila(r.ida, 'Ida', S.dF)}${fila(r.vuelta, 'Vuelta', S.dD)}</table>`;
}
function resultado(r) {
  let h = `<div class="veredicto ${r.error ? 'mal' : r.sem === 'A' ? 'aviso' : ''}"><b>${esc(r.semTxt)}</b><p>${esc(r.lineaTxt)}</p></div>`;
  h += eq(r.sel, 1, 'Conmutador', true) + eq(r.conm || r.dist, 1, 'Conmutador', !r.sel) + tabla(r);
  if (r.hdcp && r.hdcp.length) h += `<p class="alt-t">${esc(T('Cadena HDCP'))}</p><table class="tabla-v hdcp" data-pdf-tabla="${esc(T('Cadena HDCP') + ' · ' + T('pide HDCP {r}', { r: N(r.hdcpReq, 1) }))}"><tr><th>${esc(T('Equipo'))}</th><th></th><th>HDCP</th></tr>${r.hdcp.map((q) =>
    `<tr${q.ok === false ? ' class="mal"' : ''}><td class="m">${esc(q.x.modelo)}</td><td>${esc(q.papel)}</td><td class="m">${q.v != null ? esc(N(q.v, 1)) + (q.ok ? ' ✓' : ' ⚠') : esc(T('sin dato en la lista'))}</td></tr>`).join('')}</table>`;
  if (r.av.length) h += `<ul class="avisos">${r.av.map((a) => `<li class="${a[0]}">${esc(a[1])}</li>`).join('')}</ul>`;
  return h;
}
const cifras = (r) => { const c = r.conm || r.dist; return [
  { t: 'Fuentes', v: String(S.nf), u: '× ' + S.tipo, s: S.dF + ' m', ic: 'media', c: 'var(--violeta)' },
  { t: 'Destinos', v: String(S.nd), s: T(S.modo === 'espejo' ? 'Iguales (espejo)' : 'Independientes'), ic: 'tele', c: 'var(--azul)' },
  { t: 'Conmutador', v: c ? c.modelo : '—', s: c ? traduceDes(c.descripcion.split(' ').slice(0, 5).join(' '), lang()) : '', ic: 'chip', c: 'var(--verde-txt)' },
  { t: 'Resolución', v: RES[S.res].nom, s: (CROMA.find((c) => c[0] === S.croma) || CROMA[0])[1] + ' · ' + S.bit + ' bit · ' + N(r.gbps, 1) + ' Gbps', ic: 'calidad', c: 'var(--ambar)' },
  { t: 'Tramos', v: String(S.nf + S.nd), s: T(r.vuelta[0].txt), ic: 'dist', c: 'var(--magenta, #e24bf0)' },
  /* v3.9 · el sexto hueco: el tramo más largo hasta los destinos */
  { t: 'Hasta los destinos', v: String(S.dD), u: 'm', s: T((r.vuelta[r.vuelta.length - 1] || {}).txt || ''), ic: 'regla', c: 'var(--verde)' }]; };
function datos() {
  return [{ tit: 'Fuentes', ic: 'media', ac: 'var(--violeta)', html: num('nf', 'Fuentes', S.nf, '', 1, 1, 32) + etq('Tipo de fuente') + togs('tipo', [['HDMI', 'HDMI'], ['USB-C', 'USB-C'], ['DP', 'DP']], S.tipo) + etq('USB y KVM') + togs('usb', [[false, 'Sin USB'], [true, 'Con USB']], S.usb, 'dos') },
    { tit: 'Destinos', ic: 'tele', ac: 'var(--azul)', html: num('nd', 'Destinos', S.nd, '', 1, 1, 32) + etq('Salidas') + togs('modo', [['espejo', 'Iguales (espejo)'], ['independiente', 'Independientes']], S.modo, 'uno') },
    { tit: 'Resolución', ic: 'calidad', ac: 'var(--verde-txt)', html: togs('res', [['1080', '1080p'], ['4k', '4K60'], ['8k', '8K']], S.res) + etq('Croma') + togs('croma', CROMA, S.croma) + etq('Profundidad de color') + togs('bit', [[8, '8 bit'], [10, '10 bit'], [12, '12 bit']], S.bit) },
    { tit: 'Distancias', ic: 'dist', ac: 'var(--ambar)', html: num('dF', 'Fuente → equipo (m)', S.dF, 'm', 1, 1, 1000) + num('dD', 'Equipo → destino (m)', S.dD, 'm', 1, 1, 1000) + `<div class="pie-b"><button type="button" data-acc="reset">${esc(T('RESTABLECER'))}</button></div>` }];
}
const filas = () => [['nf', 'media', 'Fuentes', S.nf + ' × ' + S.tipo], ['nd', 'tele', 'Destinos', String(S.nd)], ['modo', 'sim', 'Salidas', T(S.modo === 'espejo' ? 'Iguales (espejo)' : 'Independientes')], ['res', 'calidad', 'Resolución', RES[S.res].nom], ['dD', 'dist', 'Equipo → destino (m)', S.dD + ' m'], ['usb', 'chispa', 'USB y KVM', T(S.usb ? 'Con USB (cámara y micro de la sala)' : 'Sin USB')]];
const pasos = () => ['nf', 'nd', 'modo', 'res', 'dD', 'usb'];
function pregunta(k) {
  const v = (x) => (y) => { S[x] = y; };
  switch (k) {
    case 'nf': return { q: '¿Cuántas fuentes?', ay: 'Portátiles o PC', val: S.nf, ops: [1, 2, 3, 4, 6, 8].map((n) => [n, String(n), '', 'media']), aplica: v('nf') };
    case 'nd': return { q: '¿Cuántos destinos?', ay: 'Pantallas, proyectores o monitores', val: S.nd, ops: [1, 2, 3, 4, 6, 8].map((n) => [n, String(n), '', 'tele']), aplica: v('nd') };
    case 'modo': return { q: '¿Cada destino ve lo mismo?', val: S.modo, ops: [['espejo', 'Sí: todos lo mismo', 'Selector o distribuidor', 'tele'], ['independiente', 'No: cada uno lo suyo', 'Matriz', 'sim']], aplica: v('modo') };
    case 'res': return { q: '¿Qué resolución?', val: S.res, ops: [['1080', '1080p', '', 'calidad'], ['4k', '4K60 · 18 Gbps', '', 'calidad'], ['8k', '8K · 48 Gbps', '', 'calidad']], aplica: v('res') };
    case 'dD': return { q: '¿A qué distancia están los destinos?', nums: [['dD', 'Metros', S.dD, 1, 1000, 'm']], aplica: (o) => { S.dD = Math.round(o.dD); } };
    case 'usb': return { q: '¿Hace falta USB?', ay: 'Para la cámara y el micro de la sala en el portátil', val: String(S.usb), ops: [['false', 'Sin USB', '', 'x'], ['true', 'Con USB (cámara y micro de la sala)', '', 'chispa']], aplica: (y) => { S.usb = y === 'true'; } };
  }
  return null;
}
function pon(k, v) { if (k === 'bit') { S.bit = [8, 10, 12].includes(+v) ? +v : 8; return; } if (NUMS[k]) { const [a, b] = NUMS[k]; S[k] = Math.max(a, Math.min(b, Math.round(+v || a))); } else if (typeof DEF[k] === 'boolean') S[k] = v === true || v === 'true'; else S[k] = v; }
function pide(t) {
  const s = t.toLowerCase(); let ok = false, m;
  if ((m = s.match(/(\d+)\s*(portátiles|portatiles|fuentes|pc|laptops|sources|ordenadores)/))) { S.nf = Math.min(32, +m[1]); ok = true; }
  if ((m = s.match(/(\d+)\s*(pantallas|destinos|monitores|proyectores|tv|screens|displays)/))) { S.nd = Math.min(32, +m[1]); ok = true; }
  if (/distint|independ|different|matriz|matrix/.test(s)) { S.modo = 'independiente'; ok = true; } else if (/espejo|mirror|mism|iguales|same/.test(s)) { S.modo = 'espejo'; ok = true; }
  if ((m = s.match(/4\s*:\s*([42])\s*:\s*([420])/))) { const c = '4' + m[1] + m[2]; if (['444', '422', '420'].includes(c)) S.croma = c; } if ((m = s.match(/\b(8|10|12)[ -]?bits?\b/))) S.bit = +m[1];
  if (/8k/.test(s)) S.res = '8k'; else if (/4k/.test(s)) S.res = '4k'; else if (/1080|full ?hd/.test(s)) S.res = '1080';
  if ((m = s.match(/(\d+)\s*m\b/))) { S.dD = Math.min(1000, +m[1]); ok = true; }
  if (/usb|kvm|cámara|camara/.test(s)) S.usb = true;
  if (/usb-?c/.test(s)) S.tipo = 'USB-C'; else if (/displayport|\bdp\b/.test(s)) S.tipo = 'DP'; else if (/hdmi/.test(s)) S.tipo = 'HDMI';
  return ok;
}
export default {
  /* v3.32 · rangos y listas del estado, para validar un enlace compartido */
  estado: { DEF, NUMS, OPS: { modo: ['espejo', 'independiente'], tipo: ['HDMI', 'USB-C', 'DP'], res: ['1080', '4k', '8k'], croma: ['444', '422', '420'], bit: [8, 10, 12] }, BOOL: ['usb'] },
  id: 'senal', nom: 'Señal y conectividad', corto: 'SEÑAL', ic: 'senal', ejemplo: 'Escríbela: «4 portátiles a 2 pantallas, distintas, 4K, a 30 m»',
  info: 'Selector, distribuidor o matriz, y el cable o extensor de cada tramo según la distancia y la resolución.',
  calcula, filas, pasos, pregunta, datos, resultado, cifras, pide,
  reconoce: (t) => /matriz|matriu|matrix|selector|distribuidor|splitter|switcher|commutador|hdbaset|extensor|extender|port[àá]til|portatil|laptop|usb-c/i.test(t),
  esquema: (r, o) => ({ tit: 'Esquema de la señal', ic: 'senal', html: esquema(r, o) }),
  set: pon, num: pon, pm: (k, d) => pon(k, +S[k] + d * (k === 'dF' || k === 'dD' ? 5 : 1)),
  accion: (a) => { if (a === 'reset') S = Object.assign({}, DEF); }, reset: () => { S = Object.assign({}, DEF); }, foto: () => JSON.parse(JSON.stringify(S)), vuelve: (x) => { if (x) S = x; },
};
