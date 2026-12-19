# SYSTEMS · historial de cambios

Versiones anteriores a la actual (la actual está en el README).

## v3.68 · tras la auditoría de v3.67
- Móvil apaisado: cabecera y pie más bajos (el contenido gana unos 25 px); la zona de pulsación del pie sigue siendo de 44 px.
- AUDIO en tableta: el esquema ocupa lo que le toca por su proporción, sin el hueco vacío de antes.
- Matriz de audio en red: se recorre con las flechas (Inicio y Fin: extremos de la fila).
- Etapa sugerida de la línea de 70/100 V: el aviso «+2400 W: varias líneas» ya no se corta a 1366 px.
- Política de seguridad básica (sin objetos incrustados, base fija) y referrer limitado.

## v3.67 · pulido táctil y tema claro
- Táctil (móvil y tableta): todo lo que se pulsa mide 44 px (flechas ▲▼ de los campos, interruptor SIMPLE · PRO, enlaces del pie, Administración, aviso y nota).
- Tema claro con más contraste: fondo, paneles y bordes se distinguen mejor y el texto secundario es más oscuro.
- Móvil apaisado: el pie pasa a una sola fila (nota en icono, versión y aviso legal) para dar más sitio al contenido.

## v3.66 · tras la auditoría final de v3.65
- Carga del amplificador: el botón Restablecer ya no queda cortado en ES/EN/CA (etiqueta más corta, espacios ajustados) y el esquema de conexión es más grande en PC.
- Tableta: el esquema de conexión sube junto a los calculadores y se ve sin bajar.

Versiones anteriores: [`CHANGELOG.md`](CHANGELOG.md).

## v3.65 · pasada final antes de la auditoría
- AUDIO: los números se calculan mientras se teclean (con un breve retardo); el texto escrito se conserva hasta salir del campo.
- Panel Resultado de AUDIO: sin las cifras repetidas (están en las tarjetas de abajo y en la pestaña Resumen) y sin scroll propio en TV, PC, tableta y móvil.
- Esquema de la línea de 70/100 V más grande en PC.
- Móvil vertical: la matriz de audio en red de SIMPLE se ve entera; el interruptor SIMPLE · PRO y el chip PRO miden 44 px.
- Datos de AUDIO en PC/TV: campos algo más bajos para que quepan sin scroll.

## v3.64 · décima ronda de la auditoría real
- Matriz de audio en red: la última columna se llama «Mezcla» y se lee entera en móvil vertical (antes «Mezcla gra» se cortaba).

## v3.63 · novena ronda de la auditoría real
- El panel Resultado muestra siempre su título (antes se ocultaba en móvil vertical) y el icono va a su lado en tableta.
- Esquema de carga: las etiquetas «8 Ω» ya no tocan el icono del altavoz.

## v3.62 · octava ronda de la auditoría real
- Tema claro con más contraste: fondo, paneles y campos se distinguen claramente (sigue siendo un claro grisáceo, sin deslumbrar).
- Táctil: botones, pestañas, listas y el botón Calcular de al menos 44 px; en móvil vertical los iconos de la cabecera pasan a una segunda fila. En móvil apaisado se mantienen más bajos para dejar sitio.
- Tableta: el panel de calculadores llega hasta el final de su fila (sin hueco vacío debajo).

## v3.61 · séptima ronda de la auditoría real
- Tarjetas de cifras de abajo: título largo con el icono al lado, misma altura de cabecera en todas y valores alineados; títulos de red de audio más cortos en inglés.
- Foco visible (anillo) en los campos numéricos.

## v3.60 · sexta ronda de la auditoría real
- Móvil apaisado (toda la app): cabecera, filas de mandos y pie más bajos; el contenido gana unos 55 px (de 182 a 239 px a 844×390).

## v3.59 · quinta ronda de la auditoría real
- Carga del amplificador: en serie-paralelo con 7 o más altavoces la etiqueta «8 Ω» ya no queda tapada por el altavoz vecino.
- Asistente SIMPLE: la etiqueta larga del campo ya no se corta en móvil vertical.
- Móvil apaisado: cabecera y pie más bajos (≈20 px más de contenido).

## v3.58 · cuarta ronda de la auditoría real
- Matriz de audio en red: el grupo «Micro» pasa a «Mic» para que la cabecera no se recorte en ningún ancho.
- Tema claro: las cifras grandes de los indicadores (verde, magenta) tienen contraste suficiente.

## v3.57 · tercera ronda de la auditoría real
- Matriz de audio en red: los grupos de equipos se llaman «Vídeo» y «Micro» (antes «Reproductor de vídeo» y «Micrófono de sala» se cortaban con «…» o se partían).
- El asistente inicial atrapa el foco del teclado (Tab y Mayús+Tab dan la vuelta dentro del diálogo).
- Carga del amplificador: el ejemplo de arranque es serie-paralelo (8 Ω, IDEAL) en vez de arrancar en rojo.
- Pestañas de vista de al menos 24 px de alto.

## v3.56
- Un clic en una pestaña de vista justo después de editar un número ya no se pierde (antes hacían falta dos clics).
- Matriz de audio en red: las etiquetas de equipo ya no se parten a media palabra; el micrófono de sala tiene su cabecera. Vista TABLA: la última columna ya no se corta en PC.
- Curvas del calculador de carga: letra legible, números enteros en el eje y rótulos que no se pisan. Esquema de carga con el estado más grande.
- Con «reducir movimiento» activado se quita el desvanecido de los paneles.

## v3.55
- Carga del amplificador: la potencia ya no es la misma con cualquier conexión. Se da la potencia del amplificador a su impedancia mínima y se calcula la que entrega a la carga que ve (4 altavoces de 8 Ω en serie: 32 Ω → 100 W en total, 25 W por altavoz).
- Matriz de audio en red: cabe entera en móvil y tableta (7 columnas de unos 34 px, 44 px de alto; en 820 px y en 390 px), con la columna de receptores fija. En SIMPLE con poca altura de PC ya no se corta la última fila.
- Los títulos de los bloques ya no se cortan con «…» en TV: bajan a otra línea. Los paneles que se desplazan desvanecen el texto por el borde con más contenido.
- Esquema de la línea 70/100 V más legible; el botón «ver más» ya no sale vacío; el campo de escritura tiene foco visible.
- Corrección del texto de la v3.52: la matriz solo cabía entera a partir de esta versión.

## v3.54
- Los paneles que se desplazan (p. ej. Resultado) desvanecen el texto por el borde que tiene más contenido, para que se vea que se puede bajar o subir; los que caben enteros no cambian.

## v3.53
- Línea de 70 / 100 V: nuevo esquema (amplificador, línea y un bloque por tipo de altavoz con su toma y su suma), en la pestaña Esquema.
- Matriz de audio en red en PC con poca altura: celdas de al menos 24 × 24 px.

## v3.52
- La matriz de audio en red se lee entera en móvil y tableta: celdas táctiles de 44 px, columna de receptores fija y desplazamiento solo horizontal (la página baja con el dedo, sin scroll anidado).
- Orden interno: las gráficas de AUDIO pasan a `vista/graf-audio.js` con un registro (`GRAFICAS`), una sola regla de validación de campos (`campoOk`) para el valor en uso, el estado guardado y el enlace compartido, y una tabla única de estados de carga; el contrato de un calculador está documentado en `calculos.js`.
- Celdas bloqueadas de la matriz más legibles en tema claro.

## v3.51
- VIDEOCONF.: las barras AVer VB342PRO y VB350 traen en su ficha el zoom óptico y total, la óptica (VB350: lente fija de 113° + PTZ), micrófonos y garantía según la comparativa técnica; el cálculo de cobertura usa los 113° de la VB350.

## v3.50
- Arreglo: el estado guardado de ELECTRÓNICA ya no pierde la entrada del procesador ni los bits (la validación recorre también las claves con regla).
- La página principal pide `casa.js`, `casa.css` y `blocks.css` con el número de versión actual (antes quedaban versiones viejas en caché).
- SIMPLE: «Mis altavoces» (tercer tipo y tensión) y la potencia admisible son alcanzables; el buscador ya no confunde «en paralelo» con la carga; ejes de la curva traducidos y colores que se adaptan al tema claro.

## v3.49
- Potencia admisible por altavoz en la carga; tercera toma; estado de AUDIO validado; esquema sin solapes; rojo y ámbar con más contraste.

## v3.48
- El estado guardado en el navegador se valida al abrir; matriz de red en `comun/red-audio.js`; esquema de carga más grande.

## v3.47
- Altavoces de 2 y 6 Ω en la carga; cifras con el color del estado; buscador en inglés y catalán para los calculadores nuevos.

## v3.46
- Revisión con 8 jueces: matriz sin solapes y con casillas ≥ 26 px, potencia del altavoz solitario en serie-paralelo, flujos de hasta 4 canales, validación del estado guardado y compartido, foco conservado, traducciones.

## v3.45
- AUDIO › grupo «Red de audio»: «Matriz de audio en red» (suscripciones, flujos, carga estimada a 48 / 96 kHz, avisos).

## v3.44
- AUDIO › Cableado: calculador «Carga del amplificador» (altavoces en serie, paralelo o serie-paralelo; esquema, estado IDEAL / HOLGADO / AL LÍMITE / PELIGRO, potencia, tensión y corriente).
- AUDIO › Cableado: calculador «Línea de 70 / 100 V · suma de tomas» (margen del 20 % de BRIAN `sonido.margen100V`, etapa sugerida de serie estándar).
- Estados en color y con texto; validación de los números guardados.

## v3.43
- Página `/que-es.html` con el texto de la herramienta para buscadores; `sitemap.xml` y `robots.txt` nuevos.

## v3.42
- El botón de avisar de un fallo manda un número al azar de un solo uso (`v`), que cambia en cada visita y no se guarda, para que los topes contra abusos del servidor no frenen a los demás usuarios.
- El contador de visitas manda ese mismo número de un solo uso.

## v3.41
- Cabecera: el logo de MSGAME ya no se monta sobre el botón «i» en portátil, tablet y móvil tumbado; los logos de la familia se ajustan a su hueco.
- Móvil vertical estrecho: el botón «i» ya no tapa el interruptor SIMPLE / PRO.

## v3.40
- El aviso de parámetros sin cargar ya no muestra nombres internos: «No se han podido cargar los parámetros de cálculo; se usan los de fábrica».

## v3.39
- AUDIO › Acústica: calculador nuevo «Ganancia antes de la realimentación (PAG / NAG)» con las distancias boca–micrófono, micrófono–altavoz, altavoz–oyente y boca–oyente, y los micrófonos abiertos.
- Da el margen de ganancia, la distancia máxima del micrófono a la boca y cuántos micrófonos pueden estar abiertos a la vez, con su gráfica.
- También se pide por escrito («PAG NAG», «acople», «realimentación»).

## v3.38
- Lista de material en hoja de cálculo (CSV o XLSX) desde la cabecera: marca, modelo, referencia, cantidad, descripción, módulo y enlace a la ficha, sin precios.
- RESULTADO y PDF dicen de dónde sale la lista de equipos y de cuándo es (en vivo, copia guardada o de fábrica).
- En el móvil vertical de 390 a 419 px, los iconos de la cabecera pasan a 27 px para que quepan los botones nuevos.

## v3.37
- SONIDO: tabla de retardos con la distancia, el tiempo geométrico, el tiempo con Haas y las muestras a 48 y 96 kHz (también en el PDF).
- El margen de Haas (10 ms de fábrica) se cambia en la propia tabla; RESTABLECER lo devuelve al de fábrica.

## v3.36
- SEÑAL: tabla «Cadena HDCP» con la versión que da la lista de cada conmutador y extensor, y aviso si alguno se queda corto (4K pide HDCP 2.2).
- Aviso fijo en los tramos HDBaseT: cable directo, sin empalmes ni rosetas pasantes, en Cat6A rígido.
- Aviso para fuentes USB-C: vídeo por el puerto y adaptador con HDCP.

## v3.35
- SEÑAL: croma (4:4:4, 4:2:2, 4:2:0) y profundidad de color (8, 10, 12 bit), con los Gbps reales del formato.
- Cada tramo dice qué parte de su capacidad usa («usa el 99 % de 18 Gbps»), en la tabla, el esquema y el PDF.
- Aviso cuando HDBaseT no puede llevar el formato sin compresión (propone 4:2:0 o fibra) y cuando 8K pide más de 48 Gbps.

## v3.34
- SONIDO: nueva tabla «Carga de las etapas» en RESULTADO y en el PDF, con los ohmios por canal o la suma de tomas en 100 V.
- Aviso si una etapa pasa del 80 % de su potencia en 100 V o baja de 4 Ω por canal (límites ajustables).

## v3.33
- Botón «Copiar enlace» en la cabecera: el enlace abre el mismo cálculo en cualquier dispositivo, sin cuenta.
- Al abrir un enlace, los valores se comprueban uno a uno y los que no valen quedan como de fábrica.

## v3.32
- El resultado cabe entero en escritorio y TV: una línea por equipo y un botón «+N» que abre el despiece completo.
- El PDF y la vista 3D también funcionan sin conexión desde la primera visita.
- El idioma de SYSTEMS se guarda aparte del de las demás apps.

## v3.31
- Vistas FRONTAL y LATERAL de DISPLAYS sin texto por debajo de 11 px, también en el móvil tumbado.

## v3.30
- Simulación a escala en PRO sin texto por debajo de 11 px en ningún formato.

## v3.29
- La simulación de DISPLAYS ya no tapa el dibujo; títulos de esquema enteros y móviles estrechos legibles.

## v3.28
- SIMPLE se lee bien en portátiles, tablet y móvil: ningún texto por debajo de 11 px.

## v3.27
- Factor de potencia por defecto 0,8 en el cálculo de kVA; PRO más compacto en portátiles.

## v3.26
- Correcciones de cálculo (kVA en monofásico, retardos, SPL a menos de 1 m) y letra legible en tablet horizontal.

## v3.25
- Pie de la app en el idioma de la interfaz.

## v3.24
- CÁMARAS calcula el zoom con la cámara elegida.

## v3.23
- 3D y HDR en la electrónica LED.

## v3.20 a v3.22
- Vista de receptoras por puerto con cabinets, escalera de equipos por píxeles y esquema de señal legible en el móvil; entradas de los procesadores según la ficha del fabricante.

## v3.10 a v3.19
- Pantallas LED muy grandes repartidas en varios procesadores, conectores de entrada y salida como tarjetas, fotos de la electrónica, formato estándar en las proporciones, nuevos iconos y contador de visitas anónimo sin cookies.

## v3.0 a v3.9
- Simulación a escala que llena su caja, accesos directos a cada módulo, aplicaciones de los reproductores LED, pantallas de proyección reales, ficha de producto en las cifras y VIDEOCONF. para salas de presentaciones.

## v2.0 a v2.9
- Módulos SONORIZACIÓN, CÁMARAS y CONTROL; simulación a escala y 3D de la sala; vistas técnicas; ficha de producto; petición escrita más completa; parámetros de cálculo ajustables.

## v1.0 a v1.9
- Consola común con ELECTRÓNICA LED, DISPLAYS, SEÑAL y VIDEOCONFERENCIA; PDF del proyecto; listas de equipos de audio; móvil vertical más limpio; app instalable.

## v0.1 a v0.16
- Primeras versiones: los 26 calculadores de audio y escenario en una sola pantalla.
