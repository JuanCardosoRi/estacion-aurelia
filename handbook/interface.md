# Interfaz, instalación y pruebas visuales

## Instalación

El botón «Instalar juego» aparece cuando el navegador admite instalación directa. En Android y escritorio también puede instalarse desde el menú del navegador. En iPhone o iPad, «Añadir a inicio» muestra los pasos para usar Safari > Compartir > «Añadir a pantalla de inicio». La instalación requiere HTTPS.

El manifiesto usa los iconos de `../assets/icons/`. El service worker actualiza la interfaz desde la red y conserva recursos estáticos para volver a abrirla sin conexión. Al cambiar al nuevo dominio `pages.dev`, es necesario instalar la aplicación desde ese nuevo sitio.

## Diseño adaptable

`../assets/css/styles.css` organiza la vista en una columna por debajo de 1000 px y aplica ajustes de teléfono hasta 640 px. En pantallas pequeñas, la lista de sospechosos se desplaza horizontalmente y los paneles, campos, pestañas, acusación y diálogos se adaptan al ancho disponible. Las pestañas se controlan desde `tab()` en `../assets/js/app.js`.

Al revisar cambios visuales, comprobar los anchos de 320, 360, 375, 390, 640, 768, 1000 y 1440 px; no debe haber desplazamiento horizontal de la página. Probar también diálogos, pestañas y el formulario con el teclado virtual abierto. Estas medidas son una guía de regresión, no certifican compatibilidad con todos los dispositivos físicos.
