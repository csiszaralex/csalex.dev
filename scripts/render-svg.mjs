// Renders an SVG diagram to a PNG of the SVG's own width and height, with headless Chrome.
//
//   node scripts/render-svg.mjs <input.svg> <output.png>
//
// Used for the project diagrams under assets/projects/ (their sources sit next to them
// or in the repo that owns the system). Set CHROME_PATH if Chrome is not in its default
// Windows location.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error('Usage: node scripts/render-svg.mjs <input.svg> <output.png>');
  process.exit(2);
}

const root = readFileSync(input, 'utf8').match(/<svg\b[^>]*>/)?.[0] ?? '';
const width = Number(root.match(/\bwidth="(\d+)"/)?.[1]);
const height = Number(root.match(/\bheight="(\d+)"/)?.[1]);
if (!width || !height) throw new Error(`${input}: the <svg> element needs numeric width and height`);

const chrome = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
// A throwaway profile, so the render never touches the everyday Chrome profile.
const profile = mkdtempSync(path.join(tmpdir(), 'render-svg-'));
try {
  execFileSync(chrome, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    `--window-size=${width},${height}`,
    `--user-data-dir=${profile}`,
    `--screenshot=${path.resolve(output)}`,
    pathToFileURL(path.resolve(input)).href,
  ], { stdio: 'ignore' });
} finally {
  rmSync(profile, { recursive: true, force: true });
}
console.log(`rendered ${output} (${width}x${height})`);
