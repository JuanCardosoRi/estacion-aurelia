# Interfaz, instalación y pruebas visuales

## Instalación

El botón «Instalar juego» aparece cuando el navegador admite instalación directa. En Android y escritorio también puede instalarse desde el menú del navegador. En iPhone o iPad, «Añadir a inicio» muestra los pasos para usar Safari > Compartir > «Añadir a pantalla de inicio». La instalación requiere HTTPS.

El manifiesto usa los iconos de `../assets/icons/`. El service worker actualiza la interfaz desde la red y conserva recursos estáticos para volver a abrirla sin conexión. Al cambiar al nuevo dominio `pages.dev`, es necesario instalar la aplicación desde ese nuevo sitio.

## Salas y notas rápidas

Al iniciar aparece el selector de modo: crear una sala, entrar con código/enlace o jugar individualmente. En una sala, la tarjeta de fiscales muestra las barras y porcentajes; el anuncio del ganador no bloquea la investigación de los demás. El botón «Copiar invitación» comparte el código de esa sala. Las respuestas de los sospechosos incluyen «Guardar selección» para guardar texto seleccionado o, si no hay selección, la respuesta completa.

En cada caso, el apartado «Historia del caso» aparece debajo de los controles y antes de los sospechosos; su texto cambia al seleccionar otra trama.

## Rediseño visual de referencia

La vista principal adopta una estética de ciencia ficción invernal: cabecera ilustrada, tarjetas de casos con estados visibles y borde holográfico neón, paneles translúcidos, controles táctiles y una miniatura para la historia activa. La tarjeta seleccionada resalta con más brillo; la trama nocturna usa tonos violetas. La disposición sigue la referencia móvil en pantallas estrechas y reordena los mismos controles en columnas en escritorio; no se reemplazan las acciones del juego por una captura estática.

El panel principal conserva la información de sala, día, preguntas y conexión, pero ya no tiene una caja ni marco exterior: los controles quedan sobre el fondo en su posición habitual. Los botones de acción mantienen el borde LED y un relleno translúcido, ligeramente más opaco para mejorar la lectura del texto blanco sin ocultar el fondo.

En teléfonos, el fondo usa la imagen vertical de Aurelia en una capa fija del tamaño de la pantalla, no escalada a la altura de toda la página; así permanece nítida durante el desplazamiento y evita costuras por repetición. Los paneles y controles móviles usan superficies más compactas y translúcidas.

Las ilustraciones SVG de `../assets/images/` para las tarjetas e historias son arte vectorial provisional, creado para aproximarse a la referencia. El fondo principal de Aurelia usa la imagen JPEG entregada por el usuario; Noche en la ciudad conserva su ilustración propia. Revisar la interfaz en los anchos indicados abajo y comprobar que el fondo no provoque desplazamiento horizontal.

Los avatares de la lista usan iconos de mujer u hombre según el personaje. Comprueba también el diálogo de inicio y la tarjeta de progreso a 320, 390, 768 y 1440 px, además de los anchos indicados arriba.

## Diseño adaptable

`../assets/css/visual-redesign.css` adapta la nueva composición sobre los estilos base de `../assets/css/styles.css`: tres columnas en escritorio, dos entre 641 y 1000 px y una columna hasta 640 px. En teléfonos, el selector de casos y la lista de sospechosos se desplazan horizontalmente; los paneles, campos, pestañas, acusación y diálogos se adaptan al ancho disponible. Las pestañas se controlan desde `tab()` en `../assets/js/app.js`.

Al revisar cambios visuales, comprobar los anchos de 320, 360, 375, 390, 640, 768, 1000 y 1440 px; no debe haber desplazamiento horizontal de la página. Probar también diálogos, pestañas y el formulario con el teclado virtual abierto. Estas medidas son una guía de regresión, no certifican compatibilidad con todos los dispositivos físicos.
