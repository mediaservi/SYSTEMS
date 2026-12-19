// SYSTEMS · la casa: la misma consola de SCREENS (cabecera, barra de módulos, petición escrita, CALCULAR, SIMPLE / PRO y pie)
// para todos los módulos (ELECTRÓNICA, SEÑAL Y CONECTIVIDAD, AUDIO, VIDEOCONFERENCIA y los que vengan). Cada módulo da sus datos,
// su esquema, su resultado y sus cifras; aquí se pintan siempre en los mismos sitios. Licencia GPL-3.0 · mediaservi.com
import { fichaDe, nombres, traduceDes, urlFicha, busca, fotoDe, webDe } from './fichaprod.js';
import { normaliza } from './peticion.js';
import { IDIOMAS, idioma, fijarIdioma, idiomaInicial } from '../textos.js';
import { T, textos, esc, okUrl, $, lee, guarda } from './util.js';
import { IC, ic, icb } from './iconos.js';
import ELEC from './mod-electronica.js';
import SENAL from './mod-senal.js';
import AUDIO from './mod-audio.js';
import VIDEO from './mod-video.js';
import DISP from './mod-display.js';
import SONIDO from './mod-sonido.js';
import CAMARAS from './mod-camaras.js';
import CONTROL from './mod-control.js';
import { cargar, esInterno, urlInterno, salirInterno, marcas, brianDeFabrica, infoLista } from './listas.js';

import { enlaceDe, leeEnlace, saneaEstado } from './compartir.js';
import { VERSION } from './version.js';   /* v2.8 · la versión vive en version.js (la usa también la página de ficha) */
export { VERSION };
const ADMIN_URL = 'https://script.google.com/macros/s/AKfycbwkc12y4LODbFe-kQidnR2MbbA6cbW1WbhU3UiqmDmshx-ncAdGYrFRy8PNjm9Wg6Mx3w/exec';
const MODS = [ELEC, DISP, SENAL, AUDIO, SONIDO, VIDEO, CAMARAS, CONTROL];   // v1.4 · DISPLAYS, pestaña propia para señalética y digital signage · v2.0 · SONORIZACIÓN · v2.2 · CÁMARAS y CONTROL
fijarIdioma(idiomaInicial());

textos({ 'Ficha del recomendado': ['Recommended unit datasheet', 'Fitxa del recomanat'], 'No puedo usar {x}: revisa la resolución (de 8 a 65.536 px por lado).': ['I cannot use {x}: check the resolution (8 to 65,536 px per side).', 'No puc fer servir {x}: revisa la resolució (de 8 a 65.536 px per costat).'], 'ACCESOS DIRECTOS': ['DIRECT LINKS', 'ACCESSOS DIRECTES'], 'Qué es Systems': ['What is Systems', 'Què és Systems'], 'COPIAR': ['COPY', 'COPIAR'], 'Copiar': ['Copy', 'Copiar'], 'Dirección copiada: {u}': ['Address copied: {u}', 'Adreça copiada: {u}'] });
textos({
  'Nuevo cálculo: lo deja todo como al empezar': ['New calculation: back to the start', 'Nou càlcul: ho deixa tot com al començar'],
  'Qué es esto y cómo se usa': ['What this is and how to use it', 'Què és això i com es fa servir'],
  'Ver o imprimir el PDF del proyecto': ['View or print the project PDF', 'Veure o imprimir el PDF del projecte'],
  'Cambiar entre gris oscuro y gris claro': ['Switch between dark grey and light grey', 'Canviar entre gris fosc i gris clar'],
  'Modo SIMPLE o PRO': ['SIMPLE or PRO mode', 'Mode SIMPLE o PRO'],
  'Pegar una petición copiada': ['Paste a copied request', 'Enganxar una petició copiada'],
  'Copiar el texto de la casilla (la petición o el resultado)': ['Copy the box text (request or result)', 'Copiar el text de la casella (la petició o el resultat)'],
  'Resultado del cálculo. Toca para escribir otra petición': ['Calculation result. Tap to type another request', 'Resultat del càlcul. Toca per escriure una altra petició'],
  'CALCULAR': ['CALCULATE', 'CALCULAR'],
  'Lo que pides': ['What you ask for', 'El que demanes'],
  'Resultado': ['Result', 'Resultat'],
  'Pregúntame otra vez': ['Ask me again', 'Pregunta-m\'ho un altre cop'],
  'Cambiar': ['Change', 'Canviar'],
  'Ver en PRO': ['See in PRO', 'Veure a PRO'],
  'PDF': ['PDF', 'PDF'],
  'Ver la ficha': ['See the datasheet', 'Veure la fitxa'],
  'Ver en grande': ['See it large', 'Veure en gran'], 'Datos del proyecto: nombre, cliente y observaciones': ['Project data: name, client and notes', 'Dades del projecte: nom, client i observacions'],
  'Datos del proyecto': ['Project data', 'Dades del projecte'], 'Proyecto': ['Project', 'Projecte'], 'Cliente': ['Client', 'Client'], 'Observaciones': ['Notes', 'Observacions'], 'Guardar': ['Save', 'Desar'], 'Borrar': ['Clear', 'Esborrar'],
  'Datos del proyecto guardados: salen en el PDF.': ['Project data saved: it goes in the PDF.', 'Dades del projecte desades: surten al PDF.'],
  'Acceso interno activo: tócalo para cerrarlo': ['Internal access on: tap to close it', 'Accés intern actiu: toca\'l per tancar-lo'],
  'Restablecer': ['Reset', 'Restablir'],
  'SALTAR': ['SKIP', 'SALTAR'], 'SIGUIENTE': ['NEXT', 'SEGÜENT'], 'LISTO': ['DONE', 'FET'], 'ATRÁS': ['BACK', 'ENRERE'], 'Cerrar': ['Close', 'Tancar'],
  'Paso {a} de {b}': ['Step {a} of {b}', 'Pas {a} de {b}'],
  'Hola. Te haré unas preguntas muy sencillas y te diré qué necesitas.': ['Hi. I will ask you a few very simple questions and tell you what you need.', 'Hola. Et faré unes preguntes molt senzilles i et diré què necessites.'],
  'Cálculo automático que puede contener errores: revísalo antes de presupuestar o instalar.': ['Automatic calculation that may contain errors: check it before quoting or installing.', 'Càlcul automàtic que pot contenir errors: revisa\'l abans de pressupostar o instal·lar.'],
  'Panel de administración': ['Admin panel', 'Panell d\'administració'],
  'Ficha': ['Datasheet', 'Fitxa'], 'Fabricante': ['Manufacturer', 'Fabricant'], 'Ver la foto en grande': ['See the photo full size', 'Veure la foto en gran'],
  'También he preparado {m} con esta petición: está en su pestaña.': ['I have also set up {m} from this request: it is in its tab.', 'També he preparat {m} amb aquesta petició: és a la seva pestanya.'],
  'No he entendido la petición: prueba con los botones o escríbela de otra forma.': ['I did not understand the request: try the buttons or write it another way.', 'No he entès la petició: prova amb els botons o escriu-la d\'una altra manera.'],
  'La casilla está vacía: no hay nada que copiar.': ['The box is empty: nothing to copy.', 'La casella és buida: no hi ha res a copiar.'],
  'Copiado.': ['Copied.', 'Copiat.'], 'Este navegador no deja copiar desde aquí.': ['This browser does not allow copying from here.', 'Aquest navegador no deixa copiar des d\'aquí.'],
  'No hay texto copiado que pegar.': ['There is no copied text to paste.', 'No hi ha text copiat per enganxar.'],
  'Petición pegada: pulsa CALCULAR.': ['Request pasted: press CALCULATE.', 'Petició enganxada: prem CALCULAR.'],
  'Este navegador no deja pegar con el botón: usa Ctrl+V en la casilla.': ['This browser does not allow pasting with the button: use Ctrl+V in the box.', 'Aquest navegador no deixa enganxar amb el botó: fes servir Ctrl+V a la casella.'],
  'Nuevo cálculo: todo vuelve a como al empezar.': ['New calculation: everything is back to how it started.', 'Nou càlcul: tot torna a com en començar.'], 'DESHACER': ['UNDO', 'DESFER'], 'Recuperado lo de antes.': ['Previous work restored.', 'Recuperat el d\'abans.'],
  'No se han podido cargar los parámetros de cálculo; se usan los de fábrica.': ['The calculation parameters could not be loaded; factory values are used.', 'No s\'han pogut carregar els paràmetres de càlcul; s\'usen els de fàbrica.'],
  '+1 equipo · ver el despiece entero': ['+1 item · see the full parts list', '+1 equip · veure el desglossament sencer'],
  '+{n} equipos · ver el despiece entero': ['+{n} items · see the full parts list', '+{n} equips · veure el desglossament sencer'],
  '+{n} más · ver el resultado entero': ['+{n} more · see the full result', '+{n} més · veure el resultat sencer'],
  'Copiar un enlace con este cálculo': ['Copy a link to this calculation', 'Copiar un enllaç amb aquest càlcul'],
  'Enlace copiado: quien lo abra verá este cálculo.': ['Link copied: whoever opens it will see this calculation.', 'Enllaç copiat: qui l\'obri veurà aquest càlcul.'],
  'Cálculo abierto desde un enlace.': ['Calculation opened from a link.', 'Càlcul obert des d\'un enllaç.'],
  'Cálculo abierto desde un enlace. {n} datos no válidos se han dejado como de fábrica.': ['Calculation opened from a link. {n} invalid values were left at their defaults.', 'Càlcul obert des d\'un enllaç. {n} dades no vàlides s\'han deixat com de fàbrica.'],
  'Cálculo abierto desde un enlace. Un dato no válido se ha dejado como de fábrica.': ['Calculation opened from a link. One invalid value was left at its default.', 'Càlcul obert des d\'un enllaç. Una dada no vàlida s\'ha deixat com de fàbrica.'],
  'El enlace no es válido: se abre el último cálculo.': ['The link is not valid: the last calculation is shown.', 'L\'enllaç no és vàlid: s\'obre l\'últim càlcul.'],
  'Equipos: lista de fábrica (no se ha podido leer la lista en vivo).': ['Equipment: factory list (the live list could not be read).', 'Equips: llista de fàbrica (no s\'ha pogut llegir la llista en viu).'],
  'Equipos: copia guardada de la lista del {f} (sin conexión).': ['Equipment: saved copy of the list from {f} (offline).', 'Equips: còpia desada de la llista del {f} (sense connexió).'],
  'Equipos: lista en vivo, {f}.': ['Equipment: live list, {f}.', 'Equips: llista en viu, {f}.'], 'Equipos: lista en vivo.': ['Equipment: live list.', 'Equips: llista en viu.'],
  'Lista de material en hoja de cálculo (CSV o XLSX)': ['Parts list as a spreadsheet (CSV or XLSX)', 'Llista de material en full de càlcul (CSV o XLSX)'], 'Lista de material': ['Parts list', 'Llista de material'],
  'Los equipos del resultado con su marca, modelo, referencia, cantidad, descripción, módulo y enlace a la ficha. Sin precios.': ['The equipment in the result with brand, model, reference, quantity, description, module and datasheet link. No prices.', 'Els equips del resultat amb la marca, el model, la referència, la quantitat, la descripció, el mòdul i l\'enllaç a la fitxa. Sense preus.'],
  'El resultado no tiene equipos que exportar.': ['The result has no equipment to export.', 'El resultat no té equips per exportar.'], 'Lista de material descargada: 1 referencia.': ['Parts list downloaded: 1 reference.', 'Llista de material descarregada: 1 referència.'], 'Lista de material descargada: {n} referencias.': ['Parts list downloaded: {n} references.', 'Llista de material descarregada: {n} referències.'],
  'Marca': ['Brand', 'Marca'], 'Modelo': ['Model', 'Model'], 'Referencia': ['Reference', 'Referència'], 'Cantidad': ['Quantity', 'Quantitat'], 'Descripción': ['Description', 'Descripció'], 'Módulo': ['Module', 'Mòdul'], 'material': ['parts', 'material'], 'Material': ['Parts', 'Material'],
  'Español': ['Spanish', 'Espanyol'], 'Inglés': ['English', 'Anglès'], 'Catalán': ['Catalan', 'Català'],
  'Calcula la electrónica, la señal, el audio y la videoconferencia de un proyecto con los equipos de las marcas del catálogo.': ['Works out the electronics, signal, audio and video conferencing of a project with the equipment of the catalogue brands.', 'Calcula l\'electrònica, el senyal, l\'àudio i la videoconferència d\'un projecte amb els equips de les marques del catàleg.'],
  'Elige arriba el módulo. En SIMPLE te pregunto lo justo y te doy la solución; en PRO ves y cambias todos los datos, el esquema y el despiece.': ['Choose the module at the top. In SIMPLE I ask just what is needed and give you the solution; in PRO you see and change every value, the diagram and the parts list.', 'Tria a dalt el mòdul. A SIMPLE et pregunto el just i et dono la solució; a PRO veus i canvies totes les dades, l\'esquema i l\'especejament.'],
  'También puedes escribir lo que necesitas en la casilla y pulsar CALCULAR.': ['You can also type what you need in the box and press CALCULATE.', 'També pots escriure el que necessites a la casella i prémer CALCULAR.'],
  'Solo se calcula y se propone con las marcas y los fabricantes de las listas del panel.': ['Only the brands and manufacturers in the panel lists are used and proposed.', 'Només es calcula i es proposa amb les marques i els fabricants de les llistes del panell.'],
});

/* ---------- estado de la casa ---------- */
const G = Object.assign({ mod: 'elec', vista: 'simple', tema: 'oscuro', texto: '' }, lee('systems_casa') || {});
/* v3.48 · lo guardado en el navegador se valida: un valor fuera de su lista o de tipo raro vuelve al de fábrica */
if (!MODS.some((m) => m.id === G.mod)) G.mod = 'elec';
if (!['simple', 'pro'].includes(G.vista)) G.vista = 'simple';
if (!['oscuro', 'claro'].includes(G.tema)) G.tema = 'oscuro';
if (typeof G.texto !== 'string') G.texto = ''; G.texto = G.texto.slice(0, 300);
MODS.forEach((m) => { try { const o = m.foto && m.vuelve && saneaEstado(m, m.foto()); if (o) m.vuelve(o); } catch (e) { /* si un módulo no se puede comprobar, se deja como está */ } });
try { const q = new URLSearchParams(location.search).get('mod'); if (q && ['elec', 'disp', 'senal', 'audio', 'sonido', 'video', 'camaras', 'control'].includes(q)) G.mod = q; } catch (e) {}
const M = () => MODS.find((m) => m.id === G.mod) || MODS[0];
/* v3.33 · un enlace compartido (?mod=…&s=…) abre ese cálculo: se valida, se aplica sobre los valores de fábrica del módulo y se quita de la dirección */
let DE_ENLACE = null;
try { const q = new URLSearchParams(location.search), s = q.get('s');
  if (s) { const m = MODS.find((x) => x.id === q.get('mod')), r = m && leeEnlace(m, s); if (r && m.vuelve) { m.vuelve(r.estado); G.mod = m.id; G.texto = ''; DE_ENLACE = r; } else DE_ENLACE = { mal: true };
    q.delete('s'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); } } catch (e) {}
const guardaCasa = () => guarda('systems_casa', G);
let R = null, EDITA = true, ASIS = null, DESH = null;
const NOMBRE = { es: 'Español', en: 'English', ca: 'Català' };   /* v3.26 · cada idioma con su propio nombre */

/* ---------- piezas ---------- */
const bt = (k, tit, attrs = '', cls = 'g') => `<button type="button" class="ic-bt ${cls}" title="${esc(T(tit))}" aria-label="${esc(T(tit))}" ${attrs}>${k === 'info' ? '<span class="ic ic-info"></span>' : IC[k] || icb(k)}</button>`;
const blk = (area, id, tit, ac, cuerpo, extra = '', cls = '', icK = '') => `<section class="blk ${cls}" style="grid-area:${area};--ac:${ac}" data-blk="${id}"><header class="blk-cab">${icK ? `<i class="blk-ic" aria-hidden="true">${icb(icK)}</i>` : ''}<b>${tit}</b><span class="sep"></span>${extra}<span class="id">${id}</span></header><div class="blk-cu">${cuerpo}</div></section>`;
const sw = () => { const pro = G.vista === 'pro'; return `<button type="button" class="ss-bur${pro ? ' pro' : ''}" data-ss-sw="${pro ? 'simple' : 'pro'}" aria-label="${esc(T('Modo SIMPLE o PRO'))}" title="${esc(T('Modo SIMPLE o PRO'))}"><i></i>${pro ? 'PRO' : 'SIMPLE'}</button><div class="ss-sw" role="group" aria-label="${esc(T('Modo SIMPLE o PRO'))}" title="${esc(T('Modo SIMPLE o PRO'))}" data-crudo><button type="button" class="ss-sw-e${pro ? '' : ' on'}" data-ss-sw="simple" aria-pressed="${!pro}">SIMPLE</button><label class="ss-sw-t"><input type="checkbox" data-ss-swc aria-label="PRO"${pro ? ' checked' : ''}><span class="ss-sw-p"><span class="ss-sw-b"></span></span></label><button type="button" class="ss-sw-e${pro ? ' on' : ''}" data-ss-sw="pro" aria-pressed="${pro}">PRO</button></div>`; };
const COL = ['var(--azul)', 'var(--violeta)', 'var(--magenta, #e24bf0)', 'var(--ambar)', 'var(--verde)', 'var(--rojo)'];

/* ---------- la plantilla (calcada de SCREENS) ---------- */
function marco() {
  const l = idioma(), sig = IDIOMAS[(IDIOMAS.indexOf(l) + 1) % IDIOMAS.length], tIdi = `${NOMBRE[l]} → ${NOMBRE[sig]}`;
  document.documentElement.lang = l; document.documentElement.dataset.tema = G.tema === 'claro' ? 'claro' : 'oscuro';
  const fam = `<a href="https://screens.mediaservi.com/"><img class="t-osc" src="assets/fam/screens-logo.svg" alt="SCREENS"><img class="t-cla" src="assets/fam/screens-logo-claro.svg" alt="SCREENS"></a><a href="https://adposter.mediaservi.com/"><img class="t-osc" src="assets/fam/adposter-logo.svg" alt="ADPOSTER"><img class="t-cla" src="assets/fam/adposter-logo-claro.svg" alt="ADPOSTER"></a><a class="av" href="https://avhub.mediaservi.com/"><img class="t-osc" src="assets/avhub-logo.svg" alt="AVHUB"><img class="t-cla" src="assets/avhub-logo-claro.svg" alt="AVHUB"></a><a href="https://vjshow.mediaservi.com/"><img class="t-osc" src="assets/fam/vjshow-logo.svg" alt="VJSHOW"><img class="t-cla" src="assets/fam/vjshow-logo-claro.svg" alt="VJSHOW"></a><a href="https://msgame.mediaservi.com/"><img src="assets/fam/msgame-logo.svg?v=5" alt="MSGAME"></a>`;
  const modTog = (m) => `<button type="button" class="tog" aria-pressed="${m.id === G.mod}" data-mod="${m.id}" title="${esc(T(m.nom))}">${icb(m.ic)}<span>${esc(T(m.corto))}</span></button>`;
  $('#app').innerHTML = `<header class="im-cab" aria-hidden="true"><img class="im-logo" src="assets/systems-logo-claro.svg" alt="SYSTEMS"><div class="im-url"><span id="im-fecha">systems.mediaservi.com</span></div><img class="im-avhub" src="assets/avhub-logo-claro.svg" alt="AVHUB"></header><div class="blocks">
    <header class="franja f-h1"><div data-blk="H1L"><button type="button" data-nuevo title="${esc(T('Nuevo cálculo: lo deja todo como al empezar'))}" aria-label="SYSTEMS" style="display:flex;border:0;background:none;padding:0"><img class="logo t-osc" src="assets/systems-logo.svg" alt="SYSTEMS"><img class="logo t-cla" src="assets/systems-logo-claro.svg" alt="SYSTEMS"><img class="logo-iso" src="assets/systems-icono.svg" alt="SYSTEMS"></button><small class="h-ver">${VERSION}</small>${sw()}</div>
      <nav data-blk="H1C" class="fam" aria-label="AVHUB">${fam}</nav>
      <div data-blk="H1R" class="h1r">${bt('info', 'Qué es esto y cómo se usa', 'data-info')}${bt('pdf', 'Ver o imprimir el PDF del proyecto', 'data-pdf')}${bt('bom', 'Lista de material en hoja de cálculo (CSV o XLSX)', 'data-bom')}${bt('enlace', 'Copiar un enlace con este cálculo', 'data-enlace')}${bt('nuevo', 'Nuevo cálculo: lo deja todo como al empezar', 'data-nuevo')}<button type="button" class="ic-bt g" data-idioma data-crudo title="${esc(tIdi)}" aria-label="${esc(tIdi)}" style="position:relative"><span class="ic ic-lang"></span><small class="cod">${l.toUpperCase()}</small></button>${bt('tema', 'Cambiar entre gris oscuro y gris claro', 'data-tema')}</div></header>
    <div class="franja f-hm"><div data-blk="HM1"><div class="fila grupo" style="flex:1 1 auto">${modTog(MODS[0])}${modTog(MODS[1])}</div><div class="fila grupo" style="flex:1 1 auto">${MODS.slice(2).map(modTog).join('')}</div></div>
      <div data-blk="HM2">${bt('proyecto', 'Datos del proyecto: nombre, cliente y observaciones', 'data-proyecto')}${bt('pega', 'Pegar una petición copiada', 'data-pega')}<div class="pide-caja"><input class="pide" id="pide" type="text" autocomplete="off" spellcheck="false" placeholder="" aria-label="" value="${esc(G.texto)}"><button type="button" class="pide-res" id="pide-res" hidden title="${esc(T('Resultado del cálculo. Toca para escribir otra petición'))}"></button></div>${bt('copia', 'Copiar el texto de la casilla (la petición o el resultado)', 'data-copiatxt')}</div>
      <div data-blk="HM3"><button type="button" class="calcular" id="calcular">${esc(T('CALCULAR'))} →</button></div></div>
    <main id="cuerpo"></main>
    <footer class="franja f-f1"><div data-blk="F1L" id="pie-l"><span class="nota" data-aviso-calc><svg class="av-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.6 2.4 20.2h19.2z"/><path d="M12 9.6v5"/><path d="M12 17.6h.01"/></svg><span>${esc(T('Cálculo automático que puede contener errores: revísalo antes de presupuestar o instalar.'))}</span></span></div><div data-blk="F1C" id="pie-c" class="f-cred" data-crudo></div><div data-blk="F1R" class="f1r" id="hueco-comun"></div><a class="admin-esq${esInterno() ? ' on' : ''}" href="${esInterno() ? '#' : urlInterno()}"${esInterno() ? ' data-salir-int' : ''} title="${esc(T(esInterno() ? 'Acceso interno activo: tócalo para cerrarlo' : 'Panel de administración'))}" aria-label="${esc(T(esInterno() ? 'Acceso interno activo: tócalo para cerrarlo' : 'Panel de administración'))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></a></footer>
  </div><div class="velo" id="velo"></div><div class="tostada" id="tostada" role="status" aria-live="polite"></div>`;
  pintaPie();
  const r = $('#hueco-comun');
  if (window.AVINSTALA) r.appendChild(window.AVINSTALA.boton({ app: 'SYSTEMS', idioma, sw: 'sw.js' }));
  if (window.AVFALLO) r.appendChild(window.AVFALLO.boton({ app: 'SYSTEMS', version: VERSION, idioma }));
  const cand = $('.admin-esq'); if (cand) r.appendChild(cand);   /* v2.9 · el candado, el último del grupo de la derecha, como en SCREENS */
  pinta();
}
/* v2.8 · PDF en dos hojas como el de SCREENS (vista/pdfsys.js con pdf.js); si algo falla, la hoja de impresión de siempre */
let HACIENDO = false;
async function pdfDirecto() {
  if (HACIENDO) return; HACIENDO = true;
  try { const m = M(), { hacePDF } = await import('./pdfsys.js'); await hacePDF({ m, R, caja: document.querySelector('[data-blk="S1A"] .lienzo-s') || document.querySelector('.ss-lienzo'), esqHtml: (() => { try { return m.esquema(R, {}).html; } catch (e) { return ''; } })(), cifras: m.cifras(R), nombreMod: m.nom, proyecto: PROY, tostada }); }
  catch (e) { imprimir(); }
  finally { HACIENDO = false; }
}
/* v1.3 · PDF: hoja en claro con la cabecera de SCREENS (logo de SYSTEMS · web y fecha · logo de AVHUB) y el pie de la app */
function imprimir() {
  const hoy = new Date(), l = idioma(), fecha = hoy.toLocaleDateString(l === 'en' ? 'en-GB' : 'es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' · ' + hoy.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  const txt = 'systems.mediaservi.com · ' + fecha, f = $('#im-fecha'); if (f) { f.textContent = txt; f.parentElement.style.setProperty('--n', txt.length); }
  const tema = document.documentElement.dataset.tema; document.documentElement.dataset.tema = 'claro';
  const vuelve = () => { document.documentElement.dataset.tema = tema; removeEventListener('afterprint', vuelve); };
  addEventListener('afterprint', vuelve); window.print(); setTimeout(() => { if (!matchMedia('print').matches) vuelve(); }, 1500);
}
function pintaPie() { const p = $('#pie-c'); if (p) p.innerHTML = window.AVCREDITO ? (() => { const h = window.AVCREDITO.html('SYSTEMS', VERSION, idioma()), k = h.indexOf(' · <a href="#aviso"'); return '<span class="cred-ver">SYSTEMS ' + VERSION + '</span>' + (k > 0 ? '<span class="cred-txt">' + h.slice(0, k) + ' · </span>' + h.slice(k + 3) : h); })() : `SYSTEMS ${VERSION} ${new Date().getFullYear()} · <a href="https://mediaservi.com/" target="_blank" rel="noopener">mediaservi.com</a>`; }
if (window.AVCREDITO && window.AVCREDITO.alCambiar) window.AVCREDITO.alCambiar(() => { pintaPie(); ajusta(); });

/* v3.38 · «Equipos: lista en vivo, 07-12-2026 04:00», la copia guardada o la de fábrica */
function textoLista() { const i = infoLista(), l = idioma(), f = i.fecha ? new Date(i.fecha) : null;
  const fe = f ? f.toLocaleDateString(l === 'en' ? 'en-GB' : 'es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '-') + ' ' + f.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) : '';
  return i.origen === 'fabrica' ? T('Equipos: lista de fábrica (no se ha podido leer la lista en vivo).') : i.origen === 'copia' ? T('Equipos: copia guardada de la lista del {f} (sin conexión).', { f: fe || '—' }) : fe ? T('Equipos: lista en vivo, {f}.', { f: fe }) : T('Equipos: lista en vivo.'); }
/* ---------- el cuerpo: SIMPLE (tres bloques) o PRO (rejilla de 6 × 3) ---------- */
const MQ = matchMedia('(orientation: portrait), (max-width: 1199px), (max-height: 560px)');   /* v3.26 · tableta hasta 1199 px */
function pinta() {
  document.documentElement.dataset.cmod = G.mod;   /* v3.65 · el módulo activo, para ajustes de maquetación propios de AUDIO */
  const m = M(); R = m.calcula(); RES_HTML = '';
  if (brianDeFabrica() && R && Array.isArray(R.av)) R.av.push(['info', T('No se han podido cargar los parámetros de cálculo; se usan los de fábrica.')]);   /* v3.26 · M-8 */
  if (R && Array.isArray(R.av)) R.av.push(['info', textoLista()]);   /* v3.38 · de dónde sale la lista de equipos y de cuándo es */
  document.documentElement.classList.toggle('sc-simple', G.vista === 'simple');
  document.documentElement.classList.toggle('ss-apila', MQ.matches);
  document.querySelectorAll('[data-mod]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mod === m.id)));
  const pide = $('#pide'); if (pide) { pide.placeholder = T(m.ejemplo); pide.setAttribute('aria-label', T(m.nom)); }
  const c = $('#cuerpo'), esq = m.esquema(R, { vertical: G.vista === 'pro' || innerWidth < 720 }), cif = (m.cifras(R) || []).slice(0, 6);
  if (G.vista === 'simple') {
    c.className = 'ss ss-cuerpo';
    const filas = m.filas(R);
    const sem = R.sem || 'V', n = Math.min(cif.length, MQ.matches ? 6 : 4) || 1;
    c.innerHTML = `<section class="ss-blk ss-resumen" id="ss-resumen"><h2 class="ss-tit">${ic('lista')}<span class="ss-fit">${esc(T('Lo que pides'))}</span></h2>
        <div class="ss-filas">${filas.map((f) => `<button type="button" class="ss-fila" data-ss-q="${f[0]}" aria-label="${esc(T('Cambiar') + ': ' + T(f[2]))}">${ic(f[1])}<span class="ss-fk ss-fit">${esc(T(f[2]))}</span><b class="ss-fv ss-fit">${esc(f[3])}</b>${ic('lapiz', 'ss-lapiz')}</button>`).join('')}</div>
        <button type="button" class="ss-ancho" data-asis>${ic('varita')}<span class="ss-fit">${esc(T('Pregúntame otra vez'))}</span></button></section>
      <section class="ss-blk ss-sim" id="ss-sim"><h2 class="ss-tit">${ic((/^Simulaci/.test(esq.tit) ? 'sim' : esq.ic || 'sim'))}<span class="ss-fit">${esc(T(esq.tit))}</span>${esq.extra || ''}${bt('ojo', 'Ver en grande', 'data-grande', 'g ss-ojo')}</h2><div class="ss-lienzo">${esq.html}</div></section>
      <section class="ss-blk ss-res" id="ss-res" aria-live="polite"><div class="ss-res-cab"><h2 class="ss-tit">${ic('res')}<span class="ss-fit">${esc(T('Resultado'))}</span></h2>
        <div class="ss-acc"><button type="button" class="ss-bt2" data-pdf>${ic('pdf')}<span class="ss-fit">PDF</span></button><button type="button" class="ss-bt2 ss-pro" data-ss-sw="pro">${ic('pro')}<span class="ss-fit">${esc(T('Ver en PRO'))}</span></button></div></div>
        <p class="ss-linea"><span class="ss-fit">${R.linea || ''}</span></p>
        <p class="ss-sem ss-sem-${sem}"><i></i><span class="ss-fit">${esc(R.semTxt || '')}</span></p>
        <div class="ss-cifras" style="--n:${n}">${cif.slice(0, n).map((q, i) => `<div class="ss-cifra" style="--c:${q.c || COL[i % 6]}"><span class="ss-ci">${ic(q.ic || 'res')}</span><div class="ss-cd"><small class="ss-fit">${esc(T(q.t))}</small><b class="ss-fit">${esc(q.v)}${q.u ? `<i>${esc(q.u)}</i>` : ''}</b><span class="ss-fit">${esc(q.s || '')}</span></div></div>`).join('')}</div></section>`;
  } else {
    c.className = 'rejilla';
    const D = m.datos(R).slice(0, 4), areas = D.length >= 4 ? ['m1a', 'm1b', 'm2a', 'm2b'] : D.length === 3 ? ['m1a / m1a / m2a / m1a', 'm1b', 'm2b'] : D.length === 2 ? ['m1a / m1a / m2a / m1a', 'm1b / m1b / m2b / m1b'] : ['m1a / m1a / m2a / m1b'];
    const ids = D.length >= 4 ? ['M1A', 'M1B', 'M2A', 'M2B'] : D.length === 3 ? ['M1A', 'M1B', 'M2B'] : ['M1A', 'M1B'];
    let h = D.map((d, i) => blk(areas[i], ids[i], esc(T(d.tit)), d.ac || 'var(--azul)', d.html, d.extra || '', d.cls || '', d.ic)).join('');
    h += blk('s1a', 'S1A', esc(T(esq.tit)), 'var(--verde-txt)', `<div class="lienzo-s">${esq.html}</div>`, (esq.extra || '') + bt('ojo', 'Ver en grande', 'data-grande'), 'pant', (/^Simulaci/.test(esq.tit) ? 'sim' : esq.ic || 'sim'));
    RES_HTML = m.resultado(R);
    h += blk('s1b', 'S1B', esc(T('Resultado')), 'var(--violeta)', RES_HTML, '', '', 'res');
    'abcdef'.split('').forEach((x, i) => { const q = cif[i];
      h += q ? blk('m3' + x, 'M3' + x.toUpperCase(), esc(T(q.t)), q.c || COL[i], `${q.ref ? `<i hidden data-cref="${esc(q.ref)}"></i>` : ''}<div class="cif-v">${esc(q.v)}${q.u ? `<small>${esc(q.u)}</small>` : ''}</div>${q.s ? `<div class="cif-s">${esc(q.s)}</div>` : ''}`, '', 'res', q.ic)
        : blk('m3' + x, 'M3' + x.toUpperCase(), '&nbsp;', COL[i], '<div class="cif-v">—</div>', '', 'res vacio'); });
    c.innerHTML = h;
  }
  if (m.despues) m.despues(c, R);
  if (idioma() !== 'es') c.querySelectorAll('.despiece td.des').forEach((d) => { [...d.childNodes].forEach((n) => { if (n.nodeType === 3) n.nodeValue = traduceDes(n.nodeValue, idioma()); }); });   /* v2.8 · descripciones de las listas en el idioma */
  marcaStock(c);
  pintaRes(); guardaCasa(); ajusta(); try { resCabe(false); } catch (e) {} try { enlaza(); } catch (e) {} try { prodCifras(); } catch (e) {} try { resFicha(); } catch (e) {} monta3D(m, R);
}
/* v2.5 · simulación 3D: se monta cuando el dibujo trae su lienzo y se suelta entera al repintar (sin contextos WebGL colgando) */
let S3 = null, n3 = 0;
async function monta3D(m, r, dentro) {
  if (S3) { try { S3.destruir(); } catch (e) {} S3 = null; }
  const cv = (dentro || document).querySelector('canvas[data-sim3d]'), yo = ++n3; if (!cv || !m.escena3d) return;
  try { const { Sala3D } = await import('./sim3d.js'); if (yo !== n3 || !cv.isConnected) return; S3 = new Sala3D(cv); m.escena3d(S3, r); S3.encuadra(); }
  catch (e) { if (cv.isConnected) cv.insertAdjacentHTML('afterend', `<p class="sim-err">${esc(T('La simulación 3D no está disponible en este navegador.'))}</p>`); }
}
/* la casilla de la petición: tras CALCULAR enseña el resultado en una línea (como SCREENS) */
function pintaRes() {
  const r = $('#pide-res'), i = $('#pide'); if (!r || !i) return;
  const txt = (R && R.lineaTxt) || '';
  if (!EDITA && txt) { r.hidden = false; r.innerHTML = `<span>${esc(txt)}</span>`; } else r.hidden = true;
}
/* ningún texto de una línea se corta: si no cabe, se reduce la letra (v3.28 · hasta 11 px; lo que no quepa así va en dos líneas desde el CSS) */
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { try { ajusta(); } catch (e) {} });   /* v3.9 · otra vez con la letra ya cargada */
/* v3.29 · fonts.ready puede resolverse antes de que la letra empiece a cargar: se vuelve a medir cada vez que termina de cargar alguna */
if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', () => requestAnimationFrame(() => { try { ajusta(); resRehace(); } catch (e) {} }));
/* v3.29 · en una cabecera de una sola línea, los botones de vista (A ESCALA, FRONTAL…) tampoco pasan a dos filas: el título se reduce antes */
const vistasEnDos = (el) => { const v = el.matches('.blk-cab > b') && el.parentElement.querySelector('.vistas'); if (!v || getComputedStyle(el.parentElement).flexWrap !== 'nowrap') return false;
  const bs = [...v.querySelectorAll('button')].filter((x) => x.offsetWidth); return bs.length > 1 && bs.some((x) => Math.abs(x.offsetTop - bs[0].offsetTop) > 2); };
function ajusta() {
  /* v3.31 · el alto útil del cuerpo (entre la cabecera y el pie fijos): en el móvil tumbado la caja del dibujo no pasa de ahí (casa.css) */
  { const c = $('#cuerpo'); if (c) { const cs = getComputedStyle(c), h = c.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom); if (h > 0) document.documentElement.style.setProperty('--alto-cu', Math.floor(h) + 'px'); } }
  document.querySelectorAll('.ss-fit, [data-mod] span, .blk-cab b, .cif-v, .f-cred, #pie-l .nota span, .pide-res span, .fila.envuelve .tog span, .lista-c .tog span, .calcular').forEach((el) => {
    if (!el.offsetWidth) return; el.style.removeProperty('font-size'); let fs = parseFloat(getComputedStyle(el).fontSize), k = 0; const min = Math.min(fs, Math.max(fs * .3, 11));   /* v3.28 · nunca por debajo de 11 px */
    while ((el.scrollWidth > el.clientWidth + .5 || vistasEnDos(el)) && fs > min && k++ < 80) { fs = Math.max(min, fs - Math.max(.5, fs * .03)); el.style.setProperty('font-size', fs + 'px'); }
  });
}
addEventListener('resize', () => { const a = document.documentElement.classList.contains('ss-apila'); if (a !== MQ.matches) pinta(); else requestAnimationFrame(() => { ajusta(); resRehace(); }); });

/* v3.32 · RESULTADO sin desplazamiento en escritorio y TV (PRO): si el resultado no cabe en su caja, cada equipo pasa a una sola línea
   («2× L-2406T · 6× COMPACT-M04», la descripción queda en la ficha y al pasar el ratón); si aun así no cabe, salen de la caja primero las
   alternativas, después los gráficos y los avisos del final, y un botón «+N» abre el resultado entero en una ventana. En el móvil y la
   tableta (bloques apilados que crecen) no cambia nada */
let RES_HTML = '';
const resCaja = () => document.querySelector('#cuerpo.rejilla [data-blk="S1B"] .blk-cu');
const resTraduce = (raiz) => { if (idioma() !== 'es') raiz.querySelectorAll('.despiece td.des').forEach((d) => { [...d.childNodes].forEach((n) => { if (n.nodeType === 3) n.nodeValue = traduceDes(n.nodeValue, idioma()); }); }); };
const cabeRes = (cu) => cu.scrollHeight <= cu.clientHeight + 1;
function unaLinea(eq) {
  const cab = eq.querySelector('.eq-cab'), filas = [...eq.querySelectorAll('table.despiece tr')]; if (!cab || !filas.length) return;
  const n = document.createElement('div'); n.className = eq.className + ' eq-1l';
  const tit = cab.querySelector('b'), ser = cab.querySelector('.serie'), etq = cab.querySelector('.etq'), bts = [...cab.querySelectorAll('button')];
  const sub = eq.querySelector('.eq-sub'); if (sub) n.title = sub.textContent.trim();
  if (tit) n.appendChild(tit.cloneNode(true)); if (ser) n.appendChild(ser.cloneNode(true));
  const refs = document.createElement('span'); refs.className = 'eq-refs';
  filas.forEach((tr, i) => { const td = tr.querySelectorAll('td'), ref = tr.querySelector('td.ref'), des = tr.querySelector('td.des'); if (!ref || !ref.textContent.trim()) return;
    const sp = document.createElement('span'); sp.className = 'eq-r' + (tr.classList.contains('stk') ? ' stk' : ''); if (des && des.textContent.trim()) sp.title = des.textContent.trim();
    sp.innerHTML = `<i>${esc(td[0] ? td[0].textContent.trim() : '')}</i> <span class="ref">${esc(ref.textContent.trim())}</span>`; if (refs.childNodes.length) refs.appendChild(document.createTextNode(' · ')); refs.appendChild(sp); });
  n.appendChild(refs); if (etq) n.appendChild(etq.cloneNode(true)); bts.forEach((b) => n.appendChild(b.cloneNode(true)));
  eq.replaceWith(n);
}
function resCabe(rehacer) {
  const cu = resCaja(); if (!cu || !RES_HTML || G.vista !== 'pro' || MQ.matches) return false;
  if (rehacer || cu.dataset.compacto) { cu.innerHTML = RES_HTML; delete cu.dataset.compacto; resTraduce(cu); marcaStock(cu); }
  if (cabeRes(cu)) return rehacer;
  cu.dataset.compacto = '1';
  cu.querySelectorAll('.equipo').forEach(unaLinea);
  if (cabeRes(cu)) return true;
  /* lo que sale de la caja, de lo menos a lo más importante */
  const fuera = [...cu.querySelectorAll('.equipo:not(.rec)')].reverse().map((e) => [e, 'eq'])
    .concat([...cu.querySelectorAll('.escalera-c, .soft-sys, .tabla-v, .nota-pq')].reverse().map((e) => [e, 'otro']))
    .concat([...cu.querySelectorAll('.avisos li')].reverse().map((e) => [e, 'av']))
    .concat([...cu.querySelectorAll('.equipo.rec')].slice(1).reverse().map((e) => [e, 'eq']));
  const bt = document.createElement('button'); bt.type = 'button'; bt.className = 'res-mas'; bt.dataset.resTodo = ''; cu.appendChild(bt);
  const k = { eq: 0, otro: 0, av: 0 };
  const rotula = () => { const n = k.eq + k.otro + k.av;
    bt.innerHTML = `${icb('ojo')}<span>${esc(k.otro || k.av ? T('+{n} más · ver el resultado entero', { n }) : T(k.eq === 1 ? '+1 equipo · ver el despiece entero' : '+{n} equipos · ver el despiece entero', { n: k.eq }))}</span>`; };
  const limpia = () => { cu.querySelectorAll('.avisos').forEach((u) => { if (!u.children.length) u.remove(); });
    cu.querySelectorAll('.alt-t').forEach((p) => { const x = p.nextElementSibling; if (!x || !x.matches('.equipo, .escalera-c, .tabla-v, .soft-sys')) p.remove(); }); };
  for (const [e, t] of fuera) { if (cabeRes(cu) && k.eq + k.otro + k.av) break; e.remove(); k[t]++; limpia(); rotula(); }
  if (!(k.eq + k.otro + k.av)) bt.remove();   /* v3.55 · si no se quitó nada, no queda un botón vacío */
  return true;
}
/* tras cambiar el tamaño de la ventana o cargar la letra: se rehace desde el resultado entero y se vuelve a medir */
function resRehace() { const cu = resCaja(); if (!cu || !RES_HTML) return; if (!cu.dataset.compacto && cabeRes(cu) && !cu.querySelector('.rf')) return;
  const o = cu.querySelector('.rf'); if (o) o.remove(); resCabe(true); try { enlaza(cu.closest('[data-blk]')); } catch (e) {} try { resFicha(); } catch (e) {} }
function resTodo() {
  ventana(T('Resultado'), `<div class="res-todo">${RES_HTML}</div>`); const v = $('#velo .vent'); if (v) v.classList.add('v-res');
  const r = $('#velo .res-todo'); if (r) { resTraduce(r); marcaStock(r); try { enlaza($('#velo')); } catch (e) {} }
}

/* ---------- avisos breves y ventanas ---------- */
let tT = 0;
function tostada(t, ms = 3200, boton) { const e = $('#tostada'); if (!e) return; e.textContent = t; if (boton) { e.insertAdjacentHTML('beforeend', ' ' + boton); e.classList.add('con-bt'); } else e.classList.remove('con-bt'); e.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => e.classList.remove('on'), ms); }
function ventana(tit, html) {
  const v = $('#velo'); v.innerHTML = `<div class="vent" role="dialog" aria-modal="true"><div class="vent-cab"><b>${esc(tit)}</b><span class="sep"></span><button type="button" class="ic-bt" data-cierra aria-label="${esc(T('Cerrar'))}">${IC.x}</button></div><div class="vent-cu">${html}</div></div>`; v.classList.add('on');
}
/* v2.9 · como en SCREENS: los equipos marcados llevan un fondo azul sutil, sin texto */
function marcaStock(raiz) {
  raiz.querySelectorAll('.equipo').forEach((eq) => { let hay = false;
    eq.querySelectorAll('table.despiece tr').forEach((tr) => { const td = tr.querySelector('td.ref'), b = td && busca(td.textContent.trim()); if (b && b.x.stock && b.x.stock !== 'false' && b.x.stock !== '0') { tr.classList.add('stk'); hay = true; } });
    if (hay) eq.classList.add('stk'); });
}
/* v2.8 · ver en grande el dibujo (como el ojo de SCREENS): la vista elegida a toda ventana, también la simulación a escala y la 3D */
let GRANDE = false;
function verGrande() {
  const m = M(), esq = m.esquema(R, { vertical: movilV() }); GRANDE = true;
  ventana(T(esq.tit), `<div class="grande">${esq.html}</div>`); const v = $('#velo .vent'); if (v) v.classList.add('v-grande');
  if (/data-sim3d/.test(esq.html)) monta3D(m, R, $('#velo'));
  try { enlaza($('#velo')); } catch (e) {}
}
/* v3.38 · lista de material del módulo abierto en hoja de cálculo: CSV (se abre en cualquier programa) o XLSX, sin precios */
function ventanaBOM() {
  ventana(T('Lista de material'), `<p>${esc(T('Los equipos del resultado con su marca, modelo, referencia, cantidad, descripción, módulo y enlace a la ficha. Sin precios.'))}</p><div class="fila"><button type="button" class="calcular" data-bom-f="csv">CSV</button><button type="button" class="calcular" data-bom-f="xlsx">XLSX</button></div>`);
  const v = $('#velo .vent'); if (v) v.classList.add('ajustes');
}
async function bajaBOM(f) {
  const m = M(), B = await import('./bom.js'), filas = B.filasBOM(m, R);
  if (!filas.length) { tostada(T('El resultado no tiene equipos que exportar.')); return; }
  const nom = 'SYSTEMS-' + ((PROY.proy || T(m.corto)).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || m.id) + '-' + T('material').toLowerCase();
  if (f === 'xlsx') B.descarga(B.xlsxBOM(filas, T(m.nom)), nom + '.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  else B.descarga(B.csvBOM(filas, T(m.nom)), nom + '.csv', 'text/csv;charset=utf-8');
  cierra(); tostada(filas.length === 1 ? T('Lista de material descargada: 1 referencia.') : T('Lista de material descargada: {n} referencias.', { n: filas.length }));
}
/* v2.8 · datos del proyecto (como en SCREENS): nombre, cliente y observaciones; salen en la cabecera y en la primera hoja del PDF */
let PROY = Object.assign({ proy: '', cliente: '', obs: '' }, lee('systems_proyecto') || {});
['proy', 'cliente', 'obs'].forEach((k) => { if (typeof PROY[k] !== 'string') PROY[k] = ''; PROY[k] = PROY[k].slice(0, 500); });
function ventanaProyecto() {
  ventana(T('Datos del proyecto'), `<div class="proy-f"><label>${esc(T('Proyecto'))}<input type="text" class="pide" id="pr-proy" maxlength="80" value="${esc(PROY.proy)}"></label><label>${esc(T('Cliente'))}<input type="text" class="pide" id="pr-cli" maxlength="80" value="${esc(PROY.cliente)}"></label><label>${esc(T('Observaciones'))}<textarea class="pide" id="pr-obs" rows="5" maxlength="1200">${esc(PROY.obs)}</textarea></label>
    <div class="fila"><button type="button" class="calcular" data-proy-guarda>${esc(T('Guardar'))}</button><button type="button" class="tog" data-proy-borra><span>${esc(T('Borrar'))}</span></button></div></div>`);
  const v = $('#velo .vent'); if (v) v.classList.add('ajustes'); setTimeout(() => { const i = $('#pr-proy'); if (i) i.focus(); }, 30);
}
/* v2.6 · ficha de producto (vista/fichaprod.js): en la ventana; v2.8 · también en su propia página, en pestaña nueva */
function abreFicha(id) { if (!fichaDe(id)) return false; window.open(urlFicha(id), '_blank', 'noopener'); return true; }
/* v2.8 · todo nombre de producto que aparece (resultado, cifras, despiece y esquemas) es un enlace a su ficha en pestaña nueva */
const escRe = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let REc = null, REk = null;
function reNombres() {
  const N = nombres(); if (REc && REk === N) return REc;
  const ks = [...N.keys()].filter((k) => /\d/.test(k) || k.length >= 4).sort((a, b) => b.length - a.length).map(escRe);
  REc = ks.length ? new RegExp('(^|[^A-Za-z0-9-])(' + ks.join('|') + ')(?![A-Za-z0-9-])', 'gi') : null; REk = N; return REc;
}
/* v3.2 · en las cifras de abajo, si hay sitio, el producto que nombran: su foto oficial (con el ojo para verla en grande),
   su ficha, el PDF de la ficha técnica y su página web. Si no cabe, primero se quita la foto y después todo */
function prodHtml(x, mini) {
  const W = webDe(x) || {}, f = fotoDe(x), nom = (x.marca || x.fab || '') + ' ' + (x.modelo || x.id);
  const ln = [[urlFicha(x.id), T('Ficha')], okUrl(W.pdf) ? [okUrl(W.pdf), 'PDF'] : null, okUrl(W.web) ? [okUrl(W.web), W.charmex ? 'charmex.net' : T('Fabricante')] : null].filter(Boolean);
  return `<div class="cp${mini ? ' mini' : ''}">${f && !mini ? `<button type="button" class="cp-foto" data-zoom="${esc(x.id)}" title="${esc(T('Ver la foto en grande'))}" aria-label="${esc(T('Ver la foto en grande') + ' · ' + nom)}"><img src="${esc(f)}" alt="" loading="lazy" onerror="this.closest('.cp-foto').remove()"><span class="cp-ojo">${icb('ojo')}</span></button>` : ''}<div class="cp-ln">${ln.map(([u, t]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join('')}</div></div>`;
}
/* v3.9 · el hueco libre de RESULTADO se llena con la ficha resumida del equipo recomendado: su foto (con el ojo), sus datos y sus enlaces;
   salen las filas que caben, nunca menos de tres (si no caben, no sale) */
function resFicha() {
  const b = document.querySelector('#cuerpo.rejilla [data-blk="S1B"]'), cu = b && b.querySelector('.blk-cu'); if (!cu || cu.querySelector('.rf')) return;
  if (matchMedia('(max-width: 559px)').matches) return;
  const a = cu.querySelector('.equipo a.prod, a.prod'); if (!a) return;
  const id = decodeURIComponent((/[?&]ref=([^&]+)/.exec(a.getAttribute('href')) || [])[1] || ''), f = fichaDe(id), bx = busca(id); if (!f || !bx) return;
  const x = Object.assign({ marca: bx.mk }, bx.x), foto = fotoDe(x), filas = (f.specs || []).filter((r) => r[1] !== '' && r[1] != null);
  if (filas.length < 3) return;
  const pinta = (n) => { const o = cu.querySelector('.rf'); if (o) o.remove();
    cu.insertAdjacentHTML('beforeend', `<div class="rf"><p class="sub-t">${esc(T('Ficha del recomendado'))} · <b>${esc(f.tit)}</b></p><div class="rf-c">${foto ? `<button type="button" class="rf-foto" data-zoom="${esc(id)}" title="${esc(T('Ver la foto en grande'))}" aria-label="${esc(T('Ver la foto en grande') + ' · ' + f.tit)}"><img src="${esc(foto)}" alt="" loading="lazy" onerror="this.closest('.rf-foto').remove()"><span class="cp-ojo">${icb('ojo')}</span></button>` : ''}<dl class="rf-d">${filas.slice(0, n).map((r) => `<div><dt>${esc(r[0])}</dt><dd>${esc(String(r[1]))}</dd></div>`).join('')}</dl></div>${prodHtml(x, true)}</div>`);
    return cu.scrollHeight <= cu.clientHeight + 1; };
  for (let n = Math.min(filas.length, 14); n >= 3; n--) if (pinta(n)) return;
  const o = cu.querySelector('.rf'); if (o) o.remove();
}
function prodCifras() {
  if (document.documentElement.classList.contains('ss-apila') && matchMedia('(max-width: 559px)').matches) return;
  document.querySelectorAll('.blk.res[data-blk^="M3"]').forEach((b) => {
    const cu = b.querySelector('.blk-cu'); if (!cu || cu.querySelector('.cp')) return;
    const cr = cu.querySelector('[data-cref]'), a = cu.querySelector('.cif-v a.prod, .cif-s a.prod'); if (!cr && !a) return;
    const id = cr ? cr.dataset.cref : decodeURIComponent((/[?&]ref=([^&]+)/.exec(a.getAttribute('href')) || [])[1] || ''), bx = busca(id); if (!bx) return;
    const x = Object.assign({ marca: bx.mk }, bx.x);
    const pon = (mini) => { const o = cu.querySelector('.cp'); if (o) o.remove(); cu.insertAdjacentHTML('beforeend', prodHtml(x, mini)); b.classList.add('con-prod'); return cu.scrollHeight <= cu.clientHeight + 1; };
    if (pon(false)) return; if (pon(true)) return;
    const o = cu.querySelector('.cp'); if (o) o.remove(); b.classList.remove('con-prod');
  });
}
document.addEventListener('click', (e) => { const v = e.target.closest && e.target.closest('[data-ver-img]'); if (!v) return; e.preventDefault(); ventana(v.dataset.tit || '', `<div class="cp-grande"><img src="${esc(v.dataset.verImg)}" alt="${esc(v.dataset.tit || '')}" referrerpolicy="no-referrer"></div>`); });   /* v3.13 · fotos de la electrónica en grande */
document.addEventListener('click', (e) => {
  const z = e.target.closest && e.target.closest('[data-zoom]'); if (!z) return; e.preventDefault();
  const bx = busca(z.dataset.zoom); if (!bx) return; const x = Object.assign({ marca: bx.mk }, bx.x), f = fotoDe(x);
  ventana((x.marca || '') + ' ' + (x.modelo || x.id), `<div class="cp-grande"><img src="${esc(f)}" alt="${esc((x.marca || '') + ' ' + (x.modelo || x.id))}"></div>${prodHtml(x, true)}`);
});
function enlaza(raiz = document.getElementById('app')) {
  const re = reNombres(), N = nombres(); if (!re || !raiz) return;
  const idDe = (t) => { const k = t.toUpperCase(), id = N.get(k); if (!id) return null; return (/\d/.test(k) || t === t.toUpperCase() || t === k) ? id : null; };
  const zonas = raiz.querySelectorAll('.cif-v, .cif-s, .ss-cifra, .ss-linea, [data-blk="S1B"] .blk-cu, .lienzo-s, .ss-lienzo, .res-todo');
  zonas.forEach((z) => {
    const w = document.createTreeWalker(z, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement && n.parentElement.closest('a, button, input, select, textarea, label, .tog, .prod')) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodos = []; while (w.nextNode()) nodos.push(w.currentNode);
    nodos.forEach((n) => {
      const t = n.nodeValue; re.lastIndex = 0; if (!re.test(t)) return; re.lastIndex = 0;
      const svg = n.parentElement && n.parentElement.namespaceURI === 'http://www.w3.org/2000/svg';
      if (svg) { let m, id = null; while (!id && (m = re.exec(t))) id = idDe(m[2]); if (!id) return; const tx = n.parentElement.closest('text'); if (!tx || tx.parentElement.closest('a')) return;
        const a = document.createElementNS('http://www.w3.org/2000/svg', 'a'); a.setAttribute('href', urlFicha(id)); a.setAttribute('target', '_blank'); a.setAttribute('class', 'prod'); tx.replaceWith(a); a.appendChild(tx); return; }
      const fr = document.createDocumentFragment(); let i = 0, m, hay = false;
      while ((m = re.exec(t))) { const id = idDe(m[2]); if (!id) continue; const ini = m.index + m[1].length; fr.appendChild(document.createTextNode(t.slice(i, ini)));
        const a = document.createElement('a'); a.className = 'prod'; a.href = urlFicha(id); a.target = '_blank'; a.rel = 'noopener'; a.title = T('Ver la ficha'); a.textContent = m[2]; fr.appendChild(a); i = ini + m[2].length; hay = true; }
      if (!hay) return; fr.appendChild(document.createTextNode(t.slice(i))); n.replaceWith(fr);
    });
  });
}
const movilV = () => matchMedia('(max-width: 559px) and (orientation: portrait)').matches;   /* v1.8 · móvil vertical */
const cierra = () => { GRANDE = false; const ic = $('#info-comun'), hc = $('#hueco-comun'); if (ic && hc) [...ic.children].forEach((x) => hc.insertBefore(x, hc.querySelector('.admin-esq'))); const v = $('#velo'); v.classList.remove('on'); v.innerHTML = ''; };
function info() {
  ventana('SYSTEMS', `<p>${esc(T('Calcula la electrónica, la señal, el audio y la videoconferencia de un proyecto con los equipos de las marcas del catálogo.'))}</p><p>${esc(T('Elige arriba el módulo. En SIMPLE te pregunto lo justo y te doy la solución; en PRO ves y cambias todos los datos, el esquema y el despiece.'))}</p><p>${esc(T('También puedes escribir lo que necesitas en la casilla y pulsar CALCULAR.'))}</p><p class="nota">${esc(T('Solo se calcula y se propone con las marcas y los fabricantes de las listas del panel.'))}</p>` +
    MODS.map((m) => `<p><b>${esc(T(m.nom))}</b> · ${esc(T(m.info))}</p>`).join('') + '<p class="que-es"><a href="https://systems.mediaservi.com/que-es.html">' + esc(T('Qué es Systems')) + '</a></p>' + accesos());
}
/* v3.7 · ACCESOS DIRECTOS (27-11): al final de la información, la dirección general y la de cada módulo (la del módulo abierto, primero
   y resaltada); cada línea con su nombre (abre), la dirección entera y COPIAR. Solo direcciones públicas que funcionan */
const WEB = 'https://systems.mediaservi.com/';
function accesos() {
  const act = MODS.find((m) => m.id === G.mod), otros = MODS.filter((m) => m !== act);
  const ln = (nom, url, on) => `<li class="acc-l${on ? ' on' : ''}"><a href="${esc(url)}" target="_blank" rel="noopener">${esc(nom)}</a><code>${esc(url.replace(/^https:\/\//, ''))}</code><button type="button" class="tog acc-cp" data-copia-url="${esc(url)}" aria-label="${esc(T('Copiar') + ' · ' + url)}"><span>${esc(T('COPIAR'))}</span></button></li>`;
  return `<div class="accesos"><p class="sub-t">${esc(T('ACCESOS DIRECTOS'))}</p><ul>${act ? ln(T(act.nom), WEB + '?mod=' + act.id, true) : ''}${ln('SYSTEMS', WEB, !act)}${otros.map((m) => ln(T(m.nom), WEB + '?mod=' + m.id)).join('')}</ul></div>`;
}
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-copia-url]'); if (!b) return; const u = b.dataset.copiaUrl;
  const ok = () => { tostada(T('Dirección copiada: {u}', { u })); b.classList.add('hecho'); setTimeout(() => b.classList.remove('hecho'), 1500); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(ok, () => { tostada(u, 6000); }); else tostada(u, 6000); });

/* ---------- SIMPLE: preguntas (una sola o el asistente entero), con la ventana de SCREENS ---------- */
function raiz() { let r = $('#ss-asis'); if (!r) { r = document.createElement('div'); r.id = 'ss-asis'; r.className = 'ss ss-raiz'; document.body.appendChild(r); } return r; }
function asis(claves, full) { ASIS = { claves, i: 0, full, hist: [] }; pregunta(); }
function pregunta() {
  const el = raiz(); if (!ASIS) { el.innerHTML = ''; return; }
  const m = M(), k = ASIS.claves[ASIS.i], q = m.pregunta(k, R); if (!q) { siguiente(); return; }
  let cu = '', pie = '';
  if (ASIS.full && ASIS.i === 0) cu += `<p class="ss-hola">${esc(T('Hola. Te haré unas preguntas muy sencillas y te diré qué necesitas.'))}</p>`;
  cu += `<h2 class="ss-q" id="ss-q">${esc(T(q.q))}</h2>${q.ay ? `<p class="ss-ay">${esc(T(q.ay))}</p>` : ''}`;
  if (q.ops) { const n = q.ops.length; cu += `<div class="ss-ops ${n > 6 ? 'ss-ops3 ss-ops-lista' : n === 2 ? 'ss-ops2' : n === 4 ? 'ss-ops4' : 'ss-ops3'}">${q.ops.map((o, i) => `<button type="button" class="ss-op${String(o[0]) === String(q.val) ? ' on' : ''}" data-ss-op="${i}">${ic(o[3] || 'ok')}<span class="ss-op-t"><b class="ss-fit">${esc(T(o[1]))}</b>${o[2] ? `<small>${esc(T(o[2]))}</small>` : ''}</span></button>`).join('')}</div>`; }
  if (q.nums) { cu += `<div class="ss-nums">${q.nums.map((x) => `<label class="ss-num"><span class="ss-fit">${esc(T(x[1]))}</span><span class="ss-num-c"><input type="text" inputmode="decimal" data-ss-n="${x[0]}" value="${esc(x[2])}" data-min="${x[3]}" data-max="${x[4]}" aria-label="${esc(T(x[1]))}"><i>${esc(x[5] || '')}</i></span></label>`).join('')}</div>`;
    pie = `<button type="button" class="ss-sig" data-ss-ok><span class="ss-fit">${esc(T(ASIS.full && ASIS.i < ASIS.claves.length - 1 ? 'SIGUIENTE' : 'LISTO'))}</span></button>`; }
  const cont = ASIS.full ? `<span class="ss-paso">${esc(T('Paso {a} de {b}', { a: ASIS.i + 1, b: ASIS.claves.length }))}</span><span class="ss-puntos">${ASIS.claves.map((_, j) => `<i class="${j < ASIS.i ? 'ya' : j === ASIS.i ? 'on' : ''}"></i>`).join('')}</span>` : '<span></span>';
  const salir = ASIS.full ? `<button type="button" class="ss-mini ss-saltar" data-ss-fin>${esc(T('SALTAR'))}</button>` : `<button type="button" class="ss-x" data-ss-fin aria-label="${esc(T('Cerrar'))}">${ic('x')}</button>`;
  const atras = ASIS.hist.length ? `<button type="button" class="ss-mini" data-ss-atras>${esc(T('ATRÁS'))}</button>` : '';
  el.innerHTML = `<div class="ss-velo" data-ss-fin></div><div class="ss-dlg" role="dialog" aria-modal="true" aria-labelledby="ss-q"><div class="ss-dlg-cab">${cont}${salir}</div><div class="ss-dlg-cu">${cu}</div><div class="ss-dlg-pie">${atras}${pie}</div></div>`;
  el.querySelectorAll('.ss-fit').forEach((x) => { let fs = parseFloat(getComputedStyle(x).fontSize), k2 = 0; while (x.scrollWidth > x.clientWidth + 1 && fs >= 11.5 && k2++ < 40) { fs -= .5; x.style.fontSize = fs + 'px'; } });
  const f = el.querySelector('.ss-op.on, input[data-ss-n], .ss-op, .ss-sig'); if (f) f.focus({ preventScroll: true });
}
function siguiente() { if (!ASIS) return; ASIS.hist.push(ASIS.i); ASIS.i++; if (ASIS.i >= ASIS.claves.length) { finAsis(); return; } pregunta(); }
function finAsis() { if (ASIS && ASIS.full) guarda('systems_asis_' + G.mod, 1); ASIS = null; pregunta(); EDITA = false; pinta(); }
function responde(v) { const m = M(), q = m.pregunta(ASIS.claves[ASIS.i], R); q.aplica(v); R = m.calcula(); if (ASIS.full) siguiente(); else finAsis(); }

/* ---------- eventos ---------- */
function cambiaModulo(id) { if (id === G.mod) return; G.mod = id; EDITA = true; const i = $('#pide'); if (i) { i.value = ''; G.texto = ''; } pinta(); if (G.vista === 'simple' && !lee('systems_asis_' + id)) asis(M().pasos(), true); }
function calcular() {
  const i = $('#pide'), t = (i ? i.value : '').trim(); G.texto = t;
  if (t) { const n = normaliza(t), cual = (M().reconoce && M().reconoce(n)) ? null : [VIDEO, CAMARAS, CONTROL, DISP, SENAL, ELEC, SONIDO, AUDIO].find((m) => m !== M() && m.reconoce && m.reconoce(n)); let ok = true; if (cual) { G.mod = cual.id; cual.pide(n); } else if (!M().pide(n)) { ok = false; const ne = M().noEntendido ? M().noEntendido() : []; tostada(ne.length ? T('No puedo usar {x}: revisa la resolución (de 8 a 65.536 px por lado).', { x: ne.join(', ') }) : T('No he entendido la petición: prueba con los botones o escríbela de otra forma.'), 6000); }
    /* v3.1 · una petición de sala con pantalla y sonido (p. ej. proyector y dos altavoces) prepara también el otro módulo, que queda listo en su pestaña */
    if (ok) { const par = [VIDEO, SONIDO].filter((m) => m !== M() && [VIDEO, SONIDO].includes(M()) && m.reconoce(n) && (m === SONIDO ? /altavo|altaveu|speaker|sonoriz|sonorit|sound system/.test(n) : /proyector|projector|proyecci|projecci|pantalla|screen|videoconf/.test(n)));
      par.forEach((m) => { m.pide(n); try { m.calcula(); } catch (e) {} }); if (par.length) setTimeout(() => tostada(T('También he preparado {m} con esta petición: está en su pestaña.', { m: T(par[0].corto) }), 6000), 400); } }
  EDITA = false; pinta();
  const b = $('#calcular'); b.classList.remove('pulso'); void b.offsetWidth; b.classList.add('pulso');
}
function ponVista(v) { G.vista = v === 'pro' ? 'pro' : 'simple'; document.querySelectorAll('[data-ss-swc]').forEach((c) => { c.checked = G.vista === 'pro'; }); document.querySelectorAll('.ss-bur').forEach((b) => { const pro = G.vista === 'pro'; b.dataset.ssSw = pro ? 'simple' : 'pro'; b.classList.toggle('pro', pro); b.innerHTML = '<i></i>' + (pro ? 'PRO' : 'SIMPLE'); }); document.querySelectorAll('[data-ss-sw]').forEach((b) => { if (b.closest('.ss-sw')) { const on = b.dataset.ssSw === G.vista; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); } }); pinta(); }
/* v3.55 · si el clic en un botón (p. ej. una pestaña de vista) es lo que saca el foco de un campo numérico, el campo se confirma al pulsar y la pantalla se repinta antes de soltar: el botón ya no existe y el clic se perdía. Se recuerda el botón pulsado y se aplica tras confirmar el campo. */
let PULSADO = null, REPLAY = null;
document.addEventListener('pointerdown', (e) => { const b = e.target.closest && e.target.closest('[data-acc]'); PULSADO = b ? { ac: b.dataset.acc, t: Date.now() } : null; }, true);
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.matches('[data-ss-swc]')) { ponVista(t.checked ? 'pro' : 'simple'); return; }
  if (t.dataset && t.dataset.num !== undefined) { M().num(t.dataset.num, parseFloat(String(t.value).replace(',', '.'))); pinta(); if (t.closest('#velo .res-todo')) resTodo();
    if (PULSADO && Date.now() - PULSADO.t < 2000) { const ac = PULSADO.ac; PULSADO = null; const nb = document.querySelector('[data-acc="' + CSS.escape(ac) + '"]'); if (nb) { REPLAY = { ac, t: Date.now() }; M().accion(ac, nb); pinta(); } }
    return; }   /* v3.37 · un campo del resultado entero (Haas): la ventana se rehace con los valores nuevos */
  if (t.dataset && t.dataset.sel !== undefined) { M().set(t.dataset.sel, t.value); pinta(); }
});
document.addEventListener('keydown', (e) => {
  /* v3.56 · el asistente es un diálogo modal: el foco con Tab da la vuelta dentro de él y no se escapa a la página de detrás */
  if (e.key === 'Tab') { const d = document.getElementById('ss-asis'); if (d) { const f = [...d.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter((x) => !x.disabled && x.offsetParent !== null);
    if (f.length) { const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && (i === f.length - 1 || i < 0)) { e.preventDefault(); f[0].focus(); } } } }
  /* v3.68 · matriz de audio en red: las flechas mueven el foco de casilla en casilla (Inicio/Fin: principio y fin de la fila) */
  if (/^(Arrow(Up|Down|Left|Right)|Home|End)$/.test(e.key) && e.target.dataset && /^dm:\d+:\d+$/.test(e.target.dataset.acc || '')) {
    const [, r0, t0] = e.target.dataset.acc.split(':'); let r = +r0, t = +t0;
    const dr = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0, dt = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : e.key === 'Home' ? -99 : e.key === 'End' ? 99 : 0;
    for (let k = 0; k < 60; k++) {
      r += dr; t = dt === -99 ? -1 : dt === 99 ? 99 : t + dt;
      const x = dt === -99 || dt === 99 ? [...e.target.closest('.dm').querySelectorAll(`[data-acc^="dm:${r - dr}:"]`)] : [document.querySelector(`[data-acc="dm:${r}:${t}"]`)];
      const c = dt === -99 ? x[0] : dt === 99 ? x[x.length - 1] : x[0];
      if (c) { e.preventDefault(); c.focus(); return; }
      if (dt === -99 || dt === 99) return;
      if (r < 0 || t < 0 || r > 40 || t > 40) return;
    }
  }
  if (e.key === 'Enter' && e.target.id === 'pide') { calcular(); return; }
  if (e.key === 'Enter' && e.target.matches && e.target.matches('[data-num]')) { e.target.blur(); return; }
  if (e.key === 'Enter' && e.target.matches && e.target.matches('#ss-asis input')) { const b = document.querySelector('[data-ss-ok]'); if (b) b.click(); return; }
  if (e.key === 'Escape') { if (ASIS) { ASIS = null; pregunta(); } else { const g = GRANDE; cierra(); if (g) pinta(); } }
});
document.addEventListener('click', (e) => {
  const q = (s) => e.target.closest(s); let b;
  if ((b = q('[data-ss-sw]'))) { e.preventDefault(); ponVista(b.dataset.ssSw); return; }
  if ((b = q('[data-mod]'))) { cambiaModulo(b.dataset.mod); return; }
  /* v3.26 · «Nuevo cálculo» se puede deshacer, como en SCREENS: se guarda lo de antes y la tostada ofrece DESHACER */
  if (q('[data-deshacer]')) { if (DESH && DESH.mod === G.mod) { const m = M(); if (m.vuelve) m.vuelve(DESH.S); G.texto = DESH.texto; const i = $('#pide'); if (i) i.value = G.texto; EDITA = true; DESH = null; pinta(); tostada(T('Recuperado lo de antes.')); } return; }
  if (q('[data-nuevo]')) { const m = M(); DESH = { mod: G.mod, S: m.foto ? m.foto() : null, texto: G.texto }; m.reset(); G.texto = ''; const i = $('#pide'); if (i) i.value = ''; EDITA = true; pinta(); if (DESH.S) tostada(T('Nuevo cálculo: todo vuelve a como al empezar.'), 6500, `<button type="button" class="calcular" data-deshacer>${esc(T('DESHACER'))}</button>`); return; }
  if (q('[data-idioma]')) { fijarIdioma(IDIOMAS[(IDIOMAS.indexOf(idioma()) + 1) % IDIOMAS.length]); marco(); return; }
  if (q('button[data-tema]')) { G.tema = G.tema === 'claro' ? 'oscuro' : 'claro'; document.documentElement.dataset.tema = G.tema; guardaCasa(); return; }
  if (q('[data-salir-int]')) { e.preventDefault(); salirInterno(); return; }
  if ((b = q('.equipo')) && !q('a, button')) { const ref = b.querySelector('.ref'); if (ref && abreFicha(ref.textContent.trim())) return; }
  if (q('[data-pdf]')) { pdfDirecto(); return; }
  if (q('[data-bom]')) { ventanaBOM(); return; }
  if ((b = q('[data-bom-f]'))) { bajaBOM(b.dataset.bomF); return; }
  if (q('[data-enlace]')) { const u = enlaceDe(M(), location.href); const ok = () => tostada(T('Enlace copiado: quien lo abra verá este cálculo.'));
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(ok, () => tostada(u, 9000)); else tostada(u, 9000); return; }
  if (q('[data-info]')) { info(); if (movilV()) { const cu = document.querySelector('#velo .vent-cu'), hc = $('#hueco-comun'); if (cu && hc) { cu.insertAdjacentHTML('afterbegin', '<div class="fila info-comun" id="info-comun"></div>'); [...hc.children].filter((x) => !x.classList.contains('admin-esq')).forEach((x) => $('#info-comun').appendChild(x)); } } return; }
  if (q('[data-aviso-calc]') && movilV()) { tostada(T('Cálculo automático que puede contener errores: revísalo antes de presupuestar o instalar.'), 6000); return; }
  if (q('[data-cierra]') || e.target.id === 'velo') { const g = GRANDE; cierra(); if (g) pinta(); return; }
  if (q('[data-grande]')) { verGrande(); return; }
  if (q('[data-res-todo]')) { resTodo(); return; }
  if (q('#velo .res-todo') && q('[data-acc]')) cierra();   /* v3.32 · «Elegir» desde el resultado entero: se cierra la ventana y se repinta */
  if (q('[data-proyecto]')) { ventanaProyecto(); return; }
  if (q('[data-proy-guarda]')) { PROY = { proy: ($('#pr-proy') || {}).value || '', cliente: ($('#pr-cli') || {}).value || '', obs: ($('#pr-obs') || {}).value || '' }; guarda('systems_proyecto', PROY); cierra(); tostada(T('Datos del proyecto guardados: salen en el PDF.')); return; }
  if (q('[data-proy-borra]')) { PROY = { proy: '', cliente: '', obs: '' }; guarda('systems_proyecto', PROY); cierra(); return; }
  if (q('#calcular')) { calcular(); return; }
  if (q('#pide-res')) { EDITA = true; pintaRes(); const i = $('#pide'); i.focus(); i.select(); return; }
  if (q('[data-copiatxt]')) { const r = $('#pide-res'), t = (r && !r.hidden ? r.textContent : $('#pide').value).trim(); if (!t) tostada(T('La casilla está vacía: no hay nada que copiar.')); else (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => tostada(T('Copiado.')), () => tostada(T('Este navegador no deja copiar desde aquí.'))); return; }
  if (q('[data-pega]')) { (navigator.clipboard && navigator.clipboard.readText ? navigator.clipboard.readText() : Promise.reject()).then((t) => { t = String(t || '').replace(/\s+/g, ' ').trim(); if (!t) { tostada(T('No hay texto copiado que pegar.')); return; } EDITA = true; pintaRes(); const i = $('#pide'); i.value = t.slice(0, 400); i.focus(); tostada(T('Petición pegada: pulsa CALCULAR.')); }, () => { EDITA = true; pintaRes(); $('#pide').focus(); tostada(T('Este navegador no deja pegar con el botón: usa Ctrl+V en la casilla.'), 5000); }); return; }
  /* SIMPLE */
  if ((b = q('[data-ss-q]'))) { asis([b.dataset.ssQ], false); return; }
  if (q('[data-asis]')) { asis(M().pasos(), true); return; }
  if (q('[data-ss-fin]')) { finAsis(); return; }
  if (q('[data-ss-atras]')) { ASIS.i = ASIS.hist.pop(); pregunta(); return; }
  if ((b = q('[data-ss-op]'))) { const qq = M().pregunta(ASIS.claves[ASIS.i], R); responde(qq.ops[+b.dataset.ssOp][0]); return; }
  if (q('[data-ss-ok]')) { const v = {}; let ok = true; document.querySelectorAll('#ss-asis input[data-ss-n]').forEach((i) => { const n = parseFloat(String(i.value).replace(',', '.')); if (!isFinite(n) || n < +i.dataset.min || n > +i.dataset.max) { ok = false; i.classList.add('mal'); } else v[i.dataset.ssN] = n; }); if (ok) responde(v); return; }
  /* PRO */
  if ((b = q('[data-set]'))) { M().set(b.dataset.set, b.dataset.v); pinta(); return; }
  if ((b = q('[data-pm]'))) { const enV = !!b.closest('#velo .res-todo'); M().pm(b.dataset.pm, +b.dataset.d); pinta(); if (enV) resTodo(); return; }
  if ((b = q('[data-acc]'))) { const ac = b.dataset.acc; if (REPLAY && REPLAY.ac === ac && Date.now() - REPLAY.t < 700) { REPLAY = null; return; } M().accion(ac, b); pinta(); const n = document.querySelector('[data-acc="' + CSS.escape(ac) + '"]'); if (n) n.focus({ preventScroll: true }); return; }
});
/* v3.26 · el idioma acompaña al salto a otra app de la familia (?lang=es|en|ca) */
document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('nav.fam a'); if (a) { try { const u = new URL(a.href); u.searchParams.set('lang', idioma()); a.href = u.href; } catch (x) {} } }, true);
let VIVO = 0;
/* v3.65 · en AUDIO los números se calculan mientras se teclean (con un breve retardo); el texto escrito se conserva tal cual hasta salir del campo */
document.addEventListener('input', (e) => {
  if (e.target.id === 'pide') { EDITA = true; G.texto = e.target.value; return; }
  const t = e.target;
  if (G.mod !== 'audio' || !t.dataset || t.dataset.num === undefined || t.closest('#velo')) return;
  const crudo = t.value, id = t.dataset.num, v = parseFloat(String(crudo).replace(',', '.'));
  clearTimeout(VIVO);
  if (!isFinite(v)) return;
  VIVO = setTimeout(() => {
    const n = document.querySelector('[data-num="' + CSS.escape(id) + '"]');
    if (!n || n.value !== crudo) return;
    const pos = n.selectionStart;
    M().num(id, v); pinta();
    const m = document.querySelector('[data-num="' + CSS.escape(id) + '"]');
    if (m) { const foco = document.activeElement === m; if (m.value !== crudo || pos === null) { m.value = ''; m.value = crudo; } if (!foco) m.focus({ preventScroll: true }); if (pos !== null) { try { m.setSelectionRange(pos, pos); } catch (_) {} } }
  }, 450);
});

/* ---------- arranque ---------- */
marco();
cargar(() => { if (!ASIS) pinta(); });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
if (DE_ENLACE) { const d = DE_ENLACE; setTimeout(() => tostada(d.mal ? T('El enlace no es válido: se abre el último cálculo.') : d.descartados === 1 ? T('Cálculo abierto desde un enlace. Un dato no válido se ha dejado como de fábrica.') : d.descartados ? T('Cálculo abierto desde un enlace. {n} datos no válidos se han dejado como de fábrica.', { n: d.descartados }) : T('Cálculo abierto desde un enlace.'), 6000), 300); }
else if (G.vista === 'simple' && !lee('systems_asis_' + G.mod)) asis(M().pasos(), true);

/* v3.69 · móvil apaisado: al bajar por el contenido se esconden la cabecera y las filas de mandos (el contenido gana unos 110 px); al subir un poco o llegar arriba vuelven */
(() => {
  const mq = matchMedia('(max-height: 520px) and (orientation: landscape) and (pointer: coarse)');
  const raiz = document.documentElement; let ult = 0, ref = 0, hasta = 0;
  const pon = (v) => { if (raiz.classList.contains('ss-ocul') !== v) { raiz.classList.toggle('ss-ocul', v); hasta = Date.now() + 400; } };
  document.addEventListener('scroll', (e) => {
    const c = e.target; if (!c || c.id !== 'cuerpo') return;
    if (!mq.matches) { pon(false); return; }
    if (Date.now() < hasta) { ult = c.scrollTop; ref = ult; return; }
    const y = c.scrollTop, bajando = y > ult;
    if (bajando !== (y >= ref)) ref = ult;
    if (bajando && y - ref > 40 && y > 60) pon(true);
    else if (!bajando && ref - y > 24) pon(false);
    ult = y;
  }, true);
  mq.addEventListener('change', () => pon(false));
})();
