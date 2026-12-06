// Keyboard and mouse input. Held keys are not needed here: every press is a
// one-shot action (a letter, submit, hint, swap, clear, start, pause), queued
// as bit flags and taken once by the main loop, so a press between two frames
// is never lost and never counted twice. Clicks on tiles and buttons feed the
// same queue through callbacks the main loop installs.

export const ACTION_START = 1;
export const ACTION_SUBMIT = 2;
export const ACTION_HINT = 4;
export const ACTION_SWAP = 8;
export const ACTION_CLEAR = 16;
export const ACTION_PAUSE = 32;

const LETTER_KEYS = new Set(
  Array.from({ length: 26 }, (_, i) => `Key${String.fromCharCode(65 + i)}`),
);
const SUBMIT_KEYS = new Set(['Enter', 'NumpadEnter']);
const HINT_KEYS = new Set(['KeyH']);
const SWAP_KEYS = new Set(['KeyS']);
const CLEAR_KEYS = new Set(['Backspace', 'Delete']);
const START_KEYS = new Set(['Space']);
const PAUSE_KEYS = new Set(['KeyP', 'Escape']);

export function createInput() {
  let actions = 0;
  let letters = '';

  function keydown(event) {
    if (LETTER_KEYS.has(event.code)) {
      letters += event.code.slice(3);
      event.preventDefault();
    } else if (SUBMIT_KEYS.has(event.code)) {
      actions |= ACTION_SUBMIT;
      event.preventDefault();
    } else if (HINT_KEYS.has(event.code)) {
      actions |= ACTION_HINT;
      event.preventDefault();
    } else if (SWAP_KEYS.has(event.code)) {
      actions |= ACTION_SWAP;
      event.preventDefault();
    } else if (CLEAR_KEYS.has(event.code)) {
      actions |= ACTION_CLEAR;
      event.preventDefault();
    } else if (START_KEYS.has(event.code)) {
      actions |= ACTION_START;
      event.preventDefault();
    } else if (PAUSE_KEYS.has(event.code)) {
      actions |= ACTION_PAUSE;
      event.preventDefault();
    }
  }

  window.addEventListener('keydown', keydown);

  return {
    /** Queue one action flag from a mouse click (tiles and buttons use this). */
    queue(action) {
      actions |= action;
    },
    /** Queue a letter typed by clicking a letter tile. */
    queueLetter(letter) {
      letters += letter;
    },
    /** The letters typed since the last call, in order. */
    takeLetters() {
      const taken = letters;
      letters = '';
      return taken;
    },
    /** The one-shot action flags since the last call. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
  };
}
