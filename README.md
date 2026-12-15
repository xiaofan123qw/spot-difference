# spot-difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/xiaofan123qw/spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/xiaofan123qw/spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Beach Picnic** is a spot-the-difference game entered in make.fun's
"Make the best spot the difference game" bounty
(https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

Two hand-drawn canvas beach scenes sit side by side with 7 differences
between them: the umbrella stripes change colour, a seagull goes missing,
the sailboat flag flips, an extra starfish appears, the towel's stripes
become dots, the sunglasses vanish, and the palm tree leans the other way.

Click a difference on either picture and it is circled on both, with
found and remaining counters, a timer, a mistake count, a hint button
that pulses an orange ring (it costs one mistake), a shake when you
guess wrong, and restart. Keyboard play works too: focus a picture,
move the purple ring with the arrow keys, and press Enter to mark.

## Run it

Open `game/index.html` in a desktop browser. It is fully offline static
files with no network requests and no build step.

`main.ts` (Node 22) is the make.fun entry point: it copies `game/` and
`screenshots/` to `/output` and writes `dossier.json` with
`buildDossier` from `vendor/makefun-game.ts`. Locally:
`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

See STRATEGY.md for how the game was designed.

---

<sub>Entered on [make.fun](https://make.fun/?ref=witty-stork-70-9373&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
