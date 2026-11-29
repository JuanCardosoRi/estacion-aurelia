# Error 006 — Preguntas no se renuevan

El límite de preguntas se reinicia según el día de Colombia (UTC-5). Comprueba la fecha y la función `diaActual()` en `functions/api/interrogar.js`, y que el valor local `usadas.dia` corresponda al día actual. El modo de prueba (`forzado`) debe permanecer en `0`.
