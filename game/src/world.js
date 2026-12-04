// Letterfall's world: the board, the falling letter, the rules that turn letters into words.
// The board is a grid of letters (or null). One letter falls at a time; the player steers it
// into a column, and when it lands, every row it touches is read for words. A run of letters
// that spells a dictionary word clears, the tiles above it drop down, and the points follow
// the word's length. The stack reaching the top ends the game.

import { BOARD, MAX_LEVEL, MAX_WORD, MIN_WORD, WORDS_PER_LEVEL, fallInterval, wordPoints } from './config.js';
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
 * The game stays luck-based, but the letters you need keep showing up.
 */
function drawLetter(world) {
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
  if (row < 0) return { words: [], points: 0 };
  copy[row][col] = letter;
  const words = findWordsInRow(copy, row);
  return { words, points: words.reduce((sum, w) => sum + wordPoints(w.length), 0) };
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

  /** Clear the words in `row`, score them, and return how many cleared. */
  function clearRow(row) {
    const words = findWordsInRow(world.grid, row);
    if (words.length === 0) return 0;
    let points = 0;
    const cells = [];
    for (const word of words) {
      points += wordPoints(word.length);
      for (let col = word.start; col < word.start + word.length; col += 1) {
        world.grid[row][col] = null;
        cells.push({ row, col });
      }
      world.wordsFound.unshift({ text: word.text, points: wordPoints(word.length) });
    }
    if (world.wordsFound.length > 8) world.wordsFound.length = 8;
    world.score += points;
    world.wordsCleared += words.length;
    world.popups.push({
      row,
      text: `+${points}  ${words.map((w) => w.text).join(' ')}`,
      age: 0,
      cells,
    });
    settle();
    const level = Math.min(MAX_LEVEL, 1 + Math.floor(world.wordsCleared / WORDS_PER_LEVEL));
    const levelled = level > world.level;
    world.level = level;
    return levelled ? -words.length : words.length;
  }

  /** Lock the falling letter into the board, clear what it spells, and spawn the next one. */
  function lock() {
    const tile = world.falling;
    const row = Math.max(0, Math.round(tile.row));
    world.grid[row][tile.col] = tile.letter;
    const cleared = clearRow(row);
    world.holdUsed = false;
    world.falling = spawnTile(world);
    // The game ends when the next letter has nowhere to fall: its column is full to the top.
    if (world.grid[0][world.falling.col] !== null) {
      world.over = true;
      return cleared === 0 ? EVENT_OVER : EVENT_CLEAR | EVENT_OVER;
    }
    if (cleared < 0) return EVENT_CLEAR | EVENT_LEVEL;
    return cleared > 0 ? EVENT_CLEAR : 0;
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
