// SYSTEMS · lista de material (BOM) del módulo abierto en CSV o XLSX (v3.38): marca, modelo, referencia, cantidad, descripción,
// módulo y enlace a la ficha. Sin precios. El XLSX se escribe aquí mismo (un ZIP sin compresión con las cinco piezas mínimas), sin bibliotecas.
// GPL-3.0 · mediaservi.com
import { busca, urlFicha, traduceDes } from './fichaprod.js';
import { T, lang } from './util.js';

/* las filas: los equipos del resultado (sin las alternativas), sumando las cantidades de una misma referencia */
export function filasBOM(m, R) {
  const html = m.resultado(R), i = html.indexOf('<p class="alt-t">' + T('Alternativas')), d = document.createElement('div');
  d.innerHTML = i > 0 ? html.slice(0, i) : html; const L = new Map();
  d.querySelectorAll('.equipo').forEach((eq) => { if (eq.classList.contains('alt-pres')) return;
    eq.querySelectorAll('table.despiece tr').forEach((tr) => { const td = tr.querySelectorAll('td'); if (td.length < 3) return;
      const n = parseFloat(td[0].textContent) || 0, ref = td[1].textContent.trim(); if (!ref || n <= 0) return;
      const des = (td[2].childNodes[0] ? td[2].childNodes[0].textContent : td[2].textContent).trim(), y = L.get(ref);
      if (y) { y.n += n; return; } const b = busca(ref) || { x: {}, mk: '' };
      L.set(ref, { n, ref, des: traduceDes(des, lang()), marca: b.mk || b.x.marca || '', modelo: b.x.modelo || ref, ficha: b.x.id ? new URL(urlFicha(b.x.id), location.href).href : '' }); }); });
  return [...L.values()];
}
const cab = () => [T('Marca'), T('Modelo'), T('Referencia'), T('Cantidad'), T('Descripción'), T('Módulo'), T('Ficha')];
const fila = (x, mod) => [x.marca, x.modelo, x.ref, x.n, x.des, mod, x.ficha];

export function csvBOM(filas, mod) {
  const sep = lang() === 'en' ? ',' : ';', q = (v) => (typeof v === 'number' ? String(v) : '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"');
  return '﻿' + [cab()].concat(filas.map((x) => fila(x, mod))).map((r) => r.map(q).join(sep)).join('\r\n') + '\r\n';
}

/* ---- XLSX mínimo ---- */
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = (b) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function zip(archivos) {   // [[nombre, texto]] → Uint8Array (método 0, sin compresión)
  const enc = new TextEncoder(), partes = [], central = []; let off = 0;
  const u16 = (v) => [v & 255, (v >>> 8) & 255], u32 = (v) => [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255];
  archivos.forEach(([nom, txt]) => { const n = enc.encode(nom), d = enc.encode(txt), c = crc32(d);
    const loc = [0x50, 0x4b, 3, 4, ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(c), ...u32(d.length), ...u32(d.length), ...u16(n.length), ...u16(0)];
    partes.push(Uint8Array.from(loc), n, d);
    central.push(Uint8Array.from([0x50, 0x4b, 1, 2, ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(c), ...u32(d.length), ...u32(d.length), ...u16(n.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(off)]), n);
    off += loc.length + n.length + d.length; });
  const tc = central.reduce((a, x) => a + x.length, 0), fin = Uint8Array.from([0x50, 0x4b, 5, 6, ...u16(0), ...u16(0), ...u16(archivos.length), ...u16(archivos.length), ...u32(tc), ...u32(off), ...u16(0)]);
  const todo = partes.concat(central, [fin]), out = new Uint8Array(todo.reduce((a, x) => a + x.length, 0)); let p = 0; todo.forEach((x) => { out.set(x, p); p += x.length; }); return out;
}
const xe = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');
const col = (i) => String.fromCharCode(65 + i);
export function xlsxBOM(filas, mod) {
  const R = [cab()].concat(filas.map((x) => fila(x, mod)));
  const celdas = R.map((r, i) => `<row r="${i + 1}">${r.map((v, j) => typeof v === 'number' ? `<c r="${col(j)}${i + 1}"><v>${v}</v></c>` : `<c r="${col(j)}${i + 1}" t="inlineStr"${i === 0 ? ' s="1"' : ''}><is><t>${xe(v)}</t></is></c>`).join('')}</row>`).join('');
  const hoja = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols><col min="1" max="2" width="18" customWidth="1"/><col min="3" max="3" width="24" customWidth="1"/><col min="4" max="4" width="10" customWidth="1"/><col min="5" max="5" width="60" customWidth="1"/><col min="6" max="6" width="18" customWidth="1"/><col min="7" max="7" width="50" customWidth="1"/></cols><sheetData>${celdas}</sheetData></worksheet>`;
  return zip([
    ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
    ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ['xl/workbook.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${xe(T('Material').slice(0, 31))}" sheetId="1" r:id="rId1"/></sheets></workbook>`],
    ['xl/_rels/workbook.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
    ['xl/styles.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="2"><xf fontId="0"/><xf fontId="1" applyFont="1"/></cellXfs></styleSheet>'],
    ['xl/worksheets/sheet1.xml', hoja]]);
}
/* descarga en el navegador */
export function descarga(datos, nombre, tipo) {
  const u = URL.createObjectURL(new Blob([datos], { type: tipo })), a = document.createElement('a');
  a.href = u; a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
}
