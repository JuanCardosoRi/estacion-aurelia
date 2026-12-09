import assert from "node:assert/strict";
import test from "node:test";
import { RoomCoordinator } from "../src/index.mjs";

class MemoryStorage {
  constructor() {
    this.values = new Map();
    this.alarmAt = null;
  }

  async get(key) {
    return this.values.get(key);
  }

  async put(key, value) {
    if (typeof key === "string") {
      this.values.set(key, structuredClone(value));
      return;
    }
    for (const [entryKey, entryValue] of Object.entries(key)) {
      this.values.set(entryKey, structuredClone(entryValue));
    }
  }

  async setAlarm(timestamp) {
    this.alarmAt = timestamp;
  }

  async deleteAlarm() {
    this.alarmAt = null;
  }

  async deleteAll() {
    this.values.clear();
  }
}

function createActor() {
  return new RoomCoordinator({ storage: new MemoryStorage() });
}

async function post(actor, body) {
  const response = await actor.fetch(new Request("https://room.test/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }));
  return { status: response.status, body: await response.json() };
}

async function createRoom(actor, name = "Ana", caso = "aurelia") {
  const result = await post(actor, { accion: "crear", codigo: "ABCDEFGH", nombre: name, caso });
  assert.equal(result.status, 200);
  return result.body;
}

test("room has a hard four-player limit", async () => {
  const actor = createActor();
  const creator = await createRoom(actor);
  for (const name of ["Bea", "Cris", "Dani"]) {
    const result = await post(actor, { accion: "unirse", nombre: name });
    assert.equal(result.status, 200);
  }

  const full = await post(actor, { accion: "unirse", nombre: "Eva" });
  assert.equal(full.status, 409);
  assert.equal(full.body.error, "La sala ya tiene cuatro fiscales y está completa.");
  assert.equal(creator.fiscales.length, 1);
});

test("a room's day is based on its creation date, not a client-supplied day", async () => {
  const originalNow = Date.now;
  const todayColombia = new Date(Date.now() - 5 * 3600000).toISOString().slice(0, 10);
  const start = Date.parse(`${todayColombia}T07:00:00Z`);
  try {
    Date.now = () => start;
    const actor = createActor();
    const player = await createRoom(actor);
    assert.equal(player.fechaInicioPartida, todayColombia);
    assert.equal(player.preguntasHoy.dia, 1);

    Date.now = () => start + 3 * 86400000;
    const state = await post(actor, { accion: "estado", token: player.token, dia: 1 });
    assert.equal(state.body.fechaInicioPartida, todayColombia);
    assert.equal(state.body.preguntasHoy.dia, 4);

    const question = await post(actor, {
      accion: "reservarPregunta",
      token: player.token,
      dia: 1,
      limite: 15,
      solicitudId: "a".repeat(32),
    });
    assert.equal(question.body.preguntasHoy.dia, 4);
  } finally {
    Date.now = originalNow;
  }
});

test("each fiscal can read only their own notes and conversation", async () => {
  const actor = createActor();
  const creator = await createRoom(actor);
  const second = (await post(actor, { accion: "unirse", nombre: "Bea" })).body;

  await post(actor, {
    accion: "guardar",
    token: creator.token,
    estado: {
      notas: "pista privada",
      h: { nadia: [{ role: "model", parts: [{ text: "declaración privada" }] }] },
    },
  });

  const publicState = await post(actor, { accion: "estado", token: creator.token });
  const ownState = await post(actor, { accion: "estado", token: creator.token, incluirEstado: true });
  const otherState = await post(actor, { accion: "estado", token: second.token, incluirEstado: true });
  assert.equal("estado" in publicState.body.jugador, false);
  assert.equal(ownState.body.jugador.estado.notas, "pista privada");
  assert.equal(otherState.body.jugador.estado.notas, "");
  assert.equal(JSON.stringify(otherState.body).includes("pista privada"), false);
  assert.equal(JSON.stringify(otherState.body).includes("declaración privada"), false);
  assert.equal("tokenHash" in otherState.body.fiscales[0], false);
});

test("progress is public as a percentage and the first solved fiscal stays the winner", async () => {
  const actor = createActor();
  const first = await createRoom(actor);
  const second = (await post(actor, { accion: "unirse", nombre: "Bea" })).body;
  const score = (aciertos) => ({ aciertos, total: 7, recompensa: null });

  const firstAttempt = await post(actor, { accion: "acusar", token: first.token, evaluacion: score(4) });
  assert.equal(firstAttempt.body.porcentaje, 57);
  assert.equal(firstAttempt.body.fiscales.find((player) => player.id === first.jugador.id).progress, 57);

  const winner = await post(actor, {
    accion: "acusar",
    token: second.token,
    evaluacion: { aciertos: 7, total: 7, recompensa: "Resuelto" },
  });
  assert.equal(winner.body.ganador.nombre, "Bea");

  const nextAttempt = await post(actor, { accion: "acusar", token: first.token, evaluacion: score(2) });
  assert.equal(nextAttempt.status, 200);
  assert.equal(nextAttempt.body.ganador.nombre, "Bea");
  assert.equal(nextAttempt.body.fiscales.find((player) => player.id === first.jugador.id).progress, 57);
});

test("accusation attempts are capped per fiscal", async () => {
  const actor = createActor();
  const player = await createRoom(actor);
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const result = await post(actor, {
      accion: "acusar",
      token: player.token,
      evaluacion: { aciertos: 0, total: 7, recompensa: null },
    });
    assert.equal(result.status, 200);
  }
  const overLimit = await post(actor, {
    accion: "acusar",
    token: player.token,
    evaluacion: { aciertos: 0, total: 7, recompensa: null },
  });
  assert.equal(overLimit.status, 409);
});

test("daily questions are shared across players and failed requests release their reservation", async () => {
  const actor = createActor();
  const first = await createRoom(actor);
  const second = (await post(actor, { accion: "unirse", nombre: "Bea" })).body;
  const reserve = (token, id) => post(actor, {
    accion: "reservarPregunta",
    token,
    dia: 1,
    limite: 2,
    solicitudId: id.repeat(32),
  });

  const firstQuestion = await reserve(first.token, "a");
  const secondQuestion = await reserve(second.token, "b");
  const exhausted = await reserve(first.token, "c");
  assert.equal(firstQuestion.body.preguntasHoy.usadas, 1);
  assert.equal(secondQuestion.body.preguntasHoy.usadas, 2);
  assert.equal(exhausted.status, 429);

  await post(actor, {
    accion: "liberarPregunta",
    token: first.token,
    limite: 2,
    solicitudId: "a".repeat(32),
  });
  const available = await reserve(second.token, "d");
  assert.equal(available.status, 200);
  assert.equal(available.body.preguntasHoy.usadas, 2);
});

test("daily question limits are tracked separately for each storyline", async () => {
  const primeraSala = createActor();
  const nocheSala = createActor();
  const primera = await createRoom(primeraSala);
  const noche = await createRoom(nocheSala, "Bea", "noche-ciudad");
  const reserve = (actor, caso, token, id) => post(actor, {
    accion: "reservarPregunta",
    caso,
    token,
    dia: 1,
    limite: 1,
    solicitudId: id.repeat(32),
  });
  assert.equal((await reserve(primeraSala, "aurelia", primera.token, "a")).status, 200);
  assert.equal((await reserve(nocheSala, "noche-ciudad", noche.token, "b")).status, 200);
  assert.equal((await reserve(primeraSala, "aurelia", primera.token, "c")).status, 429);
  assert.equal((await reserve(nocheSala, "noche-ciudad", noche.token, "d")).status, 429);
});

test("each room belongs to the storyline selected when it is created", async () => {
  const actor = createActor();
  const nightCasePlayer = await createRoom(actor, "Ana", "noche-ciudad");
  const ownState = await post(actor, {
    accion: "estado",
    caso: "noche-ciudad",
    token: nightCasePlayer.token,
    incluirEstado: true,
  });
  const wrongCase = await post(actor, {
    accion: "estado",
    caso: "aurelia",
    token: nightCasePlayer.token,
  });
  const wrongJoin = await post(actor, { accion: "unirse", caso: "aurelia", nombre: "Bea" });

  assert.equal(ownState.status, 200);
  assert.equal(ownState.body.jugador.estado.notas, "");
  assert.equal(wrongCase.status, 409);
  assert.equal(wrongJoin.status, 409);
  assert.equal(wrongJoin.body.error, "Esta sala pertenece a otro caso.");
});

test("concurrent question reservations cannot exceed the room limit", async () => {
  const actor = createActor();
  const first = await createRoom(actor);
  const second = (await post(actor, { accion: "unirse", nombre: "Bea" })).body;
  const third = (await post(actor, { accion: "unirse", nombre: "Cris" })).body;
  const reserve = (token, id) => post(actor, {
    accion: "reservarPregunta",
    token,
    dia: 1,
    limite: 2,
    solicitudId: id.repeat(32),
  });

  const results = await Promise.all([
    reserve(first.token, "a"),
    reserve(second.token, "b"),
    reserve(third.token, "c"),
  ]);
  assert.deepEqual(results.map((result) => result.status).sort(), [200, 200, 429]);
});
