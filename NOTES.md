# Cinderveil — design notes

Original game; all names, cards, enemies and art invented for this entry.
No external assets, fonts, libraries or network requests — system fonts,
procedural SVG/CSS art, synthesized WebAudio only.

## Structure

- `game/index.html` + `game/src/{main,data,render,audio}.js` + `style.css`
  (ES modules, no build step).
- `main.ts` — packaging: sanity-checks the card/enemy/relic counts and
  screenshot caps, copies `game/` + `screenshots/` to the output dir, writes
  `dossier.json` via `vendor/makefun-game.ts`.
- `serve.ts` — tiny static server for local play.
- `shots.json` — the four screenshot poses (`?shot=cover|map|reward|boss`),
  each a real mid-run game state rendered by the game code.

## Features

- Title screen with how-to, editable seed, best score; seeded RNG
  (mulberry32) makes map, enemies, rewards, shop and events deterministic.
- Branching 12-floor map (battle/elite/rest/shop/event/boss), visited path
  and available next rooms highlighted, road ahead visible.
- Combat: HP/Block, 3 Energy/turn, draw 5, legible cards (cost orb, name,
  type/rarity, rules text, per-card SVG art), click-card-then-target (with
  auto-target vs a single enemy), End Turn, draw/discard/exhaust counts with
  click-to-view overlays, deck overlay, 1–3 enemies with HP bars, Block,
  status chips and telegraphed intents they actually execute, floating
  damage numbers, hit shake, turn banners, combat log.
- 31 cards (28 draftable + 3 starter types; 10-card starter deck) across
  Attack/Skill/Power: Burn stacks, Vulnerable, Weak, Strength, Block
  doubling, draw, energy, exhaust, multi-hit, AoE, heal, Burn-based cost
  reduction; every card upgradeable. Reward: gold + pick 1 of 3 or skip.
- 10 relics with HUD icons + tooltips (start Block, extra draw/energy,
  on-kill healing, gold bonus, max HP, opening Weak, first-attack Burn…).
- 9 enemy types with distinct intent rotations + 2-phase boss
  (enrages at half HP: +Strength, harder hits). Floor scaling.
- Rest (heal 30% or upgrade), shop (3 cards, a relic, card removal),
  4 choice events (relic for HP, gold for a Curse card, rare card, removal…).
- Win/death screens with run stats + score; run timer and floor counter in
  HUD; `localStorage` best score; restart/new run.
- Keyboard 1–9 / Space / Enter / Esc / M; WebAudio SFX + ambient pad,
  started on first interaction, mutable.
