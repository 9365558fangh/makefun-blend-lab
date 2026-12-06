// Drawing the game into the page: every screen is plain DOM, so the text stays
// readable at a glance in a screenshot. render(game) redraws the whole page from
// the game's state; nothing is kept in the DOM that the state does not hold.
import { SCREEN_END, SCREEN_PLAY, SCREEN_TITLE } from './game.js';
import { normalize } from './scoring.js';

const VERDICT_TEXT = {
  exact: 'Exact! That is the classic blend.',
  blend: 'A real blend! Not the classic one, but it works.',
  near: 'So close — one or two letters off.',
  miss: 'Not a blend of these words. Here is the classic one.',
  skip: 'Skipped. Here is the classic blend.',
};

function starsText(stars) {
  return '★'.repeat(stars) + '☆'.repeat(3 - stars);
}

function el(id) {
  return document.getElementById(id);
}

function show(id, visible) {
  el(id).style.display = visible ? '' : 'none';
}

function ingredientTile(word) {
  return `<span class="tile">${word.toUpperCase()}</span>`;
}

export function render(game) {
  show('screen-title', game.screen === SCREEN_TITLE);
  show('screen-play', game.screen === SCREEN_PLAY);
  show('screen-end', game.screen === SCREEN_END);
  el('hud-score').textContent = game.score;
  el('hud-streak').textContent = game.streak > 1 ? `🔥 streak ×${game.streak}` : 'streak —';
  el('hud-progress').textContent =
    game.screen === SCREEN_PLAY ? `Puzzle ${game.current + 1} / ${game.totalPuzzles}` : '';
  if (game.screen === SCREEN_PLAY) renderPlay(game);
  if (game.screen === SCREEN_END) renderEnd(game);
}

function renderPlay(game) {
  const round = game.round;
  const puzzle = game.puzzle;
  const ingredients = [puzzle.a, puzzle.b, puzzle.c].filter(Boolean).map(ingredientTile).join('<span class="plus">+</span>');
  el('ingredients').innerHTML = ingredients;
  el('puzzle-hint').textContent = `“${puzzle.hint}”`;
  el('answer-mask').textContent = round.revealed.length > 0 ? game.answerMask : `${normalize(puzzle.answer).length} letters`;
  const input = el('guess-input');
  if (document.activeElement !== input) input.value = round.guess;
  input.disabled = round.answered;
  el('btn-blend').disabled = round.answered;
  el('btn-hint').disabled = round.answered || round.hintsUsed >= 2;
  el('btn-skip').disabled = round.answered;
  el('btn-next').style.display = round.answered ? '' : 'none';
  const feedback = el('feedback');
  if (!round.answered) {
    feedback.className = 'feedback idle';
    feedback.innerHTML = 'Type your blend and press <b>Blend it!</b> — or <b>Enter</b>.';
    return;
  }
  feedback.className = `feedback ${round.verdict}`;
  feedback.innerHTML =
    `<div class="verdict">${VERDICT_TEXT[round.verdict]}</div>` +
    `<div class="answer-line">The classic blend: <b>${puzzle.answer.toUpperCase()}</b> <span class="stars">${starsText(round.stars)}</span> <span class="points">+${round.points} pts</span></div>` +
    `<div class="fact">${puzzle.fact}</div>`;
}

function renderEnd(game) {
  el('end-score').textContent = game.score;
  el('end-stars').textContent = `${game.stars} / ${game.maxStars} ★`;
  el('end-streak').textContent = `Best streak: ${game.bestStreak}`;
  el('end-exact').textContent = `Exact blends: ${game.exactCount} / ${game.totalPuzzles}`;
  el('end-rank').textContent = game.rankTitle;
}
