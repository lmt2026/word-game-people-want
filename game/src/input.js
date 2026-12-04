// Keyboard and pointer input for Letterfall. Held keys steer the falling letter; one-shot
// presses (drop, hold, pause, confirm) are queued as bit flags and taken once by the loop, so
// a press between two frames is never lost and never counted twice. Pointer taps are reported
// in the canvas's logical 1280x720 coordinates, so the loop can tell a board column from a
// button no matter how the page is scaled.

import { VIEW } from './config.js';

export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;
export const ACTION_DROP = 4;
export const ACTION_HOLD = 8;

const LEFT = new Set(['ArrowLeft', 'KeyA']);
const RIGHT = new Set(['ArrowRight', 'KeyD']);
const DOWN = new Set(['ArrowDown', 'KeyS']);
const CONFIRM = new Set(['Enter']);
const DROP = new Set(['Space']);
const HOLD = new Set(['KeyH']);
const PAUSE = new Set(['KeyP', 'Escape']);

export function createInput(canvas) {
  let left = false;
  let right = false;
  let down = false;
  let actions = 0;
  let taps = [];

  window.addEventListener('keydown', (event) => {
    if (LEFT.has(event.code)) left = true;
    else if (RIGHT.has(event.code)) right = true;
    else if (DOWN.has(event.code)) down = true;
    else if (DROP.has(event.code)) {
      if (!event.repeat) actions |= ACTION_DROP;
    } else if (HOLD.has(event.code)) {
      if (!event.repeat) actions |= ACTION_HOLD;
    } else if (CONFIRM.has(event.code)) {
      if (!event.repeat) actions |= ACTION_CONFIRM;
    } else if (PAUSE.has(event.code)) {
      if (!event.repeat) actions |= ACTION_PAUSE;
    } else return;
    event.preventDefault();
  });
  window.addEventListener('keyup', (event) => {
    if (LEFT.has(event.code)) left = false;
    else if (RIGHT.has(event.code)) right = false;
    else if (DOWN.has(event.code)) down = false;
  });
  // A key released while the tab is hidden never sends keyup: let go of everything on blur.
  window.addEventListener('blur', () => {
    left = false;
    right = false;
    down = false;
  });

  // Pointer taps, converted to logical coordinates with the same "contain" fit the renderer
  // uses, so a tap on a column or a button lands where the player aimed.
  canvas.addEventListener('pointerdown', (event) => {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width / VIEW.width, rect.height / VIEW.height);
    const offsetX = (rect.width - VIEW.width * scale) / 2;
    const offsetY = (rect.height - VIEW.height * scale) / 2;
    taps.push({
      x: (event.clientX - rect.left - offsetX) / scale,
      y: (event.clientY - rect.top - offsetY) / scale,
    });
  });

  return {
    /** -1 for left, 1 for right, 0 for neither or both. */
    direction() {
      return (right ? 1 : 0) - (left ? 1 : 0);
    },
    /** Whether the soft-drop key is held. */
    softDrop() {
      return down;
    },
    /** The one-shot presses since the last call, as ACTION_* flags. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    /** The pointer taps since the last call, in logical coordinates. */
    takeTaps() {
      const taken = taps;
      taps = [];
      return taken;
    },
  };
}
