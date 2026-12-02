// Types of AI Game Dev's game bridge: a global the app injects when it runs the game (absent in a plain
// `npm run dev` or a production build), so always call it as `window.aigd?.…` (a bare `aigd` throws there).
interface AigdSdk {
  /** Let the agent read a live value of the game by name (`game_state`). Pass the object itself; it is read when asked. */
  expose(name: string, value: unknown): void;
  /** Stop exposing a value. */
  unexpose(name: string): void;
  /** Record a named moment (level loaded, player died) the agent can wait for and see in the logs. */
  marker(name: string, data?: unknown): void;
}

interface Window {
  aigd?: AigdSdk;
}
