// Boot: build the game, stage a screenshot scene when ?shot= names one, wire
// the controls, and draw. The page is plain DOM and event-driven: there is no
// animation loop, the screen redraws whenever the state changes.
import { BlendGame } from './game.js';
import { render } from './render.js';
import { wireControls } from './input.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seed = Number(params.get('seed') ?? 20261206);

const game = new BlendGame(Number.isFinite(seed) ? seed : 20261206);
if (shot) stageShot(shot, game);

function redraw() {
  render(game);
}

wireControls(game, redraw);
redraw();
