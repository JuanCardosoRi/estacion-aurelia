const MAX_PLAYERS = 4;
const MAX_ATTEMPTS = 5;
const ROOM_TTL_MS = 14 * 24 * 60 * 60 * 1000;
const RESERVATION_TTL_MS = 60 * 1000;
const ACTIVITY_WRITE_INTERVAL_MS = 60 * 1000;
const MAX_PLAYER_STATE_BYTES = 1024 * 1024;
const CASE_IDS = new Set(["aurelia", "noche-ciudad"]);
const SUSPECTS = new Set(["valeria", "julian", "nadia", "tomas", "elias"]);
const COUPONS = new Set(["cafe", "serenata", "paseo"]);

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });

const emptyPlayerState = () => ({
  h: {},
  notas: "",
  usadas: { dia: 0, n: 0 },
  intentos: 0,
  resuelto: null,
  cupones: [],
  peritajesExtra: [],
});

function randomHex(byteLength) {
  const bytes = crypto.getRandomValues(new Uint8Array(byteLength));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function hashToken(token) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function cleanName(value) {
  if (typeof value !== "string") return "";
  return value.trim().replace(/\s+/g, " ").slice(0, 30);
}

function fechaColombia(timestamp) {
  return new Date(timestamp - 5 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function diaDesdeInicio(timestamp) {
  const hoy = Date.parse(`${fechaColombia(Date.now())}T00:00:00Z`);
  const inicio = Date.parse(`${fechaColombia(timestamp)}T00:00:00Z`);
  return Math.max(1, Math.floor((hoy - inicio) / 86400000) + 1);
}

function cleanPlayerState(value, player, caso = "aurelia") {
  const state = value && typeof value === "object" && !Array.isArray(value) ? value : {};
  const histories = {};

  if (state.h && typeof state.h === "object" && !Array.isArray(state.h)) {
    for (const [suspect, messages] of Object.entries(state.h)) {
      if (!SUSPECTS.has(suspect) || !Array.isArray(messages)) continue;
      histories[suspect] = messages.slice(-240).flatMap((message) => {
        const role = message?.role;
        const text = message?.parts?.[0]?.text;
        if ((role !== "user" && role !== "model") || typeof text !== "string") return [];
        return [{ role, parts: [{ text: text.slice(0, 1500) }] }];
      });
    }
  }

  const used = state.usadas && typeof state.usadas === "object" ? state.usadas : {};
  const extras = Array.isArray(state.peritajesExtra)
    ? state.peritajesExtra.slice(0, 14).flatMap((clue) => {
        if (!/^p(?:0[1-9]|1[0-4])$/.test(clue?.id) || typeof clue?.t !== "string") return [];
        return [{ id: clue.id, d: Number(clue.d) || 0, h: String(clue.h || "").slice(0, 30), t: clue.t.slice(0, 500) }];
      })
    : [];
  const cleaned = {
    h: histories,
    notas: typeof state.notas === "string" ? state.notas.slice(0, 100000) : "",
    usadas: {
      dia: Number.isInteger(used.dia) ? Math.max(0, used.dia) : 0,
      n: Number.isInteger(used.n) ? Math.max(0, used.n) : 0,
    },
    intentos: caseStats(player, caso).attempts,
    resuelto: caseStats(player, caso).reward,
    cupones: Array.isArray(state.cupones) ? [...new Set(state.cupones.filter((id) => COUPONS.has(id)))].slice(0, 3) : [],
    peritajesExtra: extras,
  };

  if (new TextEncoder().encode(JSON.stringify(cleaned)).byteLength > MAX_PLAYER_STATE_BYTES) {
    return null;
  }
  return cleaned;
}

function caseStats(player, caso) {
  if (!player.cases || typeof player.cases !== "object") player.cases = {};
  if (!player.cases[caso]) {
    player.cases[caso] = caso === "aurelia"
      ? { progress: player.progress || 0, attempts: player.attempts || 0, solved: Boolean(player.solved), reward: player.reward || null }
      : { progress: 0, attempts: 0, solved: false, reward: null };
  }
  return player.cases[caso];
}

function caseWinner(room, caso) {
  return room.winners?.[caso] || (caso === "aurelia" ? room.winner : null) || null;
}

function playerStateKey(playerId, caso) {
  return `player:${playerId}:case:${caso}`;
}

function publicPlayers(room, caso = "aurelia") {
  return room.players.map(({ id, name, progress, solved }) => ({
    id,
    name,
    progress: caseStats(room.players.find((player) => player.id === id), caso).progress ?? progress,
    solved: caseStats(room.players.find((player) => player.id === id), caso).solved ?? solved,
  }));
}

function preguntasCaso(room, caso) {
  if (!room.preguntasPorCaso || typeof room.preguntasPorCaso !== "object") room.preguntasPorCaso = {};
  if (!room.preguntasPorCaso[caso]) {
    room.preguntasPorCaso[caso] = caso === "aurelia" && room.preguntas
      ? room.preguntas
      : { dia: 0, usadas: 0, pendientes: [] };
  }
  return room.preguntasPorCaso[caso];
}

function actualizarPreguntas(room, dia, caso) {
  let changed = !room.preguntasPorCaso?.[caso];
  const preguntas = preguntasCaso(room, caso);
  if (Number.isInteger(dia) && dia >= 0 && preguntas.dia !== dia) {
    preguntas.dia = dia;
    preguntas.usadas = 0;
    preguntas.pendientes = [];
    changed = true;
  }
  if (!Array.isArray(preguntas.pendientes)) {
    preguntas.pendientes = [];
    changed = true;
  }
  const pendientes = preguntas.pendientes.filter((reservation) => Date.now() - reservation.createdAt < RESERVATION_TTL_MS);
  if (pendientes.length !== preguntas.pendientes.length) {
    preguntas.pendientes = pendientes;
    changed = true;
  }
  return changed;
}

function resumenPreguntas(room, limite, caso) {
  const preguntas = preguntasCaso(room, caso);
  const usadas = Number.isInteger(preguntas.usadas) ? preguntas.usadas : 0;
  return {
    dia: Number.isInteger(preguntas.dia) ? preguntas.dia : 0,
    usadas,
    limite,
    restantes: Math.max(0, limite - usadas),
  };
}

export class RoomCoordinator {
  constructor(ctx) {
    this.ctx = ctx;
    this.queue = Promise.resolve();
  }

  async fetch(request) {
    const operation = this.queue.then(() => this.handle(request), () => this.handle(request));
    this.queue = operation.then(() => undefined, () => undefined);
    return operation;
  }

  async handle(request) {
    if (request.method !== "POST") return json({ error: "Method Not Allowed" }, 405);

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: "El cuerpo de la solicitud no es JSON válido." }, 400);
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return json({ error: "La solicitud no tiene el formato esperado." }, 400);
    }

    const caso = body.caso || "aurelia";
    if (!CASE_IDS.has(caso)) return json({ error: "La trama seleccionada no existe." }, 400);
    if (body.accion === "crear") return this.createRoom(body, caso);

    const room = await this.ctx.storage.get("room");
    if (!room) return json({ error: "La sala no existe o ya fue eliminada." }, 404);
    if (room.expiresAt <= Date.now()) {
      await this.ctx.storage.deleteAll();
      await this.ctx.storage.deleteAlarm();
      return json({ error: "La sala venció por inactividad. Crea una nueva partida." }, 410);
    }

    if (body.accion === "unirse") {
      if (caso !== (room.casoId || "aurelia")) {
        return json({ error: "Esta sala pertenece a otro caso." }, 409);
      }
      return this.joinRoom(room, body, caso);
    }

    const token = typeof body.token === "string" ? body.token : "";
    const tokenHash = await hashToken(token);
    const player = room.players.find((candidate) => candidate.tokenHash === tokenHash);
    if (!player) return json({ error: "No tienes acceso a esta sala. Verifica el enlace o vuelve a unirte." }, 401);
    if (caso === "noche-ciudad" && !player.unlockedCases?.includes("noche-ciudad") && !caseStats(player, "aurelia").solved) {
      return json({ error: "Resuelve primero el caso de la Estación Aurelia para desbloquear esta trama." }, 403);
    }
    if (caso !== (room.casoId || "aurelia")) {
      return json({ error: "Esta sala pertenece a otro caso." }, 409);
    }

    if (body.accion === "estado") {
      const limite = Number.isInteger(body.limite) && body.limite > 0 && body.limite <= 100 ? body.limite : 15;
      const dia = diaDesdeInicio(room.createdAt);
      const changed = actualizarPreguntas(room, dia, caso);
      await this.touch(room, changed);
      const progreso = caseStats(player, caso);
      const jugador = {
        id: player.id,
        nombre: player.name,
        intentos: progreso.attempts,
        resuelto: progreso.reward,
      };
      if (body.incluirEstado === true) {
        jugador.estado = await this.ctx.storage.get(playerStateKey(player.id, caso))
          || (caso === "aurelia" ? await this.ctx.storage.get(`player:${player.id}`) : null)
          || emptyPlayerState();
      }
      return json({
        fiscales: publicPlayers(room, caso),
        ganador: caseWinner(room, caso),
        fechaInicioPartida: fechaColombia(room.createdAt),
        preguntasHoy: resumenPreguntas(room, limite, caso),
        jugador,
      });
    }

    if (body.accion === "guardar") return this.saveState(room, player, body.estado, caso);
    if (body.accion === "acusar") return this.accuse(room, player, body.evaluacion, caso);
    if (body.accion === "reiniciar") return this.resetPlayer(room, player, caso);
    if (body.accion === "reservarPregunta") return this.reserveQuestion(room, player, body);
    if (body.accion === "confirmarPregunta") return this.completeQuestion(room, player, body, false);
    if (body.accion === "liberarPregunta") return this.completeQuestion(room, player, body, true);
    return json({ error: "La acción de sala no es válida." }, 400);
  }

  async createRoom(body, caso) {
    const name = cleanName(body.nombre);
    const code = typeof body.codigo === "string" ? body.codigo : "";
    if (!name) return json({ error: "Escribe tu nombre de fiscal (máximo 30 caracteres)." }, 400);
    if (!/^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{8}$/.test(code)) {
      return json({ error: "El código de sala no es válido." }, 400);
    }

    const existing = await this.ctx.storage.get("room");
    if (existing && existing.expiresAt > Date.now()) return json({ error: "El código de sala ya está ocupado." }, 409);
    if (existing) await this.ctx.storage.deleteAll();

    const now = Date.now();
    const diaInicio = diaDesdeInicio(now);
    const player = await this.createPlayer(name, now, caso);
    const room = {
      code,
      casoId: caso,
      createdAt: now,
      lastActivityAt: now,
      expiresAt: now + ROOM_TTL_MS,
      winner: null,
      winners: {},
      preguntas: { dia: diaInicio, usadas: 0, pendientes: [] },
      preguntasPorCaso: {
        [caso]: { dia: diaInicio, usadas: 0, pendientes: [] },
      },
      players: [player.metadata],
    };
    await this.ctx.storage.put({
      room,
      [playerStateKey(player.metadata.id, caso)]: player.state,
    });
    await this.ctx.storage.setAlarm(room.expiresAt);
    return json(this.joinResponse(room, player, body.limite, caso));
  }

  async joinRoom(room, body, caso) {
    const name = cleanName(body.nombre);
    if (!name) return json({ error: "Escribe tu nombre de fiscal (máximo 30 caracteres)." }, 400);
    if (room.players.length >= MAX_PLAYERS) return json({ error: "La sala ya tiene cuatro fiscales y está completa." }, 409);

    const player = await this.createPlayer(name, Date.now(), caso);
    actualizarPreguntas(room, diaDesdeInicio(room.createdAt), caso);
    room.players.push(player.metadata);
    await this.touch(room, true, { [playerStateKey(player.metadata.id, caso)]: player.state });
    return json(this.joinResponse(room, player, body.limite, caso));
  }

  async createPlayer(name, now, caso = "aurelia") {
    const token = randomHex(32);
    const id = randomHex(12);
    const metadata = {
      id,
      name,
      tokenHash: await hashToken(token),
      joinedAt: now,
      progress: 0,
      attempts: 0,
      solved: false,
      reward: null,
      cases: {},
      unlockedCases: caso === "aurelia" ? ["aurelia"] : ["aurelia", caso],
    };
    return { token, metadata, state: emptyPlayerState() };
  }

  joinResponse(room, player, requestedLimit, caso = "aurelia") {
    const limite = Number.isInteger(requestedLimit) && requestedLimit > 0 && requestedLimit <= 100 ? requestedLimit : 15;
    const progreso = caseStats(player.metadata, caso);
    return {
      codigo: room.code,
      token: player.token,
      fiscales: publicPlayers(room, caso),
      ganador: caseWinner(room, caso),
      fechaInicioPartida: fechaColombia(room.createdAt),
      preguntasHoy: resumenPreguntas(room, limite, caso),
      jugador: {
        id: player.metadata.id,
        nombre: player.metadata.name,
        intentos: progreso.attempts,
        resuelto: progreso.reward,
        estado: player.state,
      },
    };
  }

  async reserveQuestion(room, player, body) {
    const dia = diaDesdeInicio(room.createdAt);
    const limite = body.limite;
    const caso = body.caso || "aurelia";
    const solicitudId = typeof body.solicitudId === "string" ? body.solicitudId : "";
    if (!Number.isInteger(limite) || limite < 1 || limite > 100 || !/^[a-f0-9]{32,64}$/.test(solicitudId)) {
      return json({ error: "No se pudo reservar una pregunta para esta sala." }, 400);
    }

    actualizarPreguntas(room, dia, caso);
    const preguntas = preguntasCaso(room, caso);
    const existing = preguntas.pendientes.find((reservation) => reservation.id === solicitudId);
    if (existing) return json({ reservada: true, fechaInicioPartida: fechaColombia(room.createdAt), preguntasHoy: resumenPreguntas(room, limite, caso) });
    if (preguntas.usadas >= limite) {
      await this.touch(room);
      return json({
        error: "Se agotaron las preguntas compartidas de hoy. Mañana habrá nuevas.",
        fechaInicioPartida: fechaColombia(room.createdAt),
        preguntasHoy: resumenPreguntas(room, limite, caso),
      }, 429);
    }

    preguntas.usadas += 1;
    preguntas.pendientes.push({ id: solicitudId, jugadorId: player.id, dia, createdAt: Date.now() });
    await this.touch(room, true);
    return json({ reservada: true, fechaInicioPartida: fechaColombia(room.createdAt), preguntasHoy: resumenPreguntas(room, limite, caso) });
  }

  async completeQuestion(room, player, body, release) {
    const caso = body.caso || "aurelia";
    const preguntas = preguntasCaso(room, caso);
    const solicitudId = typeof body.solicitudId === "string" ? body.solicitudId : "";
    const reservation = preguntas.pendientes.find((item) => item.id === solicitudId && item.jugadorId === player.id);
    if (!reservation) {
      const limite = Number.isInteger(body.limite) && body.limite > 0 && body.limite <= 100 ? body.limite : 15;
      return json({ preguntasHoy: resumenPreguntas(room, limite, caso) });
    }

    preguntas.pendientes = preguntas.pendientes.filter((item) => item.id !== solicitudId);
    if (release && preguntas.dia === reservation.dia) {
      preguntas.usadas = Math.max(0, preguntas.usadas - 1);
    }
    const limite = Number.isInteger(body.limite) && body.limite > 0 && body.limite <= 100 ? body.limite : 15;
    await this.touch(room, true);
    return json({ preguntasHoy: resumenPreguntas(room, limite, caso) });
  }

  async saveState(room, player, value, caso) {
    const state = cleanPlayerState(value, player, caso);
    if (!state) return json({ error: "El tamaño de la libreta y las conversaciones superó el límite permitido." }, 413);
    await this.ctx.storage.put(playerStateKey(player.id, caso), state);
    await this.touch(room);
    return json({ guardado: true });
  }

  async accuse(room, player, evaluation, caso) {
    const progreso = caseStats(player, caso);
    if (progreso.solved) return json({ error: "Ya resolviste el caso." }, 409);
    if (progreso.attempts >= MAX_ATTEMPTS) return json({ error: "Ya utilizaste los cinco intentos de acusación." }, 409);
    const correct = evaluation?.aciertos;
    const total = evaluation?.total;
    if (!Number.isInteger(correct) || !Number.isInteger(total) || total !== 7 || correct < 0 || correct > total) {
      return json({ error: "No se pudo validar la acusación." }, 400);
    }

    progreso.attempts += 1;
    progreso.progress = Math.max(progreso.progress, Math.round((correct / total) * 100));
    progreso.solved = correct === total;
    progreso.reward = progreso.solved && typeof evaluation.recompensa === "string" ? evaluation.recompensa.slice(0, 2000) : null;
    if (caso === "aurelia" && progreso.solved) {
      player.unlockedCases = [...new Set([...(player.unlockedCases || ["aurelia"]), "noche-ciudad"])];
    }
    room.winners = room.winners || {};
    if (progreso.solved && !caseWinner(room, caso)) {
      room.winners[caso] = { id: player.id, nombre: player.name, fecha: Date.now() };
      if (caso === "aurelia") room.winner = room.winners[caso];
    }

    const key = playerStateKey(player.id, caso);
    const state = await this.ctx.storage.get(key)
      || (caso === "aurelia" ? await this.ctx.storage.get(`player:${player.id}`) : null)
      || emptyPlayerState();
    state.intentos = progreso.attempts;
    state.resuelto = progreso.reward;
    await this.touch(room, true, { [key]: state });

    return json({
      aciertos: correct,
      total,
      resuelto: progreso.solved,
      recompensa: progreso.reward,
      intentos: progreso.attempts,
      porcentaje: progreso.progress,
      fiscales: publicPlayers(room, caso),
      ganador: caseWinner(room, caso),
    });
  }

  async resetPlayer(room, player, caso) {
    player.cases = player.cases || {};
    player.cases[caso] = { progress: 0, attempts: 0, solved: false, reward: null };
    await this.touch(room, true, { [playerStateKey(player.id, caso)]: emptyPlayerState() });
    return json({
      jugador: { id: player.id, nombre: player.name, intentos: 0, resuelto: null, estado: emptyPlayerState() },
      fiscales: publicPlayers(room, caso),
      ganador: caseWinner(room, caso),
    });
  }

  async touch(room, force = false, additional = {}) {
    const now = Date.now();
    if (!force && now - room.lastActivityAt < ACTIVITY_WRITE_INTERVAL_MS) {
      if (Object.keys(additional).length) await this.ctx.storage.put(additional);
      return;
    }
    room.lastActivityAt = now;
    room.expiresAt = now + ROOM_TTL_MS;
    await this.ctx.storage.put({ ...additional, room });
    await this.ctx.storage.setAlarm(room.expiresAt);
  }

  async alarm() {
    const operation = this.queue.then(() => this.handleAlarm(), () => this.handleAlarm());
    this.queue = operation.then(() => undefined, () => undefined);
    return operation;
  }

  async handleAlarm() {
    const room = await this.ctx.storage.get("room");
    if (!room) return;
    if (room.expiresAt <= Date.now()) {
      await this.ctx.storage.deleteAll();
      return;
    }
    await this.ctx.storage.setAlarm(room.expiresAt);
  }
}

export default {
  async fetch() {
    return json({ error: "Acceso directo no permitido." }, 404);
  },
};
