# Reglas y datos del juego

## Calendario y preguntas

El caso inicia el 29 de noviembre de 2026. La fecha, los siete días y las 15 preguntas diarias están configurados en `../functions/api/interrogar.js`. El día del juego se calcula con la fecha de Colombia (UTC-5). Antes de la fecha de inicio, el juego no libera peritajes ni permite interrogar o acusar.

Los 14 peritajes se liberan de dos en dos durante siete días. El modo de prueba forzado debe permanecer en `0` en producción.

## Cupones

La pestaña «Cupones» ofrece tres retos voluntarios. Cada uno adelanta un peritaje específico: el cierre incompleto de la puerta, el inventario de la cámara macro o los mensajes a Helix Cryo. Si el calendario ya liberó ese peritaje, el cupón deja de ser necesario.

La prueba se comparte por el canal privado que la pareja elija; la aplicación no recibe ni guarda fotos, audios o videos. El canje funciona por confianza y solo queda registrado en el almacenamiento local de ese navegador.
