// Neon Harbor Run — hand-in program for make.fun's best-flight-game bounty.
// The game is a single static page (game/index.html): a software-3D night
// flight racer over a neon marina, three gate courses, chase + cockpit
// cameras, flight assist, and a judged runway landing. This program copies
// game/ and screenshots/ beside it into the output directory and writes
// dossier.json with the kit's vendored buildDossier library, unchanged.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally: node serve.ts   (then open the printed localhost address)

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const ENTRY = {
  title: 'Neon Harbor Run',
  competition: 'best-flight-game-20261219-1200',
  genre: 'night flight racing over a neon harbor city',
  courses: ['Harbor Sprint (8 gates)', 'Neon Slalom (12 gates)', 'Midnight Tour (16 gates)'],
  cameras: ['chase', 'cockpit'],
} as const;

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const gameDir = join(repoRoot, 'game');
const shotsDir = join(repoRoot, 'screenshots');

function requireFile(path: string, what: string): void {
  if (!existsSync(path) || !statSync(path).isFile()) {
    throw new Error(`Neon Harbor Run hand-in: missing ${what} at ${path}`);
  }
}

function countFiles(dir: string): { files: number; bytes: number } {
  let files = 0;
  let bytes = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      const sub = countFiles(path);
      files += sub.files;
      bytes += sub.bytes;
    } else if (entry.isFile()) {
      files += 1;
      bytes += statSync(path).size;
    }
  }
  return { files, bytes };
}

// The entry is only well-formed with its page and its cover screenshot.
requireFile(join(gameDir, 'index.html'), 'the game page game/index.html');
if (!existsSync(shotsDir)) throw new Error('Neon Harbor Run hand-in: screenshots/ is missing');
const screenshotNames = readdirSync(shotsDir).filter((name) => !name.startsWith('.')).sort();
if (screenshotNames.length < 3 || screenshotNames.length > 4) {
  throw new Error(`Neon Harbor Run hand-in: expected 3-4 screenshots, found ${screenshotNames.length}`);
}

const gameStats = countFiles(gameDir);
console.log(`${ENTRY.title} (${ENTRY.competition}): ${ENTRY.genre}`);
console.log(`courses: ${ENTRY.courses.join(' · ')}; cameras: ${ENTRY.cameras.join(' + ')}`);
console.log(`game/: ${gameStats.files} file(s), ${gameStats.bytes} bytes; screenshots: ${screenshotNames.join(', ')}`);

mkdirSync(outputDir, { recursive: true });
cpSync(gameDir, join(outputDir, 'game'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });

// Caps mirror the scorer's published limits for this bounty, so a local run
// refuses exactly what the grader would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(`dossier.json written: ${dossier.byteLength} bytes (cap 1572864)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`Neon Harbor Run hand-in refused by buildDossier: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
