# Cambio 034 — Pantallas dinámicas, muñecos interactivos y efectos 3D flotantes

**Tipo:** Interfaz, experiencia visual y documentación

- Se reorganizó la aplicación en cinco pantallas navegables (`Casos`, `Historia`, `Interrogar`, `Pruebas` y `Acusar`) mediante la barra translúcida superior (`#navPantallas`) y accesos contextuales en cada vista, evitando mostrar todo el juego apilado en una sola pantalla.
- Se asignó un fondo diferenciado por pantalla y por caso en `assets/css/dynamic-stage.css`: `Estación Aurelia` conserva las imágenes JPEG realistas en su pantalla de historia y suma escenas propias en `assets/images/scenes/` para interrogatorio, laboratorio de pruebas y tribunal; `Noche en la ciudad` y la vista de casos cuentan con escenarios propios.
- Se incorporaron efectos 3D flotantes (`perspective`, `preserve-3d`, flotación continua e inclinación interactiva con puntero en escritorio) junto con paneles y botones de cristal translúcido para mantener visibles los fondos.
- Se crearon ilustraciones dedicadas (`assets/images/chars/`) para el fiscal y los diez sospechosos de ambos casos, integrándolas tanto en el selector de sospechosos como en la nueva escena interactiva de careo (`#escenaDialogo`), donde aparecen frente a frente con letreros/bocadillos animados (`#globoFiscal` y `#globoSospechoso`), indicador de respuesta en curso y guardado directo en «Mi libreta».
- Nota sobre arte rasterizado: al intentar generar fondos e ilustraciones fotorrealistas adicionales con la herramienta automática de generación de imágenes (`generate_image`), el servicio devolvió errores internos del servidor (`HTTP 500`), por lo que las nuevas escenas y muñecos quedaron implementados como arte vectorial SVG detallado y precacheados en `service-worker.js` (`aurelia-shell-v21`).
