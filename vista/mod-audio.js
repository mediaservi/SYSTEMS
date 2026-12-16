// SYSTEMS · módulo AUDIO: los 30 calculadores de SYSTEMS (calculos.js: acústica, arrays, electrónica de audio, cableado, iluminación y vídeo,
// electricidad, música, medidas y referencia) dentro de la misma consola. Las gráficas son las de la versión clásica.
// Licencia GPL-3.0 · mediaservi.com
import { CALC, GRUPOS, ESTADOS_CARGA, CONEXIONES } from '../calculos.js';
import { RED_EQ, RED_TX, RED_RX } from '../comun/red-audio.js';
import { idioma } from '../textos.js';
import { T, esc, textos, lee, guarda, togs, num, etq } from './util.js';
import { P as BP } from './listas.js';
textos({
  'AUDIO': ['AUDIO', 'ÀUDIO'], 'Audio y escenario': ['Audio and stage', 'Àudio i escenari'],
  'Los calculadores de sonido, cableado, electricidad, iluminación y música: SPL, arrays, subgraves, cable de altavoz, kVA, DMX…': ['The sound, cabling, electricity, lighting and music calculators: SPL, arrays, subwoofers, speaker cable, kVA, DMX…', 'Els calculadors de so, cablejat, electricitat, il·luminació i música: SPL, arrays, subgreus, cable d\'altaveu, kVA, DMX…'],
  'Escríbela: «SPL a 20 m con 98 dB y 1000 W»': ['Type it: “SPL at 20 m with 98 dB and 1000 W”', 'Escriu-la: «SPL a 20 m amb 98 dB i 1000 W»'],
  'Calculadores': ['Calculators', 'Calculadors'], 'Datos': ['Data', 'Dades'], 'Calculador': ['Calculator', 'Calculador'], 'Grupo': ['Group', 'Grup'],
  'Resumen': ['Summary', 'Resum'], 'Tabla': ['Table', 'Taula'], 'Notas': ['Notes', 'Notes'], 'Curva': ['Curve', 'Corba'], 'Polar': ['Polar', 'Polar'], 'Mapa': ['Map', 'Mapa'], 'Planta': ['Plan', 'Planta'], 'Conector': ['Connector', 'Connector'], 'Color': ['Colour', 'Color'], 'Gráfica': ['Chart', 'Gràfica'],
  '¿De qué tema?': ['Which topic?', 'De quin tema?'], '¿Qué quieres calcular?': ['What do you want to work out?', 'Què vols calcular?'], 'Sin más cifras': ['No more figures', 'Sense més xifres'], 'Sin datos que introducir': ['No data to enter', 'Sense dades per introduir'],
  /* v3.44 · carga del amplificador y tomas de la línea de 100 V */
  "Carga del amplificador (serie / paralelo)": ["Amplifier load (series / parallel)", "Càrrega de l'amplificador · altaveus en sèrie i paral·lel"],
  "Línea de 70 / 100 V · suma de tomas del transformador": ["70 / 100 V line · sum of transformer taps", "Línia de 70 / 100 V · suma de preses del transformador"],
  "Número de altavoces": ["Number of speakers", "Nombre d'altaveus"],
  "Ohmios de cada altavoz": ["Ohms of each speaker", "Ohms de cada altaveu"],
  "Cómo los conecto": ["How I connect them", "Com els connecto"],
  "Paralelo": ["Parallel", "Paral·lel"],
  "2 Ω": ["2 Ω", "2 Ω"], "6 Ω": ["6 Ω", "6 Ω"],
  "Serie": ["Series", "Sèrie"],
  "Serie-paralelo": ["Series-parallel", "Sèrie-paral·lel"],
  "Mínimo que aguanta el amplificador": ["Minimum the amplifier can drive", "Mínim que aguanta l'amplificador"],
  "Potencia del amplificador a esa carga": ["Amplifier power at that load", "Potència de l'amplificador amb aquesta càrrega"],
  "El amplificador ve": ["The amplifier sees", "L'amplificador veu"],
  "Estado": ["Status", "Estat"],
  "PELIGRO": ["DANGER", "PERILL"],
  "AL LÍMITE": ["AT THE LIMIT", "AL LÍMIT"],
  "IDEAL": ["IDEAL", "IDEAL"],
  "HOLGADO": ["LOW LOAD", "FOLGAT"],
  "Demasiada corriente: el amplificador se calienta, se protege o se apaga. Cambia la conexión o usa una línea de 100 V.": ["Too much current: the amplifier overheats, protects itself or shuts down. Change the connection or use a 100 V line.", "Massa corrent: l'amplificador s'escalfa, es protegeix o s'apaga. Canvia la connexió o fes servir una línia de 100 V."],
  "Funciona, pero sin margen: cuida la ventilación y el volumen.": ["It works, but with no margin: mind ventilation and volume.", "Funciona, però sense marge: vigila la ventilació i el volum."],
  "Zona cómoda: el amplificador trabaja tranquilo y da buen volumen.": ["Comfortable zone: the amplifier runs easily and gives good volume.", "Zona còmoda: l'amplificador treballa tranquil i dona bon volum."],
  "Seguro, pero con tantos ohmios el amplificador entrega menos potencia: sonará con menos volumen.": ["Safe, but with so many ohms the amplifier delivers less power: it will sound quieter.", "Segur, però amb tants ohms l'amplificador dona menys potència: sonarà amb menys volum."],
  "Corriente excesiva": ["Excessive current", "Corrent excessiu"],
  "Sin margen": ["No margin", "Sense marge"],
  "Zona cómoda": ["Comfortable zone", "Zona còmoda"],
  "Menos potencia": ["Less power", "Menys potència"],
  "Potencia admisible de cada altavoz": ["Power rating of each speaker", "Potència admissible de cada altaveu"],
  "Cada altavoz recibiría más potencia de la que admite: baja la potencia del amplificador o cambia la conexión.": ["Each speaker would receive more power than it can take: lower the amplifier power or change the connection.", "Cada altaveu rebria més potència de la que admet: baixa la potència de l'amplificador o canvia la connexió."],
  "Altavoces del tipo 3": ["Speakers of type 3", "Altaveus del tipus 3"],
  "Toma del tipo 3": ["Tap of type 3", "Presa del tipus 3"],
  "añade altavoces": ["add speakers", "afegeix altaveus"],
  "Potencia por altavoz": ["Power per speaker", "Potència per altaveu"],
  "reparto por igual": ["shared equally", "repartiment igual"],
  "el solitario, el más cargado": ["the lone one, most loaded", "el solitari, el més carregat"],
  "Tensión en la línea": ["Line voltage", "Tensió a la línia"],
  "RMS a esa potencia": ["RMS at that power", "RMS amb aquesta potència"],
  "Corriente del amplificador": ["Amplifier current", "Corrent de l'amplificador"],
  "Mínimo del amplificador": ["Amplifier minimum", "Mínim de l'amplificador"],
  "Esquema de conexión": ["Connection diagram", "Esquema de connexió"],
  /* v3.45 · matriz de audio en red */
  "Red de audio": ["Audio network", "Xarxa d'àudio"],
  "Matriz de audio en red": ["Audio network matrix", "Matriu d'àudio en xarxa"],
  "Cargar escenario (borra tus cambios)": ["Load scenario (discards your edits)", "Carrega escenari (esborra els canvis)"],
  "Vídeo a la sala": ["Video to the room", "Vídeo a la sala"],
  "Procesar con DSP": ["Process with DSP", "Processar amb DSP"],
  "Dos salas": ["Two rooms", "Dues sales"],
  "Grabar": ["Record", "Gravar"],
  "Vacío": ["Empty", "Buit"],
  "Frecuencia de muestreo": ["Sample rate", "Freqüència de mostreig"],
  "Matriz de suscripciones": ["Subscription matrix", "Matriu de subscripcions"],
  "Matriz": ["Matrix", "Matriu"],
  "Reproductor de vídeo": ["Video player", "Reproductor de vídeo"],
  "Micrófono de sala": ["Room microphone", "Micròfon de sala"],
  "Procesador DSP": ["DSP processor", "Processador DSP"],
  "Grabador": ["Recorder", "Gravador"],
  "Amplificador A": ["Amplifier A", "Amplificador A"],
  "Amplificador B": ["Amplifier B", "Amplificador B"],
  "Vídeo L": ["Video L", "Vídeo L"],
  "Vídeo R": ["Video R", "Vídeo R"],
  "Micro sala": ["Room mic", "Micro sala"],
  "Sala A L": ["Room A L", "Sala A L"],
  "Sala A R": ["Room A R", "Sala A R"],
  "Sala B": ["Room B", "Sala B"],
  "Mezcla grab.": ["Rec. mix", "Mescla grav."],
  "Entrada 1": ["Input 1", "Entrada 1"],
  "Entrada 2": ["Input 2", "Entrada 2"],
  "Entrada 3": ["Input 3", "Entrada 3"],
  "Entrada 4": ["Input 4", "Entrada 4"],
  "Grabación L": ["Record L", "Gravació L"],
  "Grabación R": ["Record R", "Gravació R"],
  "Altavoz izq.": ["Speaker L", "Altaveu esq."],
  "Altavoz der.": ["Speaker R", "Altaveu dre."],
  "Altavoz": ["Speaker", "Altaveu"],
  "Suscripciones": ["Subscriptions", "Subscripcions"],
  "canales escuchando": ["channels listening", "canals escoltant"],
  "Flujos entre equipos": ["Flows between devices", "Fluxos entre equips"],
  "de hasta 4 canales cada uno": ["of up to 4 channels each", "de fins a 4 canals cadascun"],
  "Receptores sin señal": ["Receivers with no signal", "Receptors sense senyal"],
  "entradas sin suscripción": ["inputs with no subscription", "entrades sense subscripció"],
  "Emisores sin uso": ["Unused senders", "Emissors sense ús"],
  "salidas que nadie escucha": ["outputs nobody listens to", "sortides que ningú escolta"],
  "Carga máxima de un equipo": ["Highest load on one device", "Càrrega màxima d'un equip"],
  "el equipo que más envía o recibe": ["the device that sends or receives most", "l'equip que més envia o rep"],
  "Ocupación del enlace": ["Link usage", "Ocupació de l'enllaç"],
  "del enlace de 1 Gbps (estimado)": ["of a 1 Gbps link (estimate)", "de l'enllaç d'1 Gbps (estimat)"],
  "estimación": ["estimate", "estimació"],
  "Avisos": ["Warnings", "Avisos"],
  "Ninguno": ["None", "Cap"],
  "Todo coherente": ["All consistent", "Tot coherent"],
  "Emisor": ["Sender", "Emissor"],
  "Receptor": ["Receiver", "Receptor"],
  "Canales": ["Channels", "Canals"],
  "El procesador reparte audio pero no recibe ninguna señal.": ["The processor outputs audio but receives no signal.", "El processador reparteix àudio però no rep cap senyal."],
  "Matriz vacía: ningún receptor escucha a nadie.": ["Empty matrix: no receiver listens to anyone.", "Matriu buida: cap receptor no escolta ningú."],
  "Cada receptor escucha a un solo emisor; un emisor puede llegar a muchos receptores. Pulsa una casilla para suscribir o quitar. Las casillas rayadas no valen: un equipo no se escucha a sí mismo.": ["Each receiver listens to one sender only; one sender can reach many receivers. Tap a cell to subscribe or remove. Hatched cells are not allowed: a device does not listen to itself.", "Cada receptor escolta un sol emissor; un emissor pot arribar a molts receptors. Prem una casella per subscriure o treure. Les caselles ratllades no valen: un equip no s'escolta a si mateix."],
  "Cifras orientativas: unos 1,5 Mbps por canal a 48 kHz y el doble a 96 kHz. En la práctica: conmutador gigabit gestionado, reloj PTP único, QoS por DSCP y cableado Cat 5e o superior.": ["Indicative figures: about 1.5 Mbps per channel at 48 kHz and double at 96 kHz. In practice: managed gigabit switch, a single PTP clock, DSCP QoS and Cat 5e or better cabling.", "Xifres orientatives: uns 1,5 Mbps per canal a 48 kHz i el doble a 96 kHz. A la pràctica: commutador gigabit gestionat, un sol rellotge PTP, QoS per DSCP i cablejat Cat 5e o superior."],
  "Esquema": ["Diagram", "Esquema"],
  "Carga según el número de altavoces": ["Load by number of speakers", "Càrrega segons el nombre d'altaveus"],
  "altavoces": ["speakers", "altaveus"],
  "AMPLI": ["AMP", "AMPLI"],
  "En serie los ohmios se suman; en paralelo se dividen. Serie-paralelo: ramas de dos altavoces en serie conectadas en paralelo (si el número es impar, una rama queda con un solo altavoz).": ["In series the ohms add; in parallel they divide. Series-parallel: branches of two speakers in series connected in parallel (with an odd number, one branch has a single speaker).", "En sèrie els ohms se sumen; en paral·lel es divideixen. Sèrie-paral·lel: branques de dos altaveus en sèrie connectades en paral·lel (si el nombre és senar, una branca té un sol altaveu)."],
  "Con altavoces idénticos el reparto de potencia es igual, salvo en serie-paralelo con número impar: el altavoz solitario recibe más. Usa un número par. Valores orientativos: confirma siempre la carga mínima en la ficha del amplificador.": ["With identical speakers the power is shared equally, except in series-parallel with an odd number: the lone speaker gets more. Use an even number. Indicative values: always confirm the minimum load on the amplifier data sheet.", "Amb altaveus idèntics el repartiment de potència és igual, tret de sèrie-paral·lel amb nombre senar: l'altaveu solitari rep més. Fes servir un nombre parell. Valors orientatius: confirma sempre la càrrega mínima a la fitxa de l'amplificador."],
  "IDEAL: entre el mínimo y 4 veces el mínimo; AL LÍMITE: hasta un 25 % por encima del mínimo; PELIGRO: por debajo del mínimo.": ["IDEAL: between the minimum and 4 times the minimum; AT THE LIMIT: up to 25 % above the minimum; DANGER: below the minimum.", "IDEAL: entre el mínim i 4 vegades el mínim; AL LÍMIT: fins a un 25 % per sobre del mínim; PERILL: per sota del mínim."],
  "Ejemplo": ["Example", "Exemple"],
  "Mis altavoces": ["My speakers", "Els meus altaveus"],
  "Hotel": ["Hotel", "Hotel"],
  "Tienda": ["Shop", "Botiga"],
  "Colegio": ["School", "Escola"],
  "Altavoces del tipo 1": ["Speakers of type 1", "Altaveus del tipus 1"],
  "Toma del tipo 1": ["Tap of type 1", "Presa del tipus 1"],
  "Altavoces del tipo 2": ["Speakers of type 2", "Altaveus del tipus 2"],
  "Toma del tipo 2": ["Tap of type 2", "Presa del tipus 2"],
  "Margen de potencia del amplificador": ["Amplifier power margin", "Marge de potència de l'amplificador"],
  "Suma de vatios de la línea": ["Sum of line watts", "Suma de watts de la línia"],
  "Con el margen": ["With the margin", "Amb el marge"],
  "potencia mínima del amplificador": ["minimum amplifier power", "potència mínima de l'amplificador"],
  "Etapa sugerida": ["Suggested amplifier", "Etapa suggerida"],
  "tamaño estándar": ["standard size", "mida estàndard"],
  "más de 2400 W: reparte en varias líneas": ["over 2400 W: split into several lines", "més de 2400 W: reparteix en diverses línies"],
  "Carga de la etapa": ["Amplifier utilization", "Ocupació de l'etapa"],
  "Corriente de la línea": ["Line current", "Corrent de la línia"],
  "Total": ["Total", "Total"],
  "0,75 W": ["0.75 W", "0,75 W"],
  "1,5 W": ["1.5 W", "1,5 W"],
  "suma de todas las tomas": ["sum of all taps", "suma de totes les preses"],
  "Tipo": ["Type", "Tipus"],
  "Toma": ["Tap", "Presa"],
  "En 70 / 100 V no se calculan ohmios de cada altavoz: cada uno lleva un transformador y un selector de potencia (toma). Se suman los vatios de todas las tomas y se añade el margen (20 % de fábrica).": ["At 70 / 100 V you do not work out ohms per speaker: each one has a transformer and a power selector (tap). The watts of all taps are added and the margin is applied (20 % by default).", "A 70 / 100 V no es calculen ohms de cada altaveu: cadascun porta un transformador i un selector de potència (presa). Se sumen els watts de totes les preses i s'afegeix el marge (20 % de fàbrica)."],
  "La etapa se elige de la serie estándar 60 · 120 · 240 · 320 · 480 · 640 · 960 · 1200 · 1600 · 2400 W. Para la pérdida en el cable usa «Cable de altavoz · línea de 70 / 100 V».": ["The amplifier comes from the standard series 60 · 120 · 240 · 320 · 480 · 640 · 960 · 1200 · 1600 · 2400 W. For the cable loss use “Speaker cable · 70 / 100 V line”.", "L'etapa s'escull de la sèrie estàndard 60 · 120 · 240 · 320 · 480 · 640 · 960 · 1200 · 1600 · 2400 W. Per a la pèrdua al cable fes servir «Cable d'altaveu · línia de 70 / 100 V»."],
  "Los ejemplos de hotel, tienda y colegio son orientativos.": ["The hotel, shop and school examples are indicative.", "Els exemples d'hotel, botiga i escola són orientatius."]
});
const F = (x, d = 2) => { if (typeof x !== 'number' || !isFinite(x)) return '—'; const en = idioma() === 'en'; return Number(x).toLocaleString(en ? 'en-GB' : 'es-ES', { maximumFractionDigits: d, useGrouping: !en }).replace(/^-(?=0(?:[.,]0+)?$)/, '').replace('-', '−'); };
/* ---------- gráficas (las de la versión clásica, sin cambios) ---------- */
function grafLinea(g) {
  const NAR = typeof matchMedia === 'function' && matchMedia('(max-width: 600px)').matches, W = NAR ? 400 : 600, H = 250, ml = 46, mr = 12, mt = 24, mb = 28,   /* v0.20 · en el móvil el dibujo es más estrecho, así la letra no baja de unos 10 px, y el rótulo del eje va encima de la gráfica */ xs = g.xs, x0 = xs[0], x1 = xs[xs.length - 1];
  const todos = g.series.flatMap(s => s.ys).filter(isFinite); let y0 = g.ymin != null ? g.ymin : Math.min(...todos), y1 = g.ymax != null ? g.ymax : Math.max(...todos);
  const paso = [0.5, 1, 2, 3, 5, 6, 10, 12, 20, 50].find(p => (y1 - y0) / p <= 7) || 100; y0 = Math.floor(y0 / paso) * paso; y1 = Math.ceil(y1 / paso) * paso; if (y1 === y0) y1 = y0 + paso;
  const X = (x) => ml + (g.log ? Math.log(x / x0) / Math.log(x1 / x0) : (x - x0) / (x1 - x0)) * (W - ml - mr), Y = (y) => mt + (1 - (Math.min(y1, Math.max(y0, y)) - y0) / (y1 - y0)) * (H - mt - mb);
  let h = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T(g.tit))}">`;
  for (let y = y0; y <= y1 + 1e-9; y += paso) h += `<line x1="${ml}" x2="${W - mr}" y1="${Y(y)}" y2="${Y(y)}" stroke="rgba(255,255,255,.08)"/><text x="${ml - 6}" y="${Y(y) + 4}" font-size="11" text-anchor="end" style="fill:var(--txt)">${F(y, 1)}</text>`;
  const marcas = []; if (g.log) { for (let d = Math.pow(10, Math.floor(Math.log10(x0))); d <= x1; d *= 10) [1, 2, 5].forEach(m => { if (d * m >= x0 * 0.999 && d * m <= x1 * 1.001) marcas.push(d * m); }); } else for (let i = 0; i <= 5; i++) marcas.push(x0 + (x1 - x0) * i / 5);
  marcas.forEach(x => { h += `<line x1="${X(x)}" x2="${X(x)}" y1="${mt}" y2="${H - mb}" stroke="rgba(255,255,255,.08)"/><text x="${X(x)}" y="${H - mb + 15}" font-size="11" text-anchor="middle" style="fill:var(--txt)">${x >= 1000 ? F(x / 1000, 1) + 'k' : F(x, 1)}</text>`; });
  if (g.marca && g.marca >= x0 && g.marca <= x1) h += `<line x1="${X(g.marca)}" x2="${X(g.marca)}" y1="${mt}" y2="${H - mb}" stroke="#9900ff" stroke-width="1.5" stroke-dasharray="4 4"/>`;
  g.series.forEach(s => { h += `<polyline fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round" points="${s.ys.map((y, i) => X(xs[i]).toFixed(1) + ',' + Y(y).toFixed(1)).join(' ')}"/>`; });
  h += `<text x="${W - mr}" y="${H - 4}" font-size="11" text-anchor="end" style="fill:var(--txt)">${esc(T(g.xlab || ''))}</text><text x="6" y="${mt - 9}" font-size="11" style="fill:var(--txt)">${esc(T(g.ylab || ''))}</text></svg>`;
  if (g.series.length > 1) h += `<div class="ley">${g.series.map(s => `<span><i style="background:${s.color}"></i>${esc(T(s.nom))}</span>`).join('')}</div>`;
  return h;
}
function grafPolar(g) {
  const S = 320, c = S / 2, R = 126, min = g.min || -30;
  let h = `<svg viewBox="0 0 ${S} ${S}" role="img" aria-label="${esc(T(g.tit))}">`;
  for (let d = 0; d >= min; d -= 6) { const r = R * (d - min) / -min; if (r > 0) h += `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="rgba(255,255,255,${d === 0 ? .28 : .09})"/>` + (d < 0 && d > min ? `<text x="${c + 3}" y="${c - r + 11}" font-size="9" style="fill:var(--txt)">${d}</text>` : ''); }
  for (let a = 0; a < 360; a += 30) { const s = Math.sin(a * Math.PI / 180), k = Math.cos(a * Math.PI / 180); h += `<line x1="${c}" y1="${c}" x2="${c + R * s}" y2="${c - R * k}" stroke="rgba(255,255,255,.08)"/><text x="${c + (R + 15) * s}" y="${c - (R + 15) * k + 4}" font-size="10" text-anchor="middle" style="fill:var(--txt)">${a > 180 ? a - 360 : a}°</text>`; }
  g.series.forEach(s => { const p = s.pts.map((d, a) => { const r = R * Math.max(0, (Math.min(0, d) - min) / -min), t = a * Math.PI / 180; return (c + r * Math.sin(t)).toFixed(1) + ',' + (c - r * Math.cos(t)).toFixed(1); }); h += `<polygon points="${p.join(' ')}" fill="${s.color}22" stroke="${s.color}" stroke-width="2" stroke-linejoin="round"/>`; });
  return h + `<text x="${c}" y="${S - 4}" font-size="10" text-anchor="middle" style="fill:var(--txt)">dB · 0° = ${esc(T('delante'))}</text></svg>`;
}
function grafPlanta(g) {
  const W = 600, k = Math.min((W - 20) / g.L, 300 / g.W), w = g.L * k, hh = g.W * k, H = hh + 20, ox = (W - w) / 2, oy = 10;
  let h = `<svg viewBox="0 0 ${W} ${H.toFixed(0)}" role="img" aria-label="${esc(T(g.tit))}"><rect x="${ox}" y="${oy}" width="${w}" height="${hh}" fill="#17171a" stroke="#74747b" stroke-width="1.5"/><clipPath id="hw-sala"><rect x="${ox}" y="${oy}" width="${w}" height="${hh}"/></clipPath><g clip-path="url(#hw-sala)">`;
  if (g.nx * g.ny <= 600) for (let i = 0; i < g.nx; i++) for (let j = 0; j < g.ny; j++) { const x = ox + (i + .5) * w / g.nx, y = oy + (j + .5) * hh / g.ny; h += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(g.r * k).toFixed(1)}" fill="rgba(0,255,4,.10)" stroke="rgba(0,255,4,.45)"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="#00ff04"/>`; }
  return h + `</g><text x="${W / 2}" y="${H - 1}" font-size="11" text-anchor="middle" style="fill:var(--txt)">${F(g.L, 1)} × ${F(g.W, 1)} m</text></svg>`;
}
/* v3.44 · esquema de conexión de los altavoces (serie, paralelo o serie-paralelo) y de la carga que ve el amplificador */
/* v3.45 · matriz de suscripciones: filas = receptores, columnas = emisores; cada casilla es un botón con estado (aria-pressed) */
function grafMatriz(g) {
  const on = new Set(g.m.map((x) => x.join('>'))), nt = RED_TX.length, nr = RED_RX.length, primero = (L, i) => !i || L[i - 1][0] !== L[i][0];
  const rxL = RED_RX.map(([d, n]) => T(RED_EQ[d]) + ' · ' + T(n)), txL = RED_TX.map(([d, n]) => T(RED_EQ[d]) + ' · ' + T(n));
  let h = `<div class="dm" role="group" aria-label="${esc(T(g.tit))}" style="--nt:${nt};--nr:${nr}">`;
  RED_TX.forEach(([d], i) => { if (!primero(RED_TX, i)) return; let n = 1; while (RED_TX[i + n] && RED_TX[i + n][0] === d) n++; h += `<div class="dm-h dm-eq${n > 1 ? '' : ' vacio'}" style="grid-column:${i + 2}/span ${n};grid-row:1">${n > 1 ? esc(T(RED_EQ[d])) : ''}</div>`; });
  RED_TX.forEach(([, nom], i) => { h += `<div class="dm-h dm-tx" style="grid-column:${i + 2};grid-row:2"><span>${esc(T(nom))}</span></div>`; });
  RED_RX.forEach(([dr, nom], r) => {
    const pr = primero(RED_RX, r), cl = pr ? ' dm-1' : '';
    h += `<div class="dm-h dm-rx${cl}" style="grid-row:${r + 3};grid-column:1">${pr ? `<small>${esc(T(RED_EQ[dr]))}</small>` : ''}<span>${esc(T(nom))}</span></div>`;
    RED_TX.forEach(([dt, tn], t) => {
      const st = `style="grid-row:${r + 3};grid-column:${t + 2}"`;
      if (dr === dt) h += `<div class="dm-c no${cl}" ${st} aria-hidden="true"></div>`;
      else { const a = on.has(r + '>' + t); h += `<button type="button" class="dm-c${a ? ' on' : ''}${cl}" ${st} data-acc="dm:${r}:${t}" aria-pressed="${a}" aria-label="${esc(rxL[r] + ' ← ' + txL[t])}">${a ? '●' : ''}</button>`; }
    });
  });
  return h + '</div>';
}
function grafCircuito(g) {
  const col = { P: 'var(--rojo)', L: 'var(--ambar)', I: 'var(--verde-txt)', H: 'var(--verde-txt)' }[g.est] || 'var(--verde-txt)', MAXD = 5, W = 380, TOP = 46, BOT = 204, X0 = 134;
  const sp = (x, y, z, lado) => `<g><rect x="${x - 13}" y="${y - 17}" width="26" height="34" rx="5" fill="var(--blk)" stroke="${col}" stroke-width="2"/><circle cx="${x}" cy="${y + 4}" r="7" fill="none" stroke="${col}" stroke-width="2"/><circle cx="${x}" cy="${y - 8}" r="2.5" fill="${col}"/><text x="${lado ? x + 18 : x}" y="${lado ? y + 4 : y + 30}" font-size="15" font-weight="700" text-anchor="${lado ? 'start' : 'middle'}" style="fill:var(--txt);paint-order:stroke;stroke:var(--blk);stroke-width:4px">${esc(String(z))} Ω</text></g>`;
  const ln = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--tenue)" stroke-width="2.5" stroke-linecap="round"/>`;
  const n = Math.max(1, Math.round(g.n)), z = g.z;
  let h = `<svg viewBox="0 0 ${W} 236" role="img" aria-label="${esc(T(g.tit) + ': ' + n + ' × ' + z + ' Ω · ' + T(CONEXIONES[g.con] || '') + ' = ' + F(g.zt, 2) + ' Ω · ' + T(ESTADOS_CARGA[g.est] || ''))}">`, mas = '';
  const amp = `<rect x="8" y="84" width="90" height="82" rx="9" fill="var(--blk)" stroke="${col}" stroke-width="2.5"/><text x="52" y="112" font-size="18" font-weight="800" text-anchor="middle" style="fill:var(--txt)">${esc(T('AMPLI'))}</text><text x="52" y="136" font-size="17" font-weight="800" text-anchor="middle" style="fill:${col}">${esc(F(g.zt, 2))} Ω</text><text x="52" y="157" font-size="12" font-weight="800" text-anchor="middle" style="fill:${col}">${g.est === 'P' ? '▲ ' : g.est === 'L' ? '! ' : '✓ '}${esc(T(ESTADOS_CARGA[g.est] || ''))}</text><text x="104" y="100" font-size="16" font-weight="800" style="fill:var(--txt)">+</text><text x="104" y="154" font-size="16" font-weight="800" style="fill:var(--txt)">−</text>`;
  h += ln(98, 106, 118, 106) + ln(118, 106, 118, TOP) + ln(118, TOP, X0, TOP) + ln(98, 144, 118, 144) + ln(118, 144, 118, BOT) + ln(118, BOT, X0, BOT);
  if (g.con === 's') {
    const k = Math.min(n, MAXD), dx = (W - X0 - 40) / k, xe = X0 + dx * k;
    h += ln(X0, TOP, xe, TOP) + ln(xe, TOP, xe, BOT) + ln(X0, BOT, xe, BOT);
    for (let i = 0; i < k; i++) h += sp(X0 + dx * (i + .5), TOP, z, 0).replace(`y="${TOP + 30}"`, `y="${TOP + 38}"`);
    if (n > k) mas = `+${n - k}`;
  } else if (g.con === 'sp') {
    const nr = Math.min(Math.floor(n / 2), 4), ramas = Array.from({ length: nr }, () => 2); if (n % 2 && nr < 4) ramas.push(1);
    const k = Math.min(ramas.length, 4), dx = (W - X0 - 40) / k, xe = X0 + dx * (k - .5);
    h += ln(X0, TOP, xe, TOP) + ln(X0, BOT, xe, BOT);
    for (let i = 0; i < k; i++) { const x = X0 + dx * (i + .5), m = ramas[i], ys = m === 2 ? [(TOP + BOT) / 2 - 36, (TOP + BOT) / 2 + 40] : [(TOP + BOT) / 2];
      h += ln(x, TOP, x, BOT) + ys.map((y) => sp(x, y, z, 1)).join(''); }
    if (Math.floor(n / 2) + (n % 2) > ramas.length) mas = `+${Math.floor(n / 2) + (n % 2) - ramas.length}`;
  } else {
    const k = Math.min(n, 4), dx = (W - X0 - 40) / k, xe = X0 + dx * (k - .5);
    h += ln(X0, TOP, xe, TOP) + ln(X0, BOT, xe, BOT);
    for (let i = 0; i < k; i++) { const x = X0 + dx * (i + .5); h += ln(x, TOP, x, (TOP + BOT) / 2 - 17) + ln(x, (TOP + BOT) / 2 + 36, x, BOT) + sp(x, (TOP + BOT) / 2, z, 0); }
    if (n > k) mas = `+${n - k}`;
  }
  if (mas) h += `<text x="${W - 16}" y="${(TOP + BOT) / 2 + 4}" font-size="17" font-weight="800" text-anchor="end" style="fill:var(--tenue)">${mas}</text>`;
  return h + amp + `</svg>`;
}
function grafDip(g) {
  let h = `<svg viewBox="0 0 400 110" role="img" aria-label="${esc(T(g.tit))}"><rect x="8" y="8" width="384" height="94" rx="8" fill="#1b2a6b" stroke="#000"/><text x="20" y="26" font-size="11" style="fill:#fff">ON</text>`;
  g.bits.forEach((b, i) => { const x = 28 + i * 40; h += `<rect x="${x}" y="32" width="24" height="44" rx="3" fill="#0c1233" stroke="#000"/><rect x="${x + 3}" y="${b ? 35 : 55}" width="18" height="18" rx="2" fill="${b ? '#00ff04' : '#e8e8ec'}"/><text x="${x + 12}" y="92" font-size="11" text-anchor="middle" style="fill:#fff">${1 << i}</text>`; });
  return h + `</svg>`;
}
function grafConector(g) {
  if (['trs', 'ts', 'mini'].includes(g.con)) { const n = g.con === 'ts' ? 2 : 3, et = n === 3 ? ['Punta', 'Anillo', 'Cuerpo'] : ['Punta', 'Cuerpo'];
    let h = `<svg viewBox="0 0 600 150" role="img" aria-label="${esc(T(g.tit))}"><rect x="330" y="35" width="250" height="70" rx="10" fill="#2d2d31" stroke="#000"/><rect x="${n === 3 ? 150 : 110}" y="52" width="${n === 3 ? 180 : 220}" height="36" fill="#c9c9ce" stroke="#000"/>`;
    if (n === 3) h += `<rect x="96" y="52" width="46" height="36" fill="#c9c9ce" stroke="#000"/><rect x="142" y="52" width="8" height="36" fill="#111"/>`;
    h += `<path d="M${n === 3 ? 88 : 102} 52h-44l-22 10v16l22 10h44z" fill="#c9c9ce" stroke="#000"/><rect x="${n === 3 ? 88 : 102}" y="52" width="8" height="36" fill="#111"/>`;
    const xs = n === 3 ? [50, 119, 240] : [56, 220]; et.forEach((e, i) => { h += `<line x1="${xs[i]}" y1="92" x2="${xs[i]}" y2="118" stroke="#00ff04"/><text x="${xs[i]}" y="134" font-size="13" text-anchor="middle" style="fill:#f2f2f3">${esc(T(e))}</text>`; });
    return h + `</svg>`; }
  if (g.con === 'rj45') { const col = ['#ff9a2e', '#ff9a2e', '#2fd23a', '#2a7cff', '#2a7cff', '#2fd23a', '#9a6a3c', '#9a6a3c'];
    let h = `<svg viewBox="0 0 600 150" role="img" aria-label="${esc(T(g.tit))}"><rect x="130" y="14" width="340" height="104" rx="8" fill="#2d2d31" stroke="#000"/>`;
    col.forEach((c, i) => { const x = 150 + i * 38, raya = i % 2 === 0; h += `<rect x="${x}" y="28" width="26" height="62" rx="3" fill="${raya ? '#f2f2f3' : c}" stroke="#000"/>${raya ? `<rect x="${x + 9}" y="28" width="8" height="62" fill="${c}"/>` : ''}<text x="${x + 13}" y="108" font-size="12" text-anchor="middle" style="fill:#f2f2f3">${i + 1}</text>`; });
    return h + `<text x="300" y="140" font-size="11.5" text-anchor="middle" style="fill:var(--txt)">${esc(T('Pestaña hacia abajo y contactos hacia ti: el 1, a la izquierda'))}</text></svg>`; }
  return '';
}
// mapa de cobertura: suma coherente de las fuentes con caída 1/r; 0 dB = las fuentes en fase a 10 m
const PALETA = [[11, 16, 48], [18, 68, 196], [0, 180, 255], [0, 255, 4], [255, 225, 0], [255, 77, 94]];
function pintarMapa(cv, g) {
  const n = 110, ctx = cv.getContext('2d'), img = ctx.createImageData(n, n), k = 2 * Math.PI * g.f / g.c, w = 2 * Math.PI * g.f, ref = g.fuentes.length / 10, cx = g.fuentes.reduce((a, q) => a + q.x, 0) / g.fuentes.length, cy = g.fuentes.reduce((a, q) => a + q.y, 0) / g.fuentes.length;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = cx + (i + .5 - n / 2) * g.lado / n, y = cy - (j + .5 - n / 2) * g.lado / n; let re = 0, im = 0;
    for (const q of g.fuentes) { const r = Math.max(0.5, Math.hypot(x - q.x, y - q.y)), ph = -k * r - w * q.tau; re += q.pol * Math.cos(ph) / r; im += q.pol * Math.sin(ph) / r; }
    const d = 20 * Math.log10(Math.max(1e-9, Math.hypot(re, im) / ref)), t = Math.min(1, Math.max(0, (d + 30) / 36)) * (PALETA.length - 1), a = Math.floor(Math.min(PALETA.length - 2, t)), fr = t - a, o = (j * n + i) * 4;
    for (let c = 0; c < 3; c++) img.data[o + c] = PALETA[a][c] + (PALETA[a + 1][c] - PALETA[a][c]) * fr; img.data[o + 3] = 255; }
  const tmp = document.createElement('canvas'); tmp.width = tmp.height = n; tmp.getContext('2d').putImageData(img, 0, 0);
  ctx.imageSmoothingEnabled = true; ctx.drawImage(tmp, 0, 0, cv.width, cv.height);
  const s = cv.width / g.lado; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; g.fuentes.forEach(q => { ctx.beginPath(); ctx.arc(cv.width / 2 + (q.x - cx) * s, cv.height / 2 - (q.y - cy) * s, 4, 0, 7); ctx.fill(); ctx.stroke(); });
  ctx.font = '700 15px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.shadowColor = '#000'; ctx.shadowBlur = 4; ctx.fillText('▲ ' + T('público'), cv.width / 2, 22); ctx.shadowBlur = 0;
}
/* ---------- estado (el mismo de la versión clásica: se comparte) ---------- */
let E = { sel: 'spl', vals: {}, vis: {} };
try { const g = lee('systems_estado'); const ob = (x) => x && typeof x === 'object' && !Array.isArray(x); if (ob(g) && ob(g.vals) && CALC.some((c) => c.id === g.sel)) { const ids = new Set(CALC.map((c) => c.id)), vals = {}; Object.keys(g.vals).forEach((k) => { if (ids.has(k) && ob(g.vals[k])) vals[k] = g.vals[k]; }); const ult = {}; if (ob(g.ult)) Object.keys(g.ult).forEach((k) => { if (ids.has(g.ult[k]) && typeof k === 'string') ult[k] = g.ult[k]; }); E = { sel: g.sel, vals, vis: ob(g.vis) ? g.vis : {}, ult }; } } catch (e) {}
const porId = (id) => CALC.find((c) => c.id === id) || CALC[0];
/* v3.27 · un campo con «brian» toma su valor por defecto del servidor, y si no llega, el del código */
const defDe = (f) => { if (!f.brian) return f.def; const n = BP(f.brian, f.def); return typeof n === 'number' && isFinite(n) && n >= (f.min ?? -Infinity) && n <= (f.max ?? Infinity) ? n : f.def; };
const valores = (c) => { const g = (E.vals[c.id] && typeof E.vals[c.id] === 'object' && !Array.isArray(E.vals[c.id])) ? E.vals[c.id] : (E.vals[c.id] = {}); c.campos.forEach((f) => { if (g[f.k] === undefined || (f.paso === 1 && typeof g[f.k] === 'number' && !Number.isInteger(g[f.k])) || (f.ops ? !f.ops.some((o) => o[0] === g[f.k]) : (typeof g[f.k] !== 'number' || !isFinite(g[f.k]) || g[f.k] < (f.min ?? -Infinity) || g[f.k] > (f.max ?? Infinity)))) g[f.k] = defDe(f); }); if (c.norm) c.norm(g); return g; };
const visibles = (c, v) => c.campos.filter((f) => !f.si || f.si(v));
const grupoDe = (c) => GRUPOS.find((g) => g[0] === c.g) || GRUPOS[0];
const fmtV = (f, v) => f.ops ? T((f.ops.find((o) => o[0] === v[f.k]) || ['', ''])[1]) : F(v[f.k], 3) + (f.uni ? ' ' + f.uni : '');

function vistasDe(r) {
  const CORTO = { polar: 'Polar', mapa: 'Mapa', linea: 'Curva', planta: 'Planta', dip: 'DIP', color: 'Color', circuito: 'Esquema', conector: 'Conector', matriz: 'Matriz' };
  const L = (r.grafs || []).map((g, i) => ({ k: 'g' + i, nom: T(g.tit), corto: T(CORTO[g.tipo] || 'Gráfica'), g, i })).filter((x) => x.g.tipo !== 'conector' || grafConector(x.g));
  if (r.tabla) L.push({ k: 'tabla', nom: T('Tabla'), corto: T('Tabla') });
  L.push({ k: 'notas', nom: T('Notas'), corto: T('Notas') }); L.push({ k: 'resumen', nom: T('Resumen'), corto: T('Resumen') });
  return L;
}
const COLEST = { mal: 'var(--rojo)', av: 'var(--ambar)', ok: 'var(--verde-txt)' }, CLASE_EST = { P: 'mal', L: 'av', I: 'ok', H: 'ok' };
function vistaHTML(x, r) {
  if (!x) return '';
  if (x.k === 'tabla') return `<div class="vis texto"><table class="tabla"><thead><tr>${r.tabla.cab.map((h) => `<th>${esc(T(h))}</th>`).join('')}</tr></thead><tbody>${r.tabla.filas.map((f) => `<tr>${f.map((c) => `<td>${esc(T(String(c)))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if (x.k === 'resumen') return `<div class="vis texto"><div class="resumen">${(r.res || []).map((q, i) => `<div><div class="t">${esc(T(q[0]))}</div><div class="v${r.est && i === r.estFila ? " " + CLASE_EST[r.est] : ""}">${esc(T(String(q[1])))}<small>${esc(T(q[2] || ''))}</small></div>${q[3] ? `<div class="s">${esc(T(q[3]))}</div>` : ''}</div>`).join('') || `<p class="ayuda">${T('Sin más cifras')}</p>`}</div></div>`;
  if (x.k === 'notas') return `<div class="vis texto notas">${(r.notas || []).map((n) => `<p>${esc(T(n))}</p>`).join('')}</div>`;
  const g = x.g, cab = `<h3>${esc(T(g.tit))}${g.sub ? `<small>${esc(T(g.sub))}</small>` : ''}</h3>`;
  const cu = { linea: grafLinea, polar: grafPolar, planta: grafPlanta, dip: grafDip, circuito: grafCircuito, conector: grafConector, matriz: grafMatriz }[g.tipo];
  if (cu) return `<div class="vis${g.tipo === 'matriz' ? ' vis-dm' : ''}">${g.tipo === 'matriz' ? '' : cab}${cu(g)}</div>`;
  if (g.tipo === 'mapa') return `<div class="vis">${cab}<canvas width="440" height="440" data-mapa="${x.i}" role="img" aria-label="${esc(T(g.tit))}"></canvas><div class="escala"><span>−30 dB</span><span class="b"></span><span>+6 dB</span></div></div>`;
  if (g.tipo === 'color') return `<div class="vis">${cab}<div class="muestra" style="background:${g.hex}"></div></div>`;
  return '';
}
const vista = (r) => { const L = vistasDe(r), c = porId(E.sel); return L.find((x) => x.k === (E.vis[c.id] || [])[0]) || L[0]; };

function calcula() {
  const c = porId(E.sel), v = valores(c); let r;
  try { r = c.calc(v, F) || {}; } catch (e) { console.error(e); r = { res: [], notas: [] }; }
  r.c = c; r.sem = 'V'; r.semTxt = T(c.nom);
  const q = (r.res || [])[0]; r.lineaTxt = T(c.nom) + (q ? ' · ' + T(q[0]) + ': ' + T(String(q[1])) + ' ' + T(q[2] || '') : '');
  r.linea = `<b>${esc(T(c.nom))}</b>${q ? ` · ${esc(T(q[0]))}: <b>${esc(T(String(q[1])))}</b> ${esc(T(q[2] || ''))}` : ''}`;
  guarda('systems_estado', E); return r;
}
function esquema(r) {
  const L = vistasDe(r), va = vista(r);
  const extra = L.length > 1 ? `<span class="vistas" role="group">${L.map((x) => `<button type="button" data-acc="v:${x.k}" aria-pressed="${x.k === va.k}">${esc(x.corto)}</button>`).join('')}</span>` : '';
  return { tit: va.g ? va.nom : T(r.c.nom), ic: 'grafica', html: vistaHTML(va, r), extra };
}
function resultado(r) {
  const L = vistasDe(r).filter((x) => x.k === 'resumen' || x.k === 'notas' || x.k === 'tabla').reverse();
  return L.map((x) => vistaHTML(x, r).replace('class="vis texto', 'class="vis texto vis-r')).join('');
}
const cifras = (r) => (r.res || []).slice(0, 6).map((q, i) => ({ c: r.est ? (i === r.estFila ? COLEST[CLASE_EST[r.est]] : 'var(--azul)') : undefined, t: q[0], v: T(String(q[1])), u: T(q[2] || ''), s: q[3] ? T(q[3]) : (i === 5 && r.res.length > 6 ? r.res.slice(6).map((z) => T(z[0]) + ' ' + T(String(z[1])) + ' ' + T(z[2] || '')).join(' · ') : ''), ic: 'grafica' }));
function campoHTML(f, v) {
  if (f.ops) { if (f.sel || f.ops.length > 4) return etq(f.lab) + `<select class="sel" data-sel="op:${f.k}" aria-label="${esc(T(f.lab))}">${f.ops.map((o, i) => `<option value="${i}"${o[0] === v[f.k] ? ' selected' : ''}>${esc(T(o[1]))}</option>`).join('')}</select>`;
    return etq(f.lab) + togs('op:' + f.k, f.ops.map((o, i) => [i, o[1]]), f.ops.findIndex((o) => o[0] === v[f.k]), f.ops.length === 2 ? 'dos' : ''); }
  return etq(f.lab) + num(f.k, '', v[f.k], f.uni || '', f.paso, f.min, f.max).replace('<label for="n-' + f.k + '"></label>', '').replace('<input id=', '<input aria-label="' + esc(T(f.lab)) + '" id=');
}
function datos(r) {
  const c = porId(E.sel), v = valores(c), lista = CALC.filter((x) => x.g === c.g), campos = visibles(c, v);
  return [{ tit: 'Calculadores', ic: 'lista', ac: 'var(--verde-txt)', html: `<select class="sel" data-sel="grupo" aria-label="${esc(T('Grupo'))}">${GRUPOS.map((g) => `<option value="${g[0]}"${g[0] === c.g ? ' selected' : ''}>${esc(T(g[1]))}</option>`).join('')}</select><div class="lista-c">${lista.map((x) => `<button type="button" class="tog" aria-pressed="${x.id === c.id}" data-acc="c:${x.id}"><i></i><span>${esc(T(x.nom))}</span></button>`).join('')}</div>` },
    { tit: 'Datos', ic: 'regla', ac: 'var(--azul)', html: (campos.length ? campos.map((f) => campoHTML(f, v)).join('') : `<p class="ayuda">${T('Sin datos que introducir')}</p>`) + `<div class="pie-b"><button type="button" data-acc="reset">${esc(T('RESTABLECER'))}</button></div>` }];
}
function filas(r) { const c = porId(E.sel), v = valores(c); return [['grupo', 'lista', 'Grupo', T(grupoDe(c)[1])], ['calc', 'res', 'Calculador', T(c.nom)]].concat(visibles(c, v).slice(0, c.filasMax || 5).map((f) => ['f:' + f.k, f.ops ? 'lista' : 'regla', f.lab, fmtV(f, v)])); }
const pasos = () => { const c = porId(E.sel); return ['grupo', 'calc'].concat(visibles(c, valores(c)).slice(0, c.pasosMax || 4).map((f) => 'f:' + f.k)); };
function pregunta(k) {
  const c = porId(E.sel), v = valores(c);
  if (k === 'grupo') return { q: '¿De qué tema?', val: c.g, ops: GRUPOS.map((g) => [g[0], g[1], '', 'lista']), aplica: (g) => { if (g !== c.g) { const p = CALC.find((x) => x.g === g); if (p) E.sel = (E.ult && E.ult[g]) || p.id; } } };
  if (k === 'calc') return { q: '¿Qué quieres calcular?', val: c.id, ops: CALC.filter((x) => x.g === c.g).map((x) => [x.id, x.nom, '', 'res']), aplica: (id) => { E.sel = id; E.ult = E.ult || {}; E.ult[c.g] = id; } };
  if (k.startsWith('f:')) { const f = c.campos.find((x) => x.k === k.slice(2)); if (!f || (f.si && !f.si(v))) return null;
    if (f.ops) return { q: f.lab, val: v[f.k], ops: f.ops.map((o) => [o[0], o[1], '', 'lista']), aplica: (y) => { v[f.k] = y; if (c.alCambiar) c.alCambiar(f.k, v); } };
    return { q: f.lab, nums: [[f.k, f.lab, v[f.k], f.min, f.max, f.uni || '']], aplica: (o) => { v[f.k] = o[f.k]; } }; }
  return null;
}
function pon(k, val) {
  const c = porId(E.sel), v = valores(c);
  if (k === 'grupo') { const p = CALC.find((x) => x.g === val); if (p && p.g !== c.g) E.sel = (E.ult && E.ult[val]) || p.id; return; }
  if (k.startsWith('op:')) { const f = c.campos.find((x) => x.k === k.slice(3)); if (f) { v[f.k] = f.ops[+val][0]; if (c.alCambiar) c.alCambiar(f.k, v); } return; }
  const f = c.campos.find((x) => x.k === k); if (f && isFinite(val)) v[f.k] = Math.min(f.max, Math.max(f.min, +val));
}
const CLAVES = [[/\bdante\b|matriz de audio|suscripci|red de audio|quién escucha|network matrix|who listens|xarxa|matriu/, 'dante'], [/\btomas\b.*(altavoz|transformador|línea)|transformador|suma de vatios|speaker taps|\btomes\b/, 'tomas100'], [/carga del ampli|ohmios del ampli|serie.?paralelo|amplifier load|series.?parallel|càrrega|sèrie.?paral/, 'carga'], [/\bpag\b|\bnag\b|realimentaci|acople|acoplamiento|feedback|realimentació/, 'pagnag'], [/spl|nivel|presión sonora|db spl/, 'spl'], [/suma|sumar/, 'suma'], [/techo|ceiling/, 'techo'], [/aire|absorci/, 'aire'], [/retardo|delay|tiempo/, 'tiempo'], [/longitud de onda|wavelength/, 'onda'], [/line array|transici/, 'transicion'], [/end.?fire/, 'endfire'], [/broadside|subgrave|subwoofer/, 'broadside'],
  [/dbu|dbv|voltios/, 'dbu'], [/\bq\b|ancho de banda/, 'qbw'], [/limitador|limiter/, 'limitador'], [/ganancia|amplificador/, 'ampli'], [/70 ?v|100 ?v|línea de/, 'linea100'], [/cable de altavoz|sección|speaker cable/, 'cable'], [/dmx/, 'dmx'], [/rgb|cmy|color/, 'color'], [/proyector/, 'proyector'],
  [/ohm|joule/, 'ohm'], [/kva|kw|amperios|amps/, 'kva'], [/bpm|tempo/, 'bpm'], [/grabaci|recording/, 'grabacion'], [/nota|note/, 'nota'], [/convert|unidades|units/, 'medidas'], [/pines|pinout|xlr|rj45|jack/, 'pines'], [/polar|micrófono|microphone/, 'micros']];
function pide(t) {
  const s = t.toLowerCase(), h = CLAVES.find(([re]) => re.test(s)); if (!h) return false;
  E.sel = h[1]; const c = porId(E.sel), v = valores(c);
  [...s.matchAll(/(\d+(?:[.,]\d+)?)\s*(m|w|db|hz|°c|v|ω|ohm|a)\b/g)].forEach((m) => { const n = parseFloat(m[1].replace(',', '.')), u = m[2]; const f = visibles(c, v).find((x) => !x.ops && x.uni && x.uni.toLowerCase().startsWith(u === 'ohm' ? 'ω' : u)); if (f) v[f.k] = Math.min(f.max, Math.max(f.min, n)); });
  return true;
}
export default {
  /* v3.32 · el enlace compartido lleva el calculador abierto, sus valores y su vista; al abrirlo se validan con los del calculador */
  estado: {
    reduce: (x) => { const o = { sel: x.sel }; if (x.vals && x.vals[x.sel]) { const v = Object.assign({}, x.vals[x.sel]), c0 = CALC.find((k) => k.id === x.sel); (c0 ? c0.campos : []).forEach((f) => { if (f.brian) delete v[f.k]; }); o.vals = { [x.sel]: v }; } if (x.vis && x.vis[x.sel]) o.vis = { [x.sel]: x.vis[x.sel] }; return o; },
    valida: (x) => { const c = CALC.find((k) => k.id === x.sel); if (!c) return null; const o = { sel: c.id, vals: {}, vis: {} }; let fuera = 0;
      const v = x.vals && x.vals[c.id]; if (v && typeof v === 'object') { const g = {}; Object.keys(v).forEach((k) => { const f = c.campos.find((q) => q.k === k), y = v[k]; if (f && f.brian) { fuera++; return; } if (c.extra && Object.hasOwn(c.extra, k)) { const z = c.extra[k](y); if (z !== undefined) g[k] = z; else fuera++; return; }
        if (f && f.ops ? f.ops.some((op) => op[0] === y) : f && typeof y === 'number' && isFinite(y) && y >= f.min && y <= f.max && !(f.paso === 1 && !Number.isInteger(y))) g[k] = y; else fuera++; }); o.vals[c.id] = g; }
      const w = x.vis && x.vis[c.id]; if (Array.isArray(w) && typeof w[0] === 'string' && /^[\w-]{1,24}$/.test(w[0])) o.vis[c.id] = [w[0]]; else if (w) fuera++;
      return { estado: o, descartados: fuera }; } },
  id: 'audio', nom: 'Audio y escenario', corto: 'AUDIO', ic: 'onda', ejemplo: 'Escríbela: «SPL a 20 m con 98 dB y 1000 W»',
  info: 'Los calculadores de sonido, cableado, electricidad, iluminación y música: SPL, arrays, subgraves, cable de altavoz, kVA, DMX…',
  calcula, filas, pasos, pregunta, datos, resultado, cifras, pide, esquema,
  reconoce: (t) => CLAVES.some(([re]) => re.test(t.toLowerCase())),
  set: pon, num: pon,
  pm: (k, d) => { const c = porId(E.sel), f = c.campos.find((x) => x.k === k); if (!f) return; const v = valores(c), dec = (String(f.paso).split('.')[1] || '').length; v[f.k] = Math.min(f.max, Math.max(f.min, +(v[f.k] + d * f.paso).toFixed(dec))); },
  accion: (a) => { const c = porId(E.sel); if (a === 'reset') delete E.vals[c.id]; else if (a.startsWith('c:')) { E.sel = a.slice(2); E.ult = E.ult || {}; E.ult[c.g] = E.sel; } else if (a.startsWith('v:')) { E.vis[c.id] = [a.slice(2)]; } else if (c.onAcc) c.onAcc(a, valores(c)); },
  reset: () => { E = { sel: 'spl', vals: {}, vis: {} }; }, foto: () => JSON.parse(JSON.stringify(E)), vuelve: (x) => { if (x) E = x; },
  despues: (raiz, r) => { (r.grafs || []).forEach((g, i) => { if (g.tipo === 'mapa') raiz.querySelectorAll(`canvas[data-mapa="${i}"]`).forEach((cv) => pintarMapa(cv, g)); }); },
};
