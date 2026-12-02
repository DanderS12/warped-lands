# Warped Lands — Technology

> v0.1 — the stack, the hard parts ranked, and the build order. Written against the repo as it stands: **Vite +
> TypeScript + three.js**, with `src/main.ts` still the starter template.

## The shape of the thing

A **browser-based social MMO-lite** with combat. Not a Steam client, not a console game, not an engine project.

**Why the browser is the right call here, and not just the convenient one:** this game's whole bet is that people
drop in and stay. A link is the lowest-friction door that exists — no download, no install, no store page, and it
opens on a phone. `01-world.md` requires a Gaia-style hangout, and that product lived in a browser tab.

**What that costs us:** we inherit the browser's memory ceiling, its GPU variance, and its audio quirks. Everything
below is shaped by that.

## The stack

| Layer | Choice | Status |
|---|---|---|
| **Client** | TypeScript + three.js (r187) + Vite | **Already scaffolded** |
| **Rendering** | WebGL2, forward rendering | Default |
| **Server** | Node + TypeScript, **shared types with the client** | Proposed |
| **Transport** | Binary WebSocket | Proposed |
| **State** | Postgres for persistence, Redis for session/interest | Proposed |
| **Assets** | glTF + Draco/Meshopt, KTX2 textures | Proposed |
| **Hosting** | One region to start | Undecided — see *Decisions needed* |

**Shared TypeScript on both sides is the single highest-leverage choice in this doc.** One `protocol.ts` for
messages, one set of entity definitions, one source of truth for game rules. It removes the most common class of
bug in networked games — client and server disagreeing about what a number means.

## The hard parts, ranked honestly

1. **One continuous world with many players.** `02-map.md` committed to no loading screens. That means streaming
   and interest management, not levels.
2. **Proximity chat.** It is the feature the social game is built on, and it is also a moderation problem.
3. **Combat that feels right over a network.** Server authority costs responsiveness; client authority costs trust.
4. **Persistence of social state.** Wardrobe, housing, standing — all of it must survive and all of it is what
   players actually care about.
5. **Live-ops.** The noticeboard, the Oddments vendor and the glitch arch are all *content scheduling*. That wants
   to be data, not code.

Note that **rendering is not on this list.** three.js will handle this art style comfortably; the difficulty is
everything around it.

## World and streaming

One coordinate space. No scenes, no level loads.

- **Grid the world into cells** (~64 m). Stream by player distance with a small lookahead.
- **Three LODs per object**; the far one is an impostor billboard for anything repeated (lamps, trees, railing).
- **Instancing** for the things that come in hundreds — the bridge lanterns, the plaza arcade, the forest trees.
- **Occlusion is the real win** in a city of terraces. `03-cities.md`'s stepped island means most of the city is
  hidden behind itself most of the time — build the interior terraces so that stays true.

**Server owns the simulation; client owns presentation.** NPCs, enemies, doors and world state are authoritative
on the server. Props, particles and light flicker are client-side.

## Networking

- **Server tick: 15 Hz** for NPCs, enemies and world state. Not 60 — the game is not an esport, and the bandwidth
  is better spent on chat and presence.
- **Movement: client-predicted, server-validated.** The client moves immediately and the server caps speed and
  corrects. Full server-authoritative movement would feel bad on a browser tab; this is the standard trade and it
  is the right one for a walking game.
- **Combat: server-resolved.** Hits are raycast against capsules on the server. The client renders the result. A
  player cannot deal damage by faking a packet — which matters the moment enemies are involved.
- **Interest management: radius-based.** Only entities within ~120 m are sent, prioritised by distance and by
  relevance (a player on your friends list always counts).

**Budgets, as targets rather than promises:** 200 players per world instance; 6 KB/s down per client; 60 FPS at
1080p on a mid-range laptop from 2023.

## Proximity chat

The defining feature. Design it properly or the game is just a chat room with a walk cycle.

| Piece | Approach |
|---|---|
| **Text** | Server filters by distance and delivers to a radius. Shouting (wider radius, slower) and whispering (tiny radius) as movement options |
| **Speech bubbles** | Rendered above the head, fading with distance |
| **Voice** | **Deferred.** WebRTC mesh works to about 6 people; past that it needs an SFU, which is a whole product |
| **Moderation** | Required from day one: report, mute, and a visible log. A social game without it has a very bad first month |

**Voice is the biggest single decision left in the project.** It is the most social feature this game could have
and the most expensive to run and to moderate. Recommendation: **ship without it, design the UI for it, add it in
year two.**

## Scale and shards

- **Target: ~150 concurrent per world instance**, with the Gilded Lantern as the pressure point — `03-cities.md`
  measured it for **60 avatars** comfortable, which makes it the tightest room in the game and therefore the
  number to design the netcode against.
- **Many world instances** ("realms"). Players pick one; the social life happens per realm.
- **Account-level persistence** — wardrobe, housing, gold, standing — survives realm transfers, because players
  will move and taking their wardrobe with them is the only humane option.

**The unified-world question:** if the playerbase is small on launch, **one realm** is better than four. A social
game with nobody in the plaza is a dead game with a healthy shard list.

## Combat specifics

The three tiers in `06-skills.md` map directly onto three systems, which is why the combat design is cheap to build:

| Tier | Implementation |
|---|---|
| **Ambient** | Regional spawner — a cell knows what it can spawn, respawns on a timer |
| **Random** | The **event system** — the same system that drives the noticeboard and seasons, pointed at the arch |
| **Narrative** | Scripted spawns tied to story-mission state |

Hit resolution is server-side raycast against capsules. **No floating damage numbers** (`06`) — the client shows a
silhouette bar and status, nothing numeric, which is also cheaper to render and to sync.

## Persistence

| Stored | Where | When |
|---|---|---|
| Account, identity, pronouns | Postgres | On change |
| Character: appearance, wardrobe | Postgres | On change — **this is the one players will rage about** |
| Inventory, gold and its taint value | Postgres | On change, transactionally |
| Standing with NPCs | Postgres | On change |
| Housing | Postgres | On change, versioned so a bad placement cannot corrupt a room |
| World state (cleared areas, event history) | Redis + periodic Postgres snapshot | Continuous |

**Save on change, not on a timer.** Losing a garment to a server restart is the fastest way to lose a player.

## Live-ops as data

The content schedule already exists in the design — the noticeboard (`Z4`), the rotating Oddments vendor (`04`),
and the glitch arch (`02`). All three should read from **one server-driven content feed**:

- Events, jobs, seasonal stock and arch spawns are **data**, shipped without a client update.
- A season is a config change plus art. That is what makes a live game affordable.

## Before any code

Three prerequisites, in order:

1. **Version control.** There is no git on this machine. Six documents of locked design decisions currently have
   no history and no backup. Fix this before writing another line.
2. **A decision on art.** The concept art is 2D and gorgeous, and none of it is a 3D asset. Either we build the
   world from primitives and shaders first (fast, playable, and it will look like a design stand-in), or we
   commission models (slow, expensive, and blocks everything behind it). **Recommendation: primitives and
   lighting first.** `03-cities.md`'s emotional beats are all composition and light, and both survive grey boxes.
3. **A target player count.** Every networking decision above assumes ~150 concurrent. If this is for you and
   five friends, half the doc is unnecessary and the build gets much faster.

## Build order

Each milestone is playable, and each one proves something the design depends on.

| # | Milestone | Proves |
|---|---|---|
| **0** | A grey box you can walk around | Movement, camera, input |
| **1** | **The walk** — gold road → shore → the city across the water | Scale, lighting, the opening shot. *This is the one that decides whether the game is worth making* |
| **2** | The Grand Plaza + a grey box for the lounge | Gold palette, terraces, occlusion |
| **3** | **The Gilded Lantern** properly | The hub, seating, the reason players stay |
| **4** | **Two players see each other move** | Netcode, interest management, presence |
| **5** | **Proximity text chat** + speech bubbles | The social loop exists |
| **6** | Character creation: the circle, the reflection, the name, **Sela reading it back** | The opening |
| **7** | The eight shop UIs, openable but empty | The economy's shell |
| **8** | The forest as one continuous streamed surface | Streaming |
| **9** | **One enemy, one weapon, one fight** | Combat netcode |
| **10** | The noticeboard with three real jobs | Missions, content feed |

**Milestone 1 is the whole game in miniature.** A player walking a dark forest road and then seeing a lit gold city
across water is the shot `03-cities.md` says decides whether the game is worth playing. Build that before the
systems, and it will tell you if the art direction works in 3D at all.

## Decisions needed

These are yours, not mine, and they change the shape of everything above:

| Decision | Default if you say nothing |
|---|---|
| **Player count target** — 150 concurrent, or you and five friends? | 150 |
| **Voice chat** — now, later, or never? | Later (year two) |
| **Hosting and budget** — cloud, a VPS, or your own machine? | A single small VPS |
| **Art** — primitives first, or commission 3D? | Primitives first |
| **Moderation** — who answers a report? | Needs an answer before launch, not before milestone 5 |

## Open questions

- **Mobile.** The browser choice opens phones, and the social game would thrive there. It also means a second
  control scheme and a much tighter performance budget. Deciding late is expensive.
- **Accounts.** Anonymous play (a name, no email) is more social and much easier to abuse. Something has to be
  chosen before persistence is built.
- **How much of the world is authoritative?** A fully server-simulated city of NPCs is expensive; a client-side
  city is exploitable. The split above is a proposal, not a measurement.
- **Do realms share a plaza?** If each realm has its own Aurelhall, the spawn point is always populated but the
  city is never *one* place. If the city is shared and the wilds are instanced, the city becomes a real town and
  the wilds stay affordable. **This is the most interesting unresolved question in the doc.**
