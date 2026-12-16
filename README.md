# SYSTEMS

Consola de cálculo para proyectos audiovisuales: electrónica de pantallas LED, displays, señal, audio, sonido, videoconferencia, cámaras y control, con equipos reales y su despiece.

**Web:** https://systems.mediaservi.com · **Versión actual:** v3.48 · **Licencia:** [GPL-3.0](LICENSE)

## Funciones
- **ELECTRÓNICA:** procesador o reproductor de una o varias pantallas LED, líneas de datos y alimentación; proyección y displays.
- **DISPLAYS:** tamaño por distancia de visionado, videowall y simulación a escala.
- **SEÑAL:** fuentes, conmutador o matriz y destinos, con el cable o extensor de cada tramo.
- **AUDIO:** 30 calculadores de audio y escenario, con la ganancia antes de la realimentación (PAG/NAG), la carga del amplificador con altavoces en serie y paralelo las tomas de la línea de 70 / 100 V y la matriz de audio en red.
- **SONIDO:** altavoces, subgraves, retardos, etapas, micrófonos y control de una sala.
- **VIDEOCONF., CÁMARAS y CONTROL:** pantalla, barra o cámara y micrófonos; cámaras PTZ por encuadre; mandos y tomas.
- Modos SIMPLE y PRO, petición escrita, PDF del proyecto, ficha de cada equipo, lista de material en CSV o XLSX y enlace para compartir el cálculo.
- Funciona sin conexión e instalable (PWA) · español, inglés y catalán.

## Cambios de la versión actual (v3.48)
- Lo guardado en el navegador (los 8 módulos, la casa, el proyecto y las copias de equipos y BRIAN) se valida al abrir con las mismas reglas que un enlace compartido: lo que no vale vuelve al valor de fábrica.
- Esquema de carga del amplificador más grande y legible; la matriz de red cabe entera a 1280 × 720.
- Limpieza interna: la matriz de red vive en `comun/red-audio.js` y se engancha a la vista con ganchos del calculador (sin casos especiales); estados y conexiones de carga en un solo sitio; el cálculo de la matriz ya no modifica sus datos.
- Comprobado: los 30 calculadores dan exactamente los mismos resultados que en v3.47 (valores por defecto, mínimos y máximos) y los 8 módulos se pintan igual en SIMPLE y PRO.

Versiones anteriores: [`CHANGELOG.md`](CHANGELOG.md).

## Aviso legal
Software gratuito, hecho por afición y ofrecido «tal cual», sin garantías; los resultados son orientativos.
[Aviso legal](LEGAL.md) · [Garantías](DISCLAIMER.md) · [Privacidad](PRIVACY.md) · [Cookies](COOKIES.md) · [Licencia GPL-3.0](LICENSE)

Proyecto de [mediaservi.com](https://mediaservi.com) · parte de [AVHUB](https://avhub.mediaservi.com).
