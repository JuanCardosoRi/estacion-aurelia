# Registro de versiones y mejoras

## [Sin publicar]

### Correcciones

- Se limitó el tiempo de espera de cada modelo de Gemini para evitar que una consulta lenta agote el límite de ejecución de Netlify y produzca un HTTP 502. Si todos los modelos fallan, la función responde con un error 503 explícito y el juego conserva la pregunta para reintentar.
- Se documentó el diagnóstico y la recuperación de los errores HTTP 502 y `Sandbox.Timedout` al interrogar.

### Mejoras

- Se separaron la estructura HTML, los estilos y la lógica del navegador en archivos independientes.
- Se retiraron los comentarios del código; las explicaciones de mantenimiento se trasladaron al handbook y a las guías.
- Se añadieron documentos para tareas futuras, solución de errores y seguimiento de cambios.
- Se trasladaron los estilos en línea a clases CSS.
- Se mejoró el diseño para teléfonos: paneles y formularios ajustados, campos cómodos para pantallas táctiles, controles de acusación en una columna y diálogo adaptable.
- Se implementó el cambio funcional entre las pestañas de peritajes y libreta.
- Se desactivó el día de prueba forzado y el cómputo del día quedó vinculado a la fecha de Colombia.
- Se distribuyeron los 14 peritajes originales de forma equilibrada: dos por día durante los siete días del caso.
- Se añadió instalación como aplicación web con iconos propios, botón de instalación y caché de la interfaz para uso sin conexión.
- Se añadió la pestaña de cupones con tres retos voluntarios que adelantan peritajes y un apartado de dinámica consultable durante el juego.
- Se renombró la aplicación «Encontrándonos» y se simplificó su icono a una lupa con un corazón.
- Se añadió una guía de instalación para iPhone, donde iOS no presenta el aviso automático disponible en Android.
- Se confirmó el 29 de noviembre de 2026 como inicio del caso y día 1 según la fecha de Colombia.
