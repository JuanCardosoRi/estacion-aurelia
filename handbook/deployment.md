# Publicación en Cloudflare Pages

## Conectar el repositorio

1. En Cloudflare, abre **Workers & Pages > Create application > Pages > Connect to Git** y autoriza el repositorio de GitHub.
2. Selecciona `JuanCardosoRi/estacion-aurelia` y usa `main` como rama de producción.
3. Deja vacío el comando de compilación y configura `.` como directorio de salida. La carpeta `functions/` debe permanecer en la raíz.
4. Cloudflare Pages detecta `functions/api/interrogar.js` y crea la ruta `POST /api/interrogar`.
5. Configura los secrets antes de usar el interrogatorio. Los pushes a `main` publican producción; otras ramas crean previews.

Pages Functions requiere integración con Git o Wrangler; la carga directa de archivos no las publica. El nombre del proyecto produce una URL `*.pages.dev`. Esa URL es un origen distinto de `estacion-aurelia.netlify.app`, por lo que `localStorage` no se comparte automáticamente. Para conservar el mismo dominio se necesitaría un dominio propio bajo control del usuario.

## Estado actual

- El proyecto `estacion-aurelia` está publicado en [estacion-aurelia.pages.dev](https://estacion-aurelia.pages.dev), desde `main`, con directorio de salida `.` y sin comando de compilación.
- El `POST /api/interrogar` con `{"accion":"estado"}` respondió HTTP 200.
- `GEMINI_API_KEY` está guardada como secret de Production. Tras priorizar `gemini-3.5-flash-lite` y retirar el fallback que agotaba el tiempo, una prueba real de interrogatorio respondió HTTP 200 en producción (commit `f305ccf`). `gemini-3.8-flash` había respondido HTTP 429; revisa la cuota del proyecto Gemini si Flash-Lite deja de responder. Los logs de Cloudflare distinguen estado HTTP y timeout por modelo. No compartas la clave por chat ni la guardes en el repositorio.

## Variables y secretos

En **Settings > Variables and Secrets**, configura:

- `GEMINI_API_KEY`: obligatoria; guárdala como secret para Production y, si usas previews, también para Preview. No la pongas en el código ni en el navegador.
- `GEMINI_MODEL`: opcional; modelo principal. La función conserva modelos alternativos. No hace falta guardarla como secret.

## Cuotas

El plan gratuito tiene cuotas, no créditos prepagados. Consulta los límites vigentes de [Workers](https://developers.cloudflare.com/workers/platform/pricing/) y [Pages](https://developers.cloudflare.com/pages/platform/limits/). Las llamadas dinámicas a `/api/interrogar` consumen cuota de Workers; los archivos estáticos no consumen solicitudes de Worker. La cuota y facturación de Gemini son independientes.

## Comprobación tras publicar

- Abre el nuevo sitio HTTPS y verifica que carguen HTML, estilos, imágenes y service worker.
- Envía `POST /api/interrogar` con `{"accion":"estado"}` y confirma que devuelve el día y los peritajes.
- Comprueba el interrogatorio con un personaje. Si falla, revisa los logs de la Pages Function y el secret `GEMINI_API_KEY`.
