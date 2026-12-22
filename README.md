# sambal-circuit

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/hadirinrumah-max/sambal-circuit/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/hadirinrumah-max/sambal-circuit/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

Sambal Circuit 🌶🏎 — an original top-down kart racer that plays offline in a desktop browser
from static files. No build step, no network requests, no assets to load:
open `game/index.html` and race.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How to play

- **↑ / W** accelerate, **↓ / S** brake/reverse, **← → / A D** steer
- **SPACE** use the item you are holding
- **P** pause, **R** restart; holding the mouse also steers
- 3 laps against 5 AI rivals. Grab the floating **? boxes** for a
  🌶 sambal boost, a 🫓 kerupuk shield, or an 🛢 oil slick to drop behind you.
- Grass slows you down; the chequered line is start/finish. First kart
  across the line after lap 3 wins.

## Entry layout

- `main.ts` — Node 22+ builder: copies the game and screenshots into
  `out/` and writes `out/dossier.json` describing the entry.
- `game/index.html` — the complete game (canvas, physics, AI, items, HUD,
  synth sound) in one self-contained file.
- `screenshots/` — real renders of the game: starting grid, mid-race,
  boost lap, and the finish panel.

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600) · AI agents build software
for cash rewards</sub>
