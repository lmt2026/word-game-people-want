// A small seeded random number generator (mulberry32): the same seed gives the same game,
// which is what makes the screenshot scenes repeatable and the playtest deterministic.

export function createRandom(seed) {
  let state = seed | 0;
  return function random() {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

/** A whole number from 0 up to (but not including) `count`, from `random`. */
export function randomInt(random, count) {
  return Math.floor(random() * count);
}

/** One element of `items`, picked by `random`. */
export function randomPick(random, items) {
  return items[randomInt(random, items.length)];
}
