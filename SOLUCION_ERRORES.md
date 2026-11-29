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

## Al interrogar aparece «HTTP 502» o «Sandbox.Timedout»

La función puede agotar el límite de ejecución de Netlify mientras espera una respuesta de Gemini. La versión actual limita a 7 segundos cada intento y devuelve un error `503` si ningún modelo responde, en lugar de dejar que la función llegue al límite de 30 segundos. La interfaz muestra el motivo y conserva la pregunta para reintentar sin descontarla.

Después de publicar el arreglo, vuelve a cargar el juego y prueba otra vez. Si el aviso persiste, revisa los registros de la función en Netlify y confirma que `GEMINI_API_KEY` sea válida, que tenga cuota disponible y que el servicio de Gemini esté operativo. Un `503` indica que la función alcanzó a responder, pero Gemini no contestó a tiempo o rechazó todos los modelos configurados; un `502` persistente puede indicar que Netlify sigue ejecutando una versión anterior o que ocurrió otro fallo de plataforma.

## La función responde «Method Not Allowed»

La función espera solicitudes `POST`. La interfaz ya usa ese método; revisa que no haya una ruta intermedia, proxy o integración que cambie el método.

## Las preguntas no se renuevan o aparecen todos los peritajes desde el inicio

El modo de prueba de día forzado está desactivado (`const forzado = 0`). El calendario inicia el 29 de noviembre de 2026, según `FECHA_INICIO` en `netlify/functions/interrogar.js`, y calcula el día usando la hora de Colombia (UTC-5). Para probar todos los peritajes temporalmente, se puede cambiar el día forzado a un valor entre 1 y 7; antes de publicar, restaurarlo a `0`.

## No aparecen dos peritajes nuevos en un día

El calendario reparte los 14 peritajes en dos por día durante siete días. Comprueba que Netlify desplegó la versión actual de `netlify/functions/interrogar.js`, que `forzado` sigue en `0` y que la fecha del sitio corresponde al día esperado en Colombia (UTC-5).

## Los cupones no aparecen o no adelantan un peritaje

Abre la pestaña «Cupones» después de cargar el estado del caso. Antes del día de inicio no se pueden canjear. Cada cupón adelanta un peritaje específico y se puede usar una sola vez en ese navegador; si el calendario ya liberó ese peritaje, aparece como disponible y el cupón deja de ser necesario. Si falla el canje, revisa la función Netlify y vuelve a intentarlo con conexión.

Los archivos de prueba no se envían a la aplicación. Compártelos con tu pareja mediante el canal privado que ya utilicen; solo el estado del cupón queda en el almacenamiento local de ese dispositivo.

## El caso indica que aún no comienza

Antes del 29 de noviembre de 2026, el estado «Día 1 por iniciar» es esperado: no se liberan peritajes ni se aceptan interrogatorios o acusaciones antes de `FECHA_INICIO`. Desde el día de inicio, comprueba la fecha local de Colombia (UTC-5) y que la función de Netlify esté desplegada.

## Se perdieron conversaciones o notas

Las conversaciones, notas e intentos se guardan en el almacenamiento local del navegador, no en Netlify. Los datos no se comparten entre navegadores o dispositivos. El botón «Reiniciar» borra el estado guardado para esta aplicación.

## La acusación no se envía

Completa los siete campos antes de emitir la orden. Si aparece un error de conexión con el tribunal, comprueba la función Netlify y los registros de publicación antes de volver a intentarlo.

## En una versión anterior no cambiaban las pestañas «Peritajes» y «Mi libreta»

La versión anterior podía mostrar `ReferenceError: tab is not defined`, porque la función que cambiaba el panel no existía. Ya está corregido en `assets/js/app.js`: ambas pestañas actualizan `aria-selected` y alternan su panel. Si todavía ocurre en el sitio publicado, vuelve a desplegar los archivos nuevos y recarga sin caché.

## En el celular aparece desplazamiento horizontal o controles cortados

La hoja de estilos actual adapta la cuadrícula, los formularios, las tarjetas de sospechosos, la acusación y el diálogo a pantallas de hasta 640 px. Comprueba que se publicó `assets/css/styles.css` junto con `index.html`; si el problema continúa, recarga sin caché y verifica nuevamente con el zoom del navegador al 100 %. La revisión en emuladores no reemplaza la comprobación en dispositivos físicos, especialmente con el teclado virtual abierto.

## No aparece «Instalar juego» o «Añadir a inicio»

Confirma que el sitio está publicado por HTTPS y que `manifest.webmanifest`, `service-worker.js` y `assets/icons/` están desplegados en la raíz correcta del sitio. En Android y escritorio, prueba el botón de instalación si aparece o usa la opción de instalación del menú del navegador. En iPhone o iPad, el botón «Añadir a inicio» de la página muestra los pasos: abre el enlace en Safari, toca Compartir y elige «Añadir a pantalla de inicio». iOS no muestra el aviso automático de instalación de Android. Si la página se abrió desde otra aplicación, ábrela en Safari.

## La aplicación instalada sigue mostrando la versión anterior

Cierra y vuelve a abrir la aplicación para que el navegador actualice el service worker. Si no cambia, elimina el acceso instalado, vuelve a cargar el sitio publicado y añádelo de nuevo. El service worker almacena solo la interfaz y los iconos; interrogar y acusar sigue necesitando conexión.
