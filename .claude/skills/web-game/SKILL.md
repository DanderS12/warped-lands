---
name: web-game
description: Build and change this three.js web game (Vite + TypeScript) with AI Game Dev's live game tools - run it, see it, read its state and logs, drive its input, playtest it.
---

# Web game (three.js + Vite + TypeScript)

This project is a browser game: `index.html` loads `src/main.ts`, which builds a three.js scene. Vite serves it with
hot reload; AI Game Dev runs it with its own Node.js and shows it in the game view.

## What it started from

`src/main.ts` is one of the app's starters (the user or `create_project`'s `starter` chose it): `empty` (a blank
white page: the canvas, a scene, a camera and the frame loop, nothing in it) or a sample scene to build on —
`island`, `checker`, `studio`, `blueprint`. Its top comment says what to replace with the game (the sample
object or group) and what can stay. A sample keeps its tunables in `settings` (`game_state` name `settings`); a
drifting orbit camera stops for good at the first drag or zoom (set `settings.drift = 0`, or pause with
`game_time`, for screenshots that compare). None has a player, input or a server: add what the game needs.

## Running it

- The app runs the game: `create_project` normally already started this project and registered its live tools in
  the same task (its result says so and lists them; load them with ToolSearch). Otherwise connect the project (`editor_connection`): the
  app installs dependencies and starts the game's dev server. Editing a file reloads the game by itself (Vite HMR);
  nothing to restart.
- **Never run the game yourself** (no `npm run dev`/`vite`, browser, Playwright, CDP or `curl`): the app's run
  is the one the game view, the user and the `game_*` tools see.
- Outside the app, `npm run dev` still works (without the live tools).
- To add a library the game needs (physics, UI, audio, networking), run `npm install <library>` in this project's
  folder: there your shell's `npm` and `node` are the app's own (`command -v npm` names a path under
  `.ai-game-dev/engines/node`). If `npm` there is missing or not the
  app's (its Node.js is not downloaded yet), add the library to `package.json` instead and call
  `editor_connection.connect` with `restart: true` (a plain connect joins the running game): the relaunch installs
  dependencies with the app's own Node.js whenever `package.json` changed. Prefer small, maintained libraries; keep
  vanilla three.js unless the user asks otherwise.

## Seeing and driving the game (live tools, while it runs)

- `game_status`, `game_logs` (console, errors, HMR reloads), `game_screenshot` (the canvas), `game_scene` (the
  three.js scene tree, read without game code), `game_state` (values the game exposes), `game_eval`.
- `game_input` (keyboard, mouse, touch, gamepad), `game_time` (pause, step frames, time scale), `game_playtest`
  (scripted input + frame steps + assertions + screenshots in one report). Prefer a deterministic playtest over
  guessing: pause time, step frames, assert on exposed state.
- `game_reload` reloads the page; `game_perf` reads FPS, frame time and `renderer.info`.
- `game_open` shows the game (a panel or window of the app, a browser window, or a headless browser for tests; several
  at once for multiplayer), `game_close` closes one. The app opens one view by itself the first time the chat connects
  to the game. `game_input_trusted` sends input the browser treats as the user's own (pointer lock, fullscreen, audio
  start need it) into a view `game_open` opened.

## The bridge SDK (`aigd`, typed in `aigd.d.ts`)

The app injects a global `aigd` while it runs the game. It is absent in a plain `npm run dev` or build, so always
use `window.aigd?.` (a bare `aigd` throws where it is not defined):

```ts
window.aigd?.expose("player", player);         // game_state reads player's current fields
window.aigd?.marker("level-loaded", { level }); // a named moment in the logs
```

Expose the objects a test needs (player, score, level); name meshes (`mesh.name = "Player"`) so `game_scene` is
readable.

## Before you finish: play the start the way a player does

After `game_reload`, start the game through its own start screen and check that it began (`game_state` or a
screenshot). A start button must work by click, not only by a key: `game_input` reaches only the canvas, so press an
HTML button with `game_eval` (`document.querySelector("#start")?.click()`) or `game_input_trusted`. One start check
and one move check are enough; fix what fails before you end.

## three.js guidance

- One `WebGLRenderer` with `setAnimationLoop`; scale movement by the frame's delta time (clamp it, e.g. 50 ms).
- Dispose geometries, materials and textures you remove (`.dispose()`), or GPU memory grows.
- Put assets in `public/` (served at `/`) or import them from `src/` (Vite fingerprints them).
- Keep `devicePixelRatio` capped (2) and resize the renderer on `resize`.

## A server part (multiplayer, saves, an API)

No starter has one. When the user asks for multiplayer or a server, follow the `web-multiplayer` skill: a
reviewed game server and WebSocket client the app runs beside the game (`"aigd": { "server": "<npm script>" }`) and
proxies at `/__server/` on the game's own origin, plus how to test several players at once.
