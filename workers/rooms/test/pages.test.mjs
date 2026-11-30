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
