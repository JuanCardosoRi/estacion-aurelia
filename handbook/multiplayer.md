# Modo multijugador

## Entrar a una partida

Al abrir el juego puedes crear una sala o unirte con un código de ocho caracteres. El botón «Copiar invitación» comparte un enlace que ya incluye ese código. Cada sala admite un máximo de cuatro fiscales, cada uno con su nombre.

El modo individual sigue disponible y conserva sus datos en el navegador. Las partidas multijugador necesitan conexión y el binding `ROOMS` configurado en Cloudflare Pages.

## Privacidad y progreso

- Cada fiscal tiene un token privado y un espacio separado para sus interrogatorios, notas, cupones e intentos.
- El código de invitación permite ocupar un puesto libre, pero no leer la libreta ni la conversación de otra persona.
- El calendario de siete días de la sala comienza al crearla y se calcula con la fecha de Colombia (UTC-5); todas las personas comparten ese mismo día de partida.
- La sala comparte un máximo de 15 preguntas a Gemini por día, entre todos los fiscales. El contador visible se actualiza al consultar la sala y después de cada pregunta.
- Las preguntas y el historial de interrogatorio se envían a Gemini para generar las respuestas, como en el modo individual. El resumen visible del historial se guarda con el chat privado del fiscal. La libreta no se envía al modelo.
- La sala comparte únicamente nombre, mejor porcentaje de progreso y estado de resolución. El porcentaje es `aciertos / 7`, redondeado al entero más cercano; no revela qué respuestas son correctas y la barra no retrocede si un intento posterior obtiene menos aciertos.
- La barra se actualiza al enviar una acusación y el grupo se sincroniza cada 10 segundos.
- El primer fiscal que acierta los siete campos se anuncia como ganador. Los demás pueden continuar.
- Cada fiscal conserva cinco intentos de acusación.
- Las notas y los interrogatorios se almacenan en el Durable Object de la sala. Se eliminan automáticamente después de 14 días sin actividad.

## Notas durante el interrogatorio

En cada respuesta del sospechoso, selecciona un fragmento y pulsa «Guardar selección». Si no seleccionas texto, se guarda la respuesta completa. La nota incluye el nombre del sospechoso y aparece en «Mi libreta».

## Avatares

La lista identifica visualmente a cada sospechoso con un avatar según su género y su ocupación. Los nombres y los roles continúan visibles para lectores de pantalla.
