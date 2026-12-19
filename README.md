# SYSTEMS

Consola de cálculo para proyectos audiovisuales: electrónica de pantallas LED, displays, señal, audio, sonido, videoconferencia, cámaras y control, con equipos reales y su despiece.

**Web:** https://systems.mediaservi.com · **Versión actual:** v3.52 · **Licencia:** [GPL-3.0](LICENSE)

## Funciones
- **ELECTRÓNICA:** procesador o reproductor de una o varias pantallas LED, líneas de datos y alimentación; proyección y displays.
- **DISPLAYS:** tamaño por distancia de visionado, videowall y simulación a escala.
- **SEÑAL:** fuentes, conmutador o matriz y destinos, con el cable o extensor de cada tramo.
- **AUDIO:** 30 calculadores de audio y escenario, con la ganancia antes de la realimentación (PAG/NAG), la carga del amplificador con altavoces en serie y paralelo las tomas de la línea de 70 / 100 V y la matriz de audio en red.
- **SONIDO:** altavoces, subgraves, retardos, etapas, micrófonos y control de una sala.
- **VIDEOCONF., CÁMARAS y CONTROL:** pantalla, barra o cámara y micrófonos; cámaras PTZ por encuadre; mandos y tomas.
- Modos SIMPLE y PRO, petición escrita, PDF del proyecto, ficha de cada equipo, lista de material en CSV o XLSX y enlace para compartir el cálculo.
- Funciona sin conexión e instalable (PWA) · español, inglés y catalán.

## Cambios de la versión actual (v3.52)
- La matriz de audio en red se lee entera en móvil y tableta: celdas táctiles de 44 px, columna de receptores fija y desplazamiento solo horizontal (la página baja con el dedo, sin scroll anidado).
- Orden interno: las gráficas de AUDIO pasan a `vista/graf-audio.js` con un registro (`GRAFICAS`), una sola regla de validación de campos (`campoOk`) para el valor en uso, el estado guardado y el enlace compartido, y una tabla única de estados de carga; el contrato de un calculador está documentado en `calculos.js`.
- Celdas bloqueadas de la matriz más legibles en tema claro.

Versiones anteriores: [`CHANGELOG.md`](CHANGELOG.md).

## Aviso legal
Software gratuito, hecho por afición y ofrecido «tal cual», sin garantías; los resultados son orientativos.
[Aviso legal](LEGAL.md) · [Garantías](DISCLAIMER.md) · [Privacidad](PRIVACY.md) · [Cookies](COOKIES.md) · [Licencia GPL-3.0](LICENSE)

Proyecto de [mediaservi.com](https://mediaservi.com) · parte de [AVHUB](https://avhub.mediaservi.com).
