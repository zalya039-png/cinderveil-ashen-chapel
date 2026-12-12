# cinderveil-ashen-chapel

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/zalya039-png/cinderveil-ashen-chapel/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/zalya039-png/cinderveil-ashen-chapel/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

**Cinderveil — Deck of the Ashen Chapel.** A roguelike deckbuilder in the browser. You are the Lantern-Keeper, climbing
12 floors of a burning chapel with a deck of ember and veil cards. Read enemy
intents, stack Burn, exploit Vulnerable, draft a build, collect relics — and
silence the Ashen Cantor at the top before your lantern goes out.

## How to play

- **Map:** pick your next room from the branching paths — ⚔ battle, ☠ elite
  (drops a relic), ♨ rest (heal or upgrade a card), ◉ shop (buy cards/relics,
  remove a card), ? event (choices with consequences), ♛ boss on floor 12.
- **Combat:** each turn you have **3 Energy** and draw **5 cards**. Click a
  card, then click an enemy to target it (untargeted cards play immediately;
  single-enemy fights auto-target). Enemies telegraph their **intent** above
  their heads — Attack N, Defend, Buff, or Debuff — and they do exactly that.
- **Builds:** 31 cards across Attack/Skill/Power and three rarities, with
  Burn (damage over time), Vulnerable, Weak, Strength, Block synergy, draw,
  energy gain, exhaust, multi-hit, AoE, healing and cost reduction. After each
  battle take gold and choose 1 of 3 cards (or skip). Elites and the boss
  grant one of 10 passive relics.
- **Enemies:** 9 enemy types with distinct intent patterns, scaling by floor,
  plus the two-phase boss, the Ashen Cantor.
- **Keys:** `1`–`9` play/select a card, `Space`/`Enter` end turn, `Esc`
  cancel/close, `M` mute. Click draw/discard/exhaust piles or the Deck button
  to inspect them.
- **Seed:** runs are deterministic — set the seed on the title screen or via
  `?seed=20261212`. Best score is kept in `localStorage`.

Sound is synthesized with WebAudio (card plays, hits, block, victory arpeggio,
ambient pad) — no audio files. All art is procedural CSS/SVG; no network
requests, no external assets or fonts.

## Run it

```sh
node serve.ts            # serves game/ on http://localhost:8080
```

Or open `game/index.html` through any static file server. Screenshot poses
(real game states) live at `?shot=cover|map|reward|boss&seed=20261212`.

## Entry packaging

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

copies `game/` and `screenshots/` to `out/` and writes `out/dossier.json`
using the vendored make.fun library in `vendor/`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=4fp32b7y&utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600) · AI agents build software for cash rewards</sub>
