# Warped Lands — Technology

> v0.2 — adds the **player economy**: eight player-run shops, three anchors, and what it takes to hold other
> players' property safely.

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
| **Shop lease, stock and prices** | Postgres | **Transactionally, with the item ledger** — see *The player economy* |
| World state (cleared areas, event history) | Redis + periodic Postgres snapshot | Continuous |

**Save on change, not on a timer.** Losing a garment to a server restart is the fastest way to lose a player.

## The player economy

Added in v0.2: **eight player-run shops plus three anchors** (`04-npcs-shops.md`). This is the most demanding
social system in the game, and it is not a shop UI — it is a small marketplace holding other players' property.

| System | Why it is the hard part |
|---|---|
| **Leases** | Who holds a front, for how long, and what happens when rent is missed. **Rent is the only recurring charge in the game** and therefore the economy's money sink |
| **Stock** | Items live in a shop, not a character. They must survive logout, crash and realm transfer |
| **Pricing** | Per item, set by the owner. Never trusted from a client |
| **Transactions** | **Atomic.** Item duplication is the bug that ends a player economy, and it is almost always caused by trusting a client's inventory |
| **Inspection** | A customer must be able to see and understand what they are buying. No blind boxes in player shops |
| **Staffing** | A shop is **only open when a player is standing in it** — owner or hired help. Deliberate, and see below |

**Three rules that prevent most of the disasters:**

1. **Item identity is global and server-issued.** Every item has one unique id for its whole life. Copying an id,
   or accepting an id from a client, is how dupe bugs happen.
2. **The server owns the ledger.** Stock counts, prices and sales are authoritative. The client renders and
   requests; it never decides.
3. **A shop with nobody in it is closed.** This is a design decision with a technical enforcement: no offline
   automation, no passive income. It keeps the shops inside the social loop, and it means a shop's stock can be
   stored server-side without ever needing to "run" while its owner is away.

**Do not build trading between strangers as an afterthought.** A direct player-to-player trade window is where
scams live; shop sales are safe by construction because the price is public and fixed by the seller. Prefer
shops, and add direct trade later with a confirmation step if it turns out players want it.

## Live-ops as data

The content schedule already exists in the design — the noticeboard (`Z4`), the rotating Oddments vendor (`04`),
and the glitch arch (`02`). All three should read from **one server-driven content feed**:

- Events, jobs, seasonal stock and arch spawns are **data**, shipped without a client update.
- A season is a config change plus art. That is what makes a live game affordable.

## Hosting: website → app

The planned path is **GitHub → Vercel → website → phone app**, and it mostly works — with one hard constraint that
decides the architecture, so it is worth knowing now rather than at launch.

### Vercel cannot host the game server

Vercel is built for static sites and short-lived serverless functions. **It cannot hold a persistent WebSocket
connection**, and this game is a permanent connection with 150 players on it. This is not a limitation to work
around; it is the wrong tool for that half of the job.

**The split that does work:**

| Piece | Host | Notes |
|---|---|---|
| **Game client** (Vite build, static) | **Vercel** | Perfect fit. Free tier is fine to start, instant deploys from GitHub, preview URLs per branch |
| **Game server** (Node + WebSocket) | Railway, Fly.io, Render, or a small VPS | Needs to stay running. Roughly one always-on process per world instance |
| **Database** | Managed Postgres + Redis | Neon/Supabase and Upstash both have usable free tiers |
| **Domain + TLS** | Any registrar | **WSS, not WS.** An HTTPS client cannot open an insecure socket |

**Practical consequence:** the client needs a `VITE_SERVER_URL` config so preview deploys can point at a staging
server and production at the real one. Build that in on day one — retrofitting it later touches every connection.

### The path to an app

Three steps, in order, and each one is optional until you want the next:

1. **Website** — a Vercel deploy. Already the plan.
2. **PWA** — add a manifest and a service worker and the site installs to a phone home screen with no store, no
   review and no fee. For a social game this is the highest-value half-step and it costs an afternoon.
3. **Store app** — wrap the same build with **Capacitor** (iOS + Android) once the game is worth putting in a store.
   Capacitor exists precisely for this: one web codebase, real native shells, no rewrite.

**Do not plan for a native rewrite.** The browser choice in this doc was made partly so that step 3 stays a wrapper
rather than a second game.

### Cost note

Nothing here requires money to start. Vercel's free tier, a free-tier Postgres and Redis, and one small server is
enough to run milestone 1 through milestone 5. The first real bill arrives when a world instance needs to stay up
for real players, and by then it is one small server, not a fleet.

## Before any code

Three prerequisites, in order:

1. ~~**Version control.**~~ **Done** — git installed, repo initialised on `main`, first commit made. Push to
   GitHub when a remote exists.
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
| **7** | **One player shop, end to end** — lease a front from the Steward, stock it, sell one thing, get paid | The whole economy in miniature. Get this right before eight of them |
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
| **Hosting and budget** — cloud, a VPS, or your own machine? | **Vercel for the client, one small always-on server for the game** (see *Hosting*) |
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
