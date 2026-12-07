// SYSTEMS · módulo ELECTRÓNICA: como en SCREENS, para UNA o VARIAS pantallas y para LED, PROYECCIÓN o DISPLAYS.
// LED: procesador, líneas, reparto de la señal, fibra con sus conversores CVT10 y backup (motor común de SCREENS, comun/electronica.js).
// PROYECCIÓN y DISPLAYS: conmutador (selector, distribuidor o matriz), blending, videowall y el cable o extensor de cada tramo.
// Solo con las marcas de las listas del servidor. GPL-3.0 · mediaservi.com
import { T, TM, N, esc, okUrl, textos, lee, guarda, togs, tog, num, etq, lang, formato } from './util.js';
import { equipos, esInterno, P as BP } from './listas.js';
import { tramo, conmutador, RES } from './conectividad.js';
import { TR_ELEC } from './tr-electronica.js';
/* v3.26 · los Mpx del motor común llegan con punto («2.3 Mpx»): en castellano y catalán, con coma, como el resto de cifras */
const MPX = (s) => lang() === 'en' ? s : String(s).replace(/(\d)\.(\d+)(?=\s*Mpx)/g, '$1,$2');
import { html as softHTML, aplica as softAplica } from '../comun/software.js';   /* v3.5 · aplicaciones de los reproductores NovaStar */
textos(TR_ELEC);
textos({
  'Nube': ['Cloud', 'Núvol'],
  /* v3.5 */
  'Hacen falta {m} salidas {r} y la fuente tiene {n}.': ['{m} {r} outputs are needed and the source has {n}.', 'Calen {m} sortides {r} i la font en té {n}.'],
  'Imagen plegada: {k} tiras de {w} × {h} px en cada salida, una encima de otra (la fuente saca una resolución a medida y el procesador la recoloca).': ['Folded image: {k} strips of {w} × {h} px in each output, one above the other (the source outputs a custom resolution and the processor rearranges it).', 'Imatge plegada: {k} tires de {w} × {h} px a cada sortida, una sobre l\'altra (la font treu una resolució a mida i el processador la recol·loca).'],
  'Ningún procesador de la lista llega a {px} Mpx y {w} px de ancho con una entrada {t}.': ['No processor in the list reaches {px} Mpx and {w} px wide with one {t} input.', 'Cap processador de la llista arriba a {px} Mpx i {w} px d\'ample amb una entrada {t}.'],
  'NDI llega por la red: hace falta un decodificador NDI que lo pase a HDMI o un procesador con entrada IP. Compruébalo en la ficha.': ['NDI arrives over the network: you need an NDI decoder to HDMI or a processor with an IP input. Check the datasheet.', 'L\'NDI arriba per la xarxa: cal un descodificador NDI que el passi a HDMI o un processador amb entrada IP. Comprova-ho a la fitxa.'],
  'Conexión': ['Connection', 'Connexió'], 'Cable de red Cat6 · hasta 100 m por línea': ['Cat6 network cable · up to 100 m per line', 'Cable de xarxa Cat6 · fins a 100 m per línia'], 'Refresco': ['Refresh', 'Refresc'], 'Máximo por salida': ['Maximum per output', 'Màxim per sortida'], 'Backup': ['Backup', 'Backup'], 'Sí': ['Yes', 'Sí'], 'No': ['No', 'No'], 'Líneas duplicadas 1:1': ['Lines duplicated 1:1', 'Línies duplicades 1:1'], 'Sin líneas de reserva': ['No spare lines', 'Sense línies de reserva'],
  'Conector de la salida': ['Output connector', 'Connector de la sortida'], 'máximo': ['maximum', 'màxim'], '1920 × 1080 a 60 Hz': ['1920 × 1080 at 60 Hz', '1920 × 1080 a 60 Hz'], '4096 × 2160 a 60 Hz': ['4096 × 2160 at 60 Hz', '4096 × 2160 a 60 Hz'], '7680 × 4320 a 60 Hz': ['7680 × 4320 at 60 Hz', '7680 × 4320 a 60 Hz'], '3840 × 2160 a 60 Hz': ['3840 × 2160 at 60 Hz', '3840 × 2160 a 60 Hz'], 'Por la red (IP): hasta 4K60': ['Over the network (IP): up to 4K60', 'Per la xarxa (IP): fins a 4K60'],
  'Elegido': ['Chosen', 'Triat'], 'Elegir': ['Choose', 'Triar'], 'Volver a la recomendada': ['Back to the recommended one', 'Tornar a la recomanada'], 'Por qué no hay solución': ['Why there is no solution', 'Per què no hi ha solució'], 'Equipo': ['Unit', 'Equip'], 'Le falta': ['What it lacks', 'Què li falta'],
  'capacidad {c} Mpx': ['capacity {c} Mpx', 'capacitat {c} Mpx'], 'ancho máximo {w} px': ['maximum width {w} px', 'amplada màxima {w} px'], 'alto máximo {h} px': ['maximum height {h} px', 'alçada màxima {h} px'], '{p} puertos RJ45': ['{p} RJ45 ports', '{p} ports RJ45'], 'sin salida de fibra': ['no fibre output', 'sense sortida de fibra'],
  'Prueba con fibra, con menos píxeles por salida o repartiendo la pantalla en varias zonas.': ['Try fibre, fewer pixels per output or splitting the screen into several zones.', 'Prova amb fibra, amb menys píxels per sortida o repartint la pantalla en diverses zones.'], 'Prueba repartiendo la pantalla en varias zonas o con otra marca.': ['Try splitting the screen into several zones or another brand.', 'Prova repartint la pantalla en diverses zones o amb una altra marca.'],
  'Frontal': ['Front', 'Frontal'], 'Trasera': ['Rear', 'Posterior'], 'Ver en grande': ['View large', 'Veure en gran'],
  'máx.': ['max.', 'màx.'], 'Una entrada {c} menos': ['One {c} input less', 'Una entrada {c} menys'], 'Una entrada {c} más': ['One more {c} input', 'Una entrada {c} més'], 'Otras': ['Others', 'Altres'], 'Añadir una entrada': ['Add an input', 'Afegir una entrada'], '+ Añadir entrada…': ['+ Add input…', '+ Afegir entrada…'], 'Entradas': ['Inputs', 'Entrades'],
  'VGA y CVBS son señales analógicas: hace falta un conversor a HDMI por cada fuente.': ['VGA and CVBS are analogue signals: each source needs an HDMI converter.', 'VGA i CVBS són senyals analògics: cal un convertidor a HDMI per cada font.'],
  'NDI, RJ45 IP y ST 2110 llegan por red: hace falta un decodificador o un procesador con tarjeta de entrada IP.': ['NDI, RJ45 IP and ST 2110 arrive over the network: you need a decoder or a processor with an IP input card.', 'NDI, RJ45 IP i ST 2110 arriben per xarxa: cal un descodificador o un processador amb targeta d\'entrada IP.'],
  'Fibra: un conversor de fibra en cada extremo (300 m en multimodo, 10 km en monomodo).': ['Fibre: a fibre converter at each end (300 m multimode, 10 km single-mode).', 'Fibra: un convertidor de fibra a cada extrem (300 m en multimode, 10 km en monomode).'],
  'USB: el contenido se reproduce desde un reproductor con controladora o un procesador con puerto USB.': ['USB: the content plays from a player with a built-in controller or a processor with a USB port.', 'USB: el contingut es reprodueix des d\'un reproductor amb controladora o un processador amb port USB.'],
  'HDMI 2.1 y DP 1.4 (8K) necesitan un procesador con su tarjeta de entrada: serie H o MX.': ['HDMI 2.1 and DP 1.4 (8K) need a processor with its input card: H or MX series.', 'HDMI 2.1 i DP 1.4 (8K) necessiten un processador amb la seva targeta d\'entrada: sèrie H o MX.'],
  'Color': ['Colour', 'Color'], '8 bit': ['8 bit', '8 bit'], '10 bit': ['10 bit', '10 bit'], 'Imagen': ['Image', 'Imatge'], '3D': ['3D', '3D'], 'HDR': ['HDR', 'HDR'],
  'Con 3D cada puerto carga la mitad de píxeles ({p} px): dos imágenes por cuadro.': ['With 3D each port carries half the pixels ({p} px): two images per frame.', 'Amb 3D cada port carrega la meitat de píxels ({p} px): dues imatges per quadre.'],
  'HDR va siempre a 10 bit.': ['HDR always runs at 10 bit.', 'L\'HDR va sempre a 10 bit.'],
  'A 10 bit cada puerto carga menos píxeles (unos {p} a {hz} Hz) y quedan fuera los equipos que solo trabajan a 8 bit.': ['At 10 bit each port carries fewer pixels (about {p} at {hz} Hz) and units that only work at 8 bit are left out.', 'A 10 bit cada port carrega menys píxels (uns {p} a {hz} Hz) i queden fora els equips que només treballen a 8 bit.'],
  'Fuente': ['Source', 'Font'], 'Un reproductor con controladora': ['A player with built-in controller', 'Un reproductor amb controladora'], 'Guarda los contenidos, sin ordenador': ['Stores the content, no computer', 'Desa els continguts, sense ordinador'], 'Ordenador': ['Computer', 'Ordinador'], 'Reproductor': ['Player', 'Reproductor'], 'Contenidos': ['Content', 'Continguts'],
  'Reproductor: guarda y reproduce los contenidos y lleva la controladora dentro, sin ordenador ni otro procesador.': ['Player: it stores and plays the content and has the controller built in, with no computer or other processor.', 'Reproductor: desa i reprodueix els continguts i porta la controladora a dins, sense ordinador ni cap altre processador.'],
  'Con un ordenador como fuente y un procesador, sí.': ['With a computer as the source and a processor, yes.', 'Amb un ordinador com a font i un processador, sí.'],
  'Ningún reproductor de la lista llega a {px} Mpx y {w} px de ancho.': ['No player in the list reaches {px} Mpx and {w} px wide.', 'Cap reproductor de la llista arriba a {px} Mpx i {w} px d\'ample.'],
  'ELECTRÓNICA': ['ELECTRONICS', 'ELECTRÒNICA'], 'Cable de red': ['Network cable', 'Cable de xarxa'], 'Full HD': ['Full HD', 'Full HD'], '1080p': ['1080p', '1080p'], 'Electrónica de pantalla': ['Display electronics', 'Electrònica de pantalla'],
  'Para quien ya tiene la pantalla y las fuentes: procesador LED, reparto de la señal, fibra y backup, o la señal hacia proyectores y displays.': ['For those who already have the screen and the sources: LED processor, signal split, fibre and backup, or the signal to projectors and displays.', 'Per a qui ja té la pantalla i les fonts: processador LED, repartiment del senyal, fibra i backup, o el senyal cap a projectors i displays.'],
  'Escríbela: «pantalla LED de 8960 x 1536 con 3 salidas DP por fibra»': ['Type it: “8960 x 1536 LED screen with 3 DP outputs over fibre”', 'Escriu-la: «pantalla LED de 8960 x 1536 amb 3 sortides DP per fibra»'],
  'Destino': ['Destination', 'Destinació'], 'UNA': ['ONE', 'UNA'], 'VARIAS': ['SEVERAL', 'DIVERSES'], 'LED': ['LED', 'LED'], 'PROYECCIÓN': ['PROJECTION', 'PROJECCIÓ'], 'DISPLAYS': ['DISPLAYS', 'DISPLAYS'],
  'Pantallas': ['Screens', 'Pantalles'], 'Salidas': ['Outputs', 'Sortides'], 'Monitores': ['Monitors', 'Monitors'], 'Pantalla {n}': ['Screen {n}', 'Pantalla {n}'], 'Cuántas': ['How many', 'Quantes'],
  'Proyectores': ['Projectors', 'Projectors'], 'Imagen': ['Image', 'Imatge'], 'La misma (espejo)': ['The same (mirror)', 'La mateixa (mirall)'], 'Distintas': ['Different', 'Diferents'], 'Una sola fundida (blending)': ['One blended image', 'Una sola fosa (blending)'],
  'Señal': ['Signal', 'Senyal'], 'Distancia al rack (m)': ['Distance to the rack (m)', 'Distància al rack (m)'], 'Fuentes': ['Sources', 'Fonts'], 'Número de fuentes': ['Number of sources', 'Nombre de fonts'],
  'Monitores': ['Monitors', 'Monitors'], 'Videowall': ['Video wall', 'Videowall'], 'Columnas': ['Columns', 'Columnes'], 'Filas': ['Rows', 'Files'], 'Tamaño (″)': ['Size (″)', 'Mida (″)'],
  'Uso': ['Use', 'Ús'], 'Interior': ['Indoor', 'Interior'], 'Escaparate': ['Shop window', 'Aparador'], 'Exterior': ['Outdoor', 'Exterior'], 'Interactivo': ['Interactive', 'Interactiu'], 'Tótem': ['Totem', 'Tòtem'],
  'Horas al día': ['Hours a day', 'Hores al dia'], 'Marca': ['Brand', 'Marca'], 'Todas': ['All', 'Totes'],
  'Esquema de la señal': ['Signal diagram', 'Esquema del senyal'], 'Conmutador': ['Switcher', 'Commutador'], 'Tramo': ['Run', 'Tram'], 'Cable o extensor': ['Cable or extender', 'Cable o extensor'],
  'Hay solución': ['There is a solution', 'Hi ha solució'], 'Hay solución, con avisos': ['There is a solution, with warnings', 'Hi ha solució, amb avisos'], 'No hay solución con estos datos': ['No solution with these values', 'No hi ha solució amb aquestes dades'],
  'No hay ningún display de las marcas del catálogo para {u} de {p}″.': ['No display from the catalogue brands for {u} at {p}″.', 'No hi ha cap display de les marques del catàleg per a {u} de {p}″.'],
  'Ningún equipo de blending de las listas llega a {n} proyectores {r}.': ['No blending unit in the lists reaches {n} {r} projectors.', 'Cap equip de blending de les llistes arriba a {n} projectors {r}.'],
  'Ninguna matriz de las listas llega a {a} × {b}: con tantas fuentes y destinos va AV sobre IP.': ['No matrix in the lists reaches {a} × {b}: with this many sources and destinations, use AV over IP.', 'Cap matriu de les llistes arriba a {a} × {b}: amb tantes fonts i destinacions va AV sobre IP.'],
  'Modo videowall del propio monitor: la imagen se reparte por la entrada y la salida en bucle de cada uno. Comprueba en la ficha cuántos admite en cadena a esa resolución.': ['The monitor’s own video wall mode: the image is passed through each one’s input and loop output. Check in the datasheet how many it chains at that resolution.', 'Mode videowall del mateix monitor: la imatge es reparteix per l\'entrada i la sortida en bucle de cadascun. Comprova a la fitxa quants n\'admet en cadena a aquesta resolució.'],
  'En stock': ['In stock', 'En estoc'], 'Bajo pedido': ['To order', 'Sota comanda'], 'monitores': ['monitors', 'monitors'], 'proyectores': ['projectors', 'projectors'],
  'Conversores de fibra': ['Fibre converters', 'Conversors de fibra'], 'junto a la pantalla': ['next to the screen', 'al costat de la pantalla'], 'fibra': ['fibre', 'fibra'],
  'Tamaño total': ['Total size', 'Mida total'], 'Diagonal': ['Diagonal', 'Diagonal'], 'Brillo': ['Brightness', 'Brillantor'], 'Resolución total': ['Total resolution', 'Resolució total'],
  'Equipo de blending': ['Blending unit', 'Equip de blending'], 'Tramos': ['Runs', 'Trams'], 'Display': ['Display', 'Display'], 'Señal de entrada': ['Input signal', 'Senyal d\'entrada'],
  '¿Qué quieres alimentar?': ['What do you want to feed?', 'Què vols alimentar?'], 'Una pantalla LED': ['An LED screen', 'Una pantalla LED'], 'Ya tiene sus cabinets': ['It already has its cabinets', 'Ja té els seus cabinets'],
  'Proyectores': ['Projectors', 'Projectors'], 'Monitores profesionales': ['Professional monitors', 'Monitors professionals'], 'SAMSUNG, LG o CLEVER': ['SAMSUNG, LG or CLEVER', 'SAMSUNG, LG o CLEVER'],
  '¿Cuántas?': ['How many?', 'Quantes?'], '¿Cuántos proyectores?': ['How many projectors?', 'Quants projectors?'], '¿Cuántos monitores?': ['How many monitors?', 'Quants monitors?'],
  '¿Qué ven?': ['What do they show?', 'Què mostren?'], '¿A qué distancia está el rack?': ['How far is the rack?', 'A quina distància és el rack?'], '¿Dónde van?': ['Where do they go?', 'On van?'],
  '¿De qué tamaño?': ['What size?', 'De quina mida?'], 'Metros': ['Metres', 'Metres'], 'Resolución de la pantalla {n}': ['Resolution of screen {n}', 'Resolució de la pantalla {n}'],
  'Ancho': ['Width', 'Amplada'], 'Alto': ['Height', 'Alçada'], 'Todas iguales': ['All the same', 'Totes iguals'], 'Cada una la suya': ['Each its own', 'Cadascuna la seva'],
  'Muro de monitores sin marcos': ['Bezel-less monitor wall', 'Mur de monitors sense marcs'], 'una imagen grande': ['one large image', 'una imatge gran'],
  'Se ve de cerca': ['Seen up close', 'Es veu de prop'], 'Mirando a la calle, con sol': ['Facing the street, in the sun', 'Mirant al carrer, amb sol'], 'A la intemperie': ['Out in the open', 'A la intempèrie'], 'Táctil, para reuniones y aulas': ['Touch, for meetings and classrooms', 'Tàctil, per a reunions i aules'], 'De pie, con peana': ['Standing, on a base', 'Dempeus, amb peanya'],
  'Resolución por proyector': ['Resolution per projector', 'Resolució per projector'], 'Resolución': ['Resolution', 'Resolució'], 'Por monitor': ['Per monitor', 'Per monitor'],
  'bisel': ['bezel', 'bisell'], 'cada': ['each', 'cada'], 'm de rack': ['m to the rack', 'm de rack'],
  'Con más de 4 pantallas, calcúlalas por grupos.': ['With more than 4 screens, work them out in groups.', 'Amb més de 4 pantalles, calcula-les per grups.'],
  'Necesita escalador o un procesador de varias capas si las fuentes no tienen la misma resolución.': ['A scaler or a multi-layer processor is needed if the sources do not share the same resolution.', 'Cal un escalador o un processador de diverses capes si les fonts no tenen la mateixa resolució.'],
  /* v3.20 · receptoras por puerto, alimentación, filtro por entrada, TB pequeño, accesorios y escalera */
  'Entradas de {m}: {f}. Compruébalo en la ficha.': ['Inputs of {m}: {f}. Check the datasheet.', 'Entrades de {m}: {f}. Comprova-ho a la fitxa.'],
  'Pantalla pequeña (hasta {p} px): un Taurus con entrada HDMI hace de controladora y escala la imagen del ordenador a toda la pantalla.': ['Small screen (up to {p} px): a Taurus with HDMI input acts as the controller and scales the computer image to the whole screen.', 'Pantalla petita (fins a {p} px): un Taurus amb entrada HDMI fa de controladora i escala la imatge de l’ordinador a tota la pantalla.'],
  'Accesorios de las fuentes: {a}.': ['Source accessories: {a}.', 'Accessoris de les fonts: {a}.'],
  'Falta el consumo del cabinet': ['Cabinet power is missing', 'Falta el consum del cabinet'], 'Escríbelo en PANTALLA (W)': ['Enter it in SCREEN (W)', 'Escriu-lo a PANTALLA (W)'],
  'Escribe en PANTALLA su consumo máximo (W) para repartir las líneas': ['Enter its maximum power (W) in SCREEN to split the lines', 'Escriu a PANTALLA el seu consum màxim (W) per repartir les línies'],
  '{n} líneas de {a} A · {kw} kW · {i} A': ['{n} lines of {a} A · {kw} kW · {i} A', '{n} línies de {a} A · {kw} kW · {i} A'],
  '{n} puerto · hasta {c} cabinets por puerto · cosido {t}': ['{n} port · up to {c} cabinets per port · {t} daisy chain', '{n} port · fins a {c} cabinets per port · cosit {t}'],
  '{n} línea de {a} A · {kw} kW · {i} A': ['{n} line of {a} A · {kw} kW · {i} A', '{n} línia de {a} A · {kw} kW · {i} A'],
  '{n} puertos · hasta {c} cabinets por puerto · cosido {t}': ['{n} ports · up to {c} cabinets per port · {t} daisy chain', '{n} ports · fins a {c} cabinets per port · cosit {t}'],
  'vertical': ['vertical', 'vertical'], 'horizontal': ['horizontal', 'horitzontal'], 'serpentina': ['serpentine', 'serpentina'],
  'hasta {c} cabinets por línea · {w} W · {a} A cada uno': ['up to {c} cabinets per line · {w} W · {a} A each', 'fins a {c} cabinets per línia · {w} W · {a} A cadascun'],
  '{p} px por puerto · {k} × {h} px por cabinet': ['{p} px per port · {k} × {h} px per cabinet', '{p} px per port · {k} × {h} px per cabinet'],
  '… y {n} más': ['… and {n} more', '… i {n} més'],
  '○ entrada de corriente · barra: carga de la línea': ['○ power input · bar: line load', '○ entrada de corrent · barra: càrrega de la línia'],
  '○ entrada del cable · barra: carga del puerto': ['○ cable input · bar: port load', '○ entrada del cable · barra: càrrega del port'],
  'Líneas de alimentación': ['Power lines', 'Línies d’alimentació'], 'Receptoras por puerto': ['Receiving cards per port', 'Receptores per port'], 'Receptoras': ['Receivers', 'Receptores'], 'Alimentación': ['Power', 'Alimentació'],
  'Consumo máx. por cabinet (W)': ['Max. power per cabinet (W)', 'Consum màx. per cabinet (W)'], 'Escalera de equipos por píxeles': ['Unit ladder by pixels', 'Escala d’equips per píxels'], 'Proyecto': ['Project', 'Projecte'],
  'Una sola marca de display en el proyecto: {m}.': ['A single display brand in the project: {m}.', 'Una sola marca de display al projecte: {m}.'],
});

/* ---------- estado ---------- */
const DEF = { procSel: '', fuenteL: 'pc', dest: 'led', cant: 'una', n: 2, pants: [[1920, 1080], [1920, 1080], [1920, 1080], [1920, 1080]], cab: false, resW: 1920, resH: 1080, cabW: 640, cabH: 384, nW: 3, nH: 3, cabWatt: 0, hz: 60, v3d: false, hdr: false, salidas: 1, tipo: 'HDMI', maxSal: '4K', conexion: 'directo', backup: false, marca: 'todas',
  nproy: 2, modoP: 'espejo', resP: '4k', dist: 10, fuentes: 1, ndisp: 2, modoD: 'espejo', vwC: 2, vwF: 2, pulg: 55, uso: 'pared', horas: '24/7', marcaD: 'todas' };
let S = Object.assign({}, DEF, (lee('systems_elec2') || {}));
const guardaS = () => guarda('systems_elec2', S);
const NUMS = { resW: [1, 65536], resH: [1, 65536], cabW: [8, 4096], cabH: [8, 4096], cabWatt: [0, 3000], nW: [1, 200], nH: [1, 200], salidas: [1, 16], n: [2, 4], nproy: [1, 16], dist: [1, 1000], fuentes: [1, 16], ndisp: [1, 32], vwC: [1, 10], vwF: [1, 10], pulg: [10, 120] };
/* v3.8 · cada salida de la fuente se cuenta por ancho de banda, no con un tope fijo de 3840 px:
   Full HD (HDMI 1.4 · DVI · 3G-SDI), 4K60 (HDMI 2.0 · DP 1.2 · 12G-SDI: unos 8,85 Mpx = 4096 × 2160) y 8K (HDMI 2.1 · DP 1.4: 7680 × 4320).
   Píxeles por salida a 60 Hz (menos a más hercios) y ancho máximo de una salida, en parámetros (elec.salida.*); la imagen se puede plegar en tiras */
const GEN = () => ({ '2K': [BP('elec.salida.pxFHD', 2304000), BP('elec.salida.anchoFHD', 1920), 'Full HD (HDMI 1.4 · DVI · 3G-SDI)'],
  '4K': [BP('elec.salida.px4K', 8847360), BP('elec.salida.ancho4K', 4096), '4K60 (HDMI 2.0 · DP 1.2 · 12G-SDI)'],
  '8K': [BP('elec.salida.px8K', 33177600), BP('elec.salida.ancho8K', 7680), '8K (HDMI 2.1 · DP 1.4)'],
  '4K30': [BP('elec.salida.px4K30', 4147200), BP('elec.salida.ancho4K30', 3840), '4K30 (HDMI 1.4 · 6G-SDI · HDBaseT 4K)'] });
const genSal = () => { const g = GEN()[S.maxSal] || GEN()['4K'], pxS = Math.round(g[0] * 60 / (S.hz || 60)); return { pxS, mw: g[1], mh: Math.max(1, Math.floor(pxS / g[1])), nom: g[2] }; };
const COLS = ['#c6e04a', '#00b4ff', '#a033ff', '#ffb000', '#4fdc62', '#ff4d5e'];
const USOS = [['pared', 'Interior'], ['escaparate', 'Escaparate'], ['exterior', 'Exterior'], ['interactivo', 'Interactivo'], ['totem', 'Tótem']];
const E = () => globalThis.SC_ELEC;
/* v3.20 · con los cabinets conocidos: el cosido de cada puerto (columnas o filas enteras, como SCREENS)
   y el reparto en líneas de alimentación. rutas: el orden en que el cable recorre los cabinets [columna, fila] (fila 0 = la de abajo) */
function cosido(cols, rows, porLinea) {
  const cp = Math.max(1, porLinea), cPP = Math.floor(cp / rows), fPP = Math.floor(cp / cols), v = cPP >= 1 ? Math.ceil(cols / cPP) : 0, h = fPP >= 1 ? Math.ceil(rows / fPP) : 0;
  const tipo = v && h ? (h < v ? 'horizontal' : 'vertical') : v ? 'vertical' : h ? 'horizontal' : 'serpentina', n = tipo === 'vertical' ? v : tipo === 'horizontal' ? h : Math.ceil(cols * rows / cp);
  const rutas = Array.from({ length: n }, () => []);
  if (tipo === 'vertical') for (let c = 0; c < cols; c++) { const j = c % cPP; for (let q = 0; q < rows; q++) rutas[Math.floor(c / cPP)].push([c, j % 2 ? rows - 1 - q : q]); }
  else if (tipo === 'horizontal') for (let f = 0; f < rows; f++) { const j = f % fPP; for (let q = 0; q < cols; q++) rutas[Math.floor(f / fPP)].push([j % 2 ? cols - 1 - q : q, f]); }
  else for (let f = 0, k = 0; f < rows; f++) for (let q = 0; q < cols; q++, k++) rutas[Math.min(n - 1, Math.floor(k / cp))].push([f % 2 ? cols - 1 - q : q, f]);
  return { n, tipo, rutas };
}
/* líneas de alimentación (parámetros, las mismas reglas que SCREENS): corriente = W / (V · FP) y cada línea cargada hasta el uso máximo de su protección */
function potencia(cols, rows) {
  const W = +S.cabWatt || 0; if (!(W > 0)) return null;
  const V = BP('led.linea.tension', 230), A = BP('led.linea.amperios', 16), FP = BP('led.linea.factorPotencia', 0.8), USO = BP('led.linea.usoMaximo', 0.8), amp = W / (V * FP);
  const cabLinea = Math.max(1, Math.floor(A * USO / amp)), n = cols * rows;
  return { W, V, A, USO, amp, cabLinea, cs: cosido(cols, rows, cabLinea), kw: n * W / 1000, ampT: n * amp, btu: n * W * BP('led.calor.btuPorW', 3.412) };
}
/* el mapa de receptoras por puerto (tipo «rec») o de líneas de alimentación («alim»): cada cabinet con el color de su puerto o línea, el recorrido del cable,
   la entrada (círculo) y, debajo, una tarjeta por puerto o línea con su barra de carga */
function mapaVista(r, mov, tipo) {
  const M = r.mapa; if (!M) return '';
  const el = tipo === 'alim', VW = mov ? 420 : 960, fs = mov ? 15 : 21;
  if (el && !M.pot) return `<svg viewBox="0 0 ${VW} 200" role="img" preserveAspectRatio="xMidYMid meet"><rect x="10" y="40" width="${VW - 20}" height="120" rx="12" fill="var(--blk2)" stroke="var(--ambar)" stroke-width="2"/>`
    + `<text x="${VW / 2}" y="${mov ? 86 : 92}" text-anchor="middle" font-size="${fs + 2}" font-weight="800" class="t">${esc(T('Falta el consumo del cabinet'))}</text><text x="${VW / 2}" y="${mov ? 116 : 126}" text-anchor="middle" font-size="${fs}" class="t-mono">${esc(T(mov ? 'Escríbelo en PANTALLA (W)' : 'Escribe en PANTALLA su consumo máximo (W) para repartir las líneas'))}</text></svg>`;
  const cs = el ? M.pot.cs : M.cs, C = S.nW, F = S.nH, bk = !el && S.backup;
  const porFila = mov ? 2 : 4, chips = Math.min(cs.n, 12), filasL = Math.ceil(chips / porFila), cabTop = mov ? 64 : 80, leyH = filasL * (mov ? 46 : 50) + (cs.n > 12 ? 26 : 0) + 30;
  const maxW = VW - 40, maxH = mov ? 300 : 330, asp = (C * S.cabW) / (F * S.cabH), gw = Math.min(maxW, maxH * asp), gh = gw / asp, gx = (VW - gw) / 2, gy = cabTop, cw = gw / C, ch = gh / F;
  const VH = gy + gh + 26 + leyH, cx = (c) => gx + c * cw + cw / 2, cy = (f) => gy + (F - 1 - f) * ch + ch / 2;
  const de = {}; cs.rutas.forEach((ru, i) => ru.forEach(([c, f]) => { de[c + '_' + f] = i; }));
  const tit = el ? T(cs.n === 1 ? '{n} línea de {a} A · {kw} kW · {i} A' : '{n} líneas de {a} A · {kw} kW · {i} A', { n: cs.n, a: M.pot.A, kw: N(M.pot.kw, 2), i: N(M.pot.ampT, 1) }) : T(cs.n === 1 && !bk ? '{n} puerto · hasta {c} cabinets por puerto · cosido {t}' : '{n} puertos · hasta {c} cabinets por puerto · cosido {t}', { n: bk ? cs.n + ' + ' + cs.n : cs.n, c: M.cp, t: T(cs.tipo) });
  let s = `<text x="${VW / 2}" y="${mov ? 26 : 30}" text-anchor="middle" font-size="${fs + 2}" font-weight="800" class="t">${esc(tit)}</text>`;
  s += `<text x="${VW / 2}" y="${mov ? 50 : 62}" text-anchor="middle" font-size="${fs}" class="t-mono t-ten">${esc(el ? T('hasta {c} cabinets por línea · {w} W · {a} A cada uno', { c: M.pot.cabLinea, w: N(M.pot.W), a: N(M.pot.amp, 2) }) : T('{p} px por puerto · {k} × {h} px por cabinet', { p: N(M.px), k: S.cabW, h: S.cabH }))}</text>`;
  for (let f = 0; f < F; f++) for (let c = 0; c < C; c++) { const i = de[c + '_' + f] || 0, x = gx + c * cw, y = gy + (F - 1 - f) * ch;
    s += `<rect x="${x + .6}" y="${y + .6}" width="${Math.max(.1, cw - 1.2)}" height="${Math.max(.1, ch - 1.2)}" fill="${COLS[i % 6]}" fill-opacity=".78" stroke="rgba(0,0,0,.35)"/>`;
    const tf = Math.min(cw, ch) * .42; if (tf >= (mov ? 15 : 19)) s += `<text x="${x + cw / 2}" y="${y + ch / 2 + tf * .36}" text-anchor="middle" font-size="${tf}" font-weight="800" fill="#0b0b10" fill-opacity=".75">${(el ? 'L' : 'P') + (i + 1)}</text>`; }
  const gr = Math.max(1.4, Math.min(4, Math.min(cw, ch) * .08));
  cs.rutas.forEach((ru) => { if (ru.length > 1) s += `<polyline points="${ru.map(([c, f]) => cx(c).toFixed(1) + ',' + cy(f).toFixed(1)).join(' ')}" fill="none" stroke="#0b0b10" stroke-opacity=".75" stroke-width="${gr}" stroke-linejoin="round" stroke-linecap="round"/>`;
    if (ru.length) s += `<circle cx="${cx(ru[0][0])}" cy="${cy(ru[0][1])}" r="${gr * 2.2}" fill="#fff" stroke="#0b0b10" stroke-width="${gr * .7}"/>`; });
  /* tarjetas de puerto o línea con su barra de carga (verde hasta el 80 %, ámbar hasta el 100 %) */
  const lw = (VW - 20) / porFila, y0 = gy + gh + 26, xL = 10 + (VW - 20 - Math.min(chips, porFila) * lw) / 2;
  for (let i = 0; i < chips; i++) { const X = xL + (i % porFila) * lw, Y = y0 + Math.floor(i / porFila) * (mov ? 46 : 50), nc = cs.rutas[i].length;
    const carga = el ? nc * M.pot.amp / M.pot.A : nc * M.pc / M.px, txt = (el ? 'L' : 'P') + (i + 1) + ' · ' + nc + ' cab' + (el ? ' · ' + N(nc * M.pot.amp, 1) + ' A' : ' · ' + N(carga * 100) + ' %') + (bk ? ' · +B' : '');
    s += `<rect x="${X + 3}" y="${Y}" width="${lw - 6}" height="${mov ? 38 : 42}" rx="7" fill="var(--blk2)" stroke="${COLS[i % 6]}" stroke-width="2"/><rect x="${X + 3}" y="${Y + (mov ? 32 : 36)}" width="${Math.max(2, (lw - 6) * Math.min(1, carga))}" height="6" rx="3" fill="${carga > (el ? M.pot.USO : 1) + 1e-9 ? 'var(--rojo)' : carga > 0.8 ? 'var(--ambar)' : 'var(--verde-txt)'}"/>`
      + `<text x="${X + lw / 2}" y="${Y + (mov ? 23 : 26)}" text-anchor="middle" font-size="${fs}" font-weight="700" class="t-mono">${esc(txt)}</text>`; }
  if (cs.n > 12) s += `<text x="${VW / 2}" y="${y0 + filasL * (mov ? 46 : 50) + 18}" text-anchor="middle" font-size="${fs}" class="t-mono t-ten">${esc(T('… y {n} más', { n: cs.n - 12 }))}</text>`;
  s += `<text x="${VW / 2}" y="${VH - 8}" text-anchor="middle" font-size="${fs}" class="t-mono t-ten">${esc(T(el ? '○ entrada de corriente · barra: carga de la línea' : '○ entrada del cable · barra: carga del puerto'))}</text>`;
  return `<svg class="mapa-led" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="${esc(T(el ? 'Líneas de alimentación' : 'Receptoras por puerto'))}" preserveAspectRatio="xMidYMid meet">${s}</svg>`;
}
let VE = 'senal';   /* vista del esquema LED: señal, receptoras por puerto o alimentación */
const vistasLED = (r) => (r && r.mapa && S.dest === 'led' ? `<span class="vistas" role="group" aria-label="${esc(T('Vistas técnicas'))}">${[['senal', 'Señal'], ['rec', 'Receptoras'], ['alim', 'Alimentación']].map(([k, t]) => `<button type="button" data-acc="ve:${k}" aria-pressed="${VE === k}">${esc(T(t))}</button>`).join('')}</span>` : '');
function reparte(total, partes) { const b = Math.floor(total / partes), x = total % partes; return Array.from({ length: partes }, (_, i) => b + (i < x ? 1 : 0)); }

/* v3.14 · ENTRADAS como tarjetas de conector, igual que SCREENS v11.71 (comun/conectores.js): 20 tipos con su forma, color por generación
   (1080p · 4K30 · 4K60 · 8K · IP), contador −/+ y su resolución máxima; «+» añade otro tipo. S.ent = «id:n,id:n».
   El cálculo de salidas usa la mejor generación elegida; el resto de familias entra con su conversor o su tarjeta y se avisa */
const CN = () => globalThis.SC_CONN || { GEN: {}, CONN: [], CONN_ID: {}, CONN_SVG: {} };
const entDef = () => (S.tipo === 'DP' ? ({ '8K': 'dp14', '2K': 'dp11' }[S.maxSal] || 'dp12') : S.tipo === 'SDI' ? (S.maxSal === '2K' ? 'sdi3g' : 'sdi12g') : S.tipo === 'NDI' ? 'ndi' : ({ '8K': 'hdmi21', '2K': 'hdmi13', '4K30': 'hdmi14' }[S.maxSal] || 'hdmi20'));
function entLista() {
  const ID = CN().CONN_ID, L = String(S.ent || '').split(',').map((x) => x.split(':')).filter((x) => ID[x[0]] && +x[1] > 0).map((x) => [x[0], Math.min(16, Math.round(+x[1]))]);
  return L.length ? L : [[entDef(), Math.max(1, +S.salidas || 1)]];
}
/* lo que usa el cálculo: número de salidas de la fuente, familia y la mejor generación */
function syncEnt() {
  if (!S.ent) return; const ID = CN().CONN_ID, L = entLista(), fam = [...new Set(L.map(([id]) => ID[id][2]))];
  S.salidas = Math.min(16, L.reduce((a, x) => a + x[1], 0)); S.tipo = fam.length === 1 ? ({ DP: 'DP', SDI: 'SDI', IP: 'NDI' }[fam[0]] || 'HDMI') : 'HDMI';
  const g = new Set(L.map(([id]) => ID[id][3])); S.maxSal = g.has('k8') ? '8K' : g.has('k460') || g.has('ip') ? '4K' : g.has('k430') ? '4K30' : '2K';
}
const entExp = () => entLista().flatMap(([id, n]) => Array(n).fill(id));
const entNom = (i) => { const e = entExp(), id = e[Math.min(i, e.length - 1)]; return (CN().CONN_ID[id] || [0, S.tipo])[1] + ' · ' + (i + 1); };
function entAvisos(rec) {
  const ID = CN().CONN_ID, F = new Set(entLista().map(([id]) => ID[id][2])), G = new Set(entLista().map(([id]) => ID[id][3])), A = [];
  if (F.has('ANA')) A.push('VGA y CVBS son señales analógicas: hace falta un conversor a HDMI por cada fuente.');
  if (F.has('IP')) A.push('NDI, RJ45 IP y ST 2110 llegan por red: hace falta un decodificador o un procesador con tarjeta de entrada IP.');
  if (F.has('FIB')) A.push('Fibra: un conversor de fibra en cada extremo (300 m en multimodo, 10 km en monomodo).');
  if (F.has('USB')) A.push('USB: el contenido se reproduce desde un reproductor con controladora o un procesador con puerto USB.');
  if (G.has('k8') && rec && !/MX6000|MX2000|\bH\d|H SERIES|H-SERIES/i.test(rec.modelo || '')) A.push('HDMI 2.1 y DP 1.4 (8K) necesitan un procesador con su tarjeta de entrada: serie H o MX.');
  return A;
}
/* el dibujo del conector dentro del esquema (en la caja de la fuente) */
const conSVG = (x, y, z) => { const c = CN().CONN_ID[entLista()[0][0]]; if (!c) return ''; const g = CN().GEN[c[3]]; return `<g transform="translate(${x},${y}) scale(${z * 0.62})" fill="none" stroke="${g ? g[1] : '#00b4ff'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${CN().CONN_SVG[c[4]]}</g>`; };
function entCtl() {
  const { GEN, CONN_ID, CONN_SVG } = CN(), L = entLista(), usados = new Set(L.map((x) => x[0]));
  const card = ([id, n]) => { const c = CONN_ID[id], g = GEN[c[3]]; return `<div class="cn" style="--g:${g[1]}" title="${esc(c[1] + ' · ' + T('máx.') + ' ' + c[5])}"><svg viewBox="0 0 40 25" aria-hidden="true">${CONN_SVG[c[4]]}</svg><b>${esc(c[1])}</b><span class="cn-g">${esc(g[0])}</span><div class="cn-n"><button type="button" data-acc="cn:${id}:-1" aria-label="${esc(T('Una entrada {c} menos', { c: c[1] }))}">−</button><i>${n}</i><button type="button" data-acc="cn:${id}:1" aria-label="${esc(T('Una entrada {c} más', { c: c[1] }))}">+</button></div></div>`; };
  const grupos = [['HDMI', ['hdmi13', 'hdmi14', 'hdmi20', 'hdmi21', 'dvi', 'hdbt2k', 'hdbt4k']], ['DisplayPort', ['dp11', 'dp12', 'dp14']], ['SDI', ['sdi3g', 'sdi6g', 'sdi12g']], ['IP', ['ndi', 'rj45', 'st2110', 'fibra']], [T('Otras'), ['vga', 'cvbs', 'usb']]];
  const add = `<label class="cn cn-mas" title="${esc(T('Añadir una entrada'))}"><span aria-hidden="true">+</span><select data-cnadd aria-label="${esc(T('Añadir una entrada'))}"><option value="">${esc(T('+ Añadir entrada…'))}</option>${grupos.map(([gn, ids]) => `<optgroup label="${esc(gn)}">${ids.filter((i) => !usados.has(i)).map((i) => `<option value="${i}">${esc(CONN_ID[i][1] + ' · ' + GEN[CONN_ID[i][3]][0])}</option>`).join('')}</optgroup>`).join('')}</select></label>`;
  return `<div class="cns" role="group" aria-label="${esc(T('Entradas'))}">${L.map(card).join('')}${add}</div>`;
}
function cambiaEnt(id, d) {
  const L = entLista(), i = L.findIndex((x) => x[0] === id);
  if (i < 0) { if (d > 0) L.push([id, 1]); } else { L[i][1] += d; if (L[i][1] <= 0) { if (L.length > 1) L.splice(i, 1); else L[i][1] = 1; } }
  const tot = L.reduce((a, x) => a + x[1], 0); if (tot > 16) return; S.ent = L.map((x) => x.join(':')).join(','); syncEnt(); S.procSel = '';
}
document.addEventListener('change', (e) => { const t = e.target; if (!t.matches || !t.matches('[data-cnadd]') || !t.value) return; const b = document.createElement('button'); b.dataset.acc = 'cn:' + t.value + ':1'; b.hidden = true; document.body.appendChild(b); b.click(); b.remove(); });

/* ---------- LED ---------- */
function corte(W, H, cab) {
  const { pxS, mw } = genSal();
  let cols = Math.ceil(W / mw), anchos, altos;
  for (;;) { anchos = cab ? reparte(S.nW, cols).map((c) => c * S.cabW) : reparte(W, cols); if (anchos.every((a) => a <= mw) || cols > 64) break; cols++; }
  const aw = Math.max(...anchos), mh = Math.max(1, Math.floor(pxS / aw)); let rows = Math.ceil(H / mh);
  for (;;) { altos = cab ? reparte(S.nH, rows).map((c) => c * S.cabH) : reparte(H, rows); if (altos.every((a) => a <= mh) || rows > 64) break; rows++; }
  /* tiras plegadas: en una salida caben varias tiras una encima de otra mientras no pasen de sus píxeles */
  const ah = Math.max(...altos), k = Math.max(1, Math.min(Math.floor(pxS / (aw * ah)), cols * rows));
  const tiras = cols * rows, n = Math.ceil(tiras / k);
  return { cols, rows, anchos, altos, n, pliega: n < tiras ? k : 0 };
}
/* v3.14 · correcciones de ficha desde los parámetros (elec.equipo.<MODELO>.maxW / maxH, p. ej. KU20 y MX20 según coex.wiki), sin tocar la lista común */
const nzId = (x) => String(x.id || x.modelo || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
function ajustaEquipos(el) {
  (el.ELEC_DEVICES || []).forEach((d) => { const k = 'elec.equipo.' + nzId(d), w = BP(k + '.maxW', 0), h = BP(k + '.maxH', 0); if (w) d.maxW = w; if (h) d.maxH = h; });
}
function calcLED() {
  /* v3.23 · 3D (dos imágenes por cuadro: cada puerto carga la mitad, parámetros elec.factor3D) y HDR (siempre a 10 bit), como en SCREENS */
  const el = E(), av = [], hz = S.hz || 60, bits = S.hdr || +S.bits === 10 ? 10 : 8, fBit = bits === 10 ? BP('elec.factor10bit', 0.75) : 1, f3d = S.v3d ? BP('elec.factor3D', 0.5) : 1, pxPuerto = Math.round(el.ELEC_PX_PUERTO * 60 / hz * fBit * f3d);
  ajustaEquipos(el);
  const una = S.cant === 'una', cab = una && S.cab;
  const P = una ? [[cab ? S.cabW * S.nW : S.resW, cab ? S.cabH * S.nH : S.resH]] : S.pants.slice(0, S.n);
  const pant = P.map(([W, H], i) => { const c = corte(W, H, cab); const lines = cab ? cosido(S.nW, S.nH, Math.max(1, Math.floor(pxPuerto / (S.cabW * S.cabH)))).n : Math.ceil(W * H / pxPuerto); return Object.assign({ i, W, H, px: W * H, lines }, c); });
  if (pant.some((p) => !(p.W > 0 && p.H > 0))) return { error: T('Escribe la resolución de la pantalla.'), pant: [], av, sem: 'R' };
  const px = pant.reduce((a, p) => a + p.px, 0), lines = pant.reduce((a, p) => a + p.lines, 0), n = pant.reduce((a, p) => a + p.n, 0);
  const W = Math.max(...pant.map((p) => p.W)), H = Math.max(...pant.map((p) => p.H)), { mw, nom: genNom } = genSal();
  const r = { pant, px, lines, n, W, H, hz, pxPuerto, av, bk: S.backup ? 2 : 1, eq: pant.length === 1 ? Math.ceil(W / pant[0].cols) + ' × ' + Math.ceil(H / pant[0].rows) : '' };
  if (n > S.salidas) { r.faltan = true; r.error = T('Hacen falta {m} salidas {r} y la fuente tiene {n}.', { n: S.salidas, m: n, r: genNom }); }
  const st = { lines, totalPix: Math.round(px * hz / 60 / fBit / f3d), resW: W, resH: H };
  /* v3.20 · (bloque 2) filtro por entrada: las tarjetas de ENTRADAS van al motor, con los píxeles que lleva cada salida de la fuente */
  const pxEnt = Math.max(...pant.map((p) => Math.max(...p.anchos) * Math.max(...p.altos) * Math.max(1, p.pliega || 1)));
  const o = { escalador: n > 1 ? 'con' : 'indiferente', conexion: S.conexion, backup: S.backup, entradas: n, tipoEntrada: S.tipo, resEntrada: S.maxSal !== '2K' && n > 1 ? '4K' : '', ent: entLista(), pxEntrada: pxEnt * (S.v3d ? 2 : 1), tbPequeno: una };
  /* v3.5 · la fuente puede ser un ordenador (procesador) o un reproductor con la controladora dentro (sin ordenador): entonces solo reproductores */
  const repro = S.fuenteL === 'repro' && una;
  let lista = el.calcularElectronicas(st, Object.assign({}, o, repro ? { escalador: 'indiferente', entradas: 1, ent: null, tbPequeno: false } : {}), []).filter((x) => repro ? x.reproductor : !x.reproductor || x.tbPequeno);
  r.st = st;
  if (S.marca !== 'todas') lista = lista.filter((x) => x.marca === S.marca);
  /* v3.14 · a 10 bit, fuera los equipos que solo trabajan a 8 bit (parámetro: elec.bitMax.<MODELO>, según novastar.wiki) */
  if (bits > 8) lista = lista.filter((x) => !(BP('elec.bitMax.' + nzId(x), 0) && BP('elec.bitMax.' + nzId(x), 0) < bits));
  /* v3.20 · el motor ya pone delante los que aceptan las entradas pedidas (x.ent = 2) y, entre ellos, el peldaño más pequeño de la escalera */
  const menciona = (x) => x.ent == null ? (x.modular || /^MX(2000|6000)/.test(x.key || '') || new RegExp(S.tipo === 'DP' ? '\\bDP\\b' : S.tipo).test(x.resumen || '')) : x.ent === 2;
  r.lista = lista; r.rec = repro ? lista[0] || null : lista.find(menciona) || lista[0] || null; r.repro = repro; r.auto = r.rec;
  /* v3.12 · (bloque 1) varias soluciones comparables: al tocar una alternativa pasa a ser la elegida; «Volver a la recomendada» la deshace */
  const elegido = S.procSel && lista.find((x) => (x.key || x.modelo) === S.procSel); if (elegido) r.rec = elegido; else S.procSel = '';
  if (repro) { if (r.faltan) { delete r.faltan; delete r.error; } r.n = 1; r.eq = '';
    if (r.rec) av.push(['info', T('Reproductor: guarda y reproduce los contenidos y lleva la controladora dentro, sin ordenador ni otro procesador.')]);
    else r.error = T('Ningún reproductor de la lista llega a {px} Mpx y {w} px de ancho.', { px: N(px / 1e6, 2), w: N(W) }) + ' ' + T('Con un ordenador como fuente y un procesador, sí.'); }
  else if (r.rec) { r.lista = [r.rec].concat(lista.filter((x) => x !== r.rec));
    if (r.rec.ent != null && r.rec.ent < 2) av.push(['', T('Entradas de {m}: {f}. Compruébalo en la ficha.', { m: r.rec.modelo, f: TM((r.rec.entFalta || []).join(' · ')) })]);
    else if (!menciona(r.rec)) av.push(['', T('La ficha de {m} no nombra entradas {t}: hará falta un adaptador activo o comprobarlo.', { m: r.rec.modelo, t: S.tipo })]);
    if (r.rec.tbPequeno) av.push(['info', T('Pantalla pequeña (hasta {p} px): un Taurus con entrada HDMI hace de controladora y escala la imagen del ordenador a toda la pantalla.', { p: N(el.tbMax ? el.tbMax() : 650000) })]);
    const acc = (r.rec.equipos || []).filter((q) => q.acc && q.cant > 0); if (acc.length) av.push(['info', T('Accesorios de las fuentes: {a}.', { a: acc.map((q) => q.cant + ' × ' + q.ref).join(' · ') })]); }
  if (!r.rec && !repro) r.porque = porQue(st, W, H, n);
  if (!r.error && !r.rec) r.error = n === 1 ? T('Ningún procesador de la lista llega a {px} Mpx y {w} px de ancho con una entrada {t}.', { px: N(px / 1e6, 1), w: N(W), t: S.tipo }) : T('Ningún procesador de la lista llega a {px} Mpx y {w} px de ancho con {m} entradas {t}.', { px: N(px / 1e6, 1), w: N(W), m: n, t: S.tipo });
  /* v1.1 · conversores de fibra CVT10 (10 líneas cada uno) junto a la pantalla: los del despiece del procesador o, si no los trae, los que salen de las líneas */
  if (S.conexion === 'fibra') { const d = r.rec && (r.rec.equipos || []).find((e) => /CVT/i.test(e.ref || '')); r.cvt = d ? { n: d.cant, ref: d.ref } : { n: Math.ceil(lines * r.bk / 10), ref: 'CVT10' }; }
  if (cab && una) { const pc = S.cabW * S.cabH, cp = Math.max(1, Math.floor(pxPuerto / pc)), cs = cosido(S.nW, S.nH, cp); r.mapa = { cp, cs, pc, px: pxPuerto, pot: potencia(S.nW, S.nH) }; }
  if (!cab) av.push(['info', T('Líneas: mínimo teórico ({p} px por puerto a {hz} Hz). Con el cabinet salen las reales y el corte por columnas.', { p: N(pxPuerto), hz })]);
  if (n > 1 && !repro) av.push(['', T('La fuente tiene que sacar las {n} salidas sincronizadas: NVIDIA Mosaic (gráficas profesionales), Surround en GeForce (salidas iguales: {n} × {e}) o un reproductor que pinte en varias salidas.', { n, e: r.eq || (pant[0].anchos[0] + ' × ' + pant[0].altos[0]) })]);
  if (n > 1 && cab && !repro) av.push(['info', T('Corte por columnas de cabinet: {c}.', { c: pant[0].anchos.join(' + ') + ' px' + (pant[0].rows > 1 ? ' · ' + pant[0].altos.join(' + ') + ' px' : '') })]);
  if (!repro) entAvisos(r.rec).forEach((t) => av.push(['', T(t)]));
  if (bits > 8) av.push(['info', T('A 10 bit cada puerto carga menos píxeles (unos {p} a {hz} Hz) y quedan fuera los equipos que solo trabajan a 8 bit.', { p: N(pxPuerto), hz })]);
  if (!repro && pant.some((p) => p.pliega)) av.push(['info', T('Imagen plegada: {k} tiras de {w} × {h} px en cada salida, una encima de otra (la fuente saca una resolución a medida y el procesador la recoloca).', { k: pant.find((p) => p.pliega).pliega, w: pant.find((p) => p.pliega).anchos[0], h: pant.find((p) => p.pliega).altos[0] })]);
  if (!repro && (n > 1 || W > mw)) av.push(['info', T('Comprueba en la ficha que las entradas aceptan {r} a medida.', { r: pant[0].anchos[0] + ' × ' + pant[0].altos[0] })]);
  if (S.conexion === 'directo') av.push(['info', T('Cable de red Cat6 de hasta 100 m por línea; si el rack está más lejos, fibra.')]);
  if (S.backup) av.push(['info', T('Backup 1:1: cada línea lleva su retorno en bucle, así que se doblan los puertos.')]);
  if (hz > 60) av.push(['info', T('Con {hz} Hz cada puerto carga menos píxeles ({p} px).', { hz, p: N(pxPuerto) })]);
  if (S.v3d) av.push(['info', T('Con 3D cada puerto carga la mitad de píxeles ({p} px): dos imágenes por cuadro.', { p: N(pxPuerto) })]);
  if (S.hdr) av.push(['info', T('HDR va siempre a 10 bit.')]);
  r.sem = r.error ? 'R' : av.some((a) => !a[0]) ? 'A' : 'V';
  return r;
}

/* ---------- PROYECCIÓN ---------- */
function calcProy() {
  const av = [], n = S.nproy, f = S.fuentes, rr = S.resP, r = { av, n, tramos: [] };
  if (S.modoP === 'blending') {
    const k = rr === '4k' ? 'k4' : 'wuxga', L = equipos(['switcher', 'mediaserver']).filter((x) => (+x[k] || 0) >= n).sort((a, b) => (+a[k]) - (+b[k]));
    r.blend = L[0] || null; r.alts = L.slice(1, 3);
    if (!r.blend) r.error = T('Ningún equipo de blending de las listas llega a {n} proyectores {r}.', { n, r: RES[rr].nom });
  } else {
    if (S.modoP === 'espejo' && f > 2 && n > 1) { r.sel = conmutador(f, 1, 'espejo', { gbps: RES[rr].gbps }); r.dist = conmutador(1, n, 'espejo', { gbps: RES[rr].gbps }); }
    else r.conm = conmutador(f, n, S.modoP, { gbps: RES[rr].gbps, lejos: S.dist > BP('senal.hdbtLejos', 15) });
    if (S.modoP === 'independiente' && !r.conm && (f > 1 || n > 1)) r.error = T('Ninguna matriz de las listas llega a {a} × {b}: con tantas fuentes y destinos va AV sobre IP.', { a: f, b: n });
  }
  const sale = r.conm || r.dist || r.blend; const hd = !!(sale && sale.hdbt && S.dist > BP('senal.hdbtLejos', 15));
  for (let i = 0; i < n; i++) r.tramos.push(tramo(S.dist, rr, { hdbtSale: hd }));
  if (S.modoP === 'independiente' && f > 1) av.push(['info', T('Necesita escalador o un procesador de varias capas si las fuentes no tienen la misma resolución.')]);
  r.tramos.filter((t) => t.nota).slice(0, 1).forEach((t) => av.push(['info', T(t.nota)]));
  r.sem = r.error ? 'R' : av.some((a) => !a[0]) ? 'A' : 'V';
  return r;
}

/* ---------- DISPLAYS ---------- */
function eligeDisplay() {
  const vw = S.modoD === 'videowall', uso = vw ? 'videowall' : S.uso;
  let L = equipos('display', S.marcaD).filter((x) => x.uso === uso || (uso === 'pared' && x.uso === 'tv'));
  if (!vw && S.horas === '24/7') { const h = L.filter((x) => x.horas === '24/7'); if (h.length) L = h; }
  if (!L.length) return { lista: [], rec: null };
  const tam = (x) => Math.abs((x.pulgadas || 0) - S.pulg);
  L.sort((a, b) => tam(a) - tam(b) || (b.stock ? 1 : 0) - (a.stock ? 1 : 0) || (vw ? (a.bisel || 9) - (b.bisel || 9) : 0) || (a.uso === 'tv') - (b.uso === 'tv') || (b.nits || 0) - (a.nits || 0));
  return { lista: L, rec: L[0] };
}
function calcDisp() {
  const av = [], vw = S.modoD === 'videowall', n = vw ? S.vwC * S.vwF : S.ndisp, f = S.fuentes, r = { av, n, tramos: [] };
  const d = eligeDisplay(); r.disp = d.rec; r.alts = d.lista.filter((x) => x.marca === (d.rec || {}).marca && x !== d.rec).slice(0, 3);
  if (!d.rec) r.error = T('No hay ningún display de las marcas del catálogo para {u} de {p}″.', { u: T((USOS.find((u) => u[0] === S.uso) || ['', S.uso])[1]).toLowerCase(), p: S.pulg });
  else av.push(['info', T('Una sola marca de display en el proyecto: {m}.', { m: d.rec.marca })]);
  const rr = d.rec && d.rec.res === 'FHD' ? '1080' : '4k';
  if (vw) { r.conm = f > 1 ? conmutador(f, 1, 'espejo', { gbps: RES[rr].gbps }) : null; r.tramos.push(tramo(S.dist, rr, {})); av.push(['', T('Modo videowall del propio monitor: la imagen se reparte por la entrada y la salida en bucle de cada uno. Comprueba en la ficha cuántos admite en cadena a esa resolución.')]); }
  else {
    if (S.modoD === 'espejo' && f > 2 && n > 1) { r.sel = conmutador(f, 1, 'espejo', { gbps: RES[rr].gbps }); r.dist = conmutador(1, n, 'espejo', { gbps: RES[rr].gbps }); }
    else r.conm = conmutador(f, n, S.modoD, { gbps: RES[rr].gbps, lejos: S.dist > BP('senal.hdbtLejos', 15) });
    if (S.modoD === 'independiente' && !r.conm && (f > 1 || n > 1)) r.error = T('Ninguna matriz de las listas llega a {a} × {b}: con tantas fuentes y destinos va AV sobre IP.', { a: f, b: n });
    const sale = r.conm || r.dist, hd = !!(sale && sale.hdbt && S.dist > BP('senal.hdbtLejos', 15));
    for (let i = 0; i < n; i++) r.tramos.push(tramo(S.dist, rr, { hdbtSale: hd }));
  }
  r.rr = rr;
  if (d.rec && vw) { const p = d.rec.pulgadas || S.pulg, w = p * 0.8716 * 0.0254, h = p * 0.4903 * 0.0254; r.tam = [w * S.vwC, h * S.vwF]; }
  r.tramos.filter((t) => t.nota).slice(0, 1).forEach((t) => av.push(['info', T(t.nota)]));
  r.sem = r.error ? 'R' : av.some((a) => !a[0]) ? 'A' : 'V';
  return r;
}

/* ---------- textos del resultado ---------- */
function calcula() {
  const r = S.dest === 'proy' ? calcProy() : S.dest === 'disp' ? calcDisp() : calcLED(); r.dest = S.dest;
  r.semTxt = r.error ? T('No hay solución con estos datos') : r.sem === 'A' ? T('Hay solución, con avisos') : T('Hay solución');
  if (S.dest === 'led') { r.lineaTxt = r.error || (r.rec ? r.rec.modelo + ' · ' + (r.repro ? T('Reproductor') : r.n + ' × ' + S.tipo) + ' · ' + (S.conexion === 'fibra' ? (r.cvt ? r.cvt.n + ' × ' + r.cvt.ref : T('fibra')) : r.lines * r.bk + ' ' + T('líneas')) : ''); r.linea = r.error ? esc(r.error) : `<b>${esc(r.rec ? r.rec.modelo : '—')}</b> · ${esc(r.repro ? T('Reproductor') : r.n + ' × ' + S.tipo)} · ${esc(S.conexion === 'fibra' && r.cvt ? r.cvt.n + ' × ' + r.cvt.ref : r.lines * r.bk + ' ' + T('líneas'))}`; }
  else if (S.dest === 'proy') { const c = r.blend || r.conm || r.dist; r.lineaTxt = r.error || ((c ? c.modelo + ' · ' : '') + r.n + ' ' + T('proyectores') + ' · ' + T(r.tramos[0].txt)); r.linea = r.error ? esc(r.error) : `${c ? `<b>${esc(c.modelo)}</b> · ` : ''}${esc(r.n + ' ' + T('proyectores'))} · ${esc(T(r.tramos[0].txt))}`; }
  else { r.lineaTxt = r.error || ((r.disp ? r.disp.marca + ' ' + r.disp.modelo : '') + ' · ' + r.n + ' ' + T('monitores')); r.linea = r.error ? esc(r.error) : `<b>${esc(r.disp ? r.disp.marca + ' ' + r.disp.modelo : '—')}</b> · ${esc(r.n + ' ' + T('monitores'))}${(r.conm || r.dist) ? ' · ' + esc((r.conm || r.dist).modelo) : ''}`; }
  guardaS(); return r;
}

/* ---------- esquemas ---------- */
const svgCaja = (x, y, w, h, tit, sub, borde = 'var(--linea)', fs = 20) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="var(--blk2)" stroke="${borde}" stroke-width="2"/><text x="${x + w / 2}" y="${y + (sub ? h / 2 - 4 : h / 2 + 7)}" text-anchor="middle" font-size="${fs}" font-weight="800" class="t">${esc(tit)}</text>${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 20}" text-anchor="middle" font-size="13" class="t-mono t-ten">${esc(sub)}</text>` : ''}`;
function esqLED(r, mov) {
  if (!r.pant || !r.pant.length) return '';
  const fib = S.conexion === 'fibra' && r.cvt, P = r.pant, k = r.n;
  if (mov) {   /* de arriba abajo en el móvil */
    const VW = 400; let y = 10, s = '';
    s += `<rect x="10" y="${y}" width="${VW - 20}" height="96" rx="10" fill="var(--blk2)" stroke="var(--linea)"/><text x="${VW / 2 + (r.repro ? 0 : 14)}" y="${y + 26}" text-anchor="middle" font-size="18" font-weight="800" class="t">${esc(T(r.repro ? 'Contenidos' : 'Fuente'))}</text>` + (r.repro ? '' : conSVG(VW / 2 - 52, y + 7, 1.05));
    for (let i = 0; i < k; i++) { const x = 10 + (VW - 20) * (i + .5) / k, c = COLS[i % 6]; s += `<text x="${x}" y="${y + 56}" text-anchor="middle" font-size="${k > 4 ? 12 : 15}" class="t-mono">${esc(r.repro ? T('Nube') + ' · ViPlex' : entNom(i))}</text><circle cx="${x}" cy="${y + 84}" r="6" fill="${c}"/><path d="M${x} ${y + 90} C ${x} ${y + 130}, ${VW / 2} ${y + 150}, ${VW / 2} ${y + 186}" fill="none" stroke="${c}" stroke-width="3"/>`; }
    y = 196; s += `<rect x="40" y="${y}" width="${VW - 80}" height="92" rx="10" fill="var(--blk2)" stroke="${r.rec ? 'var(--verde-txt)' : 'var(--rojo)'}" stroke-width="2"/><text x="${VW / 2}" y="${y + 26}" text-anchor="middle" font-size="13" font-weight="800" class="t-ten">${esc(T(r.repro ? 'Reproductor' : 'Procesador').toUpperCase())}</text><text x="${VW / 2}" y="${y + 62}" text-anchor="middle" font-size="24" font-weight="800" class="t-mar">${esc(r.rec ? r.rec.modelo : '—')}</text>`;
    y += 92;
    if (fib) { s += `<path d="M${VW / 2} ${y} L ${VW / 2} ${y + 50}" stroke="var(--azul)" stroke-width="3" stroke-dasharray="10 6"/><text x="${VW / 2 + 12}" y="${y + 32}" font-size="14" class="t-mono">${esc(T('fibra'))}</text>`; y += 50; s += svgCaja(60, y, VW - 120, 64, r.cvt.n + ' × ' + r.cvt.ref, T('junto a la pantalla'), 'var(--azul)', 19); y += 64; }
    s += `<path d="M${VW / 2} ${y} L ${VW / 2} ${y + 46}" stroke="var(--azul)" stroke-width="7"/><text x="${VW / 2 + 12}" y="${y + 30}" font-size="14" class="t-mono">${esc(r.lines * r.bk + ' ' + T('líneas') + ' RJ45')}</text>`; y += 56;
    P.forEach((p, j) => { const sw = 330, sh = Math.max(30, Math.min(150, sw * p.H / p.W)), sx = (VW - sw) / 2; let ax = sx; let idx = P.slice(0, j).reduce((a, q) => a + q.n, 0);
      for (let c = 0; c < p.cols; c++) { const w = sw * p.anchos[c] / p.W; let ay = y; for (let f2 = 0; f2 < p.rows; f2++) { const h = sh * p.altos[f2] / p.H, i = idx + f2 * p.cols + c, col = COLS[i % 6]; s += `<rect x="${ax}" y="${ay}" width="${w}" height="${h}" fill="${col}" fill-opacity=".22" stroke="${col}" stroke-width="2"/>`; if (w > 26 && h > 18) s += `<text x="${ax + w / 2}" y="${ay + h / 2 + 5}" text-anchor="middle" font-size="15" class="t-mono">${i + 1}</text>`; ay += h; } ax += w; }
      y += sh + 24; s += `<text x="${VW / 2}" y="${y - 6}" text-anchor="middle" font-size="14" class="t-mono t-ten">${esc((P.length > 1 ? T('Pantalla {n}', { n: j + 1 }) + ' · ' : T('Pantalla LED') + ' · ') + N(p.W) + ' × ' + N(p.H) + ' px')}</text>`; y += 10; });
    return `<svg class="esq-v" viewBox="0 0 ${VW} ${y + 6}" role="img" aria-label="${esc(T('Esquema de la señal'))}" preserveAspectRatio="xMidYMid meet">${s}</svg>`;
  }
  const VW = 960, VH = 520, cy = VH / 2;
  const fx = 8, fw = 160, fh = Math.min(460, 80 + k * 46), fy = cy - fh / 2;
  const px0 = 250, pw = 180, ph = Math.max(150, Math.min(440, 70 + k * 44)), py = cy - ph / 2;
  const cvx = 520, cvw = 150, sx0 = fib ? 730 : 600, sw = VW - sx0 - 10;
  let s = svgCaja(fx, fy, fw, fh, '', '').replace('<text', '<text style="display:none"') + `<text x="${fx + fw / 2 + (r.repro ? 0 : 14)}" y="${fy + 28}" text-anchor="middle" font-size="20" font-weight="800" class="t">${esc(T(r.repro ? 'Contenidos' : 'Fuente'))}</text>` + (r.repro ? '' : conSVG(fx + fw / 2 - 56, fy + 9, 1.15));
  const lab = (p, i) => p.anchos[i % p.cols] + '×' + p.altos[Math.floor(i / p.cols)];
  let i = 0; P.forEach((p) => { for (let z = 0; z < p.n; z++, i++) { const y = fy + 58 + i * ((fh - 70) / Math.max(1, k)) + ((fh - 70) / Math.max(1, k)) / 2, ty = py + 44 + i * ((ph - 56) / k) + ((ph - 56) / k) / 2, c = COLS[i % 6];
    s += `<circle cx="${fx + fw - 14}" cy="${y}" r="6" fill="${c}"/><text x="${fx + 14}" y="${y + 6}" font-size="17" class="t-mono">${esc(r.repro ? T('Nube') : entNom(i))}</text><path d="M${fx + fw - 8} ${y} C ${fx + fw + 50} ${y}, ${px0 - 50} ${ty}, ${px0} ${ty}" fill="none" stroke="${c}" stroke-width="3"/>`;
    if (k <= 6) s += `<text x="${(fx + fw + px0) / 2}" y="${(y + ty) / 2 - 8}" text-anchor="middle" font-size="13" class="t-mono t-ten">${esc(lab(p, z))}</text>`; } });
  const nombre = r.rec ? r.rec.modelo : '—';
  s += `<rect x="${px0}" y="${py}" width="${pw}" height="${ph}" rx="10" fill="var(--blk2)" stroke="${r.rec ? 'var(--verde-txt)' : 'var(--rojo)'}" stroke-width="2"/><text x="${px0 + pw / 2}" y="${py + 28}" text-anchor="middle" font-size="13" font-weight="800" class="t-ten">${esc(T(r.repro ? 'Reproductor' : 'Procesador').toUpperCase())}</text><text x="${px0 + pw / 2}" y="${cy + 8}" text-anchor="middle" font-size="${nombre.length > 13 ? 18 : 22}" font-weight="800" class="t-mar">${esc(nombre)}</text>`;
  /* pantallas a la derecha, una debajo de otra */
  const hs = P.map((p) => Math.max(34, sw * p.H / p.W)), tot = hs.reduce((a, b) => a + b, 0) + (P.length - 1) * 40, esc2 = Math.min(1, (VH - 70) / tot);
  let y0 = cy - tot * esc2 / 2 + 6; i = 0;
  const ys = [];
  P.forEach((p, j) => { const sh = hs[j] * esc2, w0 = sw * Math.min(1, esc2 * 1.0001); let ax = sx0 + (sw - w0) / 2;
    for (let c = 0; c < p.cols; c++) { const w = w0 * p.anchos[c] / p.W; let ay = y0; for (let f2 = 0; f2 < p.rows; f2++) { const h = sh * p.altos[f2] / p.H, id = i + f2 * p.cols + c, col = COLS[id % 6]; s += `<rect x="${ax}" y="${ay}" width="${w}" height="${h}" fill="${col}" fill-opacity=".22" stroke="${col}" stroke-width="2"/>`; if (w > 30 && h > 18) s += `<text x="${ax + w / 2}" y="${ay + h / 2 + 5}" text-anchor="middle" font-size="${Math.min(16, Math.max(10, w / 6))}" class="t-mono">${id + 1}</text>`; ay += h; } ax += w; }
    s += `<text x="${sx0 + sw / 2}" y="${y0 + sh + 18}" text-anchor="middle" font-size="13" class="t-mono t-ten">${esc((P.length > 1 ? T('Pantalla {n}', { n: j + 1 }) + ' · ' : '') + N(p.W) + ' × ' + N(p.H) + ' px')}</text>`;
    ys.push(y0 + sh / 2); y0 += sh + 40; i += p.n; });
  if (P.length === 1) s += `<text x="${sx0 + sw / 2}" y="${ys[0] - hs[0] * esc2 / 2 - 12}" text-anchor="middle" font-size="17" font-weight="800" class="t">${esc(T('Pantalla LED'))}</text>`;
  const lin = r.lines * r.bk + ' ' + T('líneas') + ' RJ45';
  if (fib) {   /* v1.1 · fibra hasta los conversores CVT10, que van junto a la pantalla, y de ahí cable de red a los cabinets */
    const ch = Math.min(150, 60 + r.cvt.n * 12), cyy = cy - ch / 2;
    s += `<path d="M${px0 + pw} ${cy} L ${cvx} ${cy}" stroke="var(--azul)" stroke-width="3" stroke-dasharray="10 6"/><text x="${(px0 + pw + cvx) / 2}" y="${cy - 14}" text-anchor="middle" font-size="14" class="t-mono">${esc(T('fibra'))}</text>`;
    s += `<rect x="${cvx}" y="${cyy}" width="${cvw}" height="${ch}" rx="10" fill="var(--blk2)" stroke="var(--azul)" stroke-width="2"/><text x="${cvx + cvw / 2}" y="${cy - 6}" text-anchor="middle" font-size="22" font-weight="800" class="t">${esc(r.cvt.n + ' × ' + r.cvt.ref)}</text><text x="${cvx + cvw / 2}" y="${cy + 18}" text-anchor="middle" font-size="12" class="t-mono t-ten">${esc(T('junto a la pantalla'))}</text>`;
    ys.forEach((yy) => { s += `<path d="M${cvx + cvw} ${cy} C ${cvx + cvw + 30} ${cy}, ${sx0 - 30} ${yy}, ${sx0} ${yy}" fill="none" stroke="var(--azul)" stroke-width="6"/>`; });
    s += `<text x="${cvx + cvw / 2}" y="${cyy + ch + 22}" text-anchor="middle" font-size="13" class="t-mono">${esc(lin)}</text>`;
  } else {
    ys.forEach((yy) => { s += `<path d="M${px0 + pw} ${cy} C ${px0 + pw + 80} ${cy}, ${sx0 - 80} ${yy}, ${sx0} ${yy}" fill="none" stroke="var(--azul)" stroke-width="7"/>`; });
    s += `<text x="${(px0 + pw + sx0) / 2}" y="${cy - 18}" text-anchor="middle" font-size="15" class="t-mono">${esc(lin)}</text>`;
  }
  if (S.backup) s += `<text x="${(px0 + pw + (fib ? cvx : sx0)) / 2}" y="${cy + 28}" text-anchor="middle" font-size="12" class="t-mono t-ten">${esc(T('con backup'))}</text>`;
  return `<svg class="esq-h" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="${esc(T('Esquema de la señal'))}" preserveAspectRatio="xMidYMid meet">${s}</svg>`;
}
/* fuentes → conmutador → destinos (proyectores o displays), con el cable o extensor de cada tramo */
function esqDistrib(r, mov) {
  const n = Math.min(r.n, 8), f = Math.min(S.fuentes, 8), proy = S.dest === 'proy', vw = S.dest === 'disp' && S.modoD === 'videowall';
  const caja = r.blend || r.conm || r.dist, VW = mov ? 420 : 960, VH = mov ? 640 : 520;
  let s = '';
  if (mov) {
    s += svgCaja(20, 10, VW - 40, 70, T('Fuentes'), f + ' × HDMI');
    let y = 100; if (caja || r.sel) { s += `<path d="M${VW / 2} 80 L ${VW / 2} ${y}" stroke="var(--verde-txt)" stroke-width="4"/>`; if (r.sel) { s += svgCaja(60, y, VW - 120, 70, r.sel.modelo, T('Conmutador'), 'var(--verde-txt)', 19); y += 90; s += `<path d="M${VW / 2} ${y - 20} L ${VW / 2} ${y}" stroke="var(--verde-txt)" stroke-width="4"/>`; } if (caja) { s += svgCaja(60, y, VW - 120, 80, caja.modelo, r.blend ? T('Equipo de blending') : T('Conmutador'), 'var(--verde-txt)', 20); y += 80; } }
    const tr = r.tramos[0] || { txt: '' }; y += 30; s += `<text x="${VW / 2}" y="${y}" text-anchor="middle" font-size="14" class="t-mono">${esc(T(tr.txt))}</text>`; y += 20;
    const cols = vw ? S.vwC : Math.min(n, 4), filas = vw ? S.vwF : Math.ceil(n / 4), cw = (VW - 40) / cols - 8, chh = vw ? cw * .5625 : 70;
    for (let i = 0; i < (vw ? S.vwC * S.vwF : n); i++) { const cx = 20 + (i % cols) * (cw + 8), cyy = y + 10 + Math.floor(i / cols) * (chh + 10); s += `<rect x="${cx}" y="${cyy}" width="${cw}" height="${chh}" rx="${vw ? 2 : 8}" fill="${COLS[i % 6]}" fill-opacity=".2" stroke="${COLS[i % 6]}" stroke-width="2"/><text x="${cx + cw / 2}" y="${cyy + chh / 2 + 6}" text-anchor="middle" font-size="15" class="t-mono">${i + 1}</text>`; }
    y += 20 + filas * (chh + 10);
    s += `<text x="${VW / 2}" y="${y + 6}" text-anchor="middle" font-size="14" class="t-mono t-ten">${esc(proy ? r.n + ' ' + T('proyectores') : r.disp ? r.disp.marca + ' ' + r.disp.modelo : '')}</text>`;
    return `<svg class="esq-v" viewBox="0 0 ${VW} ${y + 20}" role="img" aria-label="${esc(T('Esquema de la señal'))}" preserveAspectRatio="xMidYMid meet">${s}</svg>`;
  }
  const cy = VH / 2, fh = Math.min(440, 60 + f * 50), fy = cy - fh / 2;
  s += `<rect x="8" y="${fy}" width="150" height="${fh}" rx="10" fill="var(--blk2)" stroke="var(--linea)" stroke-width="2"/><text x="83" y="${fy + 28}" text-anchor="middle" font-size="19" font-weight="800" class="t">${esc(T('Fuentes'))}</text>`;
  const ysF = []; for (let i = 0; i < f; i++) { const y = fy + 50 + (i + .5) * (fh - 60) / f; ysF.push(y); s += `<text x="22" y="${y + 6}" font-size="16" class="t-mono">HDMI ${i + 1}</text><circle cx="142" cy="${y}" r="6" fill="${COLS[i % 6]}"/>`; }
  let x = 300; const cajaX = 300, cw = 200;
  if (r.sel) { s += svgCaja(260, cy - 50, 150, 100, r.sel.modelo, T('Conmutador'), 'var(--verde-txt)', 15); ysF.forEach((y, i) => { s += `<path d="M148 ${y} C 200 ${y}, 220 ${cy}, 260 ${cy}" fill="none" stroke="${COLS[i % 6]}" stroke-width="3"/>`; }); s += `<path d="M410 ${cy} L 440 ${cy}" stroke="var(--verde-txt)" stroke-width="4"/>`; x = 440; }
  if (caja) { const cx = r.sel ? 440 : cajaX; s += svgCaja(cx, cy - 70, r.sel ? 160 : cw, 140, caja.modelo, r.blend ? T('Equipo de blending') : T('Conmutador'), 'var(--verde-txt)', caja.modelo.length > 14 ? 16 : 19); if (!r.sel) ysF.forEach((y, i) => { s += `<path d="M148 ${y} C 220 ${y}, 240 ${cy}, ${cx} ${cy}" fill="none" stroke="${COLS[i % 6]}" stroke-width="3"/>`; }); x = cx + (r.sel ? 160 : cw); }
  else if (!r.sel) { x = 158; }
  /* destinos */
  const dx = 700, dw = VW - dx - 10, tr = r.tramos[0] || { txt: '' };
  if (vw) {
    const C = S.vwC, F = S.vwF, cw2 = Math.min(dw / C, (VH - 120) / F / .5625), ch2 = cw2 * .5625, x0 = dx + (dw - cw2 * C) / 2, y0 = cy - ch2 * F / 2;
    for (let a = 0; a < F; a++) for (let b = 0; b < C; b++) s += `<rect x="${x0 + b * cw2}" y="${y0 + a * ch2}" width="${cw2 - 2}" height="${ch2 - 2}" fill="var(--azul)" fill-opacity=".18" stroke="var(--azul)" stroke-width="2"/>`;
    s += `<path d="M${x} ${cy} L ${x0} ${cy}" stroke="var(--azul)" stroke-width="4"/><text x="${(x + x0) / 2}" y="${cy - 14}" text-anchor="middle" font-size="14" class="t-mono">${esc(T(tr.txt))}</text>`;
    s += `<text x="${x0 + cw2 * C / 2}" y="${y0 + ch2 * F + 24}" text-anchor="middle" font-size="14" class="t-mono t-ten">${esc(C + ' × ' + F + (r.disp ? ' · ' + r.disp.modelo : ''))}</text>`;
  } else {
    const hh = Math.min(70, (VH - 60) / n - 10), ysD = [];
    for (let i = 0; i < n; i++) { const y = cy - (n * (hh + 10)) / 2 + i * (hh + 10); ysD.push(y + hh / 2); s += proy ? `<rect x="${dx + 30}" y="${y + hh * .2}" width="${dw - 60}" height="${hh * .6}" rx="8" fill="var(--blk2)" stroke="${COLS[i % 6]}" stroke-width="2"/><circle cx="${dx + dw - 46}" cy="${y + hh / 2}" r="${hh * .18}" fill="none" stroke="${COLS[i % 6]}" stroke-width="2"/><text x="${dx + 50}" y="${y + hh / 2 + 5}" font-size="15" class="t-mono">${i + 1}</text>`
      : `<rect x="${dx + 20}" y="${y}" width="${dw - 40}" height="${hh}" rx="4" fill="${COLS[i % 6]}" fill-opacity=".2" stroke="${COLS[i % 6]}" stroke-width="2"/><text x="${dx + dw / 2}" y="${y + hh / 2 + 6}" text-anchor="middle" font-size="16" class="t-mono">${i + 1}</text>`; }
    ysD.forEach((y, i) => { s += `<path d="M${x} ${cy} C ${x + 80} ${cy}, ${dx - 60} ${y}, ${dx + (proy ? 30 : 20)} ${y}" fill="none" stroke="${COLS[i % 6]}" stroke-width="3" ${tr.tipo === 'hdbt' || tr.tipo === 'hdbt-int' ? '' : tr.tipo === 'fibra' || tr.tipo === 'fibra-c' ? 'stroke-dasharray="10 6"' : ''}/>`; });
    s += `<text x="${(x + dx) / 2 + 10}" y="${cy - 16}" text-anchor="middle" font-size="14" class="t-mono">${esc(T(tr.txt))}</text><text x="${(x + dx) / 2 + 10}" y="${cy + 26}" text-anchor="middle" font-size="13" class="t-mono t-ten">${esc(S.dist + ' ' + T('m de rack'))}</text>`;
    if (r.n > 8) s += `<text x="${dx + dw / 2}" y="${VH - 8}" text-anchor="middle" font-size="13" class="t-mono t-ten">+${r.n - 8}</text>`;
  }
  return `<svg class="esq-h" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="${esc(T('Esquema de la señal'))}" preserveAspectRatio="xMidYMid meet">${s}</svg>`;
}

/* ---------- resultado ---------- */
/* v3.12 · (bloque 1) «sin solución» explicado: los equipos más cercanos y qué les falta */
function porQue(st, W, H, n) {
  const D = (E().ELEC_DEVICES || []).filter((d) => !d.reproductor && (S.marca === 'todas' || d.marca === S.marca));
  return D.map((d) => { const f = []; if (d.capPx && st.totalPix > d.capPx) f.push(T('capacidad {c} Mpx', { c: N(d.capPx / 1e6, 1) })); if (d.maxW && W > d.maxW) f.push(T('ancho máximo {w} px', { w: N(d.maxW) })); if (d.maxH && H > d.maxH) f.push(T('alto máximo {h} px', { h: N(d.maxH) }));
    if (S.conexion === 'directo' && d.rj && st.lines * (S.backup ? 2 : 1) > d.rj) f.push(T('{p} puertos RJ45', { p: d.rj })); if (S.conexion === 'fibra' && !d.opt) f.push(T('sin salida de fibra'));
    if (E().cubreEnt && !d.chasis) { const c = E().cubreEnt(d, E().pideEnt({ ent: entLista() }, st.totalPix)); if (c.k === 0) f.push(TM(c.falta.join(' · '))); }   /* v3.20 · y la entrada que le falta */
    return { d, f, k: (d.capPx ? st.totalPix / d.capPx : 1) }; }).filter((x) => x.f.length).sort((a, b) => Math.abs(1 - a.k) - Math.abs(1 - b.k)).slice(0, 4);
}
/* v3.13 · (bloque 1) la electrónica con fotos: el frontal y la trasera (sus conectores) del equipo, con zoom */
function fotosEq(x, rec) {
  const nz = (v) => String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), FO = globalThis.SC_FOTOS || {}, fr = x.front || FO[nz(x.modelo)] || FO[nz(x.id)] || FO[nz(x.key)];
  const F = [[fr, 'Frontal'], [x.back, 'Trasera']].filter((f) => f[0] && /^https?:|^assets\//.test(f[0])); if (!F.length) return '';
  return `<div class="eq-fotos${rec && F.length > 1 ? '' : ' mini'}">${(rec ? F : F.slice(0, 1)).map(([u, t]) => `<button type="button" class="eq-foto" data-ver-img="${esc(u)}" data-tit="${esc(x.modelo + ' · ' + T(t))}" title="${esc(T('Ver en grande') + ' · ' + T(t))}"><img src="${esc(u)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.closest('.eq-foto').remove()"><span>${esc(T(t))}</span></button>`).join('')}</div>`;
}
function equipoHTML(x, rec, sel) {
  const filas = [[1, x.modular ? '' : x.modelo, x.resumen || '']].concat((x.equipos || []).filter((e) => e.cant > 0).map((e) => [e.cant, e.ref, e.desc]));
  const k = esc(x.key || x.modelo);
  return `<div class="equipo${rec ? ' rec' : ' elegible'}"><div class="eq-cab"><b>${esc(x.modelo)}</b><span class="serie">${esc(x.marca)}${x.serie ? ' · ' + esc(x.serie) : ''}</span>${rec ? `<span class="etq">${T(sel ? 'Elegido' : 'Recomendado').toUpperCase()}</span>${sel ? `<button type="button" class="tog eq-sel" data-acc="proc:">${esc(T('Volver a la recomendada'))}</button>` : ''}` : `<button type="button" class="tog eq-sel" data-acc="proc:${k}">${esc(T('Elegir'))}</button>`}</div>
    <div class="eq-sub">${esc(TM(x.puertos))} · ${T('Capacidad')} ${esc(MPX(TM(x.capacidad)))}</div>
    <div class="eq-cu">${fotosEq(x, rec)}
    <table class="despiece">${filas.filter((f) => f[1]).map((f) => `<tr><td>${f[0]}×</td><td class="ref">${esc(f[1])}</td><td class="des">${esc(TM(f[2]))}</td></tr>`).join('')}</table></div>
    ${(okUrl(x.urlFab) || okUrl(x.pdf)) ? `<div class="eq-links">${okUrl(x.urlFab) ? `<a href="${esc(okUrl(x.urlFab))}" target="_blank" rel="noopener">${T('Página del producto')} ↗</a>` : ''}${okUrl(x.pdf) ? `<a href="${esc(okUrl(x.pdf))}" target="_blank" rel="noopener">${T('Ficha técnica')} ↗</a>` : ''}</div>` : ''}</div>`;
}
const eqSimple = (x, cant, tit, rec) => x ? `<div class="equipo${rec ? ' rec' : ''}"><div class="eq-cab"><b>${esc(x.modelo)}</b><span class="serie">${esc(x.marca)}${tit ? ' · ' + esc(T(tit)) : ''}</span>${rec ? `<span class="etq">${T('Recomendado').toUpperCase()}</span>` : ''}</div><table class="despiece"><tr><td>${cant}×</td><td class="ref">${esc(x.id || x.modelo)}</td><td class="des">${esc(x.descripcion || x.resumen || '')}${x.stock && esInterno() ? '<span class="st-int"> · ' + esc(T('En stock')) + '</span>' : ''}</td></tr></table></div>` : '';
function tablaTramos(r) {
  const g = {}; r.tramos.forEach((t) => { const k = t.txt + '|' + ((t.eq || {}).id || ''); g[k] = g[k] || { t, n: 0 }; g[k].n++; });
  return `<p class="alt-t">${esc(T('Tramos'))}</p><table class="tabla-v"><tr><th>${esc(T('Tramo'))}</th><th>${esc(T('Cable o extensor'))}</th><th></th></tr>${Object.values(g).map((x) => `<tr><td class="m">${x.n} × ${S.dist} m</td><td>${esc(T(x.t.txt))}</td><td class="m">${x.t.eq && x.t.eq.prioritario ? '⭐ ' : ''}${esc([x.t.eq && x.t.eq.id, x.t.eq2 && x.t.eq2.id, x.t.cat ? 'MC1000' : ''].filter(Boolean).join(' + '))}</td></tr>`).join('')}</table>`;
}
function resultado(r) {
  const tipo = r.error ? 'mal' : r.sem === 'A' ? 'aviso' : '';
  let h = `<div class="veredicto ${tipo}"><b>${esc(r.faltan ? T('Faltan salidas en la fuente') : r.semTxt)}</b><p>${esc(r.lineaTxt || '')}</p></div>`;
  if (S.dest === 'led') { if (r.rec) h += equipoHTML(r.rec, true, r.rec !== r.auto);
    /* v3.20 · (bloque 2) la escalera de equipos por píxeles: dónde cae el proyecto y qué peldaño se ha elegido */
    if (r.rec && !r.repro && !r.rec.reparto && r.st && E().svgEscalera) h += `<p class="alt-t">${esc(T('Escalera de equipos por píxeles'))}</p><div class="escalera-c">${E().svgEscalera(r.st.totalPix, { elegido: r.rec.capPx || 0, nombre: r.rec.modelo, t: T, dec: lang() === 'en' ? '.' : ',', marca: S.marca, colores: { linea: 'var(--linea)', texto: 'var(--txt)', proyecto: 'var(--rojo)', elegido: 'var(--verde-txt)', tb: 'var(--azul)' } })}</div>`;
    if (r.porque && r.porque.length) h += `<p class="alt-t">${esc(T('Por qué no hay solución'))}</p><table class="tabla-v porque"><tr><th>${esc(T('Equipo'))}</th><th>${esc(T('Le falta'))}</th></tr>${r.porque.map((q) => `<tr><td class="m">${esc(q.d.modelo)}</td><td>${esc(q.f.join(' · '))}</td></tr>`).join('')}</table><p class="nota-pq">${esc(T(S.conexion === 'directo' ? 'Prueba con fibra, con menos píxeles por salida o repartiendo la pantalla en varias zonas.' : 'Prueba repartiendo la pantalla en varias zonas o con otra marca.'))}</p>`; if (r.rec && softAplica(r.rec)) h += `<div class="soft-sys" data-soft="${esc(r.rec.key || r.rec.modelo || '')}">${softHTML(r.rec, lang())}</div>`; }
  else if (S.dest === 'proy') { h += eqSimple(r.blend, 1, 'Equipo de blending', true) + eqSimple(r.sel, 1, 'Conmutador', !r.blend) + eqSimple(r.conm || r.dist, 1, 'Conmutador', !r.blend && !r.sel) + tablaTramos(r); }
  else { h += eqSimple(r.disp, r.n, 'Display', true) + eqSimple(r.sel, 1, 'Conmutador') + eqSimple(r.conm || r.dist, 1, 'Conmutador') + tablaTramos(r); }
  if (r.av.length) h += `<ul class="avisos">${r.av.map((a) => `<li class="${a[0]}">${esc(a[1])}</li>`).join('')}</ul>`;
  const alts = S.dest === 'led' ? (r.lista || []).filter((x) => x !== r.rec) : (r.alts || []);
  if (alts.length) h += `<p class="alt-t">${T('Alternativas')}</p>` + alts.map((x) => S.dest === 'led' ? equipoHTML(x, false) : eqSimple(x, S.dest === 'disp' ? r.n : 1, '', false)).join('');
  return h;
}
function cifras(r) {
  if (S.dest === 'led') { if (!r.pant || !r.pant.length) return [];
    return [{ t: 'Resolución total', v: N(r.px / 1e6, 2), u: 'Mpx', s: (r.pant.length > 1 ? r.pant.length + ' × ' : '') + N(r.W) + ' × ' + N(r.H) + ' px · ' + (r.pant.length === 1 ? formato(r.W, r.H).txt + ' · ' : '') + r.hz + ' Hz', ic: 'res', c: 'var(--verde-txt)' },
      { t: 'Líneas de datos', v: String(r.lines * r.bk), s: S.backup ? r.lines + ' + ' + r.lines + ' backup' : S.cab ? '' : T('mínimo teórico'), ic: 'red', c: 'var(--azul)' },
      r.repro ? { t: 'Contenidos', v: T('Nube'), s: 'ViPlex Express · ViPlex Handy', ic: 'media', c: 'var(--violeta)' } : { t: 'Señal de entrada', v: String(r.n), u: '× ' + S.tipo, s: r.eq ? r.eq + ' px' : '', ic: 'media', c: 'var(--violeta)' },
      { t: r.repro ? 'Reproductor' : 'Procesador', v: r.rec ? r.rec.modelo : '—', s: r.rec ? MPX(TM(r.rec.capacidad)) : '', ic: 'chip', c: 'var(--ambar)' },
      r.cvt ? { t: 'Conversores de fibra', v: String(r.cvt.n), u: '× ' + r.cvt.ref, s: T('junto a la pantalla'), ic: 'chispa', c: 'var(--azul)' } : { t: 'Conexión', v: T('RJ45'), s: T('Cable de red Cat6 · hasta 100 m por línea'), ic: 'red', c: 'var(--azul)' },
      /* v3.9 · los dos huecos de abajo, con datos: refresco y salida de la fuente, y backup */
      { t: 'Refresco', v: String(r.hz), u: 'Hz', s: r.repro ? T('Reproductor') : entLista().map(([id, n]) => n + '× ' + CN().CONN_ID[id][1]).join(' · '), ic: 'onda', c: 'var(--magenta, #e24bf0)' },
      { t: 'Backup', v: T(S.backup ? 'Sí' : 'No'), s: T(S.backup ? 'Líneas duplicadas 1:1' : 'Sin líneas de reserva'), ic: 'escudo', c: 'var(--verde)' }].filter(Boolean).slice(0, 6); }
  if (S.dest === 'proy') { const c = r.blend || r.conm || r.dist;
    return [{ t: 'Proyectores', v: String(r.n), s: T({ espejo: 'La misma (espejo)', independiente: 'Distintas', blending: 'Una sola fundida (blending)' }[S.modoP]), ic: 'proy', c: 'var(--verde-txt)' },
      { t: 'Fuentes', v: String(S.fuentes), u: '× HDMI', s: RES[S.resP].nom, ic: 'media', c: 'var(--violeta)' },
      { t: r.blend ? 'Equipo de blending' : 'Conmutador', v: c ? c.modelo : '—', s: c ? c.marca : '', ic: 'chip', c: 'var(--ambar)' },
      { t: 'Tramos', v: String(r.tramos.length), u: '× ' + S.dist + ' m', s: T((r.tramos[0] || {}).txt || ''), ic: 'red', c: 'var(--azul)' }]; }
  const d = r.disp, c = r.conm || r.dist;
  return [{ t: 'Display', v: d ? d.modelo : '—', s: d ? d.marca + ' · ' + (d.pulgadas || '') + '″ · ' + (d.res || '') : '', ic: 'tele', c: 'var(--verde-txt)' },
    { t: S.modoD === 'videowall' ? 'Videowall' : 'Monitores', v: S.modoD === 'videowall' ? S.vwC + ' × ' + S.vwF : String(r.n), s: r.tam ? N(r.tam[0], 2) + ' × ' + N(r.tam[1], 2) + ' m' : '', ic: 'regla', c: 'var(--azul)' },
    { t: 'Brillo', v: d && d.nits ? N(d.nits) : '—', u: 'nits', s: d ? (d.horas || '') : '', ic: 'sol', c: 'var(--ambar)' },
    { t: 'Conmutador', v: c ? c.modelo : '—', s: c ? c.marca : '', ic: 'chip', c: 'var(--violeta)' }];
}

/* ---------- datos (PRO) ---------- */
function datos() {
  const dest = `${togs('cant', [['una', 'UNA'], ['varias', 'VARIAS']], S.cant, 'dos')}${togs('dest', [['led', 'LED'], ['proy', 'PROYECCIÓN'], ['disp', 'DISPLAYS']], S.dest, '')}`;
  const fuentes = (con) => etq('Fuentes') + `<div class="nums">${num(con ? 'salidas' : 'fuentes', con ? 'Salidas' : 'Fuentes', con ? S.salidas : S.fuentes, '', 1, 1, 16)}${con ? `<select class="sel" data-sel="tipo" aria-label="${esc(T('Tipo de salida'))}">${['DP', 'HDMI', 'SDI', 'NDI'].map((t) => `<option value="${t}"${S.tipo === t ? ' selected' : ''}>${t === 'DP' ? 'DisplayPort' : t}</option>`).join('')}</select>` : ''}</div>`;
  if (S.dest === 'led') {
    const pant = S.cant === 'una'
      ? togs('cab', [[false, 'Resolución'], [true, 'Cabinets']], S.cab, 'dos') + (S.cab ? `<div class="nums">${num('cabW', 'Cabinet ancho (px)', S.cabW, 'px')}${num('cabH', 'Cabinet alto (px)', S.cabH, 'px')}${num('nW', 'Cabinets en ancho', S.nW, '')}${num('nH', 'Cabinets en alto', S.nH, '')}</div>${num('cabWatt', 'Consumo máx. por cabinet (W)', S.cabWatt || '', 'W', 10, 0, 3000)}` : `<div class="nums">${num('resW', 'Ancho (px)', S.resW, 'px')}${num('resH', 'Alto (px)', S.resH, 'px')}</div>`)
      : num('n', 'Cuántas', S.n, '', 1, 2, 4) + S.pants.slice(0, S.n).map((p, i) => `<p class="sub-t">${esc(T('Pantalla {n}', { n: i + 1 }))}</p><div class="nums">${num('pw' + i, 'Ancho (px)', p[0], 'px')}${num('ph' + i, 'Alto (px)', p[1], 'px')}</div>`).join('');
    return [{ tit: 'Destino', ic: 'led', html: dest + etq('Refresco') + `<div class="fila" style="display:grid;grid-template-columns:repeat(${S.dest === 'led' ? 4 : 3},minmax(0,1fr))">${[[50, '50 Hz'], [60, '60 Hz'], [120, '120 Hz']].map((o) => tog(+S.hz === o[0], 'data-set="hz" data-v="' + o[0] + '"', esc(T(o[1])))).join('')}${S.dest === 'led' ? tog(S.v3d, 'data-set="v3d" data-v="' + !S.v3d + '" title="' + esc(T('Con 3D cada puerto carga la mitad de píxeles ({p} px): dos imágenes por cuadro.', { p: '' })).replace(/\s*\(\s*px\)/, '') + '"', esc(T('3D'))) : ''}</div>` + (S.dest === 'led' ? etq('Color') + `<div class="fila" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr))">${[[8, '8 bit'], [10, '10 bit']].map((o) => tog((S.hdr ? 10 : +S.bits || 8) === o[0], 'data-set="bits" data-v="' + o[0] + '"', esc(T(o[1])))).join('')}${tog(S.hdr, 'data-set="hdr" data-v="' + !S.hdr + '" title="' + esc(T('HDR va siempre a 10 bit.')) + '"', esc(T('HDR')))}</div>` : ''), ac: 'var(--verde-txt)' },
      { tit: 'Pantalla', ic: 'regla', html: pant, ac: 'var(--azul)' },
      { tit: 'Fuentes', ic: 'media', html: (S.cant === 'una' ? togs('fuenteL', [['pc', 'Ordenador'], ['repro', 'Reproductor']], S.fuenteL, 'dos') : '') + (S.cant === 'una' && S.fuenteL === 'repro' ? '' : etq('Entradas') + entCtl()), ac: 'var(--violeta)' },
      { tit: 'Instalación', ic: 'red', html: togs('conexion', [['directo', 'Cable de red'], ['fibra', 'Fibra']], S.conexion, 'dos') + togs('backup', [[false, 'Sin backup'], [true, 'Backup 1:1']], S.backup, 'dos') + etq('Marca') + togs('marca', [['todas', 'Todas'], ['NOVASTAR', 'NOVASTAR'], ['COEX', 'COEX']], S.marca) + `<div class="pie-b"><button type="button" data-acc="reset">${esc(T('RESTABLECER'))}</button></div>`, ac: 'var(--ambar)' }];
  }
  if (S.dest === 'proy') return [{ tit: 'Destino', ic: 'proy', html: dest, ac: 'var(--verde-txt)' },
    { tit: 'Proyectores', ic: 'proy', html: num('nproy', 'Proyectores', S.nproy, '', 1, 1, 16) + etq('Imagen') + togs('modoP', [['espejo', 'La misma (espejo)'], ['independiente', 'Distintas'], ['blending', 'Una sola fundida (blending)']], S.modoP, 'uno'), ac: 'var(--azul)' },
    { tit: 'Fuentes', ic: 'media', html: fuentes(false) + etq('Resolución por proyector') + togs('resP', [['1080', '1080p'], ['4k', '4K']], S.resP, 'dos'), ac: 'var(--violeta)' },
    { tit: 'Instalación', ic: 'red', html: num('dist', 'Distancia al rack (m)', S.dist, 'm', 1, 1, 1000) + `<div class="pie-b"><button type="button" data-acc="reset">${esc(T('RESTABLECER'))}</button></div>`, ac: 'var(--ambar)' }];
  const vw = S.modoD === 'videowall';
  return [{ tit: 'Destino', ic: 'tele', html: dest + etq('Imagen') + togs('modoD', [['espejo', 'La misma (espejo)'], ['independiente', 'Distintas'], ['videowall', 'Videowall']], S.modoD, 'uno'), ac: 'var(--verde-txt)' },
    { tit: 'Monitores', ic: 'tele', html: (vw ? `<div class="nums">${num('vwC', 'Columnas', S.vwC, '', 1, 1, 10)}${num('vwF', 'Filas', S.vwF, '', 1, 1, 10)}</div>` : num('ndisp', 'Monitores', S.ndisp, '', 1, 1, 32)) + num('pulg', 'Tamaño (″)', S.pulg, '″', 1, 10, 120) + (vw ? '' : etq('Uso') + togs('uso', USOS, S.uso) + etq('Horas al día') + togs('horas', [['16/7', '16/7'], ['24/7', '24/7']], S.horas, 'dos')), ac: 'var(--azul)' },
    { tit: 'Fuentes', ic: 'media', html: fuentes(false) + etq('Marca') + togs('marcaD', [['todas', 'Todas'], ['SAMSUNG', 'SAMSUNG'], ['LG', 'LG'], ['CLEVER', 'CLEVER']], S.marcaD), ac: 'var(--violeta)' },
    { tit: 'Instalación', ic: 'red', html: num('dist', 'Distancia al rack (m)', S.dist, 'm', 1, 1, 1000) + `<div class="pie-b"><button type="button" data-acc="reset">${esc(T('RESTABLECER'))}</button></div>`, ac: 'var(--ambar)' }];
}

/* ---------- SIMPLE: lo que pides y sus preguntas ---------- */
const nomDest = () => ({ led: T('Una pantalla LED'), proy: T('Proyectores'), disp: T('Monitores profesionales') }[S.dest]);
function filas(r) {
  const f = [['dest', S.dest === 'led' ? 'led' : S.dest === 'proy' ? 'proy' : 'tele', 'Destino', nomDest() + (S.cant === 'varias' && S.dest === 'led' ? ' · ' + S.n : '')]];
  if (S.dest === 'led') {
    f.push(['tam', 'regla', 'Resolución', S.cant === 'una' ? (S.cab ? S.nW + ' × ' + S.nH + ' · ' + S.cabW + ' × ' + S.cabH + ' px' : N(S.resW) + ' × ' + N(S.resH) + ' px') : S.pants.slice(0, S.n).map((p) => p[0] + '×' + p[1]).join(' · ')]);
    const rp = S.fuenteL === 'repro' && S.cant === 'una';
    f.push(rp ? ['tipo', 'media', 'Fuente', T('Reproductor')] : ['tipo', 'media', 'Tipo de salida', S.tipo === 'DP' ? 'DisplayPort' : S.tipo], rp ? null : ['salidas', 'chispa', 'Salidas de la fuente', String(S.salidas)], ['conexion', 'dist', 'Instalación', T(S.conexion === 'fibra' ? 'Fibra' : 'Cable de red (< 100 m)')], ['backup', 'escudo', 'Backup', T(S.backup ? 'Backup 1:1' : 'Sin backup')]);
  } else if (S.dest === 'proy') {
    f.push(['nproy', 'proy', 'Proyectores', String(S.nproy)], ['modoP', 'sim', 'Imagen', T({ espejo: 'La misma (espejo)', independiente: 'Distintas', blending: 'Una sola fundida (blending)' }[S.modoP])], ['resP', 'calidad', 'Resolución', S.resP === '4k' ? '4K' : '1080p / WUXGA'], ['fuentes', 'media', 'Fuentes', String(S.fuentes)], ['dist', 'dist', 'Distancia al rack (m)', S.dist + ' m']);
  } else {
    f.push(['modoD', 'sim', 'Imagen', T({ espejo: 'La misma (espejo)', independiente: 'Distintas', videowall: 'Videowall' }[S.modoD])], ['ndisp', 'tele', 'Monitores', S.modoD === 'videowall' ? S.vwC + ' × ' + S.vwF : String(S.ndisp)], ['pulg', 'regla', 'Tamaño (″)', S.pulg + '″'], S.modoD === 'videowall' ? null : ['uso', 'casa', 'Uso', T((USOS.find((u) => u[0] === S.uso) || ['', ''])[1])], ['fuentes', 'media', 'Fuentes', String(S.fuentes)], ['dist', 'dist', 'Distancia al rack (m)', S.dist + ' m']);
  }
  return f.filter(Boolean);
}
function pasos() { return S.dest === 'led' ? (S.fuenteL === 'repro' && S.cant === 'una' ? ['dest', 'tam', 'tipo', 'conexion', 'backup'] : ['dest', 'tam', 'tipo', 'salidas', 'conexion', 'backup']) : S.dest === 'proy' ? ['dest', 'nproy', 'modoP', 'resP', 'fuentes', 'dist'] : ['dest', 'modoD', 'ndisp', 'pulg', 'uso', 'fuentes', 'dist']; }
const vol = (k) => (v) => { S[k] = v; };
function pregunta(k) {
  switch (k) {
    case 'dest': return { q: '¿Qué quieres alimentar?', val: S.dest, ops: [['led', 'Una pantalla LED', 'Ya tiene sus cabinets', 'led'], ['proy', 'Proyectores', '', 'proy'], ['disp', 'Monitores profesionales', 'SAMSUNG, LG o CLEVER', 'tele']], aplica: vol('dest') };
    case 'tam': if (S.cant === 'una') return { q: 'Resolución', nums: [['resW', 'Ancho (px)', S.resW, 1, 65536, 'px'], ['resH', 'Alto (px)', S.resH, 1, 65536, 'px']], aplica: (v) => { S.cab = false; Object.assign(S, v); } };
      return { q: 'Resolución', nums: S.pants.slice(0, S.n).flatMap((p, i) => [['pw' + i, T('Pantalla {n}', { n: i + 1 }) + ' · ' + T('Ancho'), p[0], 1, 65536, 'px'], ['ph' + i, T('Pantalla {n}', { n: i + 1 }) + ' · ' + T('Alto'), p[1], 1, 65536, 'px']]), aplica: (v) => Object.keys(v).forEach((x) => pon(x, v[x])) };
    case 'tipo': return { q: '¿Qué la alimenta?', val: S.fuenteL === 'repro' && S.cant === 'una' ? 'repro' : S.tipo, ops: [['DP', 'Un PC con DisplayPort', 'La mayoría de PC y gráficas', 'media'], ['HDMI', 'HDMI', 'Reproductor, PC o mediaserver', 'media'], ['SDI', 'SDI', 'Cámaras y realización', 'tele']].concat(S.cant === 'una' ? [['repro', 'Un reproductor con controladora', 'Guarda los contenidos, sin ordenador', 'chip']] : []),
      aplica: (v) => { if (v === 'repro') S.fuenteL = 'repro'; else { S.fuenteL = 'pc'; S.tipo = v; } } };   /* v3.5 · o un reproductor (NovaStar Taurus, TCC…) */
    case 'salidas': return { q: '¿Cuántas salidas tiene la fuente?', val: S.salidas, ops: [1, 2, 3, 4].map((v) => [v, String(v), T(v === 1 ? 'salida' : 'salidas'), 'chispa']), aplica: vol('salidas') };
    case 'conexion': return { q: '¿A qué distancia está el rack de la pantalla?', val: S.conexion, ops: [['directo', 'Menos de 100 m', 'Cable de red directo', 'red'], ['fibra', 'Más de 100 m', 'Por fibra', 'dist']], aplica: vol('conexion') };
    case 'backup': return { q: '¿Quieres backup de líneas?', val: String(S.backup), ops: [['false', 'No', 'Solo las líneas necesarias', 'x'], ['true', 'Sí, 1:1', 'Cada línea con su retorno', 'escudo']], aplica: (v) => { S.backup = v === 'true'; } };
    case 'nproy': return { q: '¿Cuántos proyectores?', val: S.nproy, ops: [1, 2, 3, 4, 6, 8].map((v) => [v, String(v), '', 'proy']), aplica: vol('nproy') };
    case 'modoP': return { q: '¿Qué ven?', val: S.modoP, ops: [['espejo', 'La misma (espejo)', '', 'sim'], ['independiente', 'Distintas', '', 'sim'], ['blending', 'Una sola fundida (blending)', '', 'sim']], aplica: vol('modoP') };
    case 'resP': return { q: 'Resolución por proyector', val: S.resP, ops: [['1080', '1080p / WUXGA', '', 'calidad'], ['4k', '4K', '', 'calidad']], aplica: vol('resP') };
    case 'fuentes': return { q: 'Número de fuentes', val: S.fuentes, ops: [1, 2, 3, 4, 6, 8].map((v) => [v, String(v), '', 'media']), aplica: vol('fuentes') };
    case 'dist': return { q: '¿A qué distancia está el rack?', nums: [['dist', 'Metros', S.dist, 1, 1000, 'm']], aplica: (v) => { S.dist = Math.round(v.dist); } };
    case 'modoD': return { q: '¿Qué ven?', val: S.modoD, ops: [['espejo', 'La misma (espejo)', '', 'tele'], ['independiente', 'Distintas', '', 'tele'], ['videowall', 'Videowall', 'Muro de monitores sin marcos', 'sim']], aplica: vol('modoD') };
    case 'ndisp': return S.modoD === 'videowall' ? { q: 'Videowall', nums: [['vwC', 'Columnas', S.vwC, 1, 10, ''], ['vwF', 'Filas', S.vwF, 1, 10, '']], aplica: (v) => { S.vwC = Math.round(v.vwC); S.vwF = Math.round(v.vwF); } } : { q: '¿Cuántos monitores?', val: S.ndisp, ops: [1, 2, 3, 4, 6, 8].map((v) => [v, String(v), '', 'tele']), aplica: vol('ndisp') };
    case 'pulg': return { q: '¿De qué tamaño?', val: S.pulg, ops: (S.modoD === 'videowall' ? [46, 49, 55] : [32, 43, 50, 55, 65, 75, 86, 98]).map((v) => [v, v + '″', '', 'regla']), aplica: vol('pulg') };
    case 'uso': return S.modoD === 'videowall' ? null : { q: '¿Dónde van?', val: S.uso, ops: [['pared', 'Interior', 'Se ve de cerca', 'casa'], ['escaparate', 'Escaparate', 'Mirando a la calle, con sol', 'escaparate'], ['exterior', 'Exterior', 'A la intemperie', 'calle'], ['interactivo', 'Interactivo', 'Táctil, para reuniones y aulas', 'mano'], ['totem', 'Tótem', 'De pie, con peana', 'persona']], aplica: vol('uso') };
  }
  return null;
}

/* ---------- cambios ---------- */
function pon(k, v) {
  const m = /^p([wh])(\d)$/.exec(k);
  if (m) { const i = +m[2], n = Math.max(1, Math.min(65536, Math.round(+v || 1))); S.pants[i] = S.pants[i].slice(); S.pants[i][m[1] === 'w' ? 0 : 1] = n; return; }
  if (NUMS[k]) { const [a, b] = NUMS[k]; S[k] = Math.max(a, Math.min(b, Math.round(+v || a))); return; }
  if (typeof DEF[k] === 'boolean') S[k] = v === true || v === 'true';
  else if (typeof DEF[k] === 'number') S[k] = +v;
  else S[k] = v;
}
function pide(t) {
  const s = t.toLowerCase().replace(/,/g, '.'); let ok = false;
  /* v3.8 · cada petición parte de cero: 60 Hz, sin backup, cable de red, una salida HDMI 4K60 y ordenador,
     salvo lo que diga el texto */
  Object.assign(S, { hz: 60, bits: 8, v3d: false, hdr: false, backup: false, conexion: 'directo', salidas: 1, tipo: 'HDMI', maxSal: '4K', fuenteL: 'pc', marca: 'todas', procSel: '', ent: '' });
  if (/10\s*-?bit|10\s*bits/.test(s)) S.bits = 10; if (/\b3d\b|estereosc|stereosc/.test(s)) S.v3d = true; if (/\bhdr\b/.test(s)) S.hdr = true; NOENT = [];
  /* «pantalla LED» se queda en LED aunque diga DisplayPort (antes «display» de «displayport» lo mandaba a DISPLAYS) */
  if (/\bled\b|cabinet|procesador led|led processor/.test(s)) { S.dest = 'led'; ok = true; }
  else if (/proyector|projector|proyecci|blending/.test(s)) { S.dest = 'proy'; ok = true; } else if (/monitor|\bdisplays?\b|samsung|\blg\b|clever|videowall|video wall/.test(s)) { S.dest = 'disp'; ok = true; } else if (/pantalla|screen|nsign|procesador/.test(s)) { S.dest = 'led'; ok = true; }
  /* resoluciones de 1 a 5 cifras por lado (25600 × 64, 128 × 64…); fuera de rango, se dice */
  const res = [...s.matchAll(/(\d{1,6})\s*[x×*]\s*(\d{1,6})(?!\s*(?:m\b|metros|cm|mm|cabinets?|m[oó]dulos?))/g)].map((m) => [+m[1], +m[2]]).filter(([a, b]) => { const v = a >= 8 && b >= 8 && a <= 65536 && b <= 65536; if (!v) NOENT.push(a + ' × ' + b); return v; });
  if (res.length && S.dest !== 'disp') { ok = true; if (res.length === 1) { S.cant = 'una'; S.cab = false; S.resW = res[0][0]; S.resH = res[0][1]; } else { S.cant = 'varias'; S.n = Math.min(4, res.length); res.slice(0, 4).forEach((p, i) => { S.pants[i] = p; }); } }
  let m;
  if ((m = s.match(/(\d+)\s*(?:salidas?|outputs?|sortides?)/))) { S.salidas = Math.min(16, +m[1]); ok = true; }
  else if ((m = s.match(/(\d+)\s*(?:x\s*)?(?:hdmi|dp|displayport|sdi|ndi)\b/))) { S.salidas = Math.min(16, +m[1]); ok = true; }
  if (/\bdp\b|displayport/.test(s)) { S.tipo = 'DP'; ok = true; } else if (/hdmi/.test(s)) { S.tipo = 'HDMI'; ok = true; } else if (/\bndi\b/.test(s)) { S.tipo = 'NDI'; ok = true; } else if (/sdi/.test(s)) { S.tipo = 'SDI'; ok = true; }
  /* generación de la salida: HDMI 2.1 / DP 1.4 / 8K; HDMI 1.4, DVI o 3G-SDI = Full HD; 12G-SDI, HDMI 2.0, DP 1.2 = 4K60 */
  if (/hdmi\s*2\.1|dp\s*1\.4|displayport\s*1\.4|\b8k\b/.test(s)) S.maxSal = '8K'; else if (/hdmi\s*1\.[34]|\bdvi\b|3g-?sdi|\bhd-?sdi/.test(s)) S.maxSal = '2K'; else if (/12g-?sdi|hdmi\s*2\.0|dp\s*1\.2/.test(s)) S.maxSal = '4K';
  if (/reproductor|\bplayer\b|taurus|\btb\d|\btcc|\btu\d|sin (?:ordenador|pc)|without (?:a )?(?:computer|pc)|sense ordinador/.test(s)) { S.fuenteL = 'repro'; S.dest = 'led'; S.cant = res.length > 1 ? S.cant : 'una'; ok = true; } else if (/\bpc\b|ordenador|computer|ordinador|gr[aà]fica|displayport|\bdp\b/.test(s)) S.fuenteL = 'pc';
  if (/fibra|fiber|fibre/.test(s)) { S.conexion = 'fibra'; ok = true; } else if (/rj45|cable de red|cat6/.test(s)) S.conexion = 'directo';
  /* distancia hasta la pantalla: a más de 100 m, fibra */
  if (S.dest === 'led' && (m = s.match(/(\d+(?:\.\d+)?)\s*(?:m|metros|metres|meters)\b(?!\s*[x×*²])/)) && !/(\d)\s*[x×*]\s*\d+(?:\.\d+)?\s*m\b/.test(s)) { const d = +m[1]; ok = true; if (d > BP('elec.fibraDesde', 100)) S.conexion = 'fibra'; }
  if (/backup|redundan/.test(s)) S.backup = !/sin backup|no backup/.test(s);
  if ((m = s.match(/(\d{2,3})\s*hz/))) S.hz = [50, 60, 120].includes(+m[1]) ? +m[1] : S.hz;
  if ((m = s.match(/(\d+)\s*(proyectores|projectors|projectors)/))) S.nproy = Math.min(16, +m[1]);
  if ((m = s.match(/(\d+)\s*(monitores|monitors|displays|pantallas)/)) && S.dest === 'disp') S.ndisp = Math.min(32, +m[1]);
  if ((m = s.match(/(\d)\s*[x×]\s*(\d)\b/)) && /videowall|video wall/.test(s)) { S.modoD = 'videowall'; S.vwC = +m[1]; S.vwF = +m[2]; }
  if ((m = s.match(/(\d{2,3})\s*(″|"|pulgadas|inch)/))) S.pulg = +m[1];
  if ((m = s.match(/(\d+)\s*m\b/)) && S.dest !== 'led') S.dist = Math.min(1000, +m[1]);
  if ((m = s.match(/(\d+)\s*(fuentes|sources|fonts)/))) S.fuentes = Math.min(16, +m[1]);
  if (/espejo|mirror|mismo|misma/.test(s)) { S.modoP = 'espejo'; if (S.modoD !== 'videowall') S.modoD = 'espejo'; } if (/distint|independ|different|matriz|matrix/.test(s)) { S.modoP = 'independiente'; S.modoD = 'independiente'; } if (/blending|fundid/.test(s)) S.modoP = 'blending';
  if (/4k/.test(s)) S.resP = '4k'; else if (/1080|full ?hd|wuxga/.test(s)) S.resP = '1080';
  if (/escaparate|window/.test(s)) S.uso = 'escaparate'; else if (/exterior|outdoor/.test(s)) S.uso = 'exterior'; else if (/interactiv|tactil|táctil|touch/.test(s)) S.uso = 'interactivo'; else if (/totem|tótem/.test(s)) S.uso = 'totem';
  if (/samsung/.test(s)) S.marcaD = 'SAMSUNG'; else if (/\blg\b/.test(s)) S.marcaD = 'LG'; else if (/clever/.test(s)) S.marcaD = 'CLEVER';
  if (NOENT.length) { ok = false; }
  return ok;
}
let NOENT = [];   /* v3.8 · lo que la petición trae y no se puede usar (resoluciones fuera de rango): se dice, no se ignora */
export const noEntendido = () => NOENT.slice();
const reconoce = (t) => /\bled\b|proyector|projector|display|monitor|videowall|procesador|novastar|cabinet/i.test(t);

export default {
  /* v3.32 · rangos y listas del estado, para validar un enlace compartido */
  estado: { DEF, NUMS, OPS: { fuenteL: ['pc', 'repro'], dest: ['led', 'proy', 'disp'], cant: ['una', 'varias'], hz: [50, 60, 120], bits: [8, 10], tipo: ['DP', 'HDMI', 'SDI', 'NDI'], maxSal: ['2K', '4K30', '4K', '8K'], conexion: ['directo', 'fibra'], marca: ['todas', 'NOVASTAR', 'COEX'], modoP: ['espejo', 'independiente', 'blending'], resP: ['1080', '4k'], modoD: ['espejo', 'independiente', 'videowall'], uso: USOS.map((u) => u[0]), horas: ['16/7', '24/7'], marcaD: ['todas', 'SAMSUNG', 'LG', 'CLEVER'] },
    BOOL: ['cab', 'v3d', 'hdr', 'backup'], TXT: { procSel: /^[\w .+()-]{0,40}$/, ent: /^(?:[a-z0-9]{2,12}:\d{1,2})(?:,[a-z0-9]{2,12}:\d{1,2}){0,15}$/ }, PARES: { pants: ['resW', 'resH', 4] } },
  id: 'elec', nom: 'Electrónica de pantalla', corto: 'ELECTRÓNICA', ic: 'led', ejemplo: 'Escríbela: «pantalla LED de 8960 x 1536 con 3 salidas DP por fibra»',
  info: 'Para quien ya tiene la pantalla y las fuentes: procesador LED, reparto de la señal, fibra y backup, o la señal hacia proyectores y displays.',
  calcula, filas, pasos, pregunta, datos, resultado, cifras, pide, reconoce, noEntendido,
  esquema: (r, o = {}) => { const v = S.dest === 'led' && r && r.mapa ? VE : 'senal';
    return { tit: v === 'rec' ? 'Receptoras por puerto' : v === 'alim' ? 'Líneas de alimentación' : 'Esquema de la señal', ic: v === 'alim' ? 'rayo' : 'senal', extra: vistasLED(r),
      html: v !== 'senal' ? mapaVista(r, !!o.vertical, v) : S.dest === 'led' ? esqLED(r, !!o.vertical) : esqDistrib(r, !!o.vertical) }; },
  set: (k, v) => { if (k === 'cant' && v === 'varias' && S.dest === 'led') S.cab = false; pon(k, v); },
  num: (k, v) => pon(k, v),
  pm: (k, d) => { const m = /^p([wh])(\d)$/.exec(k), cur = m ? S.pants[+m[2]][m[1] === 'w' ? 0 : 1] : +S[k]; pon(k, cur + d * (['dist'].includes(k) ? 5 : 1)); },
  accion: (a) => { if (a === 'reset') S = Object.assign({}, DEF, { dest: S.dest });
    else if (/^cn:/.test(a)) { const [, id, d] = a.split(':'); if (+d) cambiaEnt(id, +d); guardaS(); }
    else if (/^proc:/.test(a)) { S.procSel = a.slice(5); guardaS(); }
    else if (/^ve:/.test(a)) VE = a.slice(3); },
  reset: () => { S = Object.assign({}, DEF); }, foto: () => JSON.parse(JSON.stringify(S)), vuelve: (x) => { if (x) S = x; },
};
