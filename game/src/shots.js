// The screenshot scenes behind ?shot=start|play|end. Each one plays the real
// rules forward from a fresh game with scripted guesses, so the frame is what a
// short game really looks like and the same seed always gives the same frame.
// start shows the how-to-play screen; play answers three puzzles (an exact
// blend, a fresh invention, a miss) and then answers the fourth exactly, so
// its feedback — the verdict, the stars, the points and the word's story —
// is on screen; end plays all eight and shows the results screen.
import { SCREEN_END, SCREEN_PLAY, SCREEN_TITLE } from './game.js';

/** A fresh invented blend of a puzzle's ingredients, for the play scene. */
function inventedBlend(puzzle) {
  const first = puzzle.a.slice(0, 4);
  const last = (puzzle.c ?? puzzle.b).slice(-4);
  return first + last;
}

export function stageShot(name, game) {
  game.reset();
  if (name !== 'play' && name !== 'end') {
    return { screen: SCREEN_TITLE };
  }
  game.start();
  const scripted = name === 'end' ? game.puzzles.length : 3;
  for (let index = 0; index < scripted; index += 1) {
    const puzzle = game.puzzle;
    if (index === 0) game.typeGuess(puzzle.answer);
    else if (index === 1) game.typeGuess(inventedBlend(puzzle));
    else if (index === 2) game.typeGuess('zzzz');
    else game.typeGuess(puzzle.answer);
    game.submitGuess();
    if (index < scripted - 1) game.nextPuzzle();
  }
  if (name === 'end') {
    game.nextPuzzle();
    return { screen: SCREEN_END };
  }
  // The play scene answers puzzle four exactly and leaves its feedback showing.
  game.nextPuzzle();
  game.typeGuess(game.puzzle.answer);
  game.submitGuess();
  return { screen: SCREEN_PLAY };
}
