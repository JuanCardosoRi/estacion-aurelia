# Cambio 023 — Añadir una alternativa Gemini en Continue

**Tipo:** Configuración local y documentación

Se añadió `gemini-3.8-flash` como alternativa conversacional en la configuración local de Continue, reutilizando la referencia existente al secreto de Gemini. No se modificó ni se expuso ninguna clave. Si Gemini responde con HTTP 503 por alta demanda, se puede seleccionar este modelo en Continue; la alternativa no garantiza disponibilidad del proveedor. La generación de imágenes sigue dependiendo de la herramienta MCP configurada por separado.
