# Estructura y API

## Archivos principales

- `../index.html`: estructura de la interfaz y puntos de entrada.
- `../assets/css/styles.css`: estilos y diseño adaptable.
- `../assets/js/app.js`: interacción, estado local, interrogatorios y acusación.
- `../manifest.webmanifest` y `../service-worker.js`: instalación, icono y recursos estáticos sin conexión.
- `../assets/icons/`: iconos del juego.
- `../functions/api/interrogar.js`: Cloudflare Pages Function para el estado, los peritajes, los cupones, la acusación y Gemini.
- `../errors/`: fichas numeradas de incidencias.
- `../changes/`: fichas numeradas de cambios.

## Comunicación con el backend

La interfaz envía `POST /api/interrogar`. Cloudflare Pages mapea `functions/api/interrogar.js` a esa ruta. Las acciones `estado`, `canjear`, `acusar` e `interrogar` se procesan desde la misma función.

El service worker conserva únicamente la interfaz y los iconos para abrir el juego sin conexión. No intercepta ni almacena las solicitudes a `/api/`; interrogar y acusar requieren conexión.

## Datos del navegador

Las conversaciones, notas, intentos, cupones y resultado se guardan en `localStorage` bajo la clave `aurelia_v2`. No se sincronizan entre dispositivos. Los datos quedan asociados al origen del sitio: al pasar de `estacion-aurelia.netlify.app` a un dominio `pages.dev`, no se transfieren automáticamente al nuevo origen.
