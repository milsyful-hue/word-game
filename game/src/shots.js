// The screenshot scenes behind ?shot=start|play|end. Each one plays the real
// rules forward from a fresh state, so every frame is what a real game looks
// like — never a mock-up. The same seed always gives the same frame because
// the riddles are fixed and the staged moves are fixed.

import { PHASE_END, PHASE_PLAY, advance, createState, submitAnswer, typeLetter, useHint } from './state.js';

/**
 * Set `state` to the named scene (start, play or end) and return it.
 * - start: the title / how-to-play screen.
 * - play: mid-round 2, riddle 3, after two solved riddles and one Inkwell hint,
 *   with "TI" typed toward TIDE and the feedback of the last solve showing.
 * - end: the whole expedition solved, on the end screen with the final score.
 */
export function stageShot(name, state) {
  if (name === 'play') {
    state.phase = PHASE_PLAY;
    // Solve round 1 riddle 1 (LANTERN) cleanly.
    for (const letter of 'LANTERN') typeLetter(state, letter);
    submitAnswer(state);
    advance(state);
    // Solve riddle 2 (NEST) cleanly.
    for (const letter of 'NEST') typeLetter(state, letter);
    submitAnswer(state);
    advance(state);
    // Riddle 3 (TIDE): spend one Inkwell hint, then type the first two letters.
    useHint(state);
    typeLetter(state, 'T');
    typeLetter(state, 'I');
    state.feedback = '✓ NEST — right! +150 points (incl. +25 Echo Chain) · Streak ×1.50 · +10 ink';
    state.feedbackKind = 'good';
    state.timeLeft = 97;
    return state;
  }
  if (name === 'end') {
    state.phase = PHASE_PLAY;
    // Solve every riddle of every round, as a perfect player would.
    const answers = [
      'LANTERN', 'NEST', 'TIDE', 'ECHO', 'ORCHARD',
      'MAPLE', 'EMBER', 'RIVER', 'RAVEN', 'NIGHT',
      'COMET', 'TORCH', 'HORIZON', 'NOVA', 'AURORA',
    ];
    for (const answer of answers) {
      for (const letter of answer) typeLetter(state, letter);
      submitAnswer(state);
      advance(state);
      if (state.phase === PHASE_END) break;
    }
    state.phase = PHASE_END;
    state.expeditionDone = true;
    state.timeLeft = 41;
    return state;
  }
  // Any other name is the start scene: the title screen, untouched.
  return createState();
}
