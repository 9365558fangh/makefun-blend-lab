// Grading a blend: how close a guess is to the classic portmanteau, and what it
// earns. An exact match is three stars. A guess that is itself a real blend of
// the ingredients (it starts like the first word and ends like the second) earns
// two stars even when it is not the classic answer, because inventing a blend is
// the game. A guess one or two letters off the classic earns one star.
export const POINTS_EXACT = 100;
export const POINTS_BLEND = 60;
export const POINTS_NEAR = 30;
export const HINT_COST = 15;

/** Lowercase letters only, so "Brunch!" and "brunch" grade the same. */
export function normalize(word) {
  return (word ?? '').toLowerCase().replace(/[^a-z]/g, '');
}

/** Levenshtein distance between two short words. */
export function distance(a, b) {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j += 1) rows[0][j] = j;
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      rows[i][j] = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
  }
  return rows[a.length][b.length];
}

function commonPrefix(a, b) {
  let count = 0;
  while (count < a.length && count < b.length && a[count] === b[count]) count += 1;
  return count;
}

function commonSuffix(a, b) {
  let count = 0;
  while (count < a.length && count < b.length && a[a.length - 1 - count] === b[b.length - 1 - count]) count += 1;
  return count;
}

/**
 * Is `guess` a blend of the ingredients, rather than a random word? It must
 * start with the first ingredient and end with the last one, keeping at least
 * three letters of each. For the three-ingredient finale the middle word may
 * show up anywhere in between.
 */
export function isBlend(guess, puzzle) {
  const first = normalize(puzzle.a);
  const last = normalize(puzzle.c ?? puzzle.b);
  if (guess.length < 5) return false;
  if (commonPrefix(guess, first) < 3) return false;
  if (commonSuffix(guess, last) < 3) return false;
  if (puzzle.c) {
    const middle = normalize(puzzle.b);
    if (!guess.includes(middle.slice(0, 3)) && commonPrefix(guess.slice(3), middle) < 2) return false;
  }
  return true;
}

/**
 * Grade one guess. Returns { stars, points, verdict } where verdict is one of
 * 'exact', 'blend', 'near' or 'miss'.
 */
export function gradeBlend(rawGuess, puzzle) {
  const guess = normalize(rawGuess);
  const answer = normalize(puzzle.answer);
  if (guess.length === 0) return { stars: 0, points: 0, verdict: 'miss' };
  if (guess === answer) return { stars: 3, points: POINTS_EXACT, verdict: 'exact' };
  if (isBlend(guess, puzzle)) return { stars: 2, points: POINTS_BLEND, verdict: 'blend' };
  if (distance(guess, answer) <= 2) return { stars: 1, points: POINTS_NEAR, verdict: 'near' };
  return { stars: 0, points: 0, verdict: 'miss' };
}

/** The next unrevealed letter of the answer, for the Hint button. */
export function hintLetter(answer, revealed) {
  for (let index = 0; index < answer.length; index += 1) {
    if (!revealed.includes(index)) return index;
  }
  return -1;
}
