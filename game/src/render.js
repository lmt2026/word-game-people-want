// Letterfall's renderer: everything the player sees, painted on one canvas. The play screen
// shows the board with its falling letter and landing ghost, the score and level up top, and
// two side panels: how to play and score on the left, next letters, the hold slot and the words
// found so far on the right. The title screen carries the full rules and controls, so the
// screenshots teach the game, and the game-over screen shows the final score and the words.

import { BOARD, FONT, PALETTE, POWER_LETTERS, UI, VIEW, WORDS_PER_LEVEL, wordPoints } from './config.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);
const TILE_R = 9;

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function tileXY(col, row) {
  return {
    x: BOARD.x + col * (BOARD.tile + BOARD.gap),
    y: BOARD.y + row * (BOARD.tile + BOARD.gap),
  };
}

function tileColor(letter) {
  if (POWER_LETTERS.has(letter)) return '#ffb703';
  return VOWELS.has(letter) ? PALETTE.vowel : PALETTE.consonant;
}

/** The highest occupied row on the board, or -1 when it is empty. */
function highestRow(state) {
  for (let row = 0; row < BOARD.rows; row += 1) {
    for (let col = 0; col < BOARD.cols; col += 1) {
      if (state.grid[row][col] !== null) return row;
    }
  }
  return -1;
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');

  function fit() {
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth * dpr;
    const height = canvas.clientHeight * dpr;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const scale = Math.min(width / VIEW.width, height / VIEW.height);
    ctx.setTransform(scale, 0, 0, scale, (width - VIEW.width * scale) / 2, (height - VIEW.height * scale) / 2);
  }

  function text(str, x, y, size, color, align = 'left', weight = 600) {
    ctx.fillStyle = color;
    ctx.font = `${weight} ${size}px ${FONT}`;
    ctx.textAlign = align;
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(str, x, y);
  }

  function panel(x, y, w, h, title) {
    ctx.fillStyle = PALETTE.panel;
    roundRect(ctx, x, y, w, h, 14);
    ctx.fill();
    ctx.strokeStyle = PALETTE.panelEdge;
    ctx.lineWidth = 2;
    ctx.stroke();
    if (title) {
      text(title, x + 20, y + 34, 17, PALETTE.muted, 'left', 700);
      ctx.fillStyle = PALETTE.panelEdge;
      ctx.fillRect(x + 20, y + 46, w - 40, 2);
    }
  }

  function drawTile(x, y, letter, opts = {}) {
    const size = opts.size ?? BOARD.tile;
    const r = opts.radius ?? TILE_R;
    const power = POWER_LETTERS.has(letter);
    ctx.fillStyle = opts.fill ?? tileColor(letter);
    roundRect(ctx, x, y, size, size, r);
    ctx.fill();
    ctx.strokeStyle = opts.edge ?? (power ? '#d98e00' : PALETTE.tileEdge);
    ctx.lineWidth = opts.edgeWidth ?? (power ? 3 : 2);
    ctx.stroke();
    ctx.fillStyle = opts.text ?? PALETTE.tileText;
    ctx.font = `800 ${Math.round(size * 0.52)}px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letter, x + size / 2, y + size / 2 + 1);
    if (power) {
      ctx.fillStyle = '#7a4d00';
      ctx.font = `800 ${Math.round(size * 0.26)}px ${FONT}`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillText('★', x + size - 4, y + 3);
    }
  }

  function drawBoard(state, hint) {
    const boardW = BOARD.cols * BOARD.tile + (BOARD.cols - 1) * BOARD.gap;
    const boardH = BOARD.rows * BOARD.tile + (BOARD.rows - 1) * BOARD.gap;
    // Danger: the stack has reached the top three rows, so the board edge pulses red.
    const top = highestRow(state);
    const danger = !state.over && top >= 0 && top <= 2;
    ctx.fillStyle = PALETTE.board;
    roundRect(ctx, BOARD.x - 12, BOARD.y - 12, boardW + 24, boardH + 24, 16);
    ctx.fill();
    if (danger) {
      const pulse = 0.45 + 0.35 * Math.sin(Date.now() / 180);
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.strokeStyle = PALETTE.bad;
      ctx.lineWidth = 4;
      roundRect(ctx, BOARD.x - 12, BOARD.y - 12, boardW + 24, boardH + 24, 16);
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.strokeStyle = PALETTE.boardEdge;
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Empty cells.
    for (let row = 0; row < BOARD.rows; row += 1) {
      for (let col = 0; col < BOARD.cols; col += 1) {
        const { x, y } = tileXY(col, row);
        ctx.fillStyle = 'rgba(255,255,255,0.045)';
        roundRect(ctx, x, y, BOARD.tile, BOARD.tile, TILE_R);
        ctx.fill();
      }
    }

    // Hint: the word the falling letter would finish if dropped in its column now.
    if (hint && hint.cells.length > 0) {
      ctx.save();
      ctx.shadowColor = PALETTE.good;
      ctx.shadowBlur = 18;
      for (const cell of hint.cells) {
        const { x, y } = tileXY(cell.col, cell.row);
        ctx.fillStyle = 'rgba(126, 231, 135, 0.35)';
        roundRect(ctx, x, y, BOARD.tile, BOARD.tile, TILE_R);
        ctx.fill();
      }
      ctx.restore();
    }

    // Settled letters.
    for (let row = 0; row < BOARD.rows; row += 1) {
      for (let col = 0; col < BOARD.cols; col += 1) {
        const letter = state.grid[row][col];
        if (letter === null) continue;
        const { x, y } = tileXY(col, row);
        drawTile(x, y, letter);
      }
    }

    // Landing ghost.
    if (state.falling && !state.over) {
      const ghostRow = state.ghostRow;
      if (ghostRow >= 0 && ghostRow !== Math.floor(state.falling.row)) {
        const { x, y } = tileXY(state.falling.col, ghostRow);
        ctx.fillStyle = PALETTE.ghost;
        roundRect(ctx, x, y, BOARD.tile, BOARD.tile, TILE_R);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 233, 168, 0.5)';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }

    // The falling letter.
    if (state.falling && !state.over) {
      const tile = state.falling;
      const { x } = tileXY(tile.col, 0);
      const y = BOARD.y + Math.max(0, tile.row) * (BOARD.tile + BOARD.gap);
      ctx.save();
      ctx.shadowColor = 'rgba(255, 233, 168, 0.8)';
      ctx.shadowBlur = 16;
      drawTile(x, y, tile.letter, { fill: PALETTE.falling });
      ctx.restore();
    }

    // Score popups over cleared words.
    for (const popup of state.popups) {
      const alpha = Math.max(0, 1 - popup.age / 1.2);
      const rise = popup.age * 34;
      const { x } = tileXY(0, popup.row);
      ctx.save();
      ctx.globalAlpha = alpha;
      text(popup.text, x + boardW / 2, BOARD.y + popup.row * (BOARD.tile + BOARD.gap) - rise + 6, 26, PALETTE.clear, 'center', 800);
      ctx.restore();
    }

    if (hint && hint.cells.length > 0) {
      text(`▼ ${hint.word} = ${hint.points} pts — drop it!`, BOARD.x + boardW / 2, BOARD.y + boardH + 34, 20, PALETTE.good, 'center', 700);
    }
    if (danger) {
      const pulse = 0.65 + 0.35 * Math.sin(Date.now() / 180);
      ctx.save();
      ctx.globalAlpha = pulse;
      text('⚠ STACK HIGH — clear a word fast!', BOARD.x + boardW / 2, BOARD.y + boardH + 60, 19, PALETTE.bad, 'center', 800);
      ctx.restore();
    }
  }

  function drawTopBar(state, best) {
    text('LETTERFALL', 24, 48, 30, PALETTE.text, 'left', 800);
    text('steer the letters · spell the words', 24, 72, 15, PALETTE.muted, 'left', 500);
    text(`SCORE  ${state.score}`, 640, 50, 30, PALETTE.text, 'center', 800);
    if (state.combo >= 2) {
      const pulse = 0.75 + 0.25 * Math.sin(Date.now() / 200);
      ctx.save();
      ctx.globalAlpha = pulse;
      text(`COMBO ×${state.combo}`, 640, 78, 19, PALETTE.accent, 'center', 800);
      ctx.restore();
    }
    text(`LEVEL ${state.level}   ·   BEST ${Math.max(best, state.score)}`, 1256, 42, 18, PALETTE.muted, 'right', 600);
    text(`${state.wordsCleared} words cleared`, 1256, 68, 15, PALETTE.muted, 'right', 500);
  }

  function drawLeftPanel(state) {
    const p = UI.leftPanel;
    panel(p.x, p.y, p.w, p.h, 'HOW TO PLAY');
    const lines = [
      ['1  Letters rain down.', 'Steer each one with'],
      ['    ← → or tap a column.', ''],
      ['2  Spell a word of 3+', 'letters across a row —'],
      ['    it clears for points.', ''],
      ['3  Hold a letter (H)', 'to save it for later.'],
      ['4  The stack reaching', 'the top ends the game.'],
    ];
    let y = p.y + 78;
    for (const [a, b] of lines) {
      text(a, p.x + 20, y, 16, PALETTE.text, 'left', 600);
      y += 22;
      if (b) {
        text(b, p.x + 20, y, 16, PALETTE.muted, 'left', 500);
        y += 22;
      }
    }
    y += 8;
    text('POINTS PER WORD', p.x + 20, y, 14, PALETTE.muted, 'left', 700);
    y += 26;
    for (const len of [3, 4, 5, 6]) {
      text(`${len} letters`, p.x + 20, y, 16, PALETTE.text, 'left', 600);
      text(`${wordPoints(len)} pts`, p.x + p.w - 20, y, 16, PALETTE.clear, 'right', 700);
      y += 26;
    }
    text('7–8 letters', p.x + 20, y, 16, PALETTE.text, 'left', 600);
    text('490–640 pts', p.x + p.w - 20, y, 16, PALETTE.clear, 'right', 700);
    y += 28;
    text('POWER Q J X Z', p.x + 20, y, 16, '#ffb703', 'left', 700);
    text('clears the row', p.x + p.w - 20, y, 15, PALETTE.muted, 'right', 500);
    y += 22;
    text('COMBO ×2+', p.x + 20, y, 16, PALETTE.accent, 'left', 700);
    text('+50 × combo × level', p.x + p.w - 20, y, 15, PALETTE.muted, 'right', 500);
    y += 22;
    text('CHAIN ×2, ×3…', p.x + 20, y, 16, PALETTE.good, 'left', 700);
    text('falling tiles re-spell', p.x + p.w - 20, y, 15, PALETTE.muted, 'right', 500);
    y += 30;
    const intoLevel = state.wordsCleared % WORDS_PER_LEVEL;
    text(`NEXT LEVEL  ${intoLevel}/${WORDS_PER_LEVEL} words`, p.x + 20, y, 14, PALETTE.muted, 'left', 700);
    y += 14;
    ctx.fillStyle = '#332a4d';
    roundRect(ctx, p.x + 20, y, p.w - 40, 12, 6);
    ctx.fill();
    ctx.fillStyle = PALETTE.accent;
    roundRect(ctx, p.x + 20, y, (p.w - 40) * (intoLevel / WORDS_PER_LEVEL), 12, 6);
    ctx.fill();
  }

  function drawRightPanel(state) {
    const next = UI.nextBox;
    const hold = UI.holdBox;
    panel(next.x, next.y, next.w, next.h, 'NEXT');
    if (state.queue[0]) drawTile(next.x + 22, next.y + 56, state.queue[0], { size: 34, radius: 7 });
    if (state.queue[1]) drawTile(next.x + 66, next.y + 56, state.queue[1], { size: 34, radius: 7, fill: '#d9cfee', edge: '#8f7fb8' });
    panel(hold.x, hold.y, hold.w, hold.h, 'HOLD  (H / tap)');
    if (state.hold) {
      drawTile(hold.x + 22, hold.y + 56, state.hold, { size: 34, radius: 7, fill: state.holdUsed ? '#8d82ad' : PALETTE.falling });
    } else {
      text('empty', hold.x + 100, hold.y + 80, 16, PALETTE.muted, 'center', 500);
    }

    const p = UI.rightPanel;
    panel(p.x, p.y, p.w, p.h, 'WORDS FOUND');
    if (state.wordsFound.length === 0) {
      text('No words yet —', p.x + 20, p.y + 86, 16, PALETTE.muted, 'left', 500);
      text('your first word shows here.', p.x + 20, p.y + 110, 16, PALETTE.muted, 'left', 500);
    } else {
      let y = p.y + 84;
      for (const found of state.wordsFound) {
        text(found.text, p.x + 20, y, 18, PALETTE.text, 'left', 700);
        text(`+${found.points}`, p.x + p.w - 20, y, 18, PALETTE.clear, 'right', 700);
        y += 30;
      }
    }

    const drop = UI.dropButton;
    ctx.fillStyle = PALETTE.button;
    roundRect(ctx, drop.x, drop.y, drop.w, drop.h, 12);
    ctx.fill();
    text('DROP  —  SPACE / tap', drop.x + drop.w / 2, drop.y + 41, 22, PALETTE.buttonText, 'center', 800);
  }

  function drawTitle(state, best) {
    drawBoard(state, null);
    ctx.fillStyle = 'rgba(16, 10, 28, 0.82)';
    ctx.fillRect(0, 0, VIEW.width, VIEW.height);
    text('LETTERFALL', 640, 150, 92, PALETTE.text, 'center', 800);
    text('Letters rain down. You steer them. Spell words before the stack tops out.', 640, 196, 22, PALETTE.muted, 'center', 500);

    const px = 340;
    const pw = 600;
    const py = 228;
    const ph = 340;
    panel(px, py, pw, ph, 'HOW TO PLAY');
    const rules = [
      '← →  or tap a column — steer the falling letter',
      '↓  soft drop · SPACE  hard drop · H  hold a letter',
      'Spell a word of 3+ letters across a row to clear it',
      'Longer words pay much more: 3 letters 90 · 5 letters 250 · 8 letters 640',
      'Golden Q, J, X, Z are POWER letters — a word with one clears the whole row',
      'Clear words on consecutive drops to build a COMBO for bonus points',
      'Cleared tiles fall and can spell new words — CHAIN clears pay ×2, ×3…',
      'The rain often brings the letter a half-built word needs',
      'Every 6 words the letters fall faster — how long can you last?',
    ];
    let y = py + 82;
    for (const rule of rules) {
      text('•  ' + rule, px + 24, y, 19, PALETTE.text, 'left', 600);
      y += 30;
    }
    if (best > 0) text(`BEST SCORE  ${best}`, 640, 592, 22, PALETTE.clear, 'center', 700);
    const pulse = 0.65 + 0.35 * Math.sin(Date.now() / 350);
    ctx.save();
    ctx.globalAlpha = pulse;
    text('PRESS SPACE OR CLICK TO PLAY', 640, 632, 26, PALETTE.button, 'center', 800);
    ctx.restore();
  }

  function drawPaused() {
    ctx.fillStyle = 'rgba(16, 10, 28, 0.78)';
    ctx.fillRect(0, 0, VIEW.width, VIEW.height);
    text('PAUSED', 640, 330, 64, PALETTE.text, 'center', 800);
    text('P or ESC to keep playing', 640, 380, 22, PALETTE.muted, 'center', 500);
  }

  function drawOver(state, best) {
    ctx.fillStyle = 'rgba(16, 10, 28, 0.82)';
    ctx.fillRect(0, 0, VIEW.width, VIEW.height);
    text('GAME OVER', 640, 220, 72, PALETTE.text, 'center', 800);
    text(`SCORE  ${state.score}`, 640, 300, 40, PALETTE.clear, 'center', 800);
    text(`${state.wordsCleared} words spelled  ·  reached level ${state.level}  ·  best ${Math.max(best, state.score)}`, 640, 344, 20, PALETTE.muted, 'center', 500);
    if (state.wordsFound.length > 0) {
      const bestWords = state.wordsFound.slice(0, 5).map((w) => w.text).join('  ·  ');
      text(bestWords, 640, 392, 20, PALETTE.text, 'center', 600);
    }
    const pulse = 0.65 + 0.35 * Math.sin(Date.now() / 350);
    ctx.save();
    ctx.globalAlpha = pulse;
    text('PRESS SPACE OR CLICK TO PLAY AGAIN', 640, 470, 26, PALETTE.button, 'center', 800);
    ctx.restore();
  }

  function drawBackground() {
    const gradient = ctx.createLinearGradient(0, 0, 0, VIEW.height);
    gradient.addColorStop(0, '#1a1226');
    gradient.addColorStop(1, '#100a1c');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, VIEW.width, VIEW.height);
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    for (let x = 40; x < VIEW.width; x += 80) {
      for (let y = 30; y < VIEW.height; y += 80) {
        ctx.beginPath();
        ctx.arc(x + ((y / 80) % 2) * 40, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  return {
    draw(state, screen, best, hint) {
      fit();
      ctx.clearRect(0, 0, VIEW.width, VIEW.height);
      drawBackground();
      if (screen === SCREEN_TITLE) {
        drawTitle(state, best);
        return;
      }
      drawTopBar(state, best);
      drawLeftPanel(state);
      // A clear shakes the board a little — bigger when the clear chained or went power.
      if (state.shake > 0.3) {
        ctx.save();
        ctx.translate((Math.random() - 0.5) * state.shake, (Math.random() - 0.5) * state.shake);
        drawBoard(state, screen === SCREEN_PLAY ? hint : null);
        ctx.restore();
      } else {
        drawBoard(state, screen === SCREEN_PLAY ? hint : null);
      }
      drawRightPanel(state);
      if (screen === SCREEN_PAUSED) drawPaused();
      else if (screen === SCREEN_OVER) drawOver(state, best);
    },
  };
}
