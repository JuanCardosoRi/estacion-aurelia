# Interfaz, instalación y pruebas visuales

## Instalación

El botón «Instalar juego» aparece cuando el navegador admite instalación directa. En Android y escritorio también puede instalarse desde el menú del navegador. En iPhone o iPad, «Añadir a inicio» muestra los pasos para usar Safari > Compartir > «Añadir a pantalla de inicio». La instalación requiere HTTPS.

El manifiesto usa los iconos de `../assets/icons/`. El service worker actualiza la interfaz desde la red y conserva recursos estáticos para volver a abrirla sin conexión. Al cambiar al nuevo dominio `pages.dev`, es necesario instalar la aplicación desde ese nuevo sitio.

## Salas y notas rápidas

Al iniciar aparece el selector de modo: crear una sala, entrar con código/enlace o jugar individualmente. En una sala, la tarjeta de fiscales muestra las barras y porcentajes; el anuncio del ganador no bloquea la investigación de los demás. El botón «Copiar invitación» comparte el código de esa sala. Las respuestas de los sospechosos incluyen «Guardar selección» para guardar texto seleccionado o, si no hay selección, la respuesta completa.

En cada caso, el apartado «Historia del caso» aparece debajo de los controles y antes de los sospechosos; su texto cambia al seleccionar otra trama.

Los avatares de la lista usan iconos de mujer u hombre según el personaje. Comprueba también el diálogo de inicio y la tarjeta de progreso a 320, 390, 768 y 1440 px, además de los anchos indicados arriba.

## Diseño adaptable

`../assets/css/styles.css` organiza la vista en una columna por debajo de 1000 px y aplica ajustes de teléfono hasta 640 px. En pantallas pequeñas, la lista de sospechosos se desplaza horizontalmente y los paneles, campos, pestañas, acusación y diálogos se adaptan al ancho disponible. Las pestañas se controlan desde `tab()` en `../assets/js/app.js`.

Al revisar cambios visuales, comprobar los anchos de 320, 360, 375, 390, 640, 768, 1000 y 1440 px; no debe haber desplazamiento horizontal de la página. Probar también diálogos, pestañas y el formulario con el teclado virtual abierto. Estas medidas son una guía de regresión, no certifican compatibilidad con todos los dispositivos físicos.
