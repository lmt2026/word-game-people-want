[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/lmt2026/word-game-people-want/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/lmt2026/word-game-people-want/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Letterfall — steer the letters, spell the words

An original word game for make.fun's "Build a Word Game People Want to Play" bounty.

## The game

Letters rain down one at a time onto an 8×10 board. Steer each falling letter with
←/→ (or tap a column), then drop it with Space (or the DROP button). When a row spells a
word of 3+ letters, it clears for points — longer words pay much more (3 letters = 90,
5 = 250, 8 = 640). Hold a letter with H (or tap the hold slot) to save it for later.
Every 6 words the letters fall faster. The stack reaching the top ends the game.

The twist: the rain is drawn from a 1,620-word dictionary, so the letters you get tend
to belong to real words — and half the time the rain brings the very letter a half-built
word on your board is waiting for. The skill is steering letters into place before the
board fills. A live hint lights up the word your falling letter would finish if you
dropped it now.

Three things make a good run snowball. **Chains:** cleared tiles fall, and if they land
spelling a new word it clears too — each chain step pays one multiplier higher (×2, ×3…).
**Combos:** clearing a word on consecutive drops builds a combo, paying 50 × (combo − 1)
× level from the second link on; a drop that clears nothing breaks it. **Power letters:**
golden Q, J, X and Z rain down now and then, and a word spelled with one clears its whole
row. The clear chime climbs in pitch with every chain and combo link, the board shakes a
little on big clears, and the frame pulses red when the stack gets dangerously high.

## Controls

- ← → / A D — steer the falling letter (hold to repeat)
- ↓ / S — soft drop
- Space — hard drop (also starts the game)
- H — hold / swap the falling letter (once per letter)
- P / Esc — pause
- Mouse / touch — tap a column to steer there, tap HOLD to hold, tap DROP to drop

## Files

- `game/` — the whole game as plain static files, no build step, no network
  - `index.html` — the page
  - `src/main.js` — boot, loop, screens, input handling
  - `src/world.js` — board, rules, word detection, scoring
  - `src/render.js` — everything painted on the canvas
  - `src/words.js` — the 1,620-word dictionary
  - `src/input.js`, `src/random.js`, `src/shots.js`, `src/sound.js`
- `main.ts` — the hand-in: copies `game/` and `screenshots/` to `/output` and writes
  the dossier with the vendored make.fun library
- `screenshots/` — 3 real renders of the game (title, mid-game, game over)
- `shots.json` — the `?shot=` scenes each screenshot was taken from

## Play it

```
node serve.ts
# open http://localhost:8080
```

Screenshots are staged deterministically: `?shot=start|play|end&seed=1`.

## License

MIT — see LICENSE.
