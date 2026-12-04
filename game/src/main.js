// Boot and the one loop: input is read every frame, the world advances in fixed 1/60 s
// steps (several in a slow frame, none in a fast one), and the renderer paints what is
// there. The game moves between four screens: title, play, paused and game over. Steering
// repeats while a key is held, with a short delay between steps, so the letter never runs
// away from the player; taps on a board column steer toward it, taps on the hold slot or
// the drop button do what they say.
//
// ?seed=N fixes the letter rain. ?shot=start|play|end (with &seed=N) stages that scene
// instead of running the loop, paints it twice and sets window.__shotReady for a screenshot.

import { BEST_KEY, BOARD, STEP, UI, comboBonus } from './config.js';
import { createRandom } from './random.js';
import { createWorld, EVENT_CLEAR, EVENT_LEVEL, EVENT_OVER, simulatePlace } from './world.js';
import { ACTION_CONFIRM, ACTION_DROP, ACTION_HOLD, ACTION_PAUSE, createInput } from './input.js';
import { createRenderer, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';
import { sounds } from './sound.js';

/** The longest frame the loop catches up on; a longer stall (a hidden tab) is dropped, not replayed. */
const MAX_FRAME = 0.25;
/** Seconds between repeated steps while a steering key is held. */
const MOVE_REPEAT = 0.13;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const random = createRandom(seed);
const world = createWorld(random);
const renderer = createRenderer(canvas);

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

/** The word the falling letter would finish if dropped in its column right now, if any.
 * The points count the combo bonus this clear would earn, so the number shown is the
 * number the player actually gets for the drop itself (a cascade after it can only add). */
function computeHint() {
  const state = world.state;
  const falling = state.falling;
  if (falling === null || state.over) return null;
  const row = world.landingRow(falling.col);
  if (row < 0) return null;
  const result = simulatePlace(world.boardCopy(), falling.col, falling.letter);
  if (result.words.length === 0) return null;
  const cells = [];
  for (const word of result.words) {
    for (let col = word.start; col < word.start + word.length; col += 1) cells.push({ row, col });
  }
  if (result.powerRow) {
    for (let col = 0; col < BOARD.cols; col += 1) {
      if (!cells.some((cell) => cell.col === col)) cells.push({ row, col });
    }
  }
  const points = result.points + comboBonus(state.combo + 1, state.level);
  return { cells, word: result.words.map((w) => w.text).join(' '), points, powerRow: result.powerRow };
}

/** How high the clear chime should climb: one step per cascade link, combo link and power row. */
function clearStep() {
  const state = world.state;
  return Math.max(0, state.lastChain - 1) + (state.lastCombo >= 2 ? 1 : 0) + (state.lastPower ? 1 : 0);
}

/** The word just found, with its chain, combo and power-row news, for the status line. */
function clearAnnouncement() {
  const state = world.state;
  const parts = [];
  if (state.wordsFound.length > 0) parts.push(`Word found: ${state.wordsFound[0].text}.`);
  if (state.lastChain > 1) parts.push(`Chain ×${state.lastChain}!`);
  if (state.lastCombo >= 2) parts.push(`Combo ×${state.lastCombo}!`);
  if (state.lastPower) parts.push('Power row!');
  parts.push(`Score ${state.score}.`);
  return parts.join(' ');
}

function runShot(name) {
  const scene = stageShot(name, world, random);
  const state = world.state;
  if (state.falling !== null) state.ghostRow = world.landingRow(state.falling.col);
  let painted = 0;
  function paint() {
    renderer.draw(state, scene.screen, scene.best, computeHint());
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas);
  let screen = SCREEN_TITLE;
  let best = readBest();
  let accumulator = 0;
  let last = performance.now();
  let moveCooldown = 0;
  let lastDirection = 0;
  let targetCol = null;

  // Screen readers (and anyone watching the page's text) hear the screen changes and each word.
  function announce(message) {
    status.textContent = message;
  }

  function startGame() {
    world.reset();
    accumulator = 0;
    moveCooldown = 0;
    lastDirection = 0;
    targetCol = null;
    screen = SCREEN_PLAY;
    sounds.unlock();
    sounds.click();
    announce('Playing. Steer the letters and spell words.');
  }

  function endGame() {
    screen = SCREEN_OVER;
    if (world.state.score > best) {
      best = world.state.score;
      saveBest(best);
    }
    sounds.over();
    announce(`Game over. Score ${world.state.score}, ${world.state.wordsCleared} words. Best ${best}.`);
  }

  function steer(direction, dt) {
    if (direction === 0) {
      lastDirection = 0;
      return;
    }
    if (direction !== lastDirection) {
      moveCooldown = 0;
      lastDirection = direction;
    }
    moveCooldown -= dt;
    if (moveCooldown <= 0) {
      world.move(direction);
      moveCooldown = MOVE_REPEAT;
    }
  }

  function steerTowardTarget(dt) {
    if (targetCol === null || world.state.falling === null) return;
    const diff = targetCol - world.state.falling.col;
    if (diff === 0) {
      targetCol = null;
      return;
    }
    steer(diff > 0 ? 1 : -1, dt);
  }

  function handleActions() {
    const actions = input.takeActions();
    if ((actions & (ACTION_CONFIRM | ACTION_DROP)) && (screen === SCREEN_TITLE || screen === SCREEN_OVER)) startGame();
    else if (actions & ACTION_DROP && screen === SCREEN_PLAY) {
      const events = world.hardDrop();
      sounds.land();
      if (events & EVENT_CLEAR) {
        const length = world.state.wordsFound.length > 0 ? world.state.wordsFound[0].text.length : 3;
        sounds.clear(length, clearStep());
        announce(clearAnnouncement());
      }
      if (events & EVENT_OVER) endGame();
      targetCol = null;
    } else if (actions & ACTION_HOLD && screen === SCREEN_PLAY) {
      world.hold();
      sounds.click();
      targetCol = null;
    } else if (actions & ACTION_PAUSE && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
    } else if (actions & (ACTION_PAUSE | ACTION_CONFIRM) && screen === SCREEN_PAUSED) {
      screen = SCREEN_PLAY;
      announce('Playing.');
    }
  }

  function handleTaps() {
    for (const tap of input.takeTaps()) {
      sounds.unlock();
      if (screen === SCREEN_TITLE || screen === SCREEN_OVER) {
        startGame();
        return;
      }
      if (screen !== SCREEN_PLAY) continue;
      if (tap.x >= UI.holdBox.x && tap.x <= UI.holdBox.x + UI.holdBox.w && tap.y >= UI.holdBox.y && tap.y <= UI.holdBox.y + UI.holdBox.h) {
        world.hold();
        sounds.click();
        targetCol = null;
        continue;
      }
      if (tap.x >= UI.dropButton.x && tap.x <= UI.dropButton.x + UI.dropButton.w && tap.y >= UI.dropButton.y && tap.y <= UI.dropButton.y + UI.dropButton.h) {
        const events = world.hardDrop();
        sounds.land();
        if (events & EVENT_CLEAR) {
          const length = world.state.wordsFound.length > 0 ? world.state.wordsFound[0].text.length : 3;
          sounds.clear(length, clearStep());
          announce(clearAnnouncement());
        }
        if (events & EVENT_OVER) endGame();
        targetCol = null;
        continue;
      }
      if (tap.x >= BOARD.x - 12 && tap.x <= BOARD.x + BOARD.cols * (BOARD.tile + BOARD.gap) && tap.y >= BOARD.y - 12 && tap.y <= BOARD.y + BOARD.rows * (BOARD.tile + BOARD.gap)) {
        const col = Math.max(0, Math.min(BOARD.cols - 1, Math.floor((tap.x - BOARD.x) / (BOARD.tile + BOARD.gap))));
        targetCol = col;
      }
    }
  }

  function step() {
    if (screen === SCREEN_TITLE) {
      world.step(STEP, 0, false);
      return;
    }
    const state = world.state;
    if (state.falling !== null) state.ghostRow = world.landingRow(state.falling.col);
    const events = world.step(STEP, 0, input.softDrop());
    if (events & EVENT_CLEAR) {
      const length = state.wordsFound.length > 0 ? state.wordsFound[0].text.length : 3;
      sounds.clear(length, clearStep());
      announce(clearAnnouncement());
    }
    if (events & EVENT_LEVEL) sounds.level();
    if (events & EVENT_OVER) endGame();
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    handleActions();
    handleTaps();
    if (screen === SCREEN_PLAY) {
      const direction = input.direction();
      if (direction !== 0) targetCol = null;
      steer(direction, dt);
      steerTowardTarget(dt);
      accumulator += dt;
      while (accumulator >= STEP && screen === SCREEN_PLAY) {
        step();
        accumulator -= STEP;
      }
    } else if (screen === SCREEN_TITLE) {
      accumulator += dt;
      while (accumulator >= STEP && screen === SCREEN_TITLE) {
        step();
        accumulator -= STEP;
      }
    } else {
      accumulator = 0;
    }
    const state = world.state;
    if (state.falling !== null) state.ghostRow = world.landingRow(state.falling.col);
    renderer.draw(state, screen, best, screen === SCREEN_PLAY ? computeHint() : null);
  }

  // Leaving the tab pauses a running game rather than letting letters fall unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
    }
  });

  announce('Letterfall. Press Space or click to start.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
