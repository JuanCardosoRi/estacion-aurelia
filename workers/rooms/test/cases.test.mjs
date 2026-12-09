import assert from "node:assert/strict";
import test from "node:test";
import { generarInterrogatorio, onRequest } from "../../../functions/api/interrogar.js";

async function call(body) {
  const response = await onRequest({
    request: new Request("https://game.test/api/interrogar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
    env: {},
  });
  return { status: response.status, body: await response.json() };
}

test("the city murder has its own evidence schedule and accusation solution", async () => {
  const state = await call({ accion: "estado", caso: "noche-ciudad" });
  assert.equal(state.status, 200);
  assert.equal(state.body.fechaInicio, "2026-12-02");
  assert.equal(state.body.diasTotales, 7);
  assert.ok(state.body.pistas.length >= 2);
  assert.equal(state.body.pistas[0].id, "n01");

  const accusation = await call({
    accion: "acusar",
    caso: "noche-ciudad",
    acusacion: {
      culpable: "bruno",
      lugar: "terraza",
      arma: "trofeo",
      acceso: "tarjeta",
      hora: "0120",
      motivo: "regalias",
      ocultamiento: "estuche",
    },
  });
  assert.equal(accusation.status, 200);
  assert.equal(accusation.body.total, 7);
  assert.equal(accusation.body.resuelto, true);

  const octalHour = await call({
    accion: "acusar",
    caso: "noche-ciudad",
    acusacion: {
      culpable: "bruno",
      lugar: "terraza",
      arma: "trofeo",
      acceso: "tarjeta",
      hora: "80",
      motivo: "regalias",
      ocultamiento: "estuche",
    },
  });
  assert.equal(octalHour.body.aciertos, 6);
});

test("a solo case starts at day one and advances from its own start date", async () => {
  const hoyColombia = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);
  const inicioCuatroDias = new Date(Date.parse(`${hoyColombia}T00:00:00Z`) - 3 * 86400000)
    .toISOString()
    .slice(0, 10);
  const nuevo = await call({ accion: "estado", fechaInicioPartida: hoyColombia });
  const cuartoDia = await call({ accion: "estado", fechaInicioPartida: inicioCuatroDias });
  assert.equal(nuevo.body.fechaInicio, hoyColombia);
  assert.equal(nuevo.body.dia, 1);
  assert.equal(cuartoDia.body.dia, 4);
});

async function promptFor({ dia, historial = [], mensaje }) {
  const originalFetch = globalThis.fetch;
  let prompt = "";
  globalThis.fetch = async (_url, init) => {
    prompt = JSON.parse(init.body).systemInstruction.parts[0].text;
    return new Response(JSON.stringify({
      candidates: [{ content: { parts: [{ text: "Lo niego." }] } }],
    }), { headers: { "Content-Type": "application/json" } });
  };
  try {
    await generarInterrogatorio(
      { testigo: "nadia", historial, mensaje },
      { GEMINI_API_KEY: "test-key" },
      dia,
      "aurelia",
    );
    return prompt;
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("the guilty suspect cannot confess before day four, and unreleased clues do not count", async () => {
  const prompt = await promptFor({
    dia: 3,
    historial: [{ role: "user", parts: [{ text: "Le muestro los guantes térmicos y los rastros del gas UV en las manos." }] }],
    mensaje: "¿Cómo explica la hielera del helicóptero y los mensajes a Helix?",
  });
  assert.match(prompt, /Día actual del caso: 3 de 7/);
  assert.match(prompt, /Pruebas concretas distintas.*2/);
  assert.match(prompt, /Antes del día 4, nunca admitas el crimen/);
});

test("confession eligibility requires two distinct pieces of evidence from the player", async () => {
  const pressureOnly = await promptFor({ dia: 4, mensaje: "¿Fuiste tú? Admítelo." });
  assert.match(pressureOnly, /Pruebas concretas distintas.*0 \(ninguna\)/);
  assert.match(pressureOnly, /al menos dos pruebas concretas distintas/);

  const evidencePresented = await promptFor({
    dia: 4,
    mensaje: "Le presento los guantes térmicos y el peritaje del gas UV sin rastros en las manos.",
  });
  assert.match(evidencePresented, /Pruebas concretas distintas.*2/);
});

test("unknown story identifiers are rejected", async () => {
  const response = await call({ accion: "estado", caso: "unknown" });
  assert.equal(response.status, 400);
});
