# ENCUENTRAME

Juego web de investigación en español: interroga sospechosos, contrasta peritajes y resuelve cada caso antes de que se agoten tus intentos.

**Jugar:** [estacion-aurelia.pages.dev](https://estacion-aurelia.pages.dev)

## Casos

- **El robo en la Estación Aurelia:** investiga la desaparición del vial K-9 en una estación científica aislada por una tormenta.
- **Noche en la ciudad:** resuelve el asesinato de Nicolás Rivas en el club Eclipse. Se desbloquea al resolver el caso anterior.

Cada caso ofrece historia, interrogatorios con personajes, peritajes, libreta de notas y una acusación final. La aplicación también incluye salas privadas multijugador y se puede instalar como PWA.

## Desarrollo local

Requiere Node.js y npm. Desde la raíz del proyecto:

1. Instala y ejecuta el entorno local de Cloudflare Pages:

   ```sh
   npx wrangler pages dev .
   ```

2. Para probar los interrogatorios con Gemini, configura `GEMINI_API_KEY` en un archivo local `.dev.vars`. No compartas ni subas ese archivo.
3. Las salas multijugador requieren el Worker Durable Object y el binding `ROOMS`; consulta la [guía de publicación](./handbook/deployment.md).

No hay un paso de compilación. Las funciones del juego (`/api/interrogar` y `/api/sala`) requieren el entorno de Cloudflare Pages; abrir `index.html` directamente como archivo no las habilita.

## Publicación

El proyecto está preparado para Cloudflare Pages: directorio de salida `.` y sin comando de compilación. Para conectar GitHub, configurar secretos y desplegar las salas, sigue la [guía de publicación en Cloudflare Pages](./handbook/deployment.md).

## Tecnologías

- HTML, CSS y JavaScript
- Cloudflare Pages Functions
- Cloudflare Workers y Durable Objects para salas
- Gemini para los interrogatorios
- PWA y service worker para instalación y recursos estáticos sin conexión

## Documentación

- [Handbook del proyecto](./handbook/README.md)
- [Arquitectura y API](./handbook/architecture.md)
- [Reglas del juego](./handbook/gameplay.md)
- [Registro de cambios](./changes/README.md)
- [Guías de errores](./errors/README.md)
