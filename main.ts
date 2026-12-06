// Blend Lab's hand-in (Node 22, standard library only): the game lives in
// game/ as plain static files a desktop browser loads offline, and the
// screenshots of it live in screenshots/. This program copies both into the
// output directory and writes dossier.json there with the make.fun dossier
// library vendored under vendor/, so the judge can read the game from its
// pictures and its source outline. Run it outside the grader with
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// and the same files land in out/ instead of /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DOSSIER_MAX_BYTES,
  DOSSIER_MAX_IMAGES,
  DossierError,
  GAME_PATH_MAX_BYTES,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The gate's own caps, as the scorer enforces them: the dossier text is
// capped at 160 KiB, at most four screenshots of 256 KiB each, at most 993
// files and 48 MiB under game/, and no game path over 1,000 bytes. The
// program refuses locally with the same caps, so a bad hand-in is caught here
// before it is ever submitted.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(refusalReport(out, 'game', caps, err));
  process.exitCode = 1;
}

// ---- dossier refusals: the same report the kit's main.ts prints ----
//
// buildDossier stops at its first refusal, so this walks the same checks and
// prints every one: a cap overrun with the path and what was measured, or
// another rule a file breaks. It reads only directory listings and each
// screenshot's first bytes, never the files' contents.

import { closeSync, lstatSync, openSync, readdirSync, readSync } from 'node:fs';

function readMagic(path: string): string {
  const fd = openSync(path, 'r');
  try {
    const buffer = Buffer.alloc(8);
    const read = readSync(fd, buffer, 0, 8, 0);
    return buffer.subarray(0, read).toString('hex');
  } finally {
    closeSync(fd);
  }
}

function walkFiles(dir: string, base: string, found: string[]): string[] {
  for (const name of readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const path = join(dir, name.name);
    const rel = base === '' ? name.name : `${base}/${name.name}`;
    if (name.isDirectory()) walkFiles(path, rel, found);
    else if (name.isFile() || name.isSymbolicLink()) found.push(rel);
  }
  return found;
}

function refusalReport(root: string, sub: string, caps: DossierCaps, first: DossierError): string {
  const lines: string[] = [];
  const dir = join(root, sub);
  const files = existsSync(dir) ? walkFiles(dir, '', []) : [];
  let bytes = 0;
  for (const rel of files) {
    const stat = lstatSync(join(dir, rel));
    bytes += stat.size;
    if (Buffer.byteLength(rel, 'utf8') > caps.game_path_max_bytes) {
      lines.push(`dossier cap: ${sub}/${rel} path is ${Buffer.byteLength(rel, 'utf8')} bytes, over ${caps.game_path_max_bytes}`);
    }
    if (stat.isSymbolicLink()) lines.push(`dossier: ${sub}/${rel} is a symlink, not a plain file`);
  }
  if (files.length > caps.game_max_files) {
    lines.push(`dossier cap: ${sub}/ holds ${files.length} files, over ${caps.game_max_files}`);
  }
  if (bytes > caps.game_max_bytes) {
    lines.push(`dossier cap: ${sub}/ holds ${bytes} bytes, over ${caps.game_max_bytes}`);
  }
  const shots = join(root, 'screenshots');
  if (existsSync(shots)) {
    const names = readdirSync(shots).filter((name) => !name.startsWith('.')).sort();
    if (names.length > caps.screenshots.max) {
      lines.push(`dossier cap: screenshots/ holds ${names.length} images, over ${caps.screenshots.max}`);
    }
    for (const name of names) {
      const path = join(shots, name);
      const stat = lstatSync(path);
      if (!stat.isFile()) {
        lines.push(`dossier: screenshots/${name} is not a regular file`);
        continue;
      }
      if (stat.size > caps.screenshots.max_bytes) {
        lines.push(`dossier cap: screenshots/${name} is ${stat.size} bytes, over ${caps.screenshots.max_bytes}`);
      }
      const magic = readMagic(path);
      const isPng = magic.startsWith('89504e470d0a1a0a');
      const isJpeg = magic.startsWith('ffd8ff');
      if (!isPng && !isJpeg) lines.push(`dossier: screenshots/${name} is neither a PNG nor a JPEG`);
    }
  }
  const index = join(dir, 'index.html');
  if (existsSync(index)) {
    const stat = lstatSync(index);
    if (stat.size > 1048576) lines.push(`dossier cap: game/index.html is ${stat.size} bytes, over 1048576`);
  } else {
    lines.push('dossier: game/index.html is missing');
  }
  lines.push(`dossier: ${first.message}`);
  return lines.join('\n');
}

export { DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, GAME_PATH_MAX_BYTES };
