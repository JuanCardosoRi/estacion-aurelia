# Publicación en Cloudflare Pages

## Conectar el repositorio

1. En Cloudflare, abre **Workers & Pages > Create application > Pages > Connect to Git** y autoriza el repositorio de GitHub.
2. Selecciona `JuanCardosoRi/estacion-aurelia` y usa `main` como rama de producción.
3. Deja vacío el comando de compilación y configura `.` como directorio de salida. La carpeta `functions/` debe permanecer en la raíz.
4. Cloudflare Pages detecta `functions/api/interrogar.js` y crea la ruta `POST /api/interrogar`.
5. Configura los secrets antes de usar el interrogatorio. Los pushes a `main` publican producción; otras ramas crean previews.

Pages Functions requiere integración con Git o Wrangler; la carga directa de archivos no las publica. El nombre del proyecto produce una URL `*.pages.dev`. Esa URL es un origen distinto de `estacion-aurelia.netlify.app`, por lo que `localStorage` no se comparte automáticamente. Para conservar el mismo dominio se necesitaría un dominio propio bajo control del usuario.

No abras `index.html` directamente con `file://`: las rutas `/api/interrogar` y `/api/sala` sólo existen al servir la aplicación con Cloudflare Pages o Wrangler. Al abrir el archivo local, las funciones del juego no están disponibles y el navegador puede mostrar `403`.

## Habilitar salas multijugador

El Durable Object se despliega como Worker separado. Desde la raíz del repositorio, autentícate con Wrangler si hace falta y despliega la configuración incluida:

```powershell
npx wrangler login
npx wrangler deploy --config workers/rooms/wrangler.jsonc
```

La configuración crea el Worker `aurelia-rooms`, la clase SQLite `RoomCoordinator` y el namespace requerido. `workers_dev` está desactivado; el Worker no publica una URL directa.

El binding de Pages se define en `wrangler.toml`, descargado desde la configuración actual del proyecto para conservar su nombre, directorio de salida y compatibilidad:

- **Variable:** `ROOMS`
- **Clase:** `RoomCoordinator`
- **Worker:** `aurelia-rooms`
- El binding sólo se aplica a Production; Preview no comparte el namespace de producción.

Al publicar esta configuración mediante Git en la rama `main`, Pages aplica el binding al siguiente despliegue de producción. Wrangler trata el archivo como fuente de verdad para la configuración del proyecto. No configures el mismo binding por separado en el dashboard. Hasta que el despliegue de Pages termine, `POST /api/sala` devuelve un error `503` explícito; el modo individual sigue disponible.

Verifica el despliegue creando una sala y abriendo el enlace de invitación en otro navegador. Comprueba que ambas personas aparezcan, que sus notas no se mezclen y que los porcentajes se actualicen tras una acusación.

## Estado actual

- El proyecto `estacion-aurelia` está publicado en [estacion-aurelia.pages.dev](https://estacion-aurelia.pages.dev), desde `main`, con directorio de salida `.` y sin comando de compilación.
- El `POST /api/interrogar` con `{"accion":"estado"}` respondió HTTP 200.
- `GEMINI_API_KEY` está guardada como secret de Production. Tras priorizar `gemini-3.5-flash-lite` y retirar el fallback que agotaba el tiempo, una prueba real de interrogatorio respondió HTTP 200 en producción (commit `f305ccf`). `gemini-3.8-flash` había respondido HTTP 429; revisa la cuota del proyecto Gemini si Flash-Lite deja de responder. Los logs de Cloudflare distinguen estado HTTP y timeout por modelo. No compartas la clave por chat ni la guardes en el repositorio.
- El Worker `aurelia-rooms` está desplegado y el binding `ROOMS` de Production está activo. Se verificó `POST /api/interrogar` con HTTP 200 y que `POST /api/sala` alcanza el Durable Object (una sala inexistente responde HTTP 404, sin crear una partida).

## Variables y secretos

En **Settings > Variables and Secrets**, configura:

- `GEMINI_API_KEY`: obligatoria; guárdala como secret para Production y, si usas previews, también para Preview. No la pongas en el código ni en el navegador.
- `GEMINI_MODEL`: opcional; modelo principal. La función conserva modelos alternativos. No hace falta guardarla como secret.

## Cuotas

El uso de Durable Objects se factura aparte de Gemini. Según la [tarifa oficial de Durable Objects](https://developers.cloudflare.com/durable-objects/platform/pricing/), el plan Workers Free incluye 100.000 solicitudes de Durable Object al día, 13.000 GB-s/día y límites de almacenamiento SQLite; si se supera un límite gratuito, las operaciones de ese tipo fallan. Cuatro fiscales consultando una sala cada 10 segundos todo el día generarían aproximadamente 34.560 consultas de sala, sin contar acciones adicionales ni otras salas. La sala comparte 15 preguntas diarias a Gemini, por lo que su límite del juego no aumenta a 60 al añadir cuatro fiscales. En Workers Paid se aplican los límites y cargos publicados por Cloudflare; el almacenamiento SQLite puede generar cargos por lectura, escritura y datos almacenados.

Revisa los [límites](https://developers.cloudflare.com/durable-objects/platform/limits/) y configura un [límite de gasto](https://developers.cloudflare.com/durable-objects/platform/spend-management/) antes de invitar a muchas personas. Las salas eliminan sus notas y conversaciones tras 14 días sin actividad, pero el uso activo puede seguir consumiendo cuota. Las llamadas a `/api/interrogar` también consumen cuota de Workers; los archivos estáticos no consumen solicitudes de Worker. La cuota y facturación de Gemini son independientes.

## Comprobación tras publicar

- Abre el nuevo sitio HTTPS y verifica que carguen HTML, estilos, imágenes y service worker.
- Envía `POST /api/interrogar` con `{"accion":"estado"}` y confirma que devuelve el día y los peritajes.
- Comprueba el interrogatorio con un personaje. Si falla, revisa los logs de la Pages Function y el secret `GEMINI_API_KEY`.
