# Mejoras futuras

Lista de ideas; no implica que estén implementadas ni comprometidas para una versión específica.

## Prioridad alta

- Hacer configurable desde Cloudflare Pages el modo de prueba, que ahora requiere cambiar manualmente el valor `forzado` y restaurarlo a cero para publicar.
- Añadir pruebas para el estado del caso, la distribución equilibrada de dos peritajes diarios, el límite de preguntas y las siete respuestas de la acusación.
- Mostrar errores de conexión y de Gemini en la interfaz con una opción clara para volver a intentar.

## Prioridad media

- Reemplazar los manejadores `onclick` del HTML con eventos registrados desde `assets/js/app.js`.
- Validar y versionar los datos guardados en `localStorage` antes de restaurarlos.
- Añadir una guía de publicación y una lista de comprobación de regresión para cambios del caso.

## Prioridad baja

- Ampliar las pruebas manuales de accesibilidad con teclado y lectores de pantalla en pestañas, mensajes y formularios.
- Evaluar la carga de fuentes externas y una alternativa local para conexiones sin Internet.

## Pruebas visuales pendientes

- Validar en dispositivos físicos Android y iOS los anchos pequeños, el teclado virtual y la rotación de pantalla.
