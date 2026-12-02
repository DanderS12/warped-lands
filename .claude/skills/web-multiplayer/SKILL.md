---
name: web-multiplayer
description: Add multiplayer (or any server part) to this three.js web game - a reviewed game server plus WebSocket client the app runs and proxies, and how to test several players at once. Use only when the user asks for multiplayer, a server, rooms or shared state.
---

# Multiplayer for this web game (on request)

No starter has a server. When the user asks for multiplayer, add this working starting point, then grow it
(rooms, input instead of positions, server authority, a library such as `ws` or Colyseus when the game needs more).

## How the app runs a server part

`"aigd": { "server": "<npm script>" }` in `package.json` makes the app run that npm script beside the game with its
own Node.js, give it `PORT`, restart it after a crash or when it stops answering, end it with the game, and proxy it
at `/__server/` on the game's own origin (HTTP and WebSocket): `fetch("/__server/hello")`, a WebSocket to
`new URL("/__server/ws", location.href)` with `ws:`/`wss:` as the page's scheme. Never hardcode the server's port
(phones reach the game through a tunnel, only its origin works). Read its output with `game_server_logs`; restart
it with `game_server_restart` (an edit restarts it by itself: `node --watch`).

## Steps

1. Write `server/index.mjs` and `src/multiplayer.ts` below, exactly (adapt later).
2. In `package.json` add the script `"server": "node --watch server/index.mjs"` and the entry `"aigd": { "server": "server" }`.
3. The game needs a local player the user moves (no starter has one): choose the object that is the player, or add
   one — the snippet under "A player" below (a cube the arrow keys move; its two movement lines go in the frame loop).
4. In `src/main.ts`, after the scene and the player exist (named `scene` and `player`; else adapt the call), add:
   `void import("./multiplayer").then(({ startMultiplayer }) => startMultiplayer(scene, player));`
5. Call `editor_connection.connect` with `restart: true`: the launcher reads `aigd.server` when it starts.
   `game_server_logs` then shows `game server on http://127.0.0.1:<port>`.

## Test it with several players

1. `game_open` with `target: "headless"` and `count: 2` → two view ids.
2. `game_input` with `instance: <first id>`, `actions: [{type:"key", key:"ArrowRight", frames: 30}]` moves that player
   (the game's own move keys).
3. `game_state` with `instance: <second id>`, `name: "multiplayer"` → `others` holds the first player's new
   position. `game_screenshot` of either view shows both players (the others drawn as orange boxes).
4. `game_close` each view when done; `game_server_logs` shows joins and leaves.

## A player (when the game has none)

```ts
// The local player: a cube the arrow keys / WASD move (skip this when the game has a player; pass that one instead).
const player = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0x4fc3a1 }));
player.name = "Player";
player.position.y = 0.5;
scene.add(player);
scene.add(new THREE.HemisphereLight(0xffffff, 0x445566, 2)); // lit materials need a light: skip when the scene has one
const held = new Set<string>();
window.addEventListener("keydown", (event) => { held.add(event.code); });
window.addEventListener("keyup", (event) => { held.delete(event.code); });
window.addEventListener("blur", () => { held.clear(); });
const axis = (plus: string[], minus: string[]): number => Number(plus.some((code) => held.has(code))) - Number(minus.some((code) => held.has(code)));
window.aigd?.expose("player", { position: player.position });

// In the frame loop (dt: seconds since the last frame):
//   player.position.x += axis(["ArrowRight", "KeyD"], ["ArrowLeft", "KeyA"]) * 4 * dt;
//   player.position.z += axis(["ArrowDown", "KeyS"], ["ArrowUp", "KeyW"]) * 4 * dt;
```

## server/index.mjs

```js
// The game's server part (multiplayer, saves, an API): plain Node, no dependency.
// Enable it with two package.json entries: the script  "server": "node --watch server/index.mjs"  and
//  "aigd": { "server": "server" }; AI Game Dev then runs `npm run server`
// beside the game, gives it PORT, restarts it after a crash, and the game reaches it on its own origin at /__server/
// (HTTP and WebSocket). The multiplayer example (src/multiplayer.ts) syncs every player's position over /ws.
import { createHash } from "node:crypto";
import { createServer } from "node:http";

const port = Number(process.env.PORT ?? 3001);
/** id -> { id, x, y, z, socket } */
const players = new Map();
let nextId = 1;

const server = createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  if (url.pathname === "/health") return json(res, 200, { ok: true });
  if (url.pathname === "/hello") return json(res, 200, { message: "Hello from the game server", players: players.size });
  if (url.pathname === "/players") return json(res, 200, publicPlayers());
  if (url.pathname === "/echo" && req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => { body += chunk; });
    req.on("end", () => json(res, 200, { echo: body }));
    return;
  }
  json(res, 404, { error: "not found" });
});

function json(res, status, value) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(value));
}

// --- A minimal WebSocket (RFC 6455) for small, unfragmented JSON text messages (what browsers send for them);
// a fragmented or oversized message closes the connection. Swap in a library (npm i ws) for more. ---
server.on("upgrade", (req, socket) => {
  // A client that resets the connection must not crash the server.
  socket.on("error", () => socket.destroy());
  const key = req.headers["sec-websocket-key"];
  if (new URL(req.url ?? "/", "http://localhost").pathname !== "/ws" || typeof key !== "string") {
    socket.end("HTTP/1.1 400 Bad Request\r\n\r\n", () => socket.destroy());
    return;
  }
  const accept = createHash("sha1").update(key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64");
  socket.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${accept}\r\n\r\n`);
  socket.setNoDelay(true);
  const player = { id: `p${nextId++}`, x: 0, y: 0.5, z: 0, socket };
  players.set(player.id, player);
  console.log(`${player.id} joined (${players.size} online)`);
  sendText(socket, JSON.stringify({ type: "welcome", id: player.id }));
  broadcast();
  let pending = Buffer.alloc(0);
  socket.on("data", (chunk) => {
    pending = Buffer.concat([pending, chunk]);
    for (let frame = readFrame(pending); frame; frame = readFrame(pending)) {
      pending = pending.subarray(frame.size);
      if (frame.opcode === 0x8 || frame.tooLarge || !frame.final || frame.opcode === 0x0) { socket.end(encodeFrame(0x8, Buffer.alloc(0))); return; }
      if (frame.opcode === 0x9) socket.write(encodeFrame(0xa, frame.payload));
      if (frame.opcode === 0x1) onMessage(player, frame.payload.toString("utf8"));
    }
  });
  const leave = () => {
    if (!players.delete(player.id)) return;
    console.log(`${player.id} left (${players.size} online)`);
    broadcast();
  };
  socket.on("close", leave);
});

function onMessage(player, text) {
  let message;
  try { message = JSON.parse(text); } catch { return; }
  if (message?.type !== "state") return;
  for (const axis of ["x", "y", "z"]) if (Number.isFinite(message[axis])) player[axis] = message[axis];
  broadcast();
}

const publicPlayers = () => [...players.values()].map(({ id, x, y, z }) => ({ id, x, y, z }));

function broadcast() {
  const text = JSON.stringify({ type: "players", players: publicPlayers() });
  for (const { socket } of players.values()) sendText(socket, text);
}

/** One frame of `buffer` (client frames are masked), or undefined until it is complete. */
function readFrame(buffer) {
  if (buffer.length < 2) return undefined;
  const final = (buffer[0] & 0x80) !== 0;
  const opcode = buffer[0] & 0x0f;
  const masked = (buffer[1] & 0x80) !== 0;
  let length = buffer[1] & 0x7f;
  let offset = 2;
  if (length === 126) { if (buffer.length < 4) return undefined; length = buffer.readUInt16BE(2); offset = 4; }
  else if (length === 127) { if (buffer.length < 10) return undefined; length = Number(buffer.readBigUInt64BE(2)); offset = 10; }
  if (length > 64 * 1024) return { final, opcode, tooLarge: true, payload: Buffer.alloc(0), size: buffer.length };
  const mask = masked ? buffer.subarray(offset, offset + 4) : undefined;
  if (masked) offset += 4;
  if (buffer.length < offset + length) return undefined;
  const payload = Buffer.from(buffer.subarray(offset, offset + length));
  if (mask) for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i % 4];
  return { final, opcode, payload, size: offset + length };
}

function sendText(socket, text) {
  if (!socket.destroyed) socket.write(encodeFrame(0x1, Buffer.from(text)));
}

/** One unmasked, final frame (servers never mask). */
function encodeFrame(opcode, payload) {
  const size = payload.length;
  const header = Buffer.alloc(size < 126 ? 2 : size < 65536 ? 4 : 10);
  header[0] = 0x80 | opcode;
  if (size < 126) header[1] = size;
  else if (size < 65536) { header[1] = 126; header.writeUInt16BE(size, 2); }
  else { header[1] = 127; header.writeBigUInt64BE(BigInt(size), 2); }
  return Buffer.concat([header, payload]);
}

server.listen(port, "127.0.0.1", () => console.log(`game server on http://127.0.0.1:${port}`));
```

## src/multiplayer.ts

```ts
import * as THREE from "three";

// The multiplayer example's client (server/index.mjs is its server): every player's position, synced through
// the game server's WebSocket at /__server/ws on the game's own origin. main.ts starts it.

export interface RemotePlayer { id: string; x: number; y: number; z: number }

export interface MultiplayerState {
  /** This player's id on the server (null while disconnected). */
  id: string | null;
  connected: boolean;
  /** The other players, as the server last sent them. */
  others: RemotePlayer[];
}

const SEND_EVERY_MS = 50;
/** Reconnect after 1 s, doubling up to 10 s while the server stays away. */
const RECONNECT_MS = 1000, RECONNECT_MAX_MS = 10_000;

export function startMultiplayer(scene: THREE.Scene, local: THREE.Object3D): MultiplayerState {
  const state: MultiplayerState = { id: null, connected: false, others: [] };
  const meshes = new Map<string, THREE.Mesh>();
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const material = new THREE.MeshStandardMaterial({ color: 0xe0a040 });
  let socket: WebSocket | undefined;
  let lastSent = "";
  let retryMs = RECONNECT_MS;

  function show(players: RemotePlayer[]): void {
    state.others = players.filter((p) => p.id !== state.id);
    const seen = new Set<string>();
    for (const p of state.others) {
      seen.add(p.id);
      let mesh = meshes.get(p.id);
      if (!mesh) {
        mesh = new THREE.Mesh(geometry, material);
        mesh.name = `Remote ${p.id}`;
        scene.add(mesh);
        meshes.set(p.id, mesh);
      }
      mesh.position.set(p.x, p.y, p.z);
    }
    for (const [id, mesh] of meshes) {
      if (!seen.has(id)) { scene.remove(mesh); meshes.delete(id); }
    }
  }

  function connect(): void {
    const url = new URL("/__server/ws", location.href);
    url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
    const ws = new WebSocket(url);
    socket = ws;
    ws.addEventListener("open", () => { state.connected = true; lastSent = ""; retryMs = RECONNECT_MS; });
    ws.addEventListener("message", (event) => {
      const message = JSON.parse(String(event.data)) as { type: string; id?: string; players?: RemotePlayer[] };
      if (message.type === "welcome" && message.id) state.id = message.id;
      if (message.type === "players" && message.players) show(message.players);
    });
    ws.addEventListener("close", () => {
      state.connected = false;
      state.id = null;
      show([]);
      setTimeout(connect, retryMs);
      retryMs = Math.min(retryMs * 2, RECONNECT_MAX_MS);
    });
  }

  setInterval(() => {
    if (socket?.readyState !== WebSocket.OPEN) return;
    const { x, y, z } = local.position;
    const text = JSON.stringify({ type: "state", x: +x.toFixed(3), y: +y.toFixed(3), z: +z.toFixed(3) });
    if (text !== lastSent) { socket.send(text); lastSent = text; }
  }, SEND_EVERY_MS);

  connect();
  // The agent reads what this player sees with game_state (e.g. two game_open views: move one, read the other).
  window.aigd?.expose("multiplayer", state);
  return state;
}
```
