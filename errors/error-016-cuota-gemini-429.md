# Error 016 — Cuota o límite de Gemini (HTTP 429)

La API de Gemini responde HTTP `429` cuando la cuota o el límite de solicitudes del proyecto se agotó o no está disponible para ese modelo. La Pages Function puede probar otro modelo, pero si también falla devuelve `503` y conserva la pregunta.

Revisa el uso, la cuota y la disponibilidad del modelo en Google AI Studio o en el proyecto de Google Cloud asociado a la API key. Espera al restablecimiento del límite o habilita la cuota necesaria y vuelve a probar. No compartas la API key por chat. Consulta también [error-003-timeout-gemini.md](./error-003-timeout-gemini.md) si un modelo agota su tiempo de espera.
