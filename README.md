# Mira and the Lantern of Tides

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/arwin0204/best-point-and-click-game-20261206/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/arwin0204/best-point-and-click-game-20261206/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A point and click adventure, built for make.fun's "Make the best point and click game" bounty ($100).

Mira, the new keeper of Tideglass Light, has one stormy evening to light the lamp before the ship *Gull* reaches the rocks. The lamp is dry, the door is locked, and old Bram — the only soul on the cliff — holds the oil and wants proof she is the keeper.

## How to play

- **Click** to walk. Click a glowing thing to use it.
- **Click an item** in the satchel (bottom strip), then click a glowing thing, to use them together.
- **Tab** cycles hotspots, **Enter** uses the focused one, **1–3** picks an item, **H** hints, **M** mutes, **Esc** puts an item away.
- The puzzle, in story order: show Bram the Keeper's Letter → he gives you the Oil Can → unlock the lighthouse door with the Brass Key → feed the lamp its Oil. Bram remembers what you did, and his lines change after each step.
- The Gull closes on the rocks while you play. Light the lamp in time.

## Play it

```
node serve.ts
```

Then open http://localhost:8080. No build step, no network request: every asset is drawn and sounded in code.

## Hand it in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## Screenshots

The three screenshots in `screenshots/` are real renders of this game's own code in a desktop browser, staged by `game/src/shots.js` through `?shot=start|play|end&seed=1` — the same states a player reaches by playing. The first by name is the cover.

## Originality

Everything here is original: the story, the names (Mira, Bram, the Gull, Tideglass Light), the art (drawn in code), and the sounds (synthesised in code). No existing game's names, characters, art, music or levels are used.
