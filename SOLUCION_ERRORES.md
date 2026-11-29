# Solución de errores

## No aparecen los peritajes

1. Confirma que el sitio se publicó junto con `netlify/functions/interrogar.js`.
2. Comprueba que la función está disponible en `/.netlify/functions/interrogar`.
3. Revisa los registros de funciones de Netlify para encontrar errores de ejecución.
4. Recarga la página después de corregir la publicación o la función.

## No se puede interrogar a un personaje

- Si aparece un error por falta de `GEMINI_API_KEY`, configura esa variable en Netlify y vuelve a publicar.
- Si Gemini rechaza la solicitud, verifica que la clave sea válida y que `GEMINI_MODEL`, si está definido, sea un modelo disponible para esa clave. La función intenta también los modelos alternativos declarados en `netlify/functions/interrogar.js`.
- Si aparece un error de conexión, revisa la disponibilidad de Netlify y de Gemini, y vuelve a intentar cuando se restablezca el servicio.

## La función responde «Method Not Allowed»

La función espera solicitudes `POST`. La interfaz ya usa ese método; revisa que no haya una ruta intermedia, proxy o integración que cambie el método.

## Las preguntas no se renuevan o aparecen todos los peritajes desde el inicio

El modo de prueba de día forzado está desactivado (`const forzado = 0`). El calendario inicia el 29 de noviembre de 2026, según `FECHA_INICIO` en `netlify/functions/interrogar.js`, y calcula el día usando la hora de Colombia (UTC-5). Para probar todos los peritajes temporalmente, se puede cambiar el día forzado a un valor entre 1 y 7; antes de publicar, restaurarlo a `0`.

## Se perdieron conversaciones o notas

Las conversaciones, notas e intentos se guardan en el almacenamiento local del navegador, no en Netlify. Los datos no se comparten entre navegadores o dispositivos. El botón «Reiniciar» borra el estado guardado para esta aplicación.

## La acusación no se envía

Completa los siete campos antes de emitir la orden. Si aparece un error de conexión con el tribunal, comprueba la función Netlify y los registros de publicación antes de volver a intentarlo.

## En una versión anterior no cambiaban las pestañas «Peritajes» y «Mi libreta»

La versión anterior podía mostrar `ReferenceError: tab is not defined`, porque la función que cambiaba el panel no existía. Ya está corregido en `assets/js/app.js`: ambas pestañas actualizan `aria-selected` y alternan su panel. Si todavía ocurre en el sitio publicado, vuelve a desplegar los archivos nuevos y recarga sin caché.

## En el celular aparece desplazamiento horizontal o controles cortados

La hoja de estilos actual adapta la cuadrícula, los formularios, las tarjetas de sospechosos, la acusación y el diálogo a pantallas de hasta 640 px. Comprueba que se publicó `assets/css/styles.css` junto con `index.html`; si el problema continúa, recarga sin caché y verifica nuevamente con el zoom del navegador al 100 %. La revisión en emuladores no reemplaza la comprobación en dispositivos físicos, especialmente con el teclado virtual abierto.
