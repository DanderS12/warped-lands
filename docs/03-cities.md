# Aurelhall — The Golden City

> v0.3 — first city layout. Built from `tSB5ONwl`, `thq2jXpf`, `zVrDQEQu`, `LnPsVP-w`, `7YBxXOIZ`, `WmGhHXLi`.
> The city's ruler is settled: **Sapphire**, Midas's sister, from the Sunken Court. The fountain statue is
> **the heir**, petrified alive.

## The job this city has to do

Aurelhall is the hero's welcome. The player has just come through a portal into a dark purple forest, walked a road
through it, and now crosses water into somewhere **warm, lit and inhabited**. Dark to gold in one walk.

It is also, permanently, **where players live**: the spawn, the shops, the character work, and the hangout. If the
game has a home screen, it is this city.

**Design rule:** every district must have a reason to stand still. A seat, a view, or something to look at. A social
game dies in a city you can only walk through.

## Shape

A stepped island city rising out of a lake, in three terraces, with a cathedral at the top. Stepped means you always
see where you are and where you are going.

- **Island:** ~260 m across. **Terraces:** three, each 8 m higher than the last (24 m total).
- **Bridge:** 160 m long, 20 m wide.
- **Walk speed:** 5.5 m/s (sprint 9). Crossing the whole city takes ~35 s — big enough to feel like a city, short
  enough that nobody dreads it.

```
                         [ CATHEDRAL ]            z -160
                              |                  (throne hall inside)
                       [ UPPER TERRACE ]          z -70
                              |
   [WEST TERRACE] ---- [ GRAND PLAZA ] ---- [THE GILDED LANTERN]   z  0
       x -62                r 45                    x +52
                              |
                       [ LOWER TERRACE / GATE ]   z  60
                              |
                        [ THE LONG BRIDGE ]       z 130..290
                              |
                       [ THE SHORE / GOLD ROAD ]  z 290..340
                              |
                     (forest, and the magic circle)
```

## The districts

### Z1 — The Shore (`z` 290 to 340)
The gold road ends at a wide shore plaza on the lake's edge. A low gatehouse with its doors open — nothing here is
fortified, because this is the one place the curse never came.

> **This is also the city's weakness.** With Midas's forces in the game (`06-skills.md`), an unfortified city is
> charming in act one and catastrophic in act three. Do not add walls now — the point is that there are none, and
> that somebody eventually has to decide whether to build them.

**Its whole job is one view.** The player rounds the last trees, the road ends, and the city sits across the water,
lit up. Composition: the bridge straight ahead, the cathedral high and gold at the centre, its reflection in the
lake. Hold that shot. This is the moment the player decides the game is worth playing.

- First NPC: **the Gatewarden**, who has been told to expect someone. (She does not know *how long* it has been.)
- **The Hound's shop** — the last building before the road, and one of the three anchor shops. The only person in
  the city who goes outside, and where every hunting party ends up. See `04-npcs-shops.md`.
- A signpost: distances to the forest, the skull gate, and the desert.
- One bench, facing the water, facing away from the city. Someone will sit there.

### Z2 — The Long Bridge (160 m)
Straight, stone, lined with lantern posts every 10 m — gold light in a chain across the water. Wide enough for a
crowd, narrow enough that you pass people.

This is the social funnel: everyone crosses it, so it is where strangers meet. Built for **leaning on the railing**
(an emote), and for the view down at the waterfalls below.

### Z3 — The Lower Terrace (gate to plaza, 70 m)
The city proper begins. Stalls, stacked lanterns, little stair-streets climbing both sides. Lived-in: laundry, cats,
planters. This is where the city sounds start — crowds, water, distant music from up the hill.

- **Aurea's fountain:** a small gold statue of a woman with her hands open, water in the palms. **This is the
  heir** — Midas's child, petrified alive and fully aware since the curse (`01-world.md`). The same figure stands
  as the colossus above the sky temples. Players will stand beside her in their first minutes and never know.

  The fountain is already called **Aurea's** — which means the city never forgot her name, only her. Treat the
  statue with that: it is not decorative, it is an occupant.
- Eight shop fronts face the plaza steps (see below).

### Z4 — The Grand Plaza (90 m across) — **the heart**
The centre of the game. Paved in gold-veined stone, ringed with arcades, open to the sky.

- **The Lantern Tree** at the centre: a great gold tree hung with hundreds of orb lamps, matching the orb lamps in
  the lounge. Players gather under it before they even know why. It is the landmark you navigate by.
- **The noticeboard:** daily quests, events, whatever the game is currently doing. In a social game this board is the
  entire content schedule.
- **Seating everywhere:** the fountain rim, arcade steps, benches under the arcade, the tree's root-bench.

### Z5 — The Gilded Lantern (east of the plaza, interior 40 × 30 m) — **the hangout**
The grand lounge from `tSB5ONwl`. Deep purple velvet armchairs, round tables, floating orb lamps, chandeliers, tall
windows onto the falls, and the stair up to the throne hall's public gallery.

**Measured for people:** 12 round tables × 4 seats = **48 seats**, plus 8 armchairs at the windows, plus the
fireplace hearth. Roughly **60 avatars** comfortable.

What it offers:
- **Sitting** with anyone at any table. Proximity chat at the table (see `07-tech.md`).
- **Orb lighting:** each table has one orb whose colour any seated player can change. Public, cheap, expressive, and
  it makes tables *identifiable* — "we're the purple-orb table."
- A **stage** at the north end for events, dances, and player performances.
- A **fireplace** with a pet NPC asleep in front of it.
- **The window bay:** the view of the falls, with two armchairs and a small table. Best seat in the game.

### Z6 — The West Terrace (`x` -62)
The balcony from `zVrDQEQu`: a gold throne-chair, a marble table, and the whole forest and gold road laid out below.

- The view back to where the player came from — you can see the road and, on a clear night, the forest's glow.
- The throne-chair is **sat-in, not owned.** Anyone can take it. That is the joke and the charm.
- Quiet zone. Lower music, no crowd sound. Where people go to talk properly.

### Z7 — The Cathedral and the Upper Terrace (`z` -70 to -160)
Gold spires, the tallest thing in the world after the skull. The upper terrace is ceremonial, with the throne hall
entered from it.

**Midas's shop stands on this terrace**, beside the cathedral — the third anchor shop, and the only one that is
shut. It opens when he wakes (`04-npcs-shops.md`), and what it sells when it does is the first thing the city
learns about the king who came back.

- **The throne hall** (`thq2jXpf`): gold, chandeliers, long dining tables, and **two emerald thrones** — Midas's,
  and **his child's**, empty beside it. The empty chair is not a memorial: **she is the statue in the fountain
  downstairs**, and this is the seat she was turned to gold for. Freeing her and walking her up to it is the
  ending the whole city is built around.
- Until the story opens it, the throne hall is a "closed for mourning" room — visible, enterable to the doorway,
  not usable. A promise, not a lock. **The mourning is real**, not a pretext: Sapphire has been holding this room
  shut for two thousand years over a niece who is still alive and a brother who is about to wake up wrong.
- **The public gallery** looks down into the hall from the lounge side (see Z5).

### Z8 — The Undercroft (behind the cathedral, `z` -170) — locked
A cracked seam in the gold floor with a stair going down, warm red light coming up it. Sealed with a golden chain.
Visible from the first hour. This is the door to the **Crimson Keep**, and to Midas.

Do not hide it. Let the player see where the story ends on day one.

### Z9 — The Water: docks and the falls
Around the island's rim: moorings, a long line of waterfalls spilling off the terrace edge into the lake below, and
boats. This is the route to the **Sunken Court** later — via water, not land.

**Sapphire's shop stands here**, at the foot of the island, staffed by silent attendants from the deep and priced
by the tide. It is the first place a player ever stands in front of her power without meeting her.

## Who runs Aurelhall

**Sapphire**, Queen of the Deep — Midas's sister — rules this city. She has never been seen in it. She lives in
the Sunken Court, in the water beneath the island, and the gold city is administered in her name.

What that gives the design, for free:

- **Every authority NPC is a proxy.** The Gatewarden, the steward, the two anchor shops: none of them can answer
  for the queen. "She decides that" is a legitimate answer to almost any question, and it is *true*.
- **The city runs on faith, not force.** Nothing here is fortified (`Z1`), no soldiers, no checkpoints. A city
  defended by nothing but the certainty that someone is minding it.
- **The player can meet her without meaning to.** The route to the Sunken Court is water, off the docks (`Z9`).
  Going for a boat ride is how you end up in front of the queen.

**The layer between her and the street is the Steward — Iriel Vane** (`04-npcs-shops.md`). She holds the throne
hall shut, the undercroft sealed, and now the keys to eight empty storefronts she has no use for. She has never met
the queen, and the shops are hers to lease.

**And the shops themselves are the players'.** There is no NPC merchant class in Aurelhall — the merchants are gold,
and the counters belong to whoever leases them.

## Shop slots (fitted in step 4)

Eight storefronts around the plaza steps. **All eight are player-owned and player-stocked** — this table is the real
estate; `04-npcs-shops.md` is how they work.

Each front still carries its original name on a worn sign, because **the person who ran it is still inside**, in
gold. A player leases the shop *with the statue in it*.

| Slot | The sign over the door | What it sold | Now |
|---|---|---|---|
| 1 | **The Tallow & Thread** | Clothes, outfit pieces | Player-run |
| 2 | **Aurum & Ash** | Jewellery, accessories, crowns | Player-run |
| 3 | **The Dye House** | Hair, colour, skin tones, makeup | Player-run |
| 4 | **The House of Small Things** | Housing and furniture items | Player-run |
| 5 | **The Cartographer** | Maps, travel, region unlocks | Player-run |
| 6 | **The Almoner** | Bank, currency exchange, storage | Player-run |
| 7 | **The Oven & Cup** | Food and drink — healing, buffs, social props | Player-run |
| 8 | **The Oddments Stall** | Rotating stock, mystery boxes, seasonal goods | Player-run |

### The three anchor shops

Not on the plaza. These stay in other hands — the floor under the economy, and the only places a new player can
learn a trade. Covered in full in `04-npcs-shops.md`.

| Shop | Where | Sells |
|---|---|---|
| **The Hound's** | `Z1` — the shore, last building before the road | The wilds: pelts, warped materials, gear, trophies |
| **Sapphire's** | `Z9` — the docks, on the water | The deep: coral, crystal, tide-materials |
| **Midas's** | `Z7` — the Upper Terrace, beside the cathedral | Royal goods — **shuttered until he wakes** |

## The first twenty minutes

1. Portal in the forest clearing → gold road north
2. Shore plaza → **the view across the water**
3. Bridge → gate → lower terrace → first NPC at the gate
4. Grand Plaza → the Lantern Tree
5. Into the Gilded Lantern → "this is where I live now"
6. Out to the West Terrace → looking back at the road you walked

That is the whole opening, and it needs no combat, no quest, and no menu.

## Build order inside the city

1. **Grand Plaza + a grey box where the lounge goes.** Proves walking, lighting, and the gold palette.
2. **The Gilded Lantern.** The hub — build it properly and early, because it is where every player ends up.
3. **The bridge and the shore.** The arrival shot.
4. **The West Terrace.** Cheapest big emotional payoff in the city.
5. **The cathedral exterior** and the sealed undercroft.
6. Everything else fills in.

## Open questions

**Resolved** (v0.3):

- ~~Who sits on the second throne?~~ — **Midas's child**, and she is not gone: she is **petrified alive** in the
  fountain at `Z3` and again as the sky-temple colossus. See `01-world.md`.
- ~~Who runs Aurelhall now?~~ — **Sapphire**, from the Sunken Court. See *Who runs Aurelhall* above.
- ~~Who is the woman in the fountain?~~ — **The heir.** The city carved a statue of a woman who was already
  standing there.

**Still open:**

- **Does the cathedral honour Cupid?** The curse came from Cupid (`01-world.md`), and this city has a cathedral
  and a mourning hall. Whoever put the king to sleep should have a place here — a shrine, a stained window, or a
  hole where one was taken out. Cheapest way to put Cupid physically in the world.
- **Can the heir be moved?** If she can be carried, the game has a heist. If she cannot leave the fountain, the
  city has a permanent hostage. This decides what freeing her actually costs.
- **What does the heir know?** She has been conscious and immobile in the middle of a city for 2000 years. She
  has heard *everything*. This is the single richest dialogue resource in the game.
- **What does the steward know?** Whether the person running the city on her behalf has ever heard her voice.
