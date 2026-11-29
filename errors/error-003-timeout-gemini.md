# Error 003 — Timeout de Gemini (HTTP 502/503)

Cada intento con Gemini tiene un límite de 12 segundos. Si los dos modelos se demoran más, la Pages Function responde `503`; el juego devuelve la pregunta al campo y no la descuenta. La espera máxima de ambos intentos es de 24 segundos.

Revisa los logs de `functions/api/interrogar.js`: cada modelo registra su estado HTTP o si agotó el tiempo de espera. Si aparece HTTP `429`, consulta [error-016-cuota-gemini-429.md](./error-016-cuota-gemini-429.md). Confirma que `GEMINI_API_KEY` esté guardada como secret del entorno Production. Después de cambiar el secret o el límite, vuelve a desplegar. Si continúa apareciendo `502` o `503`, verifica que Cloudflare Pages esté sirviendo el commit esperado.
