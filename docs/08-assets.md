# Warped Lands — Asset Plan

> v0.1 — what art exists, what is missing, and what to make first. Tied to the build order in `07-tech.md`.

## What exists today

| Asset | Count | What it gives us |
|---|---|---|
| Region concepts (`concepts/`) | 22 | Gold, blue, red, forest, desert, skull gate — **places, mood, palette** |
| Sapphire (`Sapphire/`) | 6 | **One character, completely covered** — sheet, turnarounds, expressions, palette, motifs |
| 3D models | **0** | Nothing to put in the engine |
| Character designs | **1 of ~12** | Sapphire only |
| Props, clothing, enemies, UI | **0** | — |

**The gap in one line:** we have the *places* and one person. We do not have the props, the clothes, most of the
people, the enemies, or the interface.

**Sapphire's concept sheet is the template to copy.** Front/back/side, an expression grid, a palette strip, close-up
details, symbol sheet and power concepts, all on one page. If every character arrives like that, the game gets much
easier to build. `Sapphire, Queen of the Deep Concept Sheet.webp` is the reference standard — hand it to anyone
making more.

## What is missing, ranked by what it unblocks

### Tier 0 — blocks milestone 1 ("the walk")

`07-tech.md` says milestone 1 is the shot that decides whether this game is worth making: the player comes down the
gold road and sees the lit city across the water.

| Asset | Why | Status |
|---|---|---|
| **The arrival shot** — the shore, looking across the lake at Aurelhall | `03-cities.md` calls it the moment the player decides the game is worth playing. We have the road *from a balcony* (`zVrDQEQu`), not this | **Missing** |
| **Aurelhall skyline** — the city seen from ground level, cathedral high, reflection in the water | The floating-temple art (`LnPsVP-w`, `7YBxXOIZ`) is a different, airier city | **Missing** |
| **Lighting key** — the gold palette at day, dusk and night | The whole game is one palette per region; we need the values, not just the vibe | **Missing** |
| **Modular city pieces** — terrace wall, arch, stair, railing, lamppost, bridge span | Buildable from primitives, but a 2D guide for proportions saves weeks | **Missing** |

### Tier 1 — the hub (milestone 3)

| Asset | Notes |
|---|---|
| **The Gilded Lantern** | Interior concept exists (`tSB5ONwl`) — excellent. Needs a **prop breakdown**: 12 round tables, 4 seats each, orb lamps, chandeliers, the hearth, the stage, the window bay |
| **The Lantern Tree** | `Z4`'s landmark — the thing players navigate by. **No art at all** |
| **The Grand Plaza and Lower Terrace** | 90 m plaza, arcades, shop fronts, Aurea's fountain. **No art** |
| **The Long Bridge** | 160 m, lantern posts every 10 m, the railing people lean on. **No art** |
| **The West Terrace** | `zVrDQEQu` covers the throne-chair balcony. Good enough |

### Tier 2 — the people (milestones 6 and 8)

**This is the biggest hole in the project and the most valuable thing you can make.**

| Character | What is needed | Why it matters |
|---|---|---|
| **Midas** | **Sheet: uncorrupted, and corrupted.** Side by side | *The title character has no design at all.* Everything in the game is about him and we do not know what he looks like |
| **The heir / Aurea** | Sheet, plus **the fountain statue** and **the sky colossus** | She is petrified in a public square — the single most important object in the city, in two sizes |
| **Sela** the Gatewarden | Sheet | The first person the player ever speaks to |
| **Iriel Vane** the Steward | Sheet | The best dialogue in the game, and the one character who can carry authority |
| **Cupid** | Sheet | The reason for everything, and completely undesigned |
| **The shopkeepers** | One sheet, all eight together | They are the economy; they need to read as distinct at a glance |
| **The hermit** | Sheet | One character, one hut, one notebook |
| **Ondrej** the Ferryman | Sheet | The door to Sapphire's content |
| **Player base + clothing layers** | Base body, and a **layer breakdown** | **The wardrobe IS the progression system** (`06-skills.md`). Clothing must be modelled to stack, not painted on |

### Tier 3 — enemies and combat

| Asset | Notes |
|---|---|
| **Curse-warped creatures** (3–4 designs) | Things the curse made. The ambient tier — they set the tone of the wilds |
| **Arch spawn** (2–3 designs) | Glitch/corruption aesthetic: magenta, cyan, pixel. Deliberately unlike everything else |
| **Midas's forces** (3–4 designs) | The narrative tier. Glamorous and awful — gold that fights |
| **Weapon families** (4) | Gold-steel, wood, tide, crystal. *Proposal* — `06-skills.md` flags them as unconfirmed |

### Tier 4 — interface

Creation screen (the circle and the reflection), nameplate, chat and speech bubbles, shop layout, noticeboard,
inventory. All missing, all cheap to design, all expensive to change later.

## If you can only make three things

1. **Midas** — corrupt and uncorrupt. He is the game.
2. **The arrival shot** — the shore, the city across the water. It proves the art direction works in play.
3. **Aurea, the statue** — because a player will stand next to her in their first five minutes and never know, and
   that only works if she looks like a person.

## What format helps most

- **Characters:** one-page sheets in Sapphire's format. Turnarounds, expressions, palette, close-ups.
- **Environments:** one wide establishing image, plus two or three detail crops at what the player can actually
  reach (the bench, the railing, the door). Detail crops matter more than another wide shot.
- **Lighting notes:** time of day and where the light comes from. In a game that signals region by colour, light is
  the primary storytelling tool.
- **3D:** glTF, real-world scale in metres. `03-cities.md` already commits to numbers — 5.5 m/s walking, 260 m
  island, 8 m terraces, 160 m bridge. Keep everything to that scale.

## What I can generate myself

I have image generation available and can produce concept art directly into the project — turnaround sheets,
environment studies, palettes, enemy designs — in the same style as the existing concepts. That is faster than
commissioning and it is free to iterate.

**Recommended:** let me generate the three things in the list above first, so the art direction is proven before any
budget goes anywhere. Say the word and I'll start with Midas.
