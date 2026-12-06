// Controls: keyboard and mouse, both wired to the same game actions. Enter
// submits a blend, H spends a hint, S skips the puzzle, and every button on the
// page calls the same functions, so mouse and keyboard always agree.
import { SCREEN_PLAY } from './game.js';

export function wireControls(game, redraw) {
  const input = document.getElementById('guess-input');

  input.addEventListener('input', () => {
    game.typeGuess(input.value);
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      game.submitGuess();
      redraw();
      input.focus();
    }
  });

  document.getElementById('btn-blend').addEventListener('click', () => {
    game.typeGuess(input.value);
    game.submitGuess();
    redraw();
  });
  document.getElementById('btn-hint').addEventListener('click', () => {
    game.useHint();
    redraw();
    input.focus();
  });
  document.getElementById('btn-skip').addEventListener('click', () => {
    game.skipPuzzle();
    redraw();
  });
  document.getElementById('btn-next').addEventListener('click', () => {
    game.nextPuzzle();
    input.value = '';
    redraw();
    input.focus();
  });
  document.getElementById('btn-start').addEventListener('click', () => {
    game.start();
    redraw();
    input.focus();
  });
  document.getElementById('btn-again').addEventListener('click', () => {
    game.reset();
    game.start();
    input.value = '';
    redraw();
    input.focus();
  });

  document.addEventListener('keydown', (event) => {
    if (game.screen !== SCREEN_PLAY) return;
    if (document.activeElement === input) return;
    if (event.key === 'h' || event.key === 'H') {
      game.useHint();
      redraw();
    } else if (event.key === 's' || event.key === 'S') {
      game.skipPuzzle();
      redraw();
    }
  });
}
