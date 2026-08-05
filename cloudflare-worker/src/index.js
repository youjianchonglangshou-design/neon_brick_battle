import { DurableObject } from "cloudflare:workers";

const ROOM_CODE_PATTERN = /^NBR-[A-Z2-9]{6}$/;
const PASSWORD_PATTERN = /^\d{4}$/;
const CHARACTER_IDS = new Set(["fire", "swap", "matrix", "clone", "virus", "sniper"]);
const TRACK_IDS = new Set(["fire", "swap", "matrix", "clone", "virus", "sniper"]);
const DEFAULT_TTL_MINUTES = 180;
const MAX_CREATE_ATTEMPTS = 10;
const JOIN_WINDOW_MS = 60_000;
const JOIN_BLOCK_MS = 30_000;
const JOIN_MAX_FAILURES = 5;
const START_DELAY_MS = 4200;
const MAX_REALTIME_MESSAGE_BYTES = 64 * 1024;
const DIRECTORY_OBJECT_NAME = "__NEON_ROOM_DIRECTORY__";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = corsHeaders(request, env);

    if (request.method === "OPTIONS") {
      if (!isOriginAllowed(request, env)) return json({ error: "Origin not allowed" }, 403, cors);
      return new Response(null, { status: 204, headers: cors });
    }

    if (!isOriginAllowed(request, env)) {
      return json({ error: "此網站來源未獲准連線。" }, 403, cors);
    }

    if (request.method === "GET" && url.pathname === "/health") {
      return json({
        ok: true,
        service: "neon-brick-battle-online",
        version: "93.6.3",
        realtime: true,
        now: Date.now(),
      }, 200, cors);
    }

    if (request.method === "GET" && url.pathname === "/api/rooms") {
      return listAvailableRooms(env, cors);
    }

    if (request.method === "POST" && url.pathname === "/api/rooms") {
      return createRoom(env, cors);
    }

    const joinMatch = url.pathname.match(/^\/api\/rooms\/(NBR-[A-Z2-9]{6})\/join$/);
    if (request.method === "POST" && joinMatch) {
      return proxyRoomJson(request, env, joinMatch[1], "/internal/join", cors);
    }

    const leaveMatch = url.pathname.match(/^\/api\/rooms\/(NBR-[A-Z2-9]{6})\/leave$/);
    if (request.method === "POST" && leaveMatch) {
      return proxyRoomJson(request, env, leaveMatch[1], "/internal/leave", cors);
    }

    const closeMatch = url.pathname.match(/^\/api\/rooms\/(NBR-[A-Z2-9]{6})$/);
    if (request.method === "DELETE" && closeMatch) {
      return proxyRoomJson(request, env, closeMatch[1], "/internal/close", cors);
    }

    const wsMatch = url.pathname.match(/^\/api\/rooms\/(NBR-[A-Z2-9]{6})\/ws$/);
    if (request.method === "GET" && wsMatch) {
      if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") {
        return json({ error: "Expected WebSocket upgrade" }, 426, cors);
      }
      const id = env.GAME_ROOMS.idFromName(wsMatch[1]);
      return env.GAME_ROOMS.get(id).fetch(request);
    }

    return json({ error: "Not found" }, 404, cors);
  },
};

function directoryStub(env) {
  return env.GAME_ROOMS.get(env.GAME_ROOMS.idFromName(DIRECTORY_OBJECT_NAME));
}

async function listAvailableRooms(env, cors) {
  const response = await directoryStub(env).fetch("https://room.internal/internal/directory/list", { method: "GET" });
  return withCors(response, cors);
}

async function createRoom(env, cors) {
  for (let attempt = 0; attempt < MAX_CREATE_ATTEMPTS; attempt += 1) {
    const code = generateRoomCode();
    const password = generatePassword();
    const id = env.GAME_ROOMS.idFromName(code);
    const response = await env.GAME_ROOMS.get(id).fetch("https://room.internal/internal/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, password }),
    });
    if (response.status === 409) continue;
    return withCors(response, cors);
  }
  return json({ error: "暫時無法取得空房號，請再試一次。" }, 503, cors);
}

async function proxyRoomJson(request, env, code, internalPath, cors) {
  if (!ROOM_CODE_PATTERN.test(code)) return json({ error: "房號格式錯誤。" }, 400, cors);
  const body = await request.text();
  const id = env.GAME_ROOMS.idFromName(code);
  const response = await env.GAME_ROOMS.get(id).fetch(`https://room.internal${internalPath}`, {
    method: request.method,
    headers: {
      "Content-Type": "application/json",
      "X-Client-IP": request.headers.get("CF-Connecting-IP") || "unknown",
    },
    body: body || "{}",
  });
  return withCors(response, cors);
}

function withCors(response, cors) {
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(cors)) headers.set(key, value);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

function allowedOrigins(env) {
  return String(env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}

function isOriginAllowed(request, env) {
  const origin = request.headers.get("Origin");
  if (!origin) return true;
  const allowed = allowedOrigins(env);
  return allowed.includes("*") || allowed.includes(origin);
}

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin");
  const allowed = isOriginAllowed(request, env);
  return {
    "Access-Control-Allow-Origin": allowed && origin ? origin : "null",
    "Access-Control-Allow-Methods": "GET,POST,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
    "Cache-Control": "no-store",
  };
}

function json(payload, status = 200, headers = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...headers },
  });
}

function generateRoomCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let token = "";
  for (const byte of bytes) token += alphabet[byte % alphabet.length];
  return `NBR-${token}`;
}

function generatePassword() {
  const values = new Uint32Array(1);
  crypto.getRandomValues(values);
  return String(1000 + (values[0] % 9000));
}

function randomToken(byteLength = 24) {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function sha256(value) {
  const bytes = new TextEncoder().encode(String(value));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function sanitizeSelection(selection) {
  if (!selection || typeof selection !== "object") return null;
  const main = CHARACTER_IDS.has(selection.main) ? selection.main : null;
  const support = CHARACTER_IDS.has(selection.support) && selection.support !== main ? selection.support : null;
  return main && support ? { main, support } : null;
}

function sanitizeTrack(trackId) {
  return TRACK_IDS.has(trackId) ? trackId : null;
}

function sanitizeInput(input) {
  if (!input || typeof input !== "object") return null;
  const x = Number(input.x);
  const y = Number(input.y);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  return {
    x: Math.max(0, Math.min(900, x)),
    y: Math.max(600, Math.min(1200, y)),
    vx: Math.max(-42, Math.min(42, Number(input.vx) || 0)),
    vy: Math.max(-42, Math.min(42, Number(input.vy) || 0)),
    active: Boolean(input.active),
    contact: Boolean(input.contact),
    seq: Math.max(0, Math.floor(Number(input.seq) || 0)),
    sentAt: Math.max(0, Math.floor(Number(input.sentAt) || 0)),
  };
}

export class GameRoom extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx = ctx;
    this.env = env;
    try {
      this.ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
    } catch (_) {}
  }

  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/internal/directory/list" && request.method === "GET") return this.directoryList();
    if (url.pathname === "/internal/directory/register" && request.method === "POST") return this.directoryRegister(request);
    if (url.pathname === "/internal/directory/unregister" && request.method === "POST") return this.directoryUnregister(request);
    if (url.pathname === "/internal/create" && request.method === "POST") return this.create(request);
    if (url.pathname === "/internal/join" && request.method === "POST") return this.join(request);
    if (url.pathname === "/internal/leave" && request.method === "POST") return this.leave(request);
    if (url.pathname === "/internal/close" && request.method === "DELETE") return this.closeByHttp(request);
    if (url.pathname.match(/^\/api\/rooms\/NBR-[A-Z2-9]{6}\/ws$/) && request.method === "GET") {
      return this.connectWebSocket(request);
    }
    return json({ error: "Room route not found" }, 404);
  }

  async create(request) {
    const input = await safeJson(request);
    const code = String(input.code || "").toUpperCase();
    const password = String(input.password || "");
    if (!ROOM_CODE_PATTERN.test(code) || !PASSWORD_PATTERN.test(password)) {
      return json({ error: "建立房間資料格式錯誤。" }, 400);
    }

    const existing = await this.ctx.storage.get("room");
    const now = Date.now();
    if (existing && existing.status !== "closed" && existing.expiresAt > now) {
      return json({ error: "Room code collision" }, 409);
    }

    await this.ctx.storage.deleteAll();
    const hostToken = randomToken();
    const room = {
      code,
      passwordHash: await this.hashCredential(password),
      hostTokenHash: await this.hashCredential(hostToken),
      guestTokenHash: null,
      status: "waiting",
      createdAt: now,
      lastActivityAt: now,
      expiresAt: this.nextExpiry(now),
      lobby: {
        host: { ready: false, selection: null, musicTrack: "fire" },
        guest: { ready: false, selection: null },
      },
      match: null,
    };
    await this.saveRoom(room);
    await this.setDirectoryAvailability(room, true);
    return json({
      ok: true,
      room: { code, password, createdAt: room.createdAt, expiresAt: room.expiresAt },
      hostToken,
    }, 201);
  }

  async join(request) {
    const room = await this.getLiveRoom();
    if (!room) return json({ error: "找不到房間，可能已過期或已被取消。" }, 404);
    if (room.status === "closed") return json({ error: "房間已關閉。" }, 410);
    if (room.guestTokenHash) return json({ error: "房間已有第二名玩家。" }, 409);

    const input = await safeJson(request);
    const password = String(input.password || "");
    if (!PASSWORD_PATTERN.test(password)) return json({ error: "密碼格式錯誤。" }, 400);

    const rateKey = await this.rateKey(request.headers.get("X-Client-IP") || "unknown");
    const rate = await this.ctx.storage.get(rateKey) || { count: 0, windowStart: Date.now(), blockedUntil: 0 };
    const now = Date.now();
    if (rate.blockedUntil > now) {
      const seconds = Math.ceil((rate.blockedUntil - now) / 1000);
      return json({ error: `密碼錯誤次數過多，請 ${seconds} 秒後再試。` }, 429);
    }

    const valid = await this.hashCredential(password) === room.passwordHash;
    if (!valid) {
      const next = now - rate.windowStart > JOIN_WINDOW_MS
        ? { count: 1, windowStart: now, blockedUntil: 0 }
        : { ...rate, count: rate.count + 1 };
      if (next.count >= JOIN_MAX_FAILURES) next.blockedUntil = now + JOIN_BLOCK_MS;
      await this.ctx.storage.put(rateKey, next);
      return json({ error: "房間密碼錯誤。" }, 401);
    }

    await this.ctx.storage.delete(rateKey);
    const guestToken = randomToken();
    room.guestTokenHash = await this.hashCredential(guestToken);
    room.status = "full";
    room.lobby.guest = { ready: false, selection: null };
    room.match = null;
    this.touch(room);
    await this.saveRoom(room);
    await this.setDirectoryAvailability(room, false);
    await this.broadcastState(room);
    return json({
      ok: true,
      room: { code: room.code, createdAt: room.createdAt, expiresAt: room.expiresAt },
      guestToken,
    });
  }

  async leave(request) {
    const room = await this.getLiveRoom();
    if (!room) return json({ ok: true, alreadyClosed: true });
    const input = await safeJson(request);
    const tokenHash = await this.hashCredential(String(input.token || ""));
    if (!room.guestTokenHash || tokenHash !== room.guestTokenHash) {
      return json({ error: "離房憑證無效。" }, 403);
    }

    room.guestTokenHash = null;
    room.status = "waiting";
    room.lobby.guest = { ready: false, selection: null };
    room.lobby.host.ready = false;
    room.match = null;
    this.touch(room);
    await this.saveRoom(room);
    await this.setDirectoryAvailability(room, true);
    this.closeRoleSockets("guest", 4002, "Guest left room");
    await this.broadcastState(room);
    return json({ ok: true });
  }

  async closeByHttp(request) {
    const room = await this.ctx.storage.get("room");
    if (!room) return json({ ok: true, alreadyClosed: true });
    const input = await safeJson(request);
    const tokenHash = await this.hashCredential(String(input.token || ""));
    if (tokenHash !== room.hostTokenHash) return json({ error: "只有房主可以關閉房間。" }, 403);
    await this.closeRoom("房主已取消房間。");
    return json({ ok: true });
  }

  async connectWebSocket(request) {
    const room = await this.getLiveRoom();
    if (!room) return json({ error: "房間不存在或已過期。" }, 404);
    if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") {
      return json({ error: "Expected WebSocket" }, 426);
    }

    const token = new URL(request.url).searchParams.get("token") || "";
    const tokenHash = await this.hashCredential(token);
    let role = null;
    if (tokenHash === room.hostTokenHash) role = "host";
    else if (room.guestTokenHash && tokenHash === room.guestTokenHash) role = "guest";
    if (!role) return json({ error: "房間連線憑證無效。" }, 401);

    this.closeRoleSockets(role, 4001, "Replaced by a newer connection");
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.ctx.acceptWebSocket(server, [role]);
    server.serializeAttachment({ role, connectedAt: Date.now() });

    this.touch(room);
    await this.saveRoom(room);
    server.send(JSON.stringify({ type: "welcome", role, room: this.publicState(room) }));
    await this.broadcastState(room);
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(webSocket, rawMessage) {
    const attachment = webSocket.deserializeAttachment() || {};
    const role = attachment.role;
    if (!role) return;

    const size = typeof rawMessage === "string"
      ? new TextEncoder().encode(rawMessage).byteLength
      : rawMessage?.byteLength || 0;
    if (size > MAX_REALTIME_MESSAGE_BYTES) {
      this.sendError(webSocket, "即時同步封包過大。");
      return;
    }

    let message;
    try {
      message = JSON.parse(typeof rawMessage === "string" ? rawMessage : new TextDecoder().decode(rawMessage));
    } catch (_) {
      return;
    }

    const room = await this.getLiveRoom();
    if (!room) {
      webSocket.send(JSON.stringify({ type: "room-closed", reason: "房間已過期。" }));
      webSocket.close(4000, "Room expired");
      return;
    }

    if (message.type === "request-state") {
      webSocket.send(JSON.stringify({ type: "room-state", room: this.publicState(room) }));
      return;
    }

    if (message.type === "heartbeat") {
      webSocket.send(JSON.stringify({ type: "heartbeat-ack", now: Date.now(), echo: message.sentAt || 0 }));
      return;
    }

    if (message.type === "close-room" && role === "host") {
      await this.closeRoom("房主已關閉房間。");
      return;
    }

    if (message.type === "leave-room" && role === "guest") {
      room.guestTokenHash = null;
      room.status = "waiting";
      room.lobby.guest = { ready: false, selection: null };
      room.lobby.host.ready = false;
      room.match = null;
      this.touch(room);
      await this.saveRoom(room);
      await this.setDirectoryAvailability(room, true);
      webSocket.close(4002, "Guest left room");
      await this.broadcastState(room);
      return;
    }

    if (message.type === "lobby-update") {
      if (room.match && ["countdown", "playing"].includes(room.match.status)) {
        this.sendError(webSocket, "對戰已開始，不能再修改選角或歌曲。");
        return;
      }
      const selection = sanitizeSelection(message.selection);
      if (!selection) {
        this.sendError(webSocket, "選角資料不完整。");
        return;
      }
      const next = {
        ready: Boolean(message.ready),
        selection,
      };
      if (role === "host") {
        next.musicTrack = sanitizeTrack(message.musicTrack)
          || sanitizeTrack(room.lobby.host.musicTrack)
          || selection.main;
      }
      room.lobby[role] = next;
      room.match = null;
      this.touch(room);
      await this.saveRoom(room);
      await this.broadcastState(room);
      return;
    }

    if (message.type === "start-battle") {
      if (role !== "host") {
        this.sendError(webSocket, "只有房主可以開始對戰。");
        return;
      }
      const connections = this.roleConnections();
      const ready = Boolean(room.lobby.host?.ready && room.lobby.guest?.ready);
      const selectionsReady = Boolean(room.lobby.host?.selection && room.lobby.guest?.selection);
      if (!connections.host || !connections.guest || !ready || !selectionsReady) {
        this.sendError(webSocket, "雙方必須保持連線並完成選角與準備。");
        return;
      }
      if (room.match && ["countdown", "playing"].includes(room.match.status)) {
        webSocket.send(JSON.stringify({
          type: "battle-start",
          match: room.match,
          delayMs: Math.max(0, room.match.startAt - Date.now()),
          room: this.publicState(room),
        }));
        return;
      }
      const musicTrack = sanitizeTrack(message.musicTrack)
        || sanitizeTrack(room.lobby.host.musicTrack)
        || room.lobby.host.selection.main;
      room.lobby.host.musicTrack = musicTrack;
      room.match = {
        id: randomToken(8),
        status: "countdown",
        startAt: Date.now() + START_DELAY_MS,
        musicTrack,
        createdAt: Date.now(),
        winnerRole: null,
      };
      this.touch(room);
      await this.saveRoom(room);
      const payload = JSON.stringify({
        type: "battle-start",
        match: room.match,
        delayMs: START_DELAY_MS,
        room: this.publicState(room),
      });
      this.broadcastRaw(payload);
      return;
    }

    if (message.type === "battle-input" && role === "guest") {
      if (!this.matchAllowsRealtime(room, message.matchId)) return;
      const input = sanitizeInput(message.input);
      if (!input) return;
      this.sendToRole("host", JSON.stringify({ type: "remote-input", matchId: room.match.id, input }));
      return;
    }

    if (message.type === "battle-skill" && role === "guest") {
      if (!this.matchAllowsRealtime(room, message.matchId)) return;
      const source = message.source === "support" ? "support" : "main";
      this.sendToRole("host", JSON.stringify({ type: "remote-skill", matchId: room.match.id, source }));
      return;
    }

    if (message.type === "battle-state" && role === "host") {
      if (!this.matchAllowsRealtime(room, message.matchId)) return;
      if (!message.snapshot || typeof message.snapshot !== "object") return;
      if (room.match.status === "countdown") {
        room.match.status = "playing";
        this.touch(room);
        await this.saveRoom(room);
      }
      this.sendToRole("guest", JSON.stringify({
        type: "battle-state",
        matchId: room.match.id,
        snapshot: message.snapshot,
      }));
      return;
    }

    if (message.type === "battle-event" && role === "host") {
      if (!this.matchAllowsRealtime(room, message.matchId)) return;
      this.sendToRole("guest", JSON.stringify({
        type: "battle-event",
        matchId: room.match.id,
        event: message.event || null,
      }));
      return;
    }

    if (message.type === "battle-finished" && role === "host") {
      if (!this.matchAllowsRealtime(room, message.matchId)) return;
      const winnerRole = message.winnerRole === "guest" ? "guest" : "host";
      room.match.status = "ended";
      room.match.winnerRole = winnerRole;
      room.match.endedAt = Date.now();
      room.lobby.host.ready = false;
      room.lobby.guest.ready = false;
      this.touch(room);
      await this.saveRoom(room);
      this.broadcastRaw(JSON.stringify({
        type: "battle-ended",
        match: room.match,
        room: this.publicState(room),
      }));
      await this.broadcastState(room);
      return;
    }

    if (message.type === "return-lobby") {
      room.match = null;
      room.lobby.host.ready = false;
      room.lobby.guest.ready = false;
      this.touch(room);
      await this.saveRoom(room);
      const publicRoom = this.publicState(room);
      this.broadcastRaw(JSON.stringify({ type: "lobby-reset", room: publicRoom }));
      await this.broadcastState(room);
    }
  }

  async directoryList() {
    const now = Date.now();
    const directory = await this.ctx.storage.get("directory") || {};
    let changed = false;
    for (const [code, entry] of Object.entries(directory)) {
      if (!ROOM_CODE_PATTERN.test(code) || Number(entry?.expiresAt) <= now) {
        delete directory[code];
        changed = true;
      }
    }
    if (changed) await this.ctx.storage.put("directory", directory);
    await this.scheduleDirectoryAlarm(directory);
    const rooms = Object.values(directory)
      .sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0))
      .slice(0, 50)
      .map(({ code, createdAt, expiresAt }) => ({ code, createdAt, expiresAt }));
    return json({ ok: true, rooms, serverNow: now });
  }

  async directoryRegister(request) {
    const input = await safeJson(request);
    const code = String(input.code || "").toUpperCase();
    const createdAt = Math.max(0, Number(input.createdAt) || Date.now());
    const expiresAt = Math.max(Date.now() + 30_000, Number(input.expiresAt) || Date.now() + 30_000);
    if (!ROOM_CODE_PATTERN.test(code)) return json({ error: "房號格式錯誤。" }, 400);
    const directory = await this.ctx.storage.get("directory") || {};
    directory[code] = { code, createdAt, expiresAt };
    await this.ctx.storage.put("directory", directory);
    await this.scheduleDirectoryAlarm(directory);
    return json({ ok: true });
  }

  async directoryUnregister(request) {
    const input = await safeJson(request);
    const code = String(input.code || "").toUpperCase();
    const directory = await this.ctx.storage.get("directory") || {};
    if (directory[code]) {
      delete directory[code];
      await this.ctx.storage.put("directory", directory);
    }
    await this.scheduleDirectoryAlarm(directory);
    return json({ ok: true });
  }

  async scheduleDirectoryAlarm(directory) {
    const expiries = Object.values(directory || {}).map((entry) => Number(entry?.expiresAt) || 0).filter((value) => value > Date.now());
    if (expiries.length) await this.ctx.storage.setAlarm(Math.min(...expiries));
  }

  async setDirectoryAvailability(room, available) {
    if (!room?.code || room.code === DIRECTORY_OBJECT_NAME) return;
    const path = available ? "/internal/directory/register" : "/internal/directory/unregister";
    try {
      await directoryStub(this.env).fetch(`https://room.internal${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: room.code, createdAt: room.createdAt, expiresAt: room.expiresAt }),
      });
    } catch (_) {}
  }

  async webSocketClose() {
    const room = await this.ctx.storage.get("room");
    if (room && room.status !== "closed") await this.broadcastState(room);
  }

  async webSocketError(webSocket) {
    try { webSocket.close(1011, "WebSocket error"); } catch (_) {}
  }

  async alarm() {
    const room = await this.ctx.storage.get("room");
    if (!room) {
      await this.directoryList();
      return;
    }
    if (room.expiresAt > Date.now()) {
      await this.ctx.storage.setAlarm(room.expiresAt);
      return;
    }
    await this.closeRoom("房間閒置時間過長，已自動關閉。");
  }

  matchAllowsRealtime(room, matchId) {
    return Boolean(
      room.match &&
      room.match.id === matchId &&
      ["countdown", "playing"].includes(room.match.status)
    );
  }

  async getLiveRoom() {
    const room = await this.ctx.storage.get("room");
    if (!room || room.status === "closed") return null;
    if (room.expiresAt <= Date.now()) {
      await this.closeRoom("房間已過期。");
      return null;
    }
    return room;
  }

  async saveRoom(room) {
    await this.ctx.storage.put("room", room);
    await this.ctx.storage.setAlarm(room.expiresAt);
  }

  touch(room) {
    const now = Date.now();
    room.lastActivityAt = now;
    room.expiresAt = this.nextExpiry(now);
  }

  nextExpiry(from) {
    const configured = Number(this.env.ROOM_TTL_MINUTES || DEFAULT_TTL_MINUTES);
    const minutes = Number.isFinite(configured) ? Math.min(720, Math.max(15, configured)) : DEFAULT_TTL_MINUTES;
    return from + minutes * 60_000;
  }

  async hashCredential(value) {
    return sha256(`${this.env.PASSWORD_PEPPER || ""}|${value}`);
  }

  async rateKey(ip) {
    const digest = await sha256(`${this.env.PASSWORD_PEPPER || ""}|${ip}`);
    return `join-rate:${digest.slice(0, 24)}`;
  }

  roleConnections() {
    const result = { host: false, guest: false };
    for (const webSocket of this.ctx.getWebSockets()) {
      if (webSocket.readyState !== 1) continue;
      const role = webSocket.deserializeAttachment()?.role;
      if (role === "host" || role === "guest") result[role] = true;
    }
    return result;
  }

  publicState(room) {
    const connected = this.roleConnections();
    return {
      code: room.code,
      status: room.status,
      hostConnected: connected.host,
      guestConnected: connected.guest,
      guestReserved: Boolean(room.guestTokenHash),
      createdAt: room.createdAt,
      expiresAt: room.expiresAt,
      lobby: room.lobby,
      match: room.match,
      serverNow: Date.now(),
    };
  }

  async broadcastState(room) {
    this.broadcastRaw(JSON.stringify({ type: "room-state", room: this.publicState(room) }));
  }

  broadcastRaw(payload) {
    for (const webSocket of this.ctx.getWebSockets()) {
      if (webSocket.readyState !== 1) continue;
      try { webSocket.send(payload); } catch (_) {}
    }
  }

  sendToRole(role, payload) {
    for (const webSocket of this.ctx.getWebSockets()) {
      if (webSocket.readyState !== 1) continue;
      if (webSocket.deserializeAttachment()?.role !== role) continue;
      try { webSocket.send(payload); } catch (_) {}
    }
  }

  sendError(webSocket, error) {
    try { webSocket.send(JSON.stringify({ type: "error", error })); } catch (_) {}
  }

  closeRoleSockets(role, code, reason) {
    for (const webSocket of this.ctx.getWebSockets()) {
      if (webSocket.deserializeAttachment()?.role !== role) continue;
      try { webSocket.close(code, reason); } catch (_) {}
    }
  }

  async closeRoom(reason) {
    const room = await this.ctx.storage.get("room");
    if (room) {
      room.status = "closed";
      room.expiresAt = Date.now();
      await this.ctx.storage.put("room", room);
    }
    if (room) await this.setDirectoryAvailability(room, false);
    const payload = JSON.stringify({ type: "room-closed", reason });
    for (const webSocket of this.ctx.getWebSockets()) {
      try { webSocket.send(payload); } catch (_) {}
      try { webSocket.close(4000, reason.slice(0, 120)); } catch (_) {}
    }
    await this.ctx.storage.deleteAll();
  }
}

async function safeJson(request) {
  try { return await request.json(); } catch (_) { return {}; }
}
