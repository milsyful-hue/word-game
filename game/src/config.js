// Every tuning number in one place. The stage is a fixed 1280x720 logical area;
// the CSS centres it, so no rule below depends on the window size.

export const STAGE = { width: 1280, height: 720 };

/** Seconds on the lantern timer for each round. */
export const ROUND_SECONDS = 120;

/** Points for a solved riddle, before the Lantern Streak multiplier. */
export const BASE_POINTS = 100;

/** Flat bonus for solving a riddle that continues the Echo Chain. */
export const ECHO_BONUS = 25;

/** Ink the player starts with, earns per solve, and spends on help. */
export const INK = { start: 30, perSolve: 10, hintCost: 15, swapCost: 25 };

/** Lantern Streak: multiplier = 1 + 0.25 per consecutive correct answer, capped. */
export const STREAK = { step: 0.25, cap: 2.0 };

/** Ranks by final score, shown on the end screen. */
export const RANKS = [
  { min: 2400, name: 'WORDKEEPER SUPREME' },
  { min: 1800, name: 'MASTER OF THE LANTERN' },
  { min: 1200, name: 'SENIOR LIGHTKEEPER' },
  { min: 600, name: 'APPRENTICE WORDKEEPER' },
  { min: 0, name: 'LANTERN FRIEND' },
];

export const PALETTE = {
  backdrop: '#0d1b2e',
  amber: '#ffd166',
  parchment: '#f4ead2',
  sea: '#7ee0c3',
  danger: '#e5534b',
};

export const BEST_KEY = 'nara-word-lantern.best';
