# Reglas y datos del juego

## Calendario y preguntas

El caso inicia el 29 de noviembre de 2026. La fecha, los siete días y las 15 preguntas diarias están configurados en `../functions/api/interrogar.js`. El día del juego se calcula con la fecha de Colombia (UTC-5). Antes de la fecha de inicio, el juego no libera peritajes ni permite interrogar o acusar.

Los 14 peritajes se liberan de dos en dos durante siete días. El modo de prueba forzado debe permanecer en `0` en producción.

## Cupones

La pestaña «Cupones» ofrece tres retos voluntarios. Cada uno adelanta un peritaje específico: el cierre incompleto de la puerta, el inventario de la cámara macro o los mensajes a Helix Cryo. Si el calendario ya liberó ese peritaje, el cupón deja de ser necesario.

La prueba se comparte por el canal privado que la pareja elija; la aplicación no recibe ni guarda fotos, audios o videos. El canje funciona por confianza. En modo individual queda en el almacenamiento local; en una sala se guarda en el espacio privado del fiscal.

## Partidas competitivas

Puedes crear una sala e invitar a otras personas por enlace o código. Cada fiscal escribe su nombre y conserva sus propias conversaciones, notas, cupones e intentos. Hay un máximo de cuatro fiscales por sala y las preguntas a Gemini se comparten: la sala tiene 15 al día en total. La competencia muestra el mejor porcentaje de aciertos entre los siete campos de la acusación, sin revelar cuáles son correctos; la barra no retrocede ante un intento menos acertado. La primera persona en completar los siete campos se anuncia como ganadora, pero los demás pueden seguir jugando. Cada fiscal conserva cinco intentos. El modo individual sigue disponible con 15 preguntas diarias.

Al conversar, selecciona una parte de la respuesta del sospechoso y pulsa «Guardar selección» para añadirla a tu libreta; si no seleccionas texto, se guarda la respuesta completa. En una sala, chats y notas se conservan en privado durante la partida y se borran tras 14 días sin actividad.
