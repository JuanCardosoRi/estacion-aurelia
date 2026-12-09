# Reglas y datos del juego

## Tramas

El panel «Casos» muestra las tramas disponibles y su estado. «Noche en la ciudad» se desbloquea al resolver «El robo en la Estación Aurelia»; el progreso, los intentos y las notas se guardan por separado para cada trama. Cada historia tiene cinco sospechosos, siete campos de acusación y una paleta visual propia. Al abrir cada caso, el apartado «Historia del caso» presenta el contexto inicial sin revelar la solución.

La segunda trama es un asesinato ficticio durante una noche lluviosa en el club Eclipse. Nicolás Rivas aparece muerto en la terraza. Entre los cinco sospechosos están Lucía Herrera, su novia, y Bruno Acosta, su mejor amigo. Sus peritajes se liberan de dos en dos durante los siete días de cada partida.

## Calendario y preguntas

Cada partida comienza en el día 1 en la fecha de Colombia (UTC-5) en que se inicia. El día avanza a medianoche y el calendario dura siete días; en las salas, todas las personas comparten la fecha de creación de la sala. Se liberan dos peritajes por día y hay 15 preguntas disponibles al día. Las fechas fijas de `../functions/api/interrogar.js` solo sirven como valor predeterminado para llamadas que no envían una fecha de partida.

Los 14 peritajes se liberan de dos en dos durante siete días. El modo de prueba forzado debe permanecer en `0` en producción.

## Interrogatorios y confesiones

El culpable no puede admitir el crimen ni revelar su método antes del día 4, aunque reciba presión o preguntas repetidas. Desde el día 4, solo puede quebrarse ante una confrontación directa con al menos dos pruebas distintas presentadas durante el interrogatorio; repetir una prueba no cuenta de nuevo. Si todavía no hay pruebas suficientes, mantiene su coartada hasta el día 7. El historial de preguntas y respuestas muestra a quién se interrogó, en qué día y qué contestó.

## Cupones

La pestaña «Cupones» ofrece tres retos voluntarios. Cada uno adelanta un peritaje específico: el cierre incompleto de la puerta, el inventario de la cámara macro o los mensajes a Helix Cryo. Si el calendario ya liberó ese peritaje, el cupón deja de ser necesario.

La prueba se comparte por el canal privado que la pareja elija; la aplicación no recibe ni guarda fotos, audios o videos. El canje funciona por confianza. En modo individual queda en el almacenamiento local; en una sala se guarda en el espacio privado del fiscal.

## Partidas competitivas

La pantalla principal muestra las tramas en una fila horizontal; cada caso tiene su propia sección de juego y sus controles de sala. Una sala queda vinculada al caso que se eligió al crearla, y su invitación incluye tanto el código como el caso. El avance y el acceso a la siguiente trama se mantienen independientes.

Puedes crear una sala e invitar a otras personas por enlace o código. Cada fiscal escribe su nombre y conserva sus propias conversaciones, notas, cupones e intentos. Hay un máximo de cuatro fiscales por sala y las preguntas a Gemini se comparten: la sala tiene 15 al día en total. La competencia muestra el mejor porcentaje de aciertos entre los siete campos de la acusación, sin revelar cuáles son correctos; la barra no retrocede ante un intento menos acertado. La primera persona en completar los siete campos se anuncia como ganadora, pero los demás pueden seguir jugando. Cada fiscal conserva cinco intentos. El modo individual sigue disponible con 15 preguntas diarias.

Al conversar, selecciona una parte de la respuesta del sospechoso y pulsa «Guardar selección» para añadirla a tu libreta; si no seleccionas texto, se guarda la respuesta completa. En una sala, chats y notas se conservan en privado durante la partida y se borran tras 14 días sin actividad.
