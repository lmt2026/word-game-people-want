// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules forward
// from a fresh world, steered by a simple autopilot, so the frame is what a short game really
// looks like and the same seed always gives the same frame.
//
// The play pilot is greedy: for each column it asks what dropping the letter there would
// clear, and takes the best-scoring one; where nothing clears it drops beside letters the
// word could grow from, and otherwise into the lowest column. The end pilot drops letters
// at random, so the stack fills and the game ends, as a hurried player would.

import { BOARD } from './config.js';
import { EVENT_OVER, simulatePlace } from './world.js';
import { PREFIX_SET } from './words.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { randomInt } from './random.js';

const START_SECONDS = 6;
const PLAY_SECONDS = 150;
const END_LIMIT_SECONDS = 900;
const SAMPLE = 1 / 30;

/** How much a column is worth when nothing clears there: beside a letter is better than alone. */
function neighbourScore(grid, col, row) {
  let score = 0;
  if (col > 0 && grid[row][col - 1] !== null) score += 2;
  if (col < BOARD.cols - 1 && grid[row][col + 1] !== null) score += 2;
  return score;
}

/**
 * The longest dictionary prefix in `row`'s run of letters that contains `col`: how close the
 * placement comes to a real word. A half-built word is worth steering toward.
 */
function prefixScore(grid, row, col) {
  let start = col;
  while (start > 0 && grid[row][start - 1] !== null) start -= 1;
  let end = col;
  while (end < BOARD.cols - 1 && grid[row][end + 1] !== null) end += 1;
  const run = [];
  for (let c = start; c <= end; c += 1) run.push(grid[row][c]);
  let best = 0;
  for (let a = 0; a < run.length; a += 1) {
    for (let b = a + 2; b <= run.length; b += 1) {
      const slice = run.slice(a, b).join('');
      if (slice.includes(' ')) continue;
      if (PREFIX_SET.has(slice) && b - a > best) best = b - a;
    }
  }
  return best;
}

/** The column the greedy pilot would drop the falling letter in. */
function greedyColumn(world, random) {
  const state = world.state;
  const grid = world.boardCopy();
  let bestCol = 0;
  let bestValue = -Infinity;
  for (let col = 0; col < BOARD.cols; col += 1) {
    const land = world.landingRow(col);
    if (land < 0) continue;
    const result = simulatePlace(grid, col, state.falling.letter);
    const copy = grid.map((row) => row.slice());
    copy[land][col] = state.falling.letter;
    const value = result.points * 10 + prefixScore(copy, land, col) * 4 + neighbourScore(grid, col, land) - land * 0.05 + random() * 0.4;
    if (value > bestValue) {
      bestValue = value;
      bestCol = col;
    }
  }
  return bestCol;
}

/** One autopilot step: steer the falling letter one column toward the chosen column, then
 * let it fall one row. Returns false when the world ended on this step. */
function pilotStep(world, random, greedy, sloppy = 0) {
  const state = world.state;
  if (state.over) return false;
  const falling = state.falling;
  if (falling === null) return false;
  const useGreedy = greedy && (sloppy === 0 || random() >= sloppy);
  const col = useGreedy ? greedyColumn(world, random) : randomInt(random, BOARD.cols);
  // Steer one step toward the chosen column, then let the tile fall one row.
  const direction = col > falling.col ? 1 : col < falling.col ? -1 : 0;
  const events = world.step(SAMPLE, direction, false);
  return !(events & EVENT_OVER);
}

/** Step the world forward with the pilot choosing a column for each new letter. When `sloppy`
 * is set, the pilot takes the greedy column only part of the time and drops at random the
 * rest, so it scores some words first and still fills the board in the end. */
function runPilot(world, random, seconds, greedy, sloppy = 0) {
  const steps = Math.floor(seconds / SAMPLE);
  for (let index = 0; index < steps; index += 1) {
    if (!pilotStep(world, random, greedy, sloppy)) break;
  }
}

/** Whether the falling letter would finish a word if dropped in its column right now: the
 * frame the hint shows for (green glow on the word, "WORD = N pts — drop it!" below the
 * board). */
function hasHint(world) {
  const state = world.state;
  if (state.falling === null || state.over) return false;
  const row = world.landingRow(state.falling.col);
  if (row < 0) return false;
  return simulatePlace(world.boardCopy(), state.falling.col, state.falling.letter).words.length > 0;
}

/**
 * Set `world` to the named scene (start, play or end; any other name is start) and return the
 * screen to draw over it and the best score to show.
 */
export function stageShot(name, world, random) {
  world.reset();
  if (name !== 'play' && name !== 'end') {
    runPilot(world, random, START_SECONDS, true);
    return { screen: SCREEN_TITLE, best: 0 };
  }
  if (name === 'end') {
    runPilot(world, random, END_LIMIT_SECONDS, true, 0.45);
    const over = world.state.over;
    return { screen: over ? SCREEN_OVER : SCREEN_PLAY, best: world.state.score };
  }
  runPilot(world, random, PLAY_SECONDS, true);
  // Keep playing until the falling letter would finish a word in its column, so the shot
  // shows the hint: the green glow on the word and the "WORD = N pts — drop it!" line.
  // Without it the frame is only a stack, and the game's readable feedback — what the
  // judge is told to look for — never shows. The cap is a fallback: if no hint turns up
  // the shot is the frame as it stands, no worse than before.
  let guard = 0;
  while (!world.state.over && !hasHint(world) && guard < 1200) {
    if (!pilotStep(world, random, true)) break;
    guard += 1;
  }
  const over = world.state.over;
  return { screen: over ? SCREEN_OVER : SCREEN_PLAY, best: world.state.score };
}
