# Handbook de Estación Aurelia

## Estructura

- `index.html`: estructura de la interfaz y puntos de entrada de la aplicación.
- `assets/css/styles.css`: estilos y diseño adaptable.
- `assets/js/app.js`: interacción, estado local, interrogatorios y acusación.
- `netlify/functions/interrogar.js`: estado del caso y comunicación con Gemini.

La interfaz llama a la función mediante `/.netlify/functions/interrogar`. La función entrega el estado y los peritajes, valida la acusación y consulta el servicio de Gemini para las respuestas de los personajes.

## Configuración

En las variables de entorno del sitio Netlify:

- `GEMINI_API_KEY` es obligatoria para interrogar a los personajes.
- `GEMINI_MODEL` es opcional; permite elegir el modelo principal. La función mantiene modelos alternativos configurados en el código.

La fecha de inicio es el 29 de noviembre de 2026. La fecha, la cantidad de días y las preguntas por día están configuradas en `netlify/functions/interrogar.js`; el modo normal calcula el día del caso según la fecha de Colombia (UTC-5). El almacenamiento del navegador conserva conversaciones, notas, intentos y resultado en la clave `aurelia_v2`.

## Cambios y mantenimiento

Mantener HTML, estilos, lógica del navegador y lógica de servidor en sus archivos correspondientes. Los criterios de diseño, decisiones y explicaciones viven en este handbook; el código no necesita comentarios ni docstrings.

Antes de publicar, comprobar que el sitio carga sus recursos, que la función Netlify responde y que `GEMINI_API_KEY` está configurada. Consultar [SOLUCION_ERRORES.md](./SOLUCION_ERRORES.md) para diagnóstico y [FUTURO.md](./FUTURO.md) para mejoras pendientes.

## Diseño adaptable

La hoja `assets/css/styles.css` organiza la vista en una columna por debajo de 1000 px y aplica ajustes de teléfono hasta 640 px. En pantallas pequeñas, la lista de sospechosos se desplaza horizontalmente, mientras que los paneles, campos, pestañas, acusación y diálogo se adaptan al ancho disponible. Las pestañas de peritajes y libreta se controlan desde `tab()` en `assets/js/app.js`.

Al revisar cambios visuales, comprobar los anchos de 320, 360, 375, 390, 640, 768, 1000 y 1440 px; no debe haber desplazamiento horizontal de la página. Probar también el diálogo de reglas, las pestañas y el formulario de interrogatorio. Estas medidas son una guía de regresión, no certifican compatibilidad con todos los dispositivos físicos.
