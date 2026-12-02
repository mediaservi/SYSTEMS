# SYSTEMS

**SYSTEMS** es el apartado de [AVHUB](https://avhub.mediaservi.com) (mediaservi.com) que ayuda a técnicos e ingenieros a dar con la configuración correcta de cualquier proyecto: audio, vídeo, conectividad o videoconferencia.

**Versión actual: v3.23** · Dirección definitiva: https://systems.mediaservi.com


## Icono

Icono de pestaña y de app: el isotipo original de la app, con su color. El icono en estilo de placa de noviembre de 2026 se retiró el 29-11-2026 por decisión de Josep.

## Para qué sirve

Reúne en una sola consola los cálculos que se hacen al diseñar y montar un sistema audiovisual, con los equipos de las marcas del catálogo. Funciona en el navegador, en español, inglés y catalán, y en TV, ordenador, tablet y móvil.

**Norma:** solo se calcula y se propone con las marcas y los fabricantes que están en las listas del panel AVHUB ADMIN. Si ninguna resuelve, el resultado lo dice.

## Funciones

**SYSTEMS vive en la misma casa que SCREENS:** la cabecera (logo, SIMPLE / PRO, familia AVHUB, información, PDF, nuevo cálculo, idioma y tema), la barra de módulos con la petición escrita y CALCULAR, la rejilla de bloques de PRO, los tres bloques de SIMPLE (lo que pides, esquema y resultado) y el pie (aviso, crédito, instalar y reporte de fallos) son los de SCREENS (`vista/blocks.css`, `vista/simple.css` y `vista/iconos.css`). Todos los módulos se abren en la misma consola:

- **ELECTRÓNICA** (como en SCREENS: UNA o VARIAS pantallas y LED, PROYECCIÓN o DISPLAYS)
  - *LED:* con la resolución (o el cabinet), las salidas de la fuente, cable de red o fibra y backup: líneas, reparto de la señal, procesador con su despiece, alternativas, conversores de fibra CVT10 junto a la pantalla (dibujados en el esquema) y avisos. Hasta 4 pantallas a la vez.
  - *PROYECCIÓN:* la misma imagen, distintas o fundida (blending): distribuidor, matriz o equipo de blending de las listas, y el cable o extensor de cada tramo.
  - *DISPLAYS:* monitores SAMSUNG, LG y CLEVER por tamaño, uso (interior, escaparate, exterior, interactivo, tótem) y horas al día; espejo, distintas o videowall.
- **SEÑAL Y CONECTIVIDAD:** fuentes → selector, distribuidor o matriz (PURELINK) → destinos, con el cable o extensor de cada tramo según la distancia y la resolución (1080p, 4K60 a 18 Gbps u 8K a 48 Gbps), USB/KVM y AV sobre IP a partir de 8 fuentes o destinos.
- **AUDIO:** los 26 calculadores de audio y escenario (acústica, arrays, electrónica de audio, cableado, iluminación y vídeo, electricidad, música y grabación, medidas y referencia), con sus gráficas, tablas, resumen y notas.
- **SONORIZACIÓN** (nuevo en la v2.0): el sistema de sonido completo de una sala, no un altavoz suelto. Con las medidas, el uso (música de fondo, megafonía, sala con micros o eventos), pared o techo y los micrófonos propone altavoces, subgraves, retardos con su tiempo, etapas, micrófonos, control y accesorios, con avisos de diseño. RCF, SENNHEISER y XILICA; EZ ACOUSTICS (tratamiento acústico) y FOHHN (altavoces a medida, PoE y Dante) solo como consulta.
- **CÁMARAS** (nuevo en la v2.2): cámaras PTZ para reuniones, aulas, auditorios y retransmisiones. Con la distancia al ponente, el encuadre (primer plano, medio o americano) y el ancho a cubrir calcula el ángulo y el zoom que hacen falta, elige la cámara AVER que llega con zoom óptico, cuántas por planos (ponente, público y general con la segunda lente), el seguimiento (por voz, por IA o posiciones fijas), la salida (USB, HDMI o IP) y los puertos PoE+.
- **CONTROL** (nuevo en la v2.2): el control de la sala para el usuario. Según el equipo (etapas RCF KPS o DMA, megafonía RCF ZM o procesador XILICA), los puntos de control y la interfaz (pantalla táctil o mando de pared) propone los mandos, los teclados de zonas, las tomas de pared Bluetooth, USB y XLR y los puertos PoE, y avisa de lo que va por proyecto.
- **VIDEOCONFERENCIA:** con las medidas de la sala y la gente, el tamaño de pantalla (espectador más lejano a 6 veces la altura de imagen, o 4 para documentos), la barra o cámara AVER por fondo de sala y campo de visión, y los micrófonos de techo SENNHEISER por cobertura, con el kit completo con XILICA cuando la sala lo pide.

En SIMPLE, un asistente pregunta lo justo la primera vez y cada línea de «Lo que pides» se cambia tocándola. En PRO se ven y cambian todos los datos, el esquema y el despiece. También se puede escribir la petición («pantalla LED de 8960 x 1536 con 3 salidas DP por fibra», «4 portátiles a 2 pantallas, distintas, 4K, a 30 m», «sala de 6 x 4 m para 10 personas») y pulsar CALCULAR.

**Instalable y sin conexión:** con el botón «Instalar» se queda como una app más del dispositivo y funciona sin internet.

## Listas de equipos

`comun/equipos.js` (procesadores LED: NOVASTAR, COEX y PIXELHUE, la misma de SCREENS) y `comun/sistemas.js` (displays SAMSUNG, LG y CLEVER; PURELINK; AVER; NUREVA; RCF; SENNHEISER; XILICA; JUST ADD POWER; y, solo para proyectos, EZ ACOUSTICS y FOHHN) son las listas de fábrica, según información de los fabricantes y sin precios. El panel AVHUB ADMIN las carga y, una vez guardadas allí, la app usa las del panel (`?accion=equipos`).

## Avisos

Los cálculos son orientativos: hay que comprobar siempre los datos del fabricante y la normativa antes de montar.

## Tecnología

HTML, CSS y JavaScript sin dependencias externas. `index.html` carga la casa (`vista/casa.js`) y sus módulos (`vista/mod-electronica.js`, `mod-senal.js`, `mod-audio.js`, `mod-sonido.js`, `mod-video.js`), con las reglas de conectividad en `vista/conectividad.js`, las listas en `vista/listas.js`, los calculadores en `calculos.js` y los textos en `textos.js` y en cada módulo. `audio.html` y `blocks/` llevan a la consola. Es una app web instalable: `manifest.json`, el service worker `sw.js` e `instalar.js`. Al añadir archivos que deban estar disponibles sin conexión desde la primera visita, apúntalos en la lista `BASICO` de `sw.js`.

## Ramas

- `main`: versión pública aprobada.
- `beta`: última entrega en pruebas.
- `beta-anterior`: la beta previa.

## Cambios de la versión actual (v3.23)
- **3D y HDR en la electrónica LED** (PRO › Destino): **3D** en la fila de refresco (dos imágenes por cuadro: cada puerto carga la mitad de píxeles, BRIAN `elec.factor3D`) y **HDR** en la fila de color (va siempre a 10 bit). La petición escrita también los entiende («3D», «HDR»). Mismo criterio que SCREENS.

## Historial de cambios
Las versiones anteriores, con todos sus cambios, están en [`CHANGELOG.md`](CHANGELOG.md).

## Licencia

Código abierto bajo la licencia **GNU GPL v3**.

---
*SYSTEMS v0.20 es un proyecto hecho con ⚙ by [mediaservi.com](https://mediaservi.com)*

## Aviso

Software gratuito y de código abierto, hecho con pasión por un aficionado en su tiempo libre. No es un producto profesional. Se ofrece «tal cual», sin garantías de ningún tipo; los resultados son orientativos y hay que comprobarlos siempre; se usa bajo la responsabilidad de cada cual, hasta donde lo permita la ley aplicable. El aviso completo (es/en/ca) está en la propia app, en el enlace «Aviso legal» que acompaña a la línea de crédito. Licencia GPL-3.0.

Documentos legales del repositorio: [`LEGAL.md`](LEGAL.md) (aviso legal), [`DISCLAIMER.md`](DISCLAIMER.md) (garantías y responsabilidad), [`PRIVACY.md`](PRIVACY.md) (privacidad), [`COOKIES.md`](COOKIES.md) (cookies y almacenamiento local) y [`LICENSE`](LICENSE) (GPL-3.0). Sin publicidad, afiliación ni ingresos de ningún tipo.
