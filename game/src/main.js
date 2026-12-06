// Boot and the one loop: input is read every frame, the lantern timer ticks
// once a second, and the renderer paints the state. The game moves between
// three screens: title (how to play), play, and end.
//
// ?shot=start|play|end stages that scene instead of running the loop, paints
// it twice and sets window.__shotReady for a screenshot.
import { BEST_KEY } from './config.js';
import {
  ACTION_CLEAR, ACTION_HINT, ACTION_PAUSE, ACTION_START, ACTION_SUBMIT, ACTION_SWAP,
  createInput,
} from './input.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';
import {
  PHASE_END, PHASE_PLAY, PHASE_TITLE,
  advance, clearTyped, createState, currentRiddle, submitAnswer, tickTimer,
  typeLetter, useHint, useSwap,
} from './state.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const status = document.getElementById('status');
const state = createState();
const renderer = createRenderer();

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

function announce(message) {
  status.textContent = message;
}

function runShot(name) {
  const staged = stageShot(name, state);
  let painted = 0;
  const best = readBest();
  function paint() {
    renderer.render(staged, best);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput();
  let best = readBest();
  let paused = false;
  let lastTick = performance.now();

  // Mouse: letter tiles type letters; buttons queue the same actions as keys.
  document.getElementById('letter-tiles').addEventListener('click', (event) => {
    const tile = event.target.closest('.tile');
    if (tile && state.phase === PHASE_PLAY && !paused) input.queueLetter(tile.dataset.letter);
  });
  document.getElementById('btn-start').addEventListener('click', () => input.queue(ACTION_START));
  document.getElementById('btn-again').addEventListener('click', () => input.queue(ACTION_START));
  document.getElementById('btn-submit').addEventListener('click', () => input.queue(ACTION_SUBMIT));
  document.getElementById('btn-hint').addEventListener('click', () => input.queue(ACTION_HINT));
  document.getElementById('btn-swap').addEventListener('click', () => input.queue(ACTION_SWAP));
  document.getElementById('btn-clear').addEventListener('click', () => input.queue(ACTION_CLEAR));

  function startExpedition() {
    const fresh = createState();
    Object.assign(state, fresh);
    state.phase = PHASE_PLAY;
    announce('Playing. Chapter 1, The Dimming. First riddle: a glass light that guides ships safely home.');
  }

  function finishExpedition() {
    state.phase = PHASE_END;
    if (state.score > best) {
      best = state.score;
      saveBest(best);
    }
    announce(state.expeditionDone
      ? `Expedition complete! Score ${state.score}. Best ${best}.`
      : `Time ran out. Score ${state.score}. Best ${best}.`);
  }

  function handleActions() {
    const actions = input.takeActions();
    for (const letter of input.takeLetters()) {
      if (state.phase === PHASE_PLAY && !paused) typeLetter(state, letter);
    }
    if (actions & ACTION_START && (state.phase === PHASE_TITLE || state.phase === PHASE_END)) {
      startExpedition();
      return;
    }
    if (actions & ACTION_PAUSE && state.phase === PHASE_PLAY) {
      paused = !paused;
      state.feedback = paused ? 'Paused — press P to carry on.' : 'Playing.';
      state.feedbackKind = '';
      announce(paused ? 'Paused.' : 'Playing.');
    }
    if (state.phase !== PHASE_PLAY || paused) return;
    if (actions & ACTION_SUBMIT) {
      const result = submitAnswer(state);
      if (result === 'correct') {
        announce(`Correct! ${currentRiddle(state).answer} solved. Score ${state.score}.`);
        // A beat for the player to read the feedback, then the next riddle.
        setTimeout(() => {
          if (state.phase === PHASE_PLAY && !paused) {
            const next = advance(state);
            if (next === 'done') finishExpedition();
            else announce(`Next riddle. ${currentRiddle(state).clue}`);
          }
        }, 900);
      } else if (result === 'wrong') {
        announce('Not quite. Try again.');
      }
    } else if (actions & ACTION_HINT) {
      useHint(state);
    } else if (actions & ACTION_SWAP) {
      const swapped = useSwap(state);
      if (swapped && state.phase === PHASE_END) finishExpedition();
    } else if (actions & ACTION_CLEAR) {
      clearTyped(state);
      state.feedback = 'Cleared — type the word again.';
      state.feedbackKind = '';
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    handleActions();
    if (state.phase === PHASE_PLAY && !paused && now - lastTick >= 1000) {
      lastTick = now;
      if (tickTimer(state)) finishExpedition();
    }
    if (state.phase !== PHASE_PLAY) lastTick = now;
    renderer.render(state, best);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state.phase === PHASE_PLAY && !paused) {
      paused = true;
      state.feedback = 'Paused — press P to carry on.';
      announce('Paused.');
    }
  });

  announce('Nara’s Word Lantern. Press Space or click to start.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
