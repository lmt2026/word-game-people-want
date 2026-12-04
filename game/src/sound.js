// Letterfall's sounds: tiny WebAudio blips made in code, no audio files. The context is
// created on the first user gesture, so a page that only sits there stays silent.

let audio = null;

function context() {
  if (audio === null) {
    try {
      const Ctor = window.AudioContext ?? window.webkitAudioContext;
      audio = Ctor ? new Ctor() : false;
    } catch {
      audio = false;
    }
  }
  return audio || null;
}

function tone(freq, when, length, type = 'sine', volume = 0.12) {
  const ctx = context();
  if (ctx === null) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, ctx.currentTime + when);
  gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + when + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + when + length);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + when);
  osc.stop(ctx.currentTime + when + length + 0.05);
}

export const sounds = {
  /** Warm up the audio on a gesture; call from any click or key press. */
  unlock() {
    const ctx = context();
    if (ctx !== null && ctx.state === 'suspended') ctx.resume().catch(() => {});
  },
  land() {
    tone(180, 0, 0.07, 'triangle', 0.06);
  },
  clear(wordLength, step = 0) {
    // Each step of a chain, combo or power row lifts the chime two semitones, so a big
    // clear sounds like it is building — the way cascade games climb their pitch.
    const lift = Math.pow(2, (step * 2) / 12);
    const notes = [523, 659, 784, 1047];
    for (let i = 0; i < Math.min(wordLength, 4); i += 1) tone(notes[i] * lift, i * 0.06, 0.16, 'sine', 0.12);
  },
  level() {
    tone(392, 0, 0.12, 'sine', 0.1);
    tone(523, 0.09, 0.12, 'sine', 0.1);
    tone(659, 0.18, 0.2, 'sine', 0.12);
  },
  over() {
    tone(392, 0, 0.25, 'triangle', 0.1);
    tone(311, 0.2, 0.25, 'triangle', 0.1);
    tone(233, 0.4, 0.4, 'triangle', 0.1);
  },
  click() {
    tone(660, 0, 0.05, 'sine', 0.06);
  },
};
