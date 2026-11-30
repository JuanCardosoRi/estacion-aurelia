# Estructura y API

## Archivos principales

- `../index.html`: estructura de la interfaz y puntos de entrada.
- `../assets/css/styles.css`: estilos y diseño adaptable.
- `../assets/js/app.js`: interacción, estado local, interrogatorios y acusación.
- `../manifest.webmanifest` y `../service-worker.js`: instalación, icono y recursos estáticos sin conexión.
- `../assets/icons/`: iconos del juego.
- `../functions/api/interrogar.js`: Cloudflare Pages Function para el estado, los peritajes, los cupones, la acusación y Gemini.
- `../functions/api/sala.js`: Pages Function que valida las acciones de sala y las envía al binding `ROOMS`.
- `../workers/rooms/src/index.mjs`: Worker independiente y Durable Object SQLite; un objeto por sala.
- `../errors/`: fichas numeradas de incidencias.
- `../changes/`: fichas numeradas de cambios.

## Comunicación con el backend

La interfaz envía `POST /api/interrogar`. Cloudflare Pages mapea `functions/api/interrogar.js` a esa ruta. Las acciones `estado`, `canjear`, `acusar` e `interrogar` se procesan desde la misma función.

El modo competitivo usa `POST /api/sala`. Pages valida el código de ocho caracteres, calcula la acusación en el servidor y reenvía la solicitud mediante el binding `ROOMS`. El Durable Object limita la sala a cuatro fiscales, autentica a cada uno con un token aleatorio, guarda por separado su estado privado y publica solamente nombres, porcentajes, ganador y contador compartido de preguntas. Las solicitudes a Gemini reservan una pregunta en la sala; si Gemini falla, la reserva se libera. La interfaz consulta el resumen cada 10 segundos. El Worker no publica una ruta `workers.dev`; se accede desde Pages mediante el binding.

El service worker conserva únicamente la interfaz y los iconos para abrir el juego sin conexión. No intercepta ni almacena las solicitudes a `/api/`; interrogar y acusar requieren conexión.

## Datos del navegador

En modo individual, las conversaciones, notas, intentos, cupones y resultado se guardan en `localStorage` bajo la clave `aurelia_v2`; no se sincronizan entre dispositivos. En una sala, cada fiscal obtiene un token guardado en el navegador y sus datos privados quedan en una clave individual del Durable Object. El código de sala no autoriza a leer esos datos. Los objetos y sus datos se limpian tras 14 días sin actividad. Los datos del sitio siguen asociados a su origen y no se transfieren automáticamente al cambiar de dominio.
