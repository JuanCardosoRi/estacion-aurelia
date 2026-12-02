import assert from "node:assert/strict";
import test from "node:test";
import { onRequest } from "../../../functions/api/interrogar.js";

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
});

test("unknown story identifiers are rejected", async () => {
  const response = await call({ accion: "estado", caso: "unknown" });
  assert.equal(response.status, 400);
});
