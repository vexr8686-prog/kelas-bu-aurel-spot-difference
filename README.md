# Kelas Bu Aurel — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/vexr8686-prog/kelas-bu-aurel-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/vexr8686-prog/kelas-bu-aurel-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

An original spot-the-difference game drawn entirely in code: two near-identical
pictures side by side, green markers on the differences you find, a counter of
how many remain, three levels (Bu Aurel's classroom, the school garden, the
library corner), hints, timer, score, and synthesized sounds. It plays offline
in a desktop browser from static files — no network requests, no image or audio
assets, mouse and keyboard both supported.

Entry for the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

## Play

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `game/index.html` directly in a desktop browser.

- Mouse: click a difference in either picture.
- Keyboard: arrow keys / WASD move the ring, Enter or Space marks a spot.
- `H` hint (3 per level), `R` restart, `P` pause, `M` sound, `1`–`3` level.

## Hand in (what the bounty grader runs)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored make.fun
library in `vendor/makefun-game.ts` (copied byte for byte from the official
kit, unmodified).

## Layout

- `main.ts` — entrypoint that builds the dossier.
- `serve.ts` — tiny static server for local play-testing.
- `game/index.html`, `game/src/game.js`, `game/src/scenes.js`, `game/src/style.css`
  — the game. Every picture is vector shapes drawn on a canvas in code.
- `screenshots/` — 4 renders of the game (classroom, garden, library, level complete).
- `shots.json` — the staged scenes behind the screenshots (`?shot=…`).
- `vendor/makefun-game.ts` — the kit's library, unchanged.
- `LICENSE` — MIT.

## License

MIT — see [LICENSE](LICENSE).

---

Built with an AI coding agent for [make.fun](https://make.fun).
