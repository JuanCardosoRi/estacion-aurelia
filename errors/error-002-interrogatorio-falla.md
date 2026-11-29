# Error 002 — Interrogatorio falla

- Si la respuesta indica que falta `GEMINI_API_KEY`, configúrala como secret de Production en **Settings > Variables and Secrets** y vuelve a desplegar.
- Si Gemini rechaza la solicitud, verifica que la clave sea válida, que tenga cuota y que `GEMINI_MODEL` (si está configurado) esté disponible. La función intenta los modelos alternativos definidos en `functions/api/interrogar.js`.
- Si aparece un error de conexión, revisa la conectividad y la disponibilidad de Cloudflare y Gemini. La pregunta se conserva para poder reintentar.
