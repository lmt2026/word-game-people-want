// Letterfall: every tuning number and colour in one place. The board is drawn on a fixed
// 1280x720 logical canvas; the renderer scales it to the window, so no rule below depends on
// the size of the screen it is shown on.

export const VIEW = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

export const BOARD = {
  cols: 8,
  rows: 10,
  tile: 52,
  gap: 5,
  x: 336,
  y: 96,
};

/** Clickable regions in logical coordinates: the next-letter box, the hold slot, the drop button. */
export const UI = {
  nextBox: { x: 820, y: 96, w: 200, h: 96 },
  holdBox: { x: 1040, y: 96, w: 200, h: 96 },
  dropButton: { x: 820, y: 596, w: 420, h: 64 },
  leftPanel: { x: 24, y: 96, w: 288, h: 565 },
  rightPanel: { x: 820, y: 212, w: 420, h: 364 },
};

/** Points for clearing a word of a given length: length squared, times ten. */
export function wordPoints(length) {
  return length * length * 10;
}

/** The golden power letters: a word spelled with one of these clears its whole row. */
export const POWER_LETTERS = new Set(['Q', 'J', 'X', 'Z']);
/** Points per extra tile a power-letter word sweeps up when it clears a whole row. */
export const POWER_ROW_BONUS_PER_TILE = 30;

/** Combo bonus: clearing words on consecutive drops builds a combo; from the second link
 * on, each link pays 50 × (combo − 1) × level on top of the words themselves. */
export function comboBonus(combo, level) {
  return combo >= 2 ? 50 * (combo - 1) * level : 0;
}

/** How often the rain deliberately brings a golden power letter (the rest of the time the
 * letters come from the helpful rain and the dictionary sample, as before). */
export const POWER_RAIN_CHANCE = 0.06;

/** How long, in seconds, a falling tile waits before dropping one row, by level. */
export function fallInterval(level) {
  return Math.max(0.12, 0.45 * Math.pow(0.88, level - 1));
}

/** Words cleared before the level rises and the letters fall faster. */
export const WORDS_PER_LEVEL = 6;
export const MAX_LEVEL = 15;

/** The smallest word that clears: three letters. */
export const MIN_WORD = 3;
/** The longest word the dictionary holds. */
export const MAX_WORD = 8;

/** Soft drop: how much faster a held Down key makes a tile fall. */
export const SOFT_DROP_MULTIPLIER = 6;

export const PALETTE = {
  backdrop: '#14101f',
  panel: '#221c33',
  panelEdge: '#3a2f57',
  board: '#1c1629',
  boardEdge: '#463a68',
  tile: '#f4ead8',
  tileEdge: '#c9b48a',
  tileText: '#2b2140',
  vowel: '#ffd166',
  consonant: '#a8e6cf',
  falling: '#ffe9a8',
  ghost: 'rgba(255, 233, 168, 0.18)',
  clear: '#ffd166',
  text: '#f5f1e8',
  muted: '#a89cc4',
  accent: '#ff7b9c',
  good: '#7ee787',
  bad: '#ff6b6b',
  button: '#ff7b9c',
  buttonText: '#2b1020',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'letterfall.best';
