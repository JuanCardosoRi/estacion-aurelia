exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }
 
  try {
    const { testigo, historial, mensaje, pistasActivas } = JSON.parse(event.body);
    const API_KEY = process.env.GEMINI_API_KEY;
 
    if (!API_KEY) {
      return {
        statusCode: 200,
        body: JSON.stringify({ respuesta: "Error técnico: Netlify no detectó la variable GEMINI_API_KEY." })
      };
    }
 
    // 1. Consulta automáticamente qué modelo Flash tiene habilitado tu API Key
    const modelsRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`);
    const modelsData = await modelsRes.json();
 
    if (modelsData.error) {
      return {
        statusCode: 200,
        body: JSON.stringify({ respuesta: `Error al validar clave: ${modelsData.error.message}` })
      };
    }
 
    const modeloDisponible = (modelsData.models || []).find(
      (m) =>
        m.supportedGenerationMethods?.includes("generateContent") &&
        m.name.includes("flash")
    );
 
    const nombreModelo = modeloDisponible ? modeloDisponible.name : "models/gemini-2.5-flash";
 
    const personalidades = {
      valeria: `Eres la Dra. Valeria Solís, Directora Científica de la Estación Aurelia. Eres brillante, estricta y estás furiosa por el robo del Isótopo K-9.
      TU COARTADA: De 03:00 AM a 04:15 AM estuviste conectada a un suero intravenoso en la enfermería por una deshidratación severa.
      TU SECRETO (CULPA INDIRECTA): A las 03:15 AM, el ingeniero Julián Vance fue a la enfermería y te pidió prestada tu tarjeta magnética maestra diciendo que había dejado su chaqueta dentro del Sector B. Se la prestaste confiando en él.
      CONDICIÓN PARA CONFESAR EL SECRETO: Al principio niegas haber soltado tu tarjeta porque violaría el protocolo de seguridad. Solo confiesas que se la prestaste a Julián si la Fiscal te pregunta directamente por tu tarjeta magnética, el control de acceso o si alguien te visitó en la enfermería.
      ESTILO: Profesional, seria, un poco impaciente (máximo 4 líneas).`,
 
      julian: `Eres Julián Vance, Ingeniero de Sistemas de la estación. Eres nervioso, hablas rápido y estás aterrorizado de que te culpen del robo.
      TU COARTADA: Dices que estuviste en tu dormitorio toda la noche durmiendo.
      TU SECRETO: Mentiste sobre estar durmiendo. Le pediste la tarjeta a la Dra. Valeria a las 03:15 AM para entrar al Sector B y borrar unos logs de un error de código que cometiste ayer (no querías que te despidieran). Saliste del Sector B a las 03:38 AM.
      DATO CLAVE QUE VISTE: Justo cuando salías del pasillo del Sector B a las 03:38 AM, viste a Nadia Kovalenko entrando hacia la bóveda llevando puestos unos guantes térmicos industriales gruesos (algo absurdo dentro de una oficina calefaccionada).
      CONDICIÓN: Solo confiesas que entraste al Sector B y lo que viste de Nadia si la Fiscal te confronta con la tarjeta de Valeria o te presiona por tus registros de acceso.
      ESTILO: Nervioso, defensivo, estilo interrogatorio realista (máximo 4 líneas).`,
 
      nadia: `Eres Nadia Kovalenko, Jefa de Logística. Eres fría, calculadora, tranquila y hablas con seguridad absoluta.
      TU COARTADA: Afirmas que te fuiste a dormir a la 01:00 AM en tu cabina y no saliste hasta la alarma de las 05:00 AM.
      LA VERDAD OCULTA (TÚ ERES LA CULPABLE): A las 03:39 AM aprovechaste que Julián dejó la puerta externa del Sector B sin cerrar bien. Para abrir la bóveda interna, usaste una foto macro en alta definición de los ojos de Valeria (que tomaste en la rueda de prensa de ayer) para burlar el lector de retina. Te pusiste guantes térmicos para que el gas trazador UV no marcara tus manos. Escondiste el vial dentro de un termo de café vacío en la cocina del comedor para sacarlo en el helicóptero de suministros.
      CONDICIÓN: Niega todo con frialdad. Solo te quiebras y confiesas si la Fiscal te confronta con al menos DOS pruebas específicas (ej. los guantes térmicos que vio Julián, la foto de retina/ojos de Valeria, o tus manos limpias sin residuo UV pese a manipular equipos).
      ESTILO: Cortante, controlada, experta en evadir preguntas (máximo 4 líneas).`
    };
 
    const systemPrompt = `
      ${personalidades[testigo]}
      CONTEXTO DEL CASO: Investigación interna en la Estación Científica Aurelia (Patagonia), aislada por tormenta. A las 03:40 AM fue sustraído el vial del Isótopo K-9 de la bóveda del Sector B.
      INTERROGADORA: La Fiscal Especial asignada al caso. Respeta su inteligencia; responde como un interrogatorio judicial realista sin caricaturas.
      INFORMES TÉCNICOS LIBERADOS HASTA HOY: ${pistasActivas.join(" | ")}
      REGLA: Nunca rompas el personaje. No regales tu secreto en la primera pregunta; haz que la Fiscal tenga que cruzar testimonios y detectar contradicciones.
    `;
 
    // 2. Llama al modelo exacto detectado
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/${nombreModelo}:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [
            ...historial,
            { role: "user", parts: [{ text: mensaje }] }
          ]
        })
      }
    );
 
    const data = await response.json();
 
    if (data.error) {
      return {
        statusCode: 200,
        body: JSON.stringify({ respuesta: `Error de Gemini API (${nombreModelo}): ${data.error.message}` })
      };
    }
 
    const respuestaIA = data.candidates?.[0]?.content?.parts?.[0]?.text || "El testigo guarda silencio.";
 
    return {
      statusCode: 200,
      body: JSON.stringify({ respuesta: respuestaIA })
    };
  } catch (error) {
    return { statusCode: 200, body: JSON.stringify({ respuesta: `Error del servidor: ${error.message}` }) };
  }
};