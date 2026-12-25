// node career.mjs             -> out/career.mp4 (1920x1080, 24 fps, with sound)
// node career.mjs 5 17 27     -> out/career-<t>.jpg, to check single frames
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import * as data from '../src/data/career.ts';
import { score } from './career-score.mjs';

const FPS = 24, SECONDS = 58.5;
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
mkdirSync('out/frames', { recursive: true });
const stills = process.argv.slice(2).map(Number);
const jobs = stills.length
  ? stills.map((t) => [t, `out/career-${t}.jpg`])
  : Array.from({ length: Math.round(FPS * SECONDS) }, (_, f) => [f / FPS, `out/frames/${String(f).padStart(4, '0')}.jpg`]);

let next = 0;
await Promise.all(Array.from({ length: Math.min(jobs.length, availableParallelism()) }, async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  const { career, length } = data;
  await page.addInitScript(`window.CAREER = (() => { const career = ${JSON.stringify(career)}, length = ${length}; return { career, length, stopAt: ${data.stopAt}, yearAt: ${data.yearAt}, progressAt: ${data.progressAt} }; })();`);
  await page.goto(new URL('career.html', import.meta.url).href);
  await page.evaluate(() => Promise.all([400, 500, 600, 650, 700].map((w) => document.fonts.load(`${w} 28px GM`))));
  while (next < jobs.length) {
    const [t, file] = jobs[next++];
    const data = await page.evaluate((s) => { seek(s); return document.getElementById('out').toDataURL('image/jpeg', 0.95); }, t);
    writeFileSync(file, Buffer.from(data.split(',')[1], 'base64'));
  }
  await browser.close();
}));

if (!stills.length) {
  writeFileSync('out/career.wav', score(SECONDS, data.career.pace));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', 'out/frames/%04d.jpg', '-i', 'out/career.wav',
    '-c:v', 'libx264', '-crf', '19', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-af', 'loudnorm=I=-15:TP=-1.5', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k',
    '-shortest', '-movflags', '+faststart', 'out/career.mp4'], { stdio: 'inherit' });
}
