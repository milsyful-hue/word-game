# Nara's Word Lantern — Echo Chain, Inkwell Hints & Lantern Streaks

[![Word Game](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/competitions/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/milsyful-hue/word-game/rank.svg)](https://make.fun/competitions/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/milsyful-hue/word-game/reward.svg)](https://make.fun/competitions/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Nara, keeper of the Lexicon Lighthouse, watches her lantern words go dark.
Relight them — one riddle, one word at a time — across three chapters
(The Dimming, The Gathering Dark, The Final Flame) and 15 original riddles,
before the lantern timer runs out and dawn breaks over the bay.

## The twist: Echo Chain

Every answer's **last letter is the next answer's first letter**
(LANTERN → NEST → TIDE → ECHO → ORCHARD…). Spot the chain and you already
know the next word's opening letter — and every chained solve earns a
**+25 Echo bonus**.

## Named systems

- **Echo Chain** — chained answers earn +25 bonus each and reveal the next
  word's first letter.
- **Inkwell Hints** — ink earned by solving words; spend 15 ink to reveal a
  letter, 25 ink to swap a clue.
- **Lantern Streak** — consecutive correct answers feed the flame; the score
  multiplier grows ×1.0 → ×2.0. One miss cools it down.

## How to play

Serve `game/` with any static server (`node serve.ts`, then open
http://localhost:8080) and play with keyboard and mouse — no network, no
install. Type letters, **Enter** submits, **Backspace** clears,
**H** hints (15 ink), **S** swaps the clue (25 ink), **Space** starts,
**P** pauses. Letter tiles are clickable too.

## Layout

- `game/index.html` — the page and the three screens (title / play / end)
- `game/styles.css` — all presentation
- `game/src/config.js` — tuning numbers, ranks, palette
- `game/src/words.js` — the original 15-riddle bank in 3 rounds
- `game/src/state.js` — Echo Chain, Inkwell Hints, Lantern Streak, timer, score
- `game/src/input.js` — keyboard and mouse input, queued actions
- `game/src/render.js` — DOM rendering (crisp text, no canvas)
- `game/src/shots.js` — staged screenshot scenes (real play, fixed moves)
- `game/src/main.js` — boot and the game loop
- `main.ts` — copies `game/` and `screenshots/` to `/output` and writes
  `dossier.json` with the vendored make.fun library
- `screenshots/` — 3 real renders: how-to-play, a round in progress, the end
