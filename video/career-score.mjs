// The soundtrack, synthesised from scratch (no samples, nothing to license). 120 bpm: two bars per card, an impact on each.
const SR = 48000, T0 = 3.5, UNIT = 4;
const hz = (n) => 440 * 2 ** ((n - 69) / 12);
export function score(seconds, pace) {
  const END = T0 + UNIT * pace.reduce((a, b) => a + b, 0), hits = new Map();
  pace.reduce((at, p, i) => (hits.set(at, i), at + p * UNIT), T0);
  const N = Math.round(seconds * SR), L = new Float32Array(N), R = new Float32Array(N);
  let s = 5; const noise = () => ((s = (s * 16807) % 2147483647) / 1073741823.5) - 1;
  const add = (at, dur, fn, gain = 1, pan = 0) => {
    const a = Math.round(at * SR), n = Math.round(dur * SR);
    for (let i = 0; i < n && a + i < N; i++) { if (a + i < 0) continue; const v = fn(i / SR, i / n) * gain; L[a + i] += v * (1 - Math.max(0, pan)); R[a + i] += v * (1 + Math.min(0, pan)); }
  };
  const sin = (f, t) => Math.sin(2 * Math.PI * f * t);
  const impact = (at, g) => { add(at, 1.6, (t) => Math.sin(2 * Math.PI * (38 * t + 9 * (1 - Math.exp(-t * 14)))) * Math.exp(-t * 3.2), g); let lp = 0; add(at, .5, (t) => (lp += .12 * (noise() - lp)) * Math.exp(-t * 11), g * 1.3); };
  const whoosh = (at, dur, g) => { let lp = 0, hp = 0; add(at - dur, dur, (t, p) => { const x = noise(); lp += (.02 + .3 * p * p) * (x - lp); hp += .02 * (lp - hp); return (lp - hp) * p ** 3; }, g); };
  const pad = (at, dur, notes, g) => notes.forEach((n, j) => [-.06, .05].forEach((d, q) => { const f = hz(n + d); add(at, dur, (t, p) => { let v = 0; for (let h = 1; h < 6; h++) v += sin(f * h, t) / h ** 1.8; return v * Math.min(1, t / .5) * Math.min(1, (1 - p) * dur / .5); }, g, q ? .5 : -.5); }));
  const pluck = (at, n, g, pan) => { for (const [d, k] of [[0, 1], [.375, .4], [.75, .16]]) add(at + d, .4, (t) => (sin(hz(n), t) + .35 * sin(hz(n) * 2, t)) * Math.exp(-t * 10), g * k, d ? -pan : pan); };
  // typing, then the title
  for (let i = 0; i < 40; i++) add(.35 + i * .0288, .02, (t) => noise() * Math.exp(-t * 300), .10 + .06 * ((i * 7) % 3));
  impact(2.05, .5); impact(2.45, .6); whoosh(T0, 1, .9);
  const chords = [[45, 57, 60, 64], [41, 53, 57, 60], [48, 55, 60, 64], [43, 55, 59, 62]]; // Am F C G
  const bars = (END - T0) / 2;
  let stop = 0;
  for (let y = 0; y < bars; y++) {
    const at = T0 + y * 2, c = chords[y % 4], build = y / (bars - 1);
    if (hits.has(at)) { stop = hits.get(at); impact(at, .75); if (y) whoosh(at, .8, .6); }
    const storm = stop === 9 || stop === 10;
    pad(at - .1, 2.3, c, .035 + .012 * build);
    for (let b = 0; b < 8; b++) add(at + b * .25, .22, (t) => (sin(hz(c[0] - 12), t) + .5 * sin(hz(c[0]), t)) * Math.exp(-t * 9), .16 + .05 * build);
    if (y >= 4) for (let b = 0; b < 4; b++) add(at + b * .5, .3, (t) => Math.sin(2 * Math.PI * (48 * t + 5 * (1 - Math.exp(-t * 40)))) * Math.exp(-t * 12), .42);
    if (y >= 8) for (let b = 0; b < (storm ? 16 : 8); b++) add(at + b * (storm ? .125 : .25), .04, (t) => noise() * Math.exp(-t * 120), b % 2 ? .07 : .035, .3);
    for (let b = 0; b < (storm ? 16 : 8); b++) pluck(at + b * (storm ? .125 : .25), c[1 + (b * (storm ? 2 : 1)) % 3] + 12 + (b % 4 === 3 ? 12 : 0), .05 + .035 * build, b % 2 ? .6 : -.6);
  }
  whoosh([...hits].find(([, i]) => i === 11)[0], 4, 1.0); // riser through 2024 and 2025
  impact(END, 1.0); whoosh(END + 3.75, 3.4, .8); impact(END + 3.75, .45);
  pad(END - .1, seconds - END, [33, 45, 52, 57, 60, 64, 71], .035);
  [69, 72, 76, 83].forEach((n, i) => pluck(END + 3.75 + i * .25, n, .10, i % 2 ? .5 : -.5));
  // fade, soft clip, 16-bit WAV
  const b = Buffer.alloc(44 + N * 4); b.write('RIFF', 0); b.writeUInt32LE(36 + N * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(N * 4, 40);
  for (let i = 0; i < N; i++) { const f = Math.min(1, (N - i) / (SR * 1.5)); b.writeInt16LE(Math.round(Math.tanh(L[i] * f) * 32000), 44 + i * 4); b.writeInt16LE(Math.round(Math.tanh(R[i] * f) * 32000), 46 + i * 4); }
  return b;
}
