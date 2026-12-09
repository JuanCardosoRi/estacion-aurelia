import assert from "node:assert/strict";
import test from "node:test";
import { onRequest } from "../../../functions/api/sala.js";
import { RoomCoordinator } from "../src/index.mjs";

function createNamespace() {
  const actors = new Map();
  return {
    idFromName(code) {
      return code;
    },
    get(code) {
      if (!actors.has(code)) {
        const values = new Map();
        const storage = {
          async get(key) {
            return values.get(key);
          },
          async put(key, value) {
            if (typeof key === "string") {
              values.set(key, structuredClone(value));
              return;
            }
            for (const [entryKey, entryValue] of Object.entries(key)) {
              values.set(entryKey, structuredClone(entryValue));
            }
          },
          async setAlarm() {},
          async deleteAlarm() {},
          async deleteAll() {
            values.clear();
          },
        };
        actors.set(code, new RoomCoordinator({ storage }));
      }
      return { fetch: (input, init) => actors.get(code).fetch(new Request(input, init)) };
    },
  };
}

async function call(env, body) {
  return onRequest({
    request: new Request("https://game.test/api/sala", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
    env,
  });
}

test("Pages computes the accusation score instead of trusting a client-supplied score", async () => {
  const env = { ROOMS: createNamespace() };
  const created = await call(env, { accion: "crear", nombre: "Ana" });
  const room = await created.json();
  assert.equal(created.status, 200);

  const forged = await call(env, {
    accion: "acusar",
    codigo: room.codigo,
    token: room.token,
    acusacion: {
      culpable: "valeria",
      entrada: "tarjeta",
      retina: "manual",
      uv: "lavado",
      escondite: "servidor",
      motivo: "venganza",
      escape: "lancha",
    },
    evaluacion: { aciertos: 7, total: 7, recompensa: "forged" },
  });
  const rejected = await forged.json();
  assert.equal(rejected.aciertos, 0);
  assert.equal(rejected.porcentaje, 0);
  assert.equal(rejected.ganador, null);
});

test("Pages does not expose internal question reservation actions to clients", async () => {
  const response = await call({ ROOMS: createNamespace() }, {
    accion: "reservarPregunta",
    codigo: "ABCDEFGH",
    token: "client-token",
    solicitudId: "a".repeat(32),
  });
  assert.equal(response.status, 400);
});

test("room interrogations use the room's own elapsed day", async () => {
  const originalNow = Date.now;
  const originalFetch = globalThis.fetch;
  const todayColombia = new Date(Date.now() - 5 * 3600000).toISOString().slice(0, 10);
  const start = Date.parse(`${todayColombia}T07:00:00Z`);
  let prompt = "";
  try {
    Date.now = () => start;
    const env = { ROOMS: createNamespace(), GEMINI_API_KEY: "test-key" };
    const created = await call(env, { accion: "crear", nombre: "Ana" });
    const room = await created.json();
    Date.now = () => start + 3 * 86400000;
    globalThis.fetch = async (_url, init) => {
      prompt = JSON.parse(init.body).systemInstruction.parts[0].text;
      return new Response(JSON.stringify({
        candidates: [{ content: { parts: [{ text: "Lo niego." }] } }],
      }), { headers: { "Content-Type": "application/json" } });
    };

    const response = await call(env, {
      accion: "interrogar",
      codigo: room.codigo,
      token: room.token,
      testigo: "nadia",
      historial: [],
      mensaje: "¿Qué pasó esa noche?",
      cupones: [],
    });
    assert.equal(response.status, 200);
    assert.match(prompt, /Día actual del caso: 4 de 7/);
    assert.equal((await response.json()).preguntasHoy.dia, 4);
  } finally {
    Date.now = originalNow;
    globalThis.fetch = originalFetch;
  }
});

test("the second storyline uses its own room and keeps progress separate", async () => {
  const env = { ROOMS: createNamespace() };
  const created = await call(env, { accion: "crear", nombre: "Ana" });
  const room = await created.json();

  const locked = await call(env, {
    accion: "estado",
    caso: "noche-ciudad",
    codigo: room.codigo,
    token: room.token,
  });
  assert.equal(locked.status, 403);

  const solved = await call(env, {
    accion: "acusar",
    caso: "aurelia",
    codigo: room.codigo,
    token: room.token,
    acusacion: {
      culpable: "nadia",
      entrada: "puerta",
      retina: "foto",
      uv: "guantes",
      escondite: "termo",
      motivo: "helix",
      escape: "helicoptero",
    },
  });
  assert.equal(solved.status, 200);
  assert.equal((await solved.json()).resuelto, true);

  const secondRoomResponse = await call(env, { accion: "crear", caso: "noche-ciudad", nombre: "Ana" });
  assert.equal(secondRoomResponse.status, 200);
  const secondRoom = await secondRoomResponse.json();
  const unlocked = await call(env, {
    accion: "acusar",
    caso: "noche-ciudad",
    codigo: secondRoom.codigo,
    token: secondRoom.token,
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
  assert.equal(unlocked.status, 200);
  const result = await unlocked.json();
  assert.equal(result.resuelto, true);
  assert.equal(result.porcentaje, 100);
  assert.equal(result.ganador.nombre, "Ana");

  const firstCase = await call(env, {
    accion: "estado",
    caso: "aurelia",
    codigo: room.codigo,
    token: room.token,
    incluirEstado: true,
  });
  assert.equal((await firstCase.json()).jugador.intentos, 1);
  const wrongRoomCase = await call(env, {
    accion: "estado",
    caso: "noche-ciudad",
    codigo: room.codigo,
    token: room.token,
  });
  assert.equal(wrongRoomCase.status, 409);

  const reset = await call(env, {
    accion: "reiniciar",
    caso: "aurelia",
    codigo: room.codigo,
    token: room.token,
  });
  assert.equal(reset.status, 200);
  const secondCase = await call(env, {
    accion: "estado",
    caso: "noche-ciudad",
    codigo: secondRoom.codigo,
    token: secondRoom.token,
    incluirEstado: true,
  });
  const secondState = await secondCase.json();
  assert.equal(secondCase.status, 200);
  assert.equal(secondState.jugador.intentos, 1);
  assert.equal(secondState.jugador.resuelto, result.recompensa);
});
