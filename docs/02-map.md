# Warped Lands — The World Map

> v0.4 — 22 concept images (21 unique). Corrected by the user: gold / blue / red are three **separate places**,
> red is **underground**, the purple trees are **all one forest**, and the desert is its own region.
> Decided: the magic circle is the arrival gate; the surface is one continuous world; the glitch arch is a
> **random-event site**.

## Settled by the user

| Palette / terrain | How many places | Where |
|---|---|---|
| **GOLD** | One place | Above ground — Aurelhall, the kingdom as it was |
| **BLUE / CRYSTAL** | One place | Came into being **when the curse happened** |
| **RED** | One place | **Underground**, all of it |
| **PURPLE TREES** | One place | A single great forest on the surface |
| **DESERT** | One place | Its own region, on the surface |

## The full image inventory

Every concept file, and what it is.

| File | Shows | Region |
|---|---|---|
| `tSB5ONwl` | Golden lounge: round tables, purple armchairs, orb lamps, chandelier | **Gold** — the hub |
| `thq2jXpf` | Golden throne hall, two emerald thrones | Gold |
| `7YBxXOIZ` | Golden paradise vista: floating temples, waterfalls, aurora | Gold |
| `zVrDQEQu` | Golden throne-chair balcony over the forest and the gold road | Gold |
| `LnPsVP-w` | Golden cathedral floating, skull mountain behind | Gold ↔ Skull |
| `WmGhHXLi` | The glowing golden road through the trees | Gold ↔ Forest |
| `imZJW_Vq` = `oW4esAF2` | Crystal lounge: orbs, velvet, deep blue (duplicate files) | **Blue** |
| `cbLIsDc4` | Crystal cathedral, front on, underwater light | Blue |
| `Bmw6yS5g` | Crystal balcony, jellyfish drifting past | Blue |
| `jeuDNX7a` | Crimson throne hall, a row of black thrones | **Red** |
| `vtZCw23x` | Black gothic cathedral on a rock in a lava cavern | Red |
| `SIRV1ng_` | Red terrace, red crystal orbs, the gold road far below | Red |
| `2k4nfjSU` | Dark crimson terrace over a vast canyon of floating ruins | Red |
| `lsNzbqae` | Forest garden: waterfalls, purple gothic castle, huge purple moon, velvet couch by a lantern | **Forest** |
| `jQarSyTm` | Crystal trees, close up | Forest |
| `FV2qjP4s` | Forest clearing with a **magic circle** on the ground | Forest |
| `oMBuYvZp` | Forest path winding toward the skull mountain, galaxy sky | Forest |
| `nWzCAfLh` | **Skull mountain**: green skull, its mouth is a glowing doorway, grand staircase up | **Skull gate** |
| `flyBUXlx` | Skull mountain, wider, aurora | Skull gate |
| `OS6kgZs6` | **Desert**: dunes, a twisted hermit's hut, and a huge **glitch arch** | **Desert** |
| `CD_NV-L6` | The panoramic world map | World |

## The places

### 1. Aurelhall — the Gold Place (above ground)
The cathedral city on its lake island. Throne hall, grand lounge, terraces, the gold road out front.

**The grand lounge is the Gaia-style hangout: The Gilded Lantern.** Players spawn here, sit, chat, emote.

### 2. The Forest — the purple wood (surface)
A full region, not scenery. Five images say so:
- **The garden** (`lsNzbqae`) — waterfalls, the purple gothic castle, hanging lanterns, a velvet couch under a
  giant moon. **A second, outdoor hangout.** Players can sit here in the open.
- **The road** (`WmGhHXLi`) — the gold road cutting through
- **The path** (`oMBuYvZp`) — a trail winding north toward the skull mountain, galaxy overhead
- **The clearing** (`FV2qjP4s`) — a magic circle in the ground
- **The trees** (`jQarSyTm`)

Role: the approach to Aurelhall, and the road north to the skull gate.

### 3. The Skull Gate (`nWzCAfLh`, `flyBUXlx`)
A mountain carved as a green-glowing skull. **Its mouth is an arched doorway**, with a grand staircase climbing to
it and green water pouring off the whole massif.

**This is the entrance to the underground.** The stair up to the mouth is the most dramatic approach in the art —
use it as the descent into the Red Place.

### 4. The Desert (`OS6kgZs6`)
Dunes, and two things in them:
- A **twisted root hut** with a lit doorway — a hermit lives out here. Free NPC.
- A **glitch arch**: a huge ring of magenta/cyan pixel corruption standing in the sand, like a broken portal.
  The golden city glows far off behind it.

### 5. The Sunken Court — the Blue Place (under water)
Born at the moment of the curse. Crystal cathedral, crystal lounge, jellyfish, coral. Second social hub, later.

**This is Sapphire's seat** — Midas's sister, Queen of the Deep (see `01-world.md`). She rules the gold city from
down here and has not been seen above the water in living memory. The player visits her house before they ever
meet her.

### 6. The Crimson Keep — the Red Place (underground)
Everything red, one place, below. Throne hall of black thrones, black cathedral in a lava cavern, the red terraces.

Sits **directly beneath Aurelhall** — the player descends from the gold hangout into Midas's hall.

## The two portals

The art contains **two** circular gates, and they are not the same thing:

| Gate | Where | Look |
|---|---|---|
| **The magic circle** | Forest clearing (`FV2qjP4s`) | Drawn on the ground, purple, glowing, orderly |
| **The glitch arch** | Desert (`OS6kgZs6`) | Vertical ring, magenta/cyan pixels, corrupted |

**Decided: the magic circle is the arrival gate.** The player comes through the orderly purple gate in the forest
clearing, and the opening walk — forest, gold road, the view across the water — stands as written in
`03-cities.md`.

**Decided: the glitch arch is where random events happen.** It is not a way in and not a way out. It is the place
where the world stops behaving — a standing ring of magenta and cyan corruption in the sand that fires **random
events** at whoever comes near.

That is a *design* answer rather than a lore one, and it is the stronger for it: it gives the desert a reason to
exist that no amount of scenery could.

- **It is live-ops inside the fiction.** The arch is where the game stages whatever is happening *now* — a boss
  that wandered out, a shower of loot, a storm, a stranger arriving, a curse landing on somebody.
- **It is never the same visit.** Every other landmark in the world can be learned. This one cannot, so players
  keep coming back to it, and the desert stops being the place nobody goes.
- **It is the exact opposite of the magic circle.** The circle is *order* — intended, purple, drawn deliberately
  on the ground. The arch is *corruption* — magenta, pixelated, random, standing upright. The player arrives
  through intention and then walks into an accident. The two gates are a thesis statement about the game.

**Lore still open:** *what the corruption is.* Whether the arch was always there, whether the curse left it, or
whether something found it and made a door of it.

## Travel graph

```
   SKULL GATE  (mouth = way down)
        |
   THE FOREST --(gold road)-- AURELHALL (gold, above)
        |                          |
   [clearing / portal]             | descend
        |                          v
   THE DESERT ---- glitch arch --> CRIMSON KEEP (red, underground)

   THE SUNKEN COURT (blue) -- reached through water
```

## Build order

1. **Forest edge + gold road + Aurelhall + the Gilded Lantern.** One palette, one complete loop:
   arrive, walk, reach the city, hang out.
2. **The forest garden** — the second hangout, cheap to add once the forest exists.
3. **The Sunken Court.**
4. **The Skull Gate and the Crimson Keep** — the descent.
5. Desert and sky last.

## Open questions

**Resolved:**

- The **magic circle** is the arrival gate.
- The desert and the forest are **one continuous surface** — no loading, one open world. The social game is
  better when the hangouts and the wilds are the same place and the same population.
- The **glitch arch** is a **random-event site**.

**Still open:**

- **What is the corruption in the arch?** Curse residue, or something that came from outside. The mechanic works
  without the answer; the desert's *story* does not.
- **Local or global?** Does the arch fire events only within sight of itself — making it a destination — or is
  it the visible home of a world-wide random-event system?
- **Where does the desert sit relative to the gold road?** It is east in the current sketch; the gap between the
  forest's edge and the first dune is the one piece of bare terrain nobody has designed.
