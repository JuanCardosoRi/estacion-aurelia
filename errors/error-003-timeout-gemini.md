# Error 003 — Timeout de Gemini (HTTP 502/503)

Cada intento con Gemini tiene un límite de 7 segundos. Si todos los modelos fallan o se demoran, la Pages Function responde `503`; el juego devuelve la pregunta al campo y no la descuenta.

Revisa los logs de `functions/api/interrogar.js`, confirma la validez y cuota de `GEMINI_API_KEY`, y vuelve a intentar. Si continúa apareciendo `502`, verifica que Cloudflare Pages esté sirviendo el commit esperado y revisa los logs de la función.
