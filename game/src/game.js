// The game itself: state, rules and scoring, with no DOM in it. The screens
// are 'title', 'play' and 'end'. A game is seven puzzles drawn from the book
// plus the three-bird finale. A correct blend keeps the streak alive and the
// streak pays a bonus; a miss, a skip or a wrong guess breaks it.
import { FINALE, PUZZLES, PUZZLES_PER_GAME } from './puzzles.js';
import { gradeBlend, hintLetter, HINT_COST, normalize } from './scoring.js';
import { makeRandom, shuffle } from './random.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_END = 'end';

export const MAX_STARS_PER_PUZZLE = 3;

function makePuzzleState(puzzle, index) {
  return {
    puzzle,
    index,
    guess: '',
    revealed: [],
    hintsUsed: 0,
    answered: false,
    stars: 0,
    points: 0,
    verdict: null,
  };
}

export class BlendGame {
  constructor(seed = 20261206) {
    this.seed = seed;
    this.reset();
  }

  reset() {
    const next = makeRandom(this.seed);
    const drawn = shuffle(PUZZLES, next).slice(0, PUZZLES_PER_GAME);
    this.puzzles = [...drawn, FINALE];
    this.current = 0;
    this.screen = SCREEN_TITLE;
    this.score = 0;
    this.stars = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.exactCount = 0;
    this.round = makePuzzleState(this.puzzles[0], 0);
    this.finished = false;
  }

  start() {
    this.screen = SCREEN_PLAY;
  }

  /** The puzzle on screen now. */
  get puzzle() {
    return this.round.puzzle;
  }

  get totalPuzzles() {
    return this.puzzles.length;
  }

  /** The answer with revealed hint letters shown, the rest as dots. */
  get answerMask() {
    const answer = normalize(this.puzzle.answer);
    return answer
      .split('')
      .map((letter, index) => (this.round.revealed.includes(index) ? letter : '·'))
      .join(' ');
  }

  typeGuess(text) {
    if (this.round.answered || this.screen !== SCREEN_PLAY) return;
    this.round.guess = text.slice(0, 24);
  }

  /** Reveal one more letter of the answer; each hint costs points. */
  useHint() {
    const round = this.round;
    if (round.answered || this.screen !== SCREEN_PLAY) return false;
    if (round.hintsUsed >= 2) return false;
    const at = hintLetter(normalize(this.puzzle.answer), round.revealed);
    if (at < 0) return false;
    round.revealed.push(at);
    round.hintsUsed += 1;
    this.score = Math.max(0, this.score - HINT_COST);
    return true;
  }

  submitGuess() {
    const round = this.round;
    if (round.answered || this.screen !== SCREEN_PLAY) return null;
    const result = gradeBlend(round.guess, this.puzzle);
    round.answered = true;
    round.stars = result.stars;
    round.verdict = result.verdict;
    let points = result.points;
    if (result.stars > 0) {
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      points += (this.streak - 1) * 10;
      if (result.verdict === 'exact') this.exactCount += 1;
    } else {
      this.streak = 0;
    }
    round.points = points;
    this.score += points;
    this.stars += result.stars;
    return result;
  }

  skipPuzzle() {
    const round = this.round;
    if (round.answered || this.screen !== SCREEN_PLAY) return false;
    round.answered = true;
    round.stars = 0;
    round.points = 0;
    round.verdict = 'skip';
    this.streak = 0;
    return true;
  }

  nextPuzzle() {
    if (!this.round.answered) return false;
    if (this.current + 1 >= this.puzzles.length) {
      this.screen = SCREEN_END;
      this.finished = true;
      return true;
    }
    this.current += 1;
    this.round = makePuzzleState(this.puzzles[this.current], this.current);
    return true;
  }

  get maxStars() {
    return this.puzzles.length * MAX_STARS_PER_PUZZLE;
  }

  /** A title for the final screen, by score. */
  get rankTitle() {
    if (this.score >= 700) return 'Blend Master';
    if (this.score >= 500) return 'Word Smith';
    if (this.score >= 300) return 'Apprentice Blender';
    return 'First-Time Fuser';
  }
}
