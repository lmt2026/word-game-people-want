// Letterfall's world: the board, the falling letter, the rules that turn letters into words.
// The board is a grid of letters (or null). One letter falls at a time; the player steers it
// into a column, and when it lands, every row it touches is read for words. A run of letters
// that spells a dictionary word clears, the tiles above it drop down, and the points follow
// the word's length. The stack reaching the top ends the game.

import { BOARD, MAX_LEVEL, MAX_WORD, MIN_WORD, POWER_LETTERS, POWER_RAIN_CHANCE, POWER_ROW_BONUS_PER_TILE, WORDS_PER_LEVEL, comboBonus, fallInterval, wordPoints } from './config.js';
import { WORD_SET, nextLettersFor, sampleLetter } from './words.js';
import { randomInt } from './random.js';

export const EVENT_CLEAR = 1;
export const EVENT_OVER = 2;
export const EVENT_LEVEL = 4;

/** A falling letter: its column and its row, the row a float while it is still falling. */
function spawnTile(world) {
  const letter = world.queue.shift();
  world.queue.push(drawLetter(world));
  const col = randomInt(world.random, BOARD.cols);
  return { letter, col, row: -1 };
}

/**
 * The next letter. Half the time, when the board holds a half-built word, the rain brings
 * a letter that continues one of them; the rest of the time it is a plain dictionary sample.
 * The game stays luck-based, but the letters you need keep showing up. One drop in ten is a
 * golden power letter instead: a gamble, since Q, J, X and Z are hard to place — but a word
 * spelled with one clears its whole row.
 */
function drawLetter(world) {
  if (world.random() < POWER_RAIN_CHANCE) {
    const powers = [...POWER_LETTERS];
    return powers[randomInt(world.random, powers.length)];
  }
  if (world.random() < 0.5) {
    const wanted = [];
    for (let row = 0; row < BOARD.rows; row += 1) {
      let run = '';
      for (let col = 0; col <= BOARD.cols; col += 1) {
        const letter = col < BOARD.cols ? world.grid[row][col] : null;
        if (letter === null) {
          if (run.length >= 2) wanted.push(...nextLettersFor(run));
          run = '';
        } else run += letter;
      }
    }
    if (wanted.length > 0) return wanted[randomInt(world.random, wanted.length)];
  }
  return sampleLetter(world.random);
}

/** The row a letter dropped in `col` would land on, or -1 when the column is full. */
export function landingRow(grid, col) {
  for (let row = BOARD.rows - 1; row >= 0; row -= 1) {
    if (grid[row][col] === null) return row;
  }
  return -1;
}

/**
 * The words hidden in one row's letters, longest first at each position, never overlapping:
 * read the row left to right, take the longest dictionary word starting at each letter, and
 * skip past it when one is found.
 */
export function findWordsInRow(grid, row) {
  const letters = [];
  for (let col = 0; col < BOARD.cols; col += 1) letters.push(grid[row][col] ?? ' ');
  const found = [];
  let col = 0;
  while (col < BOARD.cols) {
    if (letters[col] === ' ') {
      col += 1;
      continue;
    }
    let word = null;
    for (let len = Math.min(MAX_WORD, BOARD.cols - col); len >= MIN_WORD; len -= 1) {
      const slice = letters.slice(col, col + len).join('');
      if (!slice.includes(' ') && WORD_SET.has(slice)) {
        word = { text: slice, start: col, length: len };
        break;
      }
    }
    if (word === null) col += 1;
    else {
      found.push(word);
      col += word.length;
    }
  }
  return found;
}

/** What placing `letter` in `col` would clear, on a copy of `grid`: the words and their points. */
export function simulatePlace(grid, col, letter) {
  const copy = grid.map((row) => row.slice());
  const row = landingRow(copy, col);
  if (row < 0) return { words: [], points: 0, powerRow: false };
  copy[row][col] = letter;
  const found = rowClearValue(copy, row, 1);
  if (found === null) return { words: [], points: 0, powerRow: false };
  return { words: found.words, points: found.points, powerRow: found.powerRow };
}

/**
 * What clearing `row` of `grid` is worth at multiplier `mult`: the words in it, their
 * points, and the cells that would vanish. A word holding a golden power letter (Q, J, X
 * or Z) clears the whole row, sweeping up every other tile in it for a bonus per tile.
 * Returns null when the row holds no word.
 */
export function rowClearValue(grid, row, mult) {
  const words = findWordsInRow(grid, row);
  if (words.length === 0) return null;
  const powerRow = words.some((word) => [...word.text].some((letter) => POWER_LETTERS.has(letter)));
  const cells = [];
  let points = 0;
  for (const word of words) {
    points += wordPoints(word.length) * mult;
    for (let col = word.start; col < word.start + word.length; col += 1) cells.push({ row, col });
  }
  if (powerRow) {
    let extra = 0;
    for (let col = 0; col < BOARD.cols; col += 1) {
      if (grid[row][col] !== null && !cells.some((cell) => cell.col === col)) {
        extra += 1;
        cells.push({ row, col });
      }
    }
    points += extra * POWER_ROW_BONUS_PER_TILE * mult;
  }
  return { words, points, cells, powerRow };
}

export function createWorld(random) {
  const world = {
    random,
    grid: [],
    falling: null,
    queue: [],
    hold: null,
    holdUsed: false,
    fallTimer: 0,
    score: 0,
    level: 1,
    wordsCleared: 0,
    wordsFound: [],
    over: false,
    popups: [],
    /** Consecutive drops that cleared a word: the combo streak (0 when the last drop cleared nothing). */
    combo: 0,
    /** How deep the last drop's cascade ran (1 = the drop's own clear, 2+ = chain clears). */
    lastChain: 0,
    /** The combo the last drop ended at, for the sound and the announcement. */
    lastCombo: 0,
    /** Whether the last drop cleared a whole row with a power letter. */
    lastPower: false,
    /** Board shake left over from the last clear, in pixels; decays to zero. */
    shake: 0,
  };

  function emptyGrid() {
    return Array.from({ length: BOARD.rows }, () => Array(BOARD.cols).fill(null));
  }

  function reset() {
    world.grid = emptyGrid();
    world.queue = [drawLetter(world), drawLetter(world)];
    world.hold = null;
    world.holdUsed = false;
    world.fallTimer = 0;
    world.score = 0;
    world.level = 1;
    world.wordsCleared = 0;
    world.wordsFound = [];
    world.over = false;
    world.popups = [];
    world.combo = 0;
    world.lastChain = 0;
    world.lastCombo = 0;
    world.lastPower = false;
    world.shake = 0;
    world.falling = spawnTile(world);
  }

  /** Drop every tile above each cleared cell down until the board is settled. */
  function settle() {
    for (let col = 0; col < BOARD.cols; col += 1) {
      let write = BOARD.rows - 1;
      for (let row = BOARD.rows - 1; row >= 0; row -= 1) {
        if (world.grid[row][col] !== null) {
          world.grid[write][col] = world.grid[row][col];
          if (write !== row) world.grid[row][col] = null;
          write -= 1;
        }
      }
    }
  }

  /**
   * Clear every word on the board at multiplier `mult`, one pass: each row is read, its
   * words vanish, and the score for the pass is returned. The board is not settled here;
   * the caller settles and runs another pass, which is how cascades happen.
   */
  function clearPass(mult) {
    let points = 0;
    let words = 0;
    let power = false;
    const cells = [];
    const found = [];
    for (let row = 0; row < BOARD.rows; row += 1) {
      const value = rowClearValue(world.grid, row, mult);
      if (value === null) continue;
      points += value.points;
      words += value.words.length;
      power = power || value.powerRow;
      cells.push(...value.cells);
      found.push(...value.words.map((word) => ({ text: word.text, points: wordPoints(word.length) * mult })));
    }
    if (words === 0) return null;
    for (const cell of cells) world.grid[cell.row][cell.col] = null;
    for (const word of found) world.wordsFound.unshift(word);
    if (world.wordsFound.length > 8) world.wordsFound.length = 8;
    return { points, words, power, cells, found };
  }

  /**
   * Lock the falling letter into the board and resolve everything it sets off: the drop's
   * own clear, then cascade passes — after each settle, tiles that fell into new words
   * clear again, each pass paying one multiplier higher (×2, ×3, …). Words cleared on
   * consecutive drops build the combo, which pays a bonus from the second link on; a drop
   * that clears nothing breaks it. Returns event flags for what happened.
   */
  function lock() {
    const tile = world.falling;
    const row = Math.max(0, Math.round(tile.row));
    world.grid[row][tile.col] = tile.letter;
    let chain = 0;
    let totalPoints = 0;
    let totalWords = 0;
    let power = false;
    let mult = 1;
    for (;;) {
      const pass = clearPass(mult);
      if (pass === null) break;
      chain += 1;
      totalPoints += pass.points;
      totalWords += pass.words;
      power = power || pass.power;
      const label = chain > 1 ? `CHAIN ×${chain}! ` : '';
      const powerLabel = pass.power ? 'POWER ROW! ' : '';
      world.popups.push({
        row,
        text: `+${pass.points}  ${label}${powerLabel}${pass.found.map((w) => w.text).join(' ')}`,
        age: 0,
        cells: pass.cells,
      });
      settle();
      mult += 1;
    }
    const levelBefore = world.level;
    if (totalWords > 0) {
      world.combo += 1;
      const bonus = comboBonus(world.combo, world.level);
      if (bonus > 0) {
        totalPoints += bonus;
        world.popups.push({ row: Math.max(0, row - 1), text: `COMBO ×${world.combo}!  +${bonus}`, age: 0, cells: [] });
      }
      world.score += totalPoints;
      world.wordsCleared += totalWords;
      world.level = Math.min(MAX_LEVEL, 1 + Math.floor(world.wordsCleared / WORDS_PER_LEVEL));
      world.lastChain = chain;
      world.lastCombo = world.combo;
      world.lastPower = power;
      world.shake = Math.min(7, 2 + chain + (power ? 2 : 0));
    } else {
      world.combo = 0;
      world.lastChain = 0;
      world.lastCombo = 0;
      world.lastPower = false;
    }
    world.holdUsed = false;
    world.falling = spawnTile(world);
    // The game ends when the next letter has nowhere to fall: its column is full to the top.
    if (world.grid[0][world.falling.col] !== null) {
      world.over = true;
      if (totalWords === 0) return EVENT_OVER;
      return world.level > levelBefore ? EVENT_CLEAR | EVENT_LEVEL | EVENT_OVER : EVENT_CLEAR | EVENT_OVER;
    }
    if (totalWords === 0) return 0;
    return world.level > levelBefore ? EVENT_CLEAR | EVENT_LEVEL : EVENT_CLEAR;
  }

  function move(direction) {
    if (world.over || world.falling === null) return;
    const next = world.falling.col + direction;
    if (next < 0 || next >= BOARD.cols) return;
    const row = Math.max(0, Math.floor(world.falling.row));
    if (world.grid[row] !== undefined && world.grid[row][next] !== null && row >= 0) return;
    world.falling.col = next;
  }

  function hold() {
    if (world.over || world.falling === null || world.holdUsed) return;
    const current = world.falling.letter;
    world.falling.letter = world.hold ?? drawLetter(world);
    world.hold = current;
    world.holdUsed = true;
    world.falling.row = -1;
    world.fallTimer = 0;
  }

  function hardDrop() {
    if (world.over || world.falling === null) return 0;
    const row = landingRow(world.grid, world.falling.col);
    if (row < 0) {
      world.over = true;
      return EVENT_OVER;
    }
    world.falling.row = row;
    return lock();
  }

  /**
   * Advance the world by `dt` seconds. The falling letter drops a row every fallInterval;
   * holding Down multiplies the speed. Returns event flags for what happened this step.
   */
  function step(dt, direction, softDrop) {
    for (const popup of world.popups) popup.age += dt;
    world.popups = world.popups.filter((popup) => popup.age < 1.2);
    world.shake = Math.max(0, world.shake - dt * 18);
    if (world.over || world.falling === null) return 0;
    if (direction !== 0) move(direction);
    const speed = softDrop ? fallInterval(world.level) / 6 : fallInterval(world.level);
    world.fallTimer += dt;
    let events = 0;
    while (world.fallTimer >= speed && !world.over) {
      world.fallTimer -= speed;
      const nextRow = Math.floor(world.falling.row) + 1;
      const land = landingRow(world.grid, world.falling.col);
      if (nextRow > land) {
        world.falling.row = land;
        events |= lock();
        break;
      }
      world.falling.row = nextRow;
    }
    return events;
  }

  /** A snapshot of the board for the autopilot to reason about, without touching the world. */
  function boardCopy() {
    return world.grid.map((row) => row.slice());
  }

  reset();
  return {
    state: world,
    reset,
    step,
    move,
    hold,
    hardDrop,
    landingRow: (col) => landingRow(world.grid, col),
    boardCopy,
  };
}
