# Cambio 035 — Menú principal único sin repetición en historia y tormenta animada para Caso 2

**Tipo:** Interfaz, atmósfera visual y documentación

- Se movió el panel de controles principales del juego (`.caso-controles`: administrar/crear sala, copiar invitación, instalar juego, dinámica, reiniciar caso, día y preguntas disponibles) exclusivamente a la pantalla inicial/menú principal (`data-pantalla="casos"`), eliminando además botones duplicados de salas y dinámica.
- La pantalla `Historia` (`data-pantalla="historia"`) quedó limpia y enfocada únicamente en la historia del caso seleccionado, su título/resumen, el progreso de sala cuando aplica y los accesos directos a investigar, revisar pruebas o acusar.
- Se renovó la escena de `Noche en la ciudad` (`assets/images/scenes/scene-noche-historia.svg`) con una vista nocturna de ciudad con rascacielos iluminados, nubes oscuras de tormenta, luna llena, rayos y el club Eclipse en calle mojada.
- Se añadió la capa animada `.escena-tormenta` en `index.html` y `assets/css/dynamic-stage.css` con lluvia en movimiento y destellos periódicos de relámpagos cuando está activo el Caso 2 (`data-trama="noche-ciudad"`), respetando `prefers-reduced-motion`.
- Nota sobre arte rasterizado: el servicio automático `generate_image` volvió a devolver `HTTP 500 Internal error` al solicitar la imagen HD del Caso 2, por lo que la escena quedó construida en formato vectorial SVG de alta definición junto con animación CSS en tiempo real y se actualizó el caché del service worker a `aurelia-shell-v22`.
