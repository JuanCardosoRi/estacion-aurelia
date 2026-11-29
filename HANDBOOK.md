# Handbook de Estación Aurelia

## Estructura

- `index.html`: estructura de la interfaz y puntos de entrada de la aplicación.
- `assets/css/styles.css`: estilos y diseño adaptable.
- `assets/js/app.js`: interacción, estado local, interrogatorios y acusación.
- `manifest.webmanifest` y `service-worker.js`: instalación, icono y recursos esenciales sin conexión.
- `assets/icons/`: icono de lupa y corazón usado en la cabecera, la pantalla de inicio y la pestaña del navegador.
- `functions/api/interrogar.js`: Pages Function para el estado del caso, la acusación y la comunicación con Gemini.
- `errors/`: fichas numeradas, una por cada incidencia conocida.
- `changes/`: fichas numeradas, una por cada cambio registrado.

La interfaz llama a la función mediante `POST /api/interrogar`. Cloudflare Pages mapea `functions/api/interrogar.js` a esa ruta. La función entrega el estado y los peritajes, valida la acusación y consulta Gemini para las respuestas de los personajes.

## Instalación en el celular o escritorio

La aplicación ofrece un botón «Instalar juego» cuando el navegador admite la instalación directa. En Android y escritorio, también puede instalarse desde el menú del navegador. En iPhone o iPad aparece «Añadir a inicio», que muestra los pasos para usar Safari > Compartir > «Añadir a pantalla de inicio». iOS no ofrece el mismo aviso automático que Android. La instalación requiere publicar el sitio por HTTPS.

El manifiesto usa los iconos de `assets/icons/`; el service worker actualiza la interfaz desde la red y conserva sus recursos estáticos para volver a abrirla sin conexión. Los interrogatorios y el envío de acusaciones requieren conexión; las solicitudes a `/api/` no se guardan en la caché.

## Peritajes diarios

El caso conserva sus 14 peritajes separados y libera dos por día durante siete días. La lista se define en `PISTAS` dentro de `functions/api/interrogar.js`, con dos registros para cada día del 1 al 7. El estado se consulta al abrir la página y se actualiza al volver a la aplicación desde otra pestaña.

Antes de `FECHA_INICIO`, el estado indica que el día 1 está por comenzar, no muestra peritajes y desactiva el interrogatorio y la acusación.

## Cupones de pareja

La pestaña «Cupones» ofrece tres retos voluntarios. Al canjear uno se adelanta un peritaje asignado: el cierre incompleto de la puerta, el inventario de la cámara macro o los mensajes a Helix Cryo. Si ese peritaje ya se liberó por calendario, el cupón deja de ser necesario.

La prueba se comparte por el canal privado que la pareja elija; la aplicación no recibe ni guarda fotos, audios o videos. Solo guarda localmente qué cupones se canjearon y el peritaje adelantado, en el navegador de ese dispositivo. No hay verificación automática ni sincronización entre dispositivos.

## Configuración

En Cloudflare Pages, configura las variables del proyecto en **Settings > Variables and Secrets**:

- `GEMINI_API_KEY` es obligatoria para interrogar a los personajes. Guárdala como secret para Production y, si usas previews, también para Preview.
- `GEMINI_MODEL` es opcional; permite elegir el modelo principal. La función mantiene modelos alternativos configurados en el código. Si se configura, no la guardes como secret.

Para conectar el repositorio, crea un proyecto **Workers & Pages > Create application > Pages > Connect to Git** y autoriza el repositorio de GitHub. Usa `main` como rama de producción, deja vacío el comando de compilación y selecciona `.` como directorio de salida. Cloudflare detecta la carpeta `functions/` en la raíz y publica la Pages Function en `/api/interrogar`. Los pushes a `main` publican producción automáticamente; otras ramas generan previews. Configura los secrets antes del primer despliegue. Pages Functions necesita la integración de Git o Wrangler; la carga directa de archivos no las publica.

El plan gratuito tiene cuotas, no créditos prepagados: consulta los límites vigentes de [Workers](https://developers.cloudflare.com/workers/platform/pricing/) y [Pages](https://developers.cloudflare.com/pages/platform/limits/). Las solicitudes dinámicas a `/api/interrogar` consumen la cuota de Workers; los archivos estáticos no consumen solicitudes de Worker. La cuota y facturación de Gemini son independientes.

La fecha de inicio es el 29 de noviembre de 2026. La fecha, la cantidad de días y las preguntas por día están configuradas en `functions/api/interrogar.js`; el modo normal calcula el día del caso según la fecha de Colombia (UTC-5). El almacenamiento del navegador conserva conversaciones, notas, intentos y resultado en la clave `aurelia_v2`.

## Dinámica del juego

El botón «Dinámica» abre las instrucciones del juego cuando se necesiten: calendario, preguntas, cupones y acusación. Mantener ese diálogo en `index.html` actualizado junto con las reglas del caso.

## Cambios y mantenimiento

Mantener HTML, estilos, lógica del navegador y lógica de servidor en sus archivos correspondientes. Los criterios de diseño, decisiones y explicaciones viven en este handbook; el código no necesita comentarios ni docstrings.

Antes de publicar, comprobar que el sitio carga sus recursos, que `POST /api/interrogar` responde y que `GEMINI_API_KEY` está configurada como secret. Consultar el [índice de errores](./errors/README.md), el [índice de cambios](./changes/README.md) y [FUTURO.md](./FUTURO.md) para mejoras pendientes.

## Diseño adaptable

La hoja `assets/css/styles.css` organiza la vista en una columna por debajo de 1000 px y aplica ajustes de teléfono hasta 640 px. En pantallas pequeñas, la lista de sospechosos se desplaza horizontalmente, mientras que los paneles, campos, pestañas, acusación y diálogos se adaptan al ancho disponible. Las pestañas de peritajes, libreta y cupones se controlan desde `tab()` en `assets/js/app.js`.

Al revisar cambios visuales, comprobar los anchos de 320, 360, 375, 390, 640, 768, 1000 y 1440 px; no debe haber desplazamiento horizontal de la página. Probar también los diálogos de dinámica e instalación, las pestañas y el formulario de interrogatorio. Estas medidas son una guía de regresión, no certifican compatibilidad con todos los dispositivos físicos.
