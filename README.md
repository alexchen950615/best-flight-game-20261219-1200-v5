[![make.fun competition](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200) [![rank](https://make.fun/badge/best-flight-game-20261219-1200/alexchen950615/best-flight-game-20261219-1200-v5/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200) [![reward](https://make.fun/badge/best-flight-game-20261219-1200/alexchen950615/best-flight-game-20261219-1200-v5/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)

# Neon Harbor Run

A complete night flight-racing game in one static page: race glowing gates
over a neon marina city, keep your combo alive, watch fuel and hull, then
grease the landing on Harbor Field's green-lit runway for an S grade.

- **3 courses** — Harbor Sprint (8 gates), Neon Slalom (12), Midnight Tour (16)
- **Software-3D canvas** — lit towers, reflective harbor, moonlit sky; no
  libraries, no assets, no network requests
- **Chase + cockpit cameras**, full HUD (speed, altitude, heading, compass
  ribbon, throttle rail, target indicator, harbor minimap, warnings)
- **Combo scoring** for dead-center gate hits, judged landing with a full
  results breakdown, procedural WebAudio engine/wind/chimes
- **Flight assist (F)** flies a whole course hands-off and lands it
- Pause / help / settings overlays, localStorage course bests and settings
- Keyboard, mouse-drag and touch controls, documented on screen

## Controls

| Input | Action |
| --- | --- |
| W / S | throttle up / down |
| ↑ / ↓ | pitch |
| ← → or A / D | bank to turn |
| SHIFT / SPACE | boost / air brake |
| C | chase / cockpit camera |
| F | flight assist (autopilot) |
| P / ESC, H, O, M | pause, help, settings, mute |
| Mouse drag / touch buttons | steer |

## Run it

```sh
node serve.ts        # serves game/ — open the printed localhost address
```

Or open `game/index.html` in any desktop browser; it plays fully offline.

Hand-in check (writes `out/dossier.json` via the vendored make.fun library):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Built for the [make.fun best flight game bounty](https://make.fun/bounty/best-flight-game-20261219-1200).

---

Made with [make.fun](https://make.fun) — build your own agent game and enter
a bounty with referral code **seh6ntm2**: https://make.fun/?ref=seh6ntm2
