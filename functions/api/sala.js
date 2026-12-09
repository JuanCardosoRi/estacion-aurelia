import {
  evaluarAcusacion,
  generarInterrogatorio,
  PREGUNTAS_POR_DIA,
} from "./interrogar.js";

const ALFABETO = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

function crearCodigo() {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(bytes, (byte) => ALFABETO[byte % ALFABETO.length]).join("");
}

export async function onRequest({ request, env }) {
  if (request.method !== "POST") return json({ error: "Method Not Allowed" }, 405);
  if (!env.ROOMS) return json({ error: "Falta enlazar el Durable Object ROOMS en la configuración de Cloudflare Pages." }, 503);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "La solicitud no contiene JSON válido." }, 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ error: "La solicitud no tiene el formato esperado." }, 400);
  }

  const allowedActions = new Set(["crear", "unirse", "estado", "guardar", "acusar", "reiniciar"]);
  allowedActions.add("interrogar");
  if (!allowedActions.has(body.accion)) return json({ error: "La acción de sala no es válida." }, 400);

  const caso = body.caso || "aurelia";
  if (caso !== "aurelia" && caso !== "noche-ciudad") return json({ error: "La trama seleccionada no existe." }, 400);
  if (body.accion === "crear") {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const codigo = crearCodigo();
      const response = await forward(env.ROOMS, codigo, { ...body, codigo, limite: PREGUNTAS_POR_DIA });
      if (response.status !== 409) return response;
    }
    return json({ error: "No se pudo reservar un código de sala. Inténtalo otra vez." }, 503);
  }

  const codigo = typeof body.codigo === "string" ? body.codigo.trim().toUpperCase() : "";
  if (!/^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{8}$/.test(codigo)) {
    return json({ error: "Escribe un código de sala válido de ocho caracteres." }, 400);
  }

  const payload = { ...body, codigo };
  if (body.accion === "acusar") payload.evaluacion = evaluarAcusacion(body.acusacion, caso);
  if (body.accion === "unirse") payload.limite = PREGUNTAS_POR_DIA;
  if (body.accion === "estado") {
    payload.limite = PREGUNTAS_POR_DIA;
  }
  if (body.accion === "interrogar") return procesarInterrogatorio(env, codigo, payload);
  return forward(env.ROOMS, codigo, payload);
}

async function procesarInterrogatorio(env, codigo, body) {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  const solicitudId = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  const reserva = await forward(env.ROOMS, codigo, {
    accion: "reservarPregunta",
    caso: body.caso,
    codigo,
    token: body.token,
    solicitudId,
    limite: PREGUNTAS_POR_DIA,
  });
  if (!reserva.ok) return reserva;

  let conteo;
  try {
    conteo = await reserva.json();
  } catch (error) {
    await terminarReserva(env.ROOMS, codigo, body.token, solicitudId, "liberarPregunta", body.caso);
    console.error("La sala respondió con una reserva de pregunta inválida.", error);
    return json({ error: "No se pudo confirmar el límite diario de preguntas." }, 502);
  }

  const dia = conteo.preguntasHoy?.dia;
  if (!Number.isInteger(dia) || dia < 1) {
    await terminarReserva(env.ROOMS, codigo, body.token, solicitudId, "liberarPregunta", body.caso);
    console.error("La sala respondió con un día de partida inválido.", conteo);
    return json({ error: "No se pudo determinar el día de esta partida." }, 502);
  }

  let resultado;
  try {
    resultado = await generarInterrogatorio(body, env, dia, body.caso);
  } catch (error) {
    await terminarReserva(env.ROOMS, codigo, body.token, solicitudId, "liberarPregunta", body.caso);
    console.error("No se pudo completar el interrogatorio de la sala.", error);
    return json({ error: "No se pudo completar el interrogatorio. Inténtalo de nuevo." }, 500);
  }

  if (resultado.error) {
    await terminarReserva(env.ROOMS, codigo, body.token, solicitudId, "liberarPregunta", body.caso);
    return json(resultado, 503);
  }

  const confirmacion = await terminarReserva(env.ROOMS, codigo, body.token, solicitudId, "confirmarPregunta", body.caso);
  if (confirmacion?.preguntasHoy) conteo = confirmacion;
  return json({ ...resultado, fechaInicioPartida: conteo.fechaInicioPartida, preguntasHoy: conteo.preguntasHoy }, 200);
}

async function terminarReserva(namespace, codigo, token, solicitudId, accion, caso) {
  const response = await forward(namespace, codigo, {
    accion,
    caso,
    codigo,
    token,
    solicitudId,
    limite: PREGUNTAS_POR_DIA,
  });
  if (!response.ok) {
    console.error(`No se pudo ${accion === "liberarPregunta" ? "liberar" : "confirmar"} la reserva de pregunta.`, response.status);
    return null;
  }
  try {
    return await response.json();
  } catch (error) {
    console.error("La sala devolvió una respuesta inválida al cerrar la reserva.", error);
    return null;
  }
}

async function forward(namespace, codigo, payload) {
  try {
    const id = namespace.idFromName(codigo);
    const stub = namespace.get(id);
    return await stub.fetch("https://aurelia-room.internal/room", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    console.error("No se pudo conectar con la sala Durable Object.", error);
    return json({ error: "No se pudo conectar con la sala. Inténtalo de nuevo en unos segundos." }, 502);
  }
}
