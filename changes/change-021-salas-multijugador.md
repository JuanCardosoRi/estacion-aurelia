# Cambio 021 — Añadir salas multijugador privadas

**Tipo:** Interfaz, backend y despliegue

Se añadieron salas Cloudflare Durable Objects para hasta cuatro fiscales, con enlace/código de invitación, progreso porcentual compartido, ganador anunciado sin detener a los demás y chats/notas privados por jugador. Las 15 preguntas diarias de Gemini se comparten entre todos los fiscales de la sala. La interfaz conserva el modo individual, agrega avatares por sospechoso y permite guardar en la libreta una selección o respuesta completa durante el interrogatorio. Las salas y los datos privados se eliminan después de 14 días sin actividad.

Para activar las salas en producción, despliega `workers/rooms/wrangler.jsonc`, enlaza el binding `ROOMS` al proyecto Pages y vuelve a desplegar Pages. Consulta [el procedimiento de despliegue](../handbook/deployment.md#habilitar-salas-multijugador) y [las reglas del modo](../handbook/multiplayer.md).
