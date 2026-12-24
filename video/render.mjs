// npm run render            -> out/deploy-paths.mp4 (1080x1080, 30 fps)
// npm run render -- 5 17 27 -> out/still-<t>.png, to check single frames
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const FPS = 30;
const SECONDS = 28;
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
mkdirSync('out', { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1080 } });
page.on('pageerror', (e) => { throw e; });
await page.goto(new URL('scene.html', import.meta.url).href);
await page.evaluate(() => document.fonts.load('28px GM'));
const shot = async (t, opts) => { await page.evaluate((s) => seek(s), t); return page.screenshot(opts); };

const stills = process.argv.slice(2).map(Number);
if (stills.length) {
  for (const t of stills) await shot(t, { path: `out/still-${t}.png` });
} else {
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
    '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', 'out/deploy-paths.mp4'],
    { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = once(ff, 'close');
  for (let f = 0; f < FPS * SECONDS; f++) {
    if (!ff.stdin.write(await shot(f / FPS))) await once(ff.stdin, 'drain');
  }
  ff.stdin.end();
  const [code] = await done;
  if (code !== 0) throw new Error(`ffmpeg exited with ${code}`);
}
await browser.close();
