// Game state: the three named systems live here — Echo Chain, Inkwell Hints and
// Lantern Streak — plus the round timer and the score. Pure logic, no DOM.
import { BASE_POINTS, ECHO_BONUS, INK, RANKS, ROUND_SECONDS, STREAK } from './config.js';
import { ROUNDS as ROUNDS_DATA, TOTAL_RIDDLES } from './words.js';

export const PHASE_TITLE = 'title';
export const PHASE_PLAY = 'play';
export const PHASE_END = 'end';

/** Fresh state for a new expedition. */
export function createState() {
  return {
    phase: PHASE_TITLE,
    roundIndex: 0,
    riddleIndex: 0,
    typed: '',
    revealed: new Set(),
    score: 0,
    ink: INK.start,
    streak: 0,
    bestStreak: 0,
    solved: 0,
    wrong: 0,
    hintsUsed: 0,
    swapsUsed: 0,
    timeLeft: ROUND_SECONDS,
    chain: [],
    feedback: 'Type the word that fits the riddle…',
    feedbackKind: '',
    roundDone: false,
    expeditionDone: false,
  };
}

export function currentRound(state) {
  return ROUNDS_DATA[state.roundIndex];
}

export function currentRiddle(state) {
  return currentRound(state).riddles[state.riddleIndex];
}

/** The Echo Chain rule: from the second riddle on, the answer must start with the
    last letter of the previous answer. Returns that letter, or '' for the opener. */
export function echoLetter(state) {
  if (state.riddleIndex === 0) return '';
  const prev = currentRound(state).riddles[state.riddleIndex - 1].answer;
  return prev[prev.length - 1];
}

/** Lantern Streak multiplier from the current consecutive-correct count. */
export function streakMultiplier(state) {
  return Math.min(1 + state.streak * STREAK.step, STREAK.cap);
}

/** Add one typed letter (A–Z only, and never past the answer's length). */
export function typeLetter(state, letter) {
  const answer = currentRiddle(state).answer;
  if (state.typed.length >= answer.length) return false;
  state.typed += letter;
  return true;
}

export function clearTyped(state) {
  state.typed = '';
}

/** Submit the typed word. Returns 'correct' | 'wrong' | 'short'. */
export function submitAnswer(state) {
  const riddle = currentRiddle(state);
  if (state.typed.length < riddle.answer.length) {
    state.feedback = `The word has ${riddle.answer.length} letters — keep typing!`;
    state.feedbackKind = 'bad';
    return 'short';
  }
  if (state.typed !== riddle.answer) {
    state.wrong += 1;
    state.streak = 0;
    state.feedback = `Not quite — "${state.typed}" is not the word. The lantern flickers… try again!`;
    state.feedbackKind = 'bad';
    state.typed = '';
    return 'wrong';
  }
  const multiplier = streakMultiplier(state);
  const echo = state.riddleIndex > 0 ? ECHO_BONUS : 0;
  const gained = Math.round(BASE_POINTS * multiplier) + echo;
  state.score += gained;
  state.ink += INK.perSolve;
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.solved += 1;
  state.chain.push(riddle.answer);
  state.feedback = `✓ ${riddle.answer} — right! +${gained} points` +
    (echo ? ` (incl. +${ECHO_BONUS} Echo Chain)` : '') +
    ` · Streak ×${streakMultiplier(state).toFixed(2)} · +${INK.perSolve} ink`;
  state.feedbackKind = 'good';
  state.typed = '';
  state.revealed = new Set();
  return 'correct';
}

/** Advance to the next riddle, or finish the round / expedition. */
export function advance(state) {
  const round = currentRound(state);
  if (state.riddleIndex + 1 < round.riddles.length) {
    state.riddleIndex += 1;
    state.feedback = state.riddleIndex === 0
      ? 'Type the word that fits the riddle…'
      : `ECHO CHAIN: the next word starts with "${echoLetter(state)}"!`;
    state.feedbackKind = '';
    return 'riddle';
  }
  if (state.roundIndex + 1 < ROUNDS_DATA.length) {
    state.roundIndex += 1;
    state.riddleIndex = 0;
    state.timeLeft = ROUND_SECONDS;
    state.roundDone = true;
    state.feedback = 'Round complete! A new round begins — the chain starts fresh.';
    state.feedbackKind = 'good';
    return 'round';
  }
  state.expeditionDone = true;
  state.phase = PHASE_END;
  return 'done';
}

/** Inkwell Hint: reveal the next unrevealed letter of the answer for 15 ink. */
export function useHint(state) {
  const riddle = currentRiddle(state);
  if (state.ink < INK.hintCost) {
    state.feedback = `Not enough ink! A hint costs ${INK.hintCost} ink — solve a word to earn more.`;
    state.feedbackKind = 'bad';
    return false;
  }
  for (let i = 0; i < riddle.answer.length; i += 1) {
    if (!state.revealed.has(i)) {
      state.revealed.add(i);
      state.ink -= INK.hintCost;
      state.hintsUsed += 1;
      state.feedback = `🖋 Inkwell reveals: letter ${i + 1} is "${riddle.answer[i]}" (−${INK.hintCost} ink).`;
      state.feedbackKind = '';
      return true;
    }
  }
  state.feedback = 'Every letter is already revealed!';
  state.feedbackKind = '';
  return false;
}

/** Inkwell Swap: skip this riddle for 25 ink. No points, streak breaks, chain ends. */
export function useSwap(state) {
  if (state.ink < INK.swapCost) {
    state.feedback = `Not enough ink! A swap costs ${INK.swapCost} ink — solve a word to earn more.`;
    state.feedbackKind = 'bad';
    return false;
  }
  state.ink -= INK.swapCost;
  state.swapsUsed += 1;
  state.streak = 0;
  state.feedback = `⇄ Swapped away "${currentRiddle(state).answer[0]}…" — the chain resets. (−${INK.swapCost} ink)`;
  state.feedbackKind = '';
  state.typed = '';
  state.revealed = new Set();
  advance(state);
  return true;
}

/** One second of lantern time. Returns true when the round's time runs out. */
export function tickTimer(state) {
  if (state.phase !== PHASE_PLAY) return false;
  state.timeLeft -= 1;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    state.phase = PHASE_END;
    state.expeditionDone = false;
    state.feedback = 'The lantern timer ran out!';
    return true;
  }
  return false;
}

export function rankFor(score) {
  for (const rank of RANKS) if (score >= rank.min) return rank.name;
  return 'LANTERN FRIEND';
}

export { TOTAL_RIDDLES };
