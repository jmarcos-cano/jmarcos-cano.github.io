// The /career page: scroll position is time. A small 3D camera flies along a git history drawn on a 2D canvas,
// two dimensions of data from data/career.ts. Nothing runs while the section is off screen or the scroll is at rest.
import { career, length, progressAt, stopAt, yearAt } from '../data/career';

const section = document.getElementById('career');
const canvas = section?.querySelector('canvas');
const g = canvas?.getContext('2d');
if (section && canvas && g) start(section, canvas, g);

function start(root: HTMLElement, canvas: HTMLCanvasElement, g: CanvasRenderingContext2D) {
  type V = [number, number, number];
  type P = { x: number; y: number; s: number; D: number };
  const live = root.classList.contains('live');
  const { beats, branches } = career;
  const N = career.pace.length, LAST = branches[0].to;
  const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const mix = (a: number, b: number, p: number) => a + (b - a) * p;
  const smooth = (v: number) => { v = clamp(v); return v * v * v * (v * (v * 6 - 15) + 10); };
  const outE = (v: number) => 1 - Math.pow(1 - clamp(v), 4);
  const win = (t: number, a: number, b: number, i: number, o: number) => smooth((t - a) / i) * (1 - smooth((t - b + o) / o));
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  /* World: z runs through the years; 2024 and 2025 are stretched, so the camera surges through them */
  const Z = (u: number) => 1000 * u + 5000 * smooth((u - 8.7) / 2.4);
  const px = (z: number) => 170 * Math.sin(z / 2100);
  const py = (z: number) => 70 * Math.sin(z / 1500 + 1);
  const words: { from: number; s: string; x: number; y: number; z: number; size: number; storm: boolean }[] = [];
  const put = (s: string, u: number, a: number, r: number, size: number, storm: boolean, start: number) =>
    words.push({ from: start, s, z: Z(u), x: Math.cos(a) * r * 1.35, y: Math.sin(a) * r * 0.8, size, storm });
  for (const { from, to, names } of career.tools) {
    const n = Math.round((to - from) * 9);
    for (let i = 0; i < n; i++) put(names[i % names.length], from + 0.15 + ((to - from) * (i + rnd() * 0.5)) / n, rnd() * 6.28, 250 + rnd() * 230, 17 + rnd() * 13, false, from);
  }
  for (let i = 0; i < 120; i++) put(career.storm[i % career.storm.length], 8.95 + 2.05 * (i / 120), i * 2.4 + rnd() * 0.5, 150 + rnd() * 300, 24 + rnd() * 20, true, 9.1);
  const dust = Array.from({ length: 420 }, () => { const a = rnd() * 6.28, r = 90 + rnd() * 900; return [Math.cos(a) * r, Math.sin(a) * r * 0.7, rnd() * 19500 - 1200, rnd()]; });

  /* Size and theme */
  let W = 0, H = 0, wide = true, focal0 = 1, mono = 'monospace', dark = false;
  let C = { bg: '', ink: '', ink2: '', line: '', branch: ['', '', '', ''] };
  const probe = document.createElement('i');
  probe.hidden = true; root.append(probe);
  const color = (v: string) => { probe.style.color = `var(${v})`; return getComputedStyle(probe).color; };
  function measure() {
    W = canvas.clientWidth; H = canvas.clientHeight; wide = W > 820 && W > H;
    const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(4.2e6 / Math.max(1, W * H)));
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    focal0 = Math.min(1.5 * W, 0.78 * Math.max(W, H * 1.6));
    mono = getComputedStyle(root).getPropertyValue('--font-mono') || mono;
    const acc = color('--accent');
    C = { bg: color('--bg'), ink: color('--ink'), ink2: color('--ink-2'), line: color('--line-strong'), branch: [acc, color('--pink'), color('--blue'), color('--amber')] };
    dark = (C.bg.match(/\d+/g) ?? ['255']).slice(0, 3).map(Number)[0] < 128;
  }

  /* Camera: k = years flown (0..12), q = the pull-back at the end (0..1), v = speed for streaks */
  let cam = { pos: [0, 0, 0] as V, f: [0, 0, 1] as V, r: [1, 0, 0] as V, up: [0, 1, 0] as V, focal: 1, p: 0, roll: 0 };
  const norm = (v: number[]) => { const l = Math.hypot(...v) || 1; return v.map((a) => a / l) as V; };
  const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const uAt = (k: number) => (k < 0 ? k * 0.55 : k > N ? N : k + 0.1 * Math.sin(2 * Math.PI * k)); // slower while a commit is read
  const spread = (b: (typeof branches)[number], u: number) => (b.side ? smooth((u - b.from) / 0.6) * (1 - smooth((u - b.to + 0.6) / 0.6)) : 0);
  const rail = (b: (typeof branches)[number], u: number): V => {
    const z = Z(u), s = spread(b, u), open = 1 + (wide ? 4.5 : 6) * smooth(cam.p * 1.6 - 0.6);
    return [px(z) + b.side * b.reach * 320 * s * open, py(z) - 85 + 45 * s, z];
  };
  function setCam(k: number, q: number) {
    const z = Z(uAt(k)), side = wide ? 1 : 0;
    const look = [px(z + 960) - px(z), (py(z + 960) - py(z)) * 0.8, 960];
    beats.forEach((b, i) => { const p = win(k, b.u - 0.05, b.u + 0.98, 0.35, 0.3); look[0] += (i % 2 ? 1 : -1) * 150 * side * p; look[1] += 12 * p; });
    let pos: V = [px(z), py(z), z], f = norm(look), roll = (-(px(z + 300) - px(z - 300)) / 600) * 0.45, focal = focal0;
    const p = smooth(q);
    if (q > 0) { // fly backwards through all of it, then turn to see its shape: across on wide screens, upwards on phones
      const R = (focal0 * (Z(LAST) + 900)) / (wide ? 0.8 * W : 0.52 * H), yaw = wide ? (Math.PI / 2) * smooth((q - 0.38) / 0.62) : 0;
      const pitch = mix(0, wide ? 1 : 1.42, smooth((q - 0.12) / 0.88)), m = smooth(q * 4);
      const c = [mix(pos[0], 0, p), mix(pos[1], -150, p), mix(pos[2], Z(LAST) / 2 - 450, smooth(q * 1.05))];
      const dir = [-Math.sin(yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)];
      f = norm(f.map((v, i) => mix(v, dir[i], m)));
      pos = c.map((v, i) => v - R * smooth(q * 1.12) * dir[i]) as V; roll *= 1 - m;
    }
    const r = norm(cross([0, 1, 0], f)), up = cross(f, r), cs = Math.cos(roll), sn = Math.sin(roll);
    cam = { pos, f, r: r.map((a, i) => a * cs + up[i] * sn) as V, up: up.map((a, i) => a * cs - r[i] * sn) as V, focal, p, roll };
  }
  const proj = (x: number, y: number, z: number): P | null => {
    const a = x - cam.pos[0], b = y - cam.pos[1], c = z - cam.pos[2], q = (v: V) => a * v[0] + b * v[1] + c * v[2], D = q(cam.f);
    if (D < 12) return null;
    const s = cam.focal / D;
    return { x: W / 2 + q(cam.r) * s, y: H * (wide ? 0.52 : 0.52 + 0.05 * cam.p) - q(cam.up) * s, s, D };
  };
  const fog = (D: number) => mix(clamp(1 - D / 5200), 1, smooth(cam.p * 3));
  const txt = (s: string, x: number, y: number, size: number, fill: string, al = 1, weight = 400, align: CanvasTextAlign = 'left') => {
    if (al <= 0.01) return;
    g.globalAlpha = clamp(al); g.fillStyle = fill; g.font = `${weight} ${size}px ${mono}`; g.textAlign = align; g.fillText(s, x, y);
  };

  function draw(k: number, q: number, v: number, on: number) {
    setCam(k, q);
    g.globalAlpha = 1; g.clearRect(0, 0, W, H);
    // dust stretches with the reader's own scroll speed
    const len = clamp(Math.abs(v) * 0.03, 4, 130) * Math.sign(v || 1);
    for (const [x, y, z, a] of dust) {
      const p = proj(px(z) + x, py(z) + y, z), e = p && proj(px(z) + x, py(z) + y, z + len);
      if (!p || !e || p.x < -60 || p.x > W + 60 || p.y < -60 || p.y > H + 60) continue;
      g.globalAlpha = (0.2 + 0.5 * a) * fog(p.D) * on * (1 - 0.7 * cam.p); g.strokeStyle = a > 0.8 ? C.branch[0] : C.ink2; g.lineWidth = clamp(1.3 * p.s, 0.6, 3);
      g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(e.x + 0.6, e.y); g.stroke();
    }
    // rails are written a little ahead of the camera
    const head = cam.p > 0 ? LAST : Math.min(LAST, uAt(k) + 1.7);
    g.lineCap = 'butt';
    branches.forEach((b, i) => {
      let prev: P | null = null;
      const end = Math.min(b.to, head);
      for (let u = b.from; u <= end + 1e-6; u += 0.02) {
        const p = proj(...rail(b, u));
        if (p && prev) {
          const a = fog(p.D) * on, w = clamp((i ? 3.5 : 5) * p.s * 0.55, cam.p > 0.4 ? 2.5 : 1.2, 14);
          for (const [m, al] of dark ? [[5, 0.1], [2.2, 0.2], [1, 0.95]] : [[1, 0.95]]) {
            if (a <= 0) break;
            g.globalAlpha = a * al; g.strokeStyle = C.branch[i]; g.lineWidth = w * m; g.beginPath(); g.moveTo(prev.x, prev.y); g.lineTo(p.x, p.y); g.stroke();
          }
        }
        prev = p;
      }
    });
    // the rest far to near
    const items: [number, () => void][] = [];
    for (const w of words) {
      const p = proj(px(w.z) + w.x, py(w.z) + w.y, w.z);
      if (!p) continue;
      const a = (w.storm ? 1 : 0.6) * smooth((k - w.from + 0.3) / 0.4) * fog(p.D) * smooth((p.D - 60) / 160) * on * (1 - smooth((cam.p - 0.25) * 3)), size = w.size * p.s;
      if (a > 0.02 && size > 4 && size < 300 && Math.abs(p.x - W / 2) < W) items.push([p.D, () => txt(w.s, p.x, p.y, size, w.storm ? C.ink : C.ink2, a, 500, 'center')]);
    }
    for (let y = 0; y < career.years; y++) { // year gates: numerals you fly through
      const z = Z(y), p = proj(px(z), py(z) + 45, z);
      if (!p) continue;
      const a = fog(p.D) * smooth((p.D - 20) / 140) * on * (1 - smooth((cam.p - 0.3) * 4)) * mix(0.05, 0.9, cam.p > 0 ? 0.7 : smooth((k - y + 0.32) / 0.25)), size = (wide ? 250 : 130) * p.s;
      if (a > 0.01 && size < 5000) items.push([p.D, () => {
        g.font = `700 ${size}px ${mono}`; g.textAlign = 'center'; g.strokeStyle = C.branch[0]; g.lineWidth = clamp(2.2 * p.s, 1, 12); g.globalAlpha = a; g.strokeText(String(career.firstYear + y), p.x, p.y + size * 0.33);
      }]);
    }
    beats.forEach((b, i) => {
      const side = i % 2 ? 1 : -1, z = Z(b.u) + 960, d = k - b.u;
      const p = proj(px(z) + side * 135 * (wide ? 1 : 0), py(z) + (wide ? 22 : 45), z), n = proj(...rail(branches[b.branch], b.u + 0.93));
      if (!p) return;
      const vis = win(d, -0.04, 1.2, 0.16, 0.2) * smooth((p.D - 70) / 170) * (1 - smooth(cam.p * 5));
      if (vis <= 0.01) return;
      items.push([p.D, () => {
        const col = C.branch[b.branch];
        // the card grows as it nears, but always fits: the reader can stop anywhere
        const s = Math.min(p.s * 1.22, (wide ? 0.6 * W : W - 32) / 252, (0.42 * H) / 98);
        const cx = clamp(p.x, 124 * s + 16, W - 128 * s - 16), cy = Math.max(p.y, 104 + 52 * s);
        if (n) {
          g.globalAlpha = vis * 0.6; g.strokeStyle = col; g.lineWidth = 1.4 * p.s; g.beginPath(); g.moveTo(n.x, n.y); g.lineTo(cx - 124 * s, cy + 46 * s); g.stroke();
          const pop = outE(d / 0.35);
          for (const [r, al] of [[16 * pop, 1], [16 + 46 * pop, 0.6 * (1 - pop)]]) { g.globalAlpha = vis * al; g.lineWidth = 3 * n.s; g.beginPath(); g.arc(n.x, n.y, r * n.s, 0, 7); g.stroke(); }
        }
        g.save(); g.translate(cx + (1 - outE((d + 0.04) / 0.3)) * (wide ? 60 : 12) * side, cy); g.rotate(-cam.roll * 0.4); g.scale(s, s);
        g.globalAlpha = vis * 0.88; g.fillStyle = C.bg; g.fillRect(-124, -52, 252, 98);
        g.globalAlpha = vis; g.fillStyle = col; g.fillRect(-124, -52, 2.5, 98);
        txt(b.when, -112, -37, 8, C.ink, vis, 500);
        let y = -22;
        if (b.old) {
          txt('- ' + b.old, -112, y, 8.4, C.ink2, vis, 500);
          g.strokeStyle = C.ink2; g.lineWidth = 0.7; g.beginPath(); g.moveTo(-112, y - 2.8); g.lineTo(-112 + (b.old.length + 2) * 5.04 * outE((d - 0.08) / 0.2), y - 2.8); g.stroke();
          y += 12;
        }
        const role = '+ ' + b.role;
        txt(role.slice(0, Math.ceil(role.length * clamp((d - 0.02) / 0.22))), -112, y, 9.6, col, vis, 600);
        b.line.forEach((l, j) => txt(l, -112, y + 21 + j * 17, 14, C.ink, vis * smooth((d - 0.08) / 0.14), 600));
        g.restore();
      }]);
    });
    items.sort((a, b) => b[0] - a[0]).forEach((i) => i[1]());

    // name the storm of tools, so 2024 and 2025 say something
    const st = win(k, 9, 11.05, 0.25, 0.25);
    if (st > 0) {
      const size = wide ? 30 : 19, w = career.stormTitle.length * size * 0.62 + 40, y = H * 0.52;
      g.globalAlpha = st * 0.92; g.fillStyle = C.bg; g.fillRect(W / 2 - w / 2, y - size * 1.25, w, size * 1.9);
      txt(career.stormTitle, W / 2, y, size, C.ink, st, 600, 'center');
    }

    // the finished graph
    const e = smooth((q - 0.86) / 0.14);
    if (e > 0) {
      const small = wide ? 15 : 12;
      branches.forEach((b, i) => {
        if (!b.side) return;
        const p = proj(...rail(b, wide ? Math.min((b.from + b.to) / 2, 8.6) : (b.from + b.to) / 2));
        if (p) wide ? txt(b.name, p.x, p.y + (b.side < 0 ? -16 : 28), small + 1, C.branch[i], e, 600, 'center') : txt(b.name, p.x + b.side * 10, p.y + 4, small, C.branch[i], e, 600, b.side < 0 ? 'right' : 'left');
      });
      for (let y = 0; y < career.years; y++) {
        const p = proj(...rail(branches[0], y + 0.02));
        if (!p) continue;
        g.globalAlpha = e; g.fillStyle = C.bg; g.strokeStyle = C.branch[0]; g.lineWidth = 2; g.beginPath(); g.arc(p.x, p.y, 5, 0, 7); g.fill(); g.stroke();
        if (y % 2 === 0 || y === career.years - 1) wide ? txt(String(career.firstYear + y), p.x, p.y + 25, small - 2, C.ink2, e, 500, 'center') : txt(String(career.firstYear + y), p.x + 10, p.y + 4, small - 1, C.ink2, e, 500);
      }
      const h = proj(...rail(branches[0], LAST));
      if (h) { g.globalAlpha = e; g.fillStyle = C.branch[0]; g.beginPath(); g.arc(h.x, h.y, 7, 0, 7); g.fill(); g.globalAlpha = e * 0.25; g.beginPath(); g.arc(h.x, h.y, 15, 0, 7); g.fill(); txt('Today', h.x, h.y - 22, small + 1, C.branch[0], e, 700, 'center'); }
    }
  }

  measure();
  if (!live) { // reduced motion: just the finished graph above the list
    root.classList.add('still');
    const still = () => { measure(); draw(N, 1, 0, 1); };
    still(); document.fonts?.ready.then(still); addEventListener('resize', still);
    new MutationObserver(still).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', still);
    return;
  }

  const title = root.querySelector<HTMLElement>('.career-title')!, closing = root.querySelector<HTMLElement>('.career-end')!;
  const year = root.querySelector<HTMLElement>('.career-hud b')!, bar = root.querySelector<HTMLElement>('.career-bar')!;
  let cur = -1, last = 0, raf = 0, visible = false, dirty = true;
  const target = () => { const r = root.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };
  function tick(now: number) {
    raf = 0;
    const dt = clamp((now - last) / 1000, 0.001, 0.05), to = target(), from = cur < 0 ? to : cur;
    last = now;
    cur = Math.abs(to - from) < 0.00005 ? to : from + (to - from) * (1 - Math.exp(-dt * 10)); // eases steppy wheels into a glide
    // scroll: title, then twelve years, then the pull-back, then a short hold
    const at = (s: number) => stopAt(clamp((s - 0.035) / 0.785) * length), k = at(cur), q = clamp((cur - 0.82) / 0.135);
    if (cur !== from || dirty) {
      dirty = false;
      draw(cur < 0.035 ? (cur / 0.035 - 1) * 0.6 : k, q, (Z(uAt(k)) - Z(uAt(at(from)))) / dt, smooth(0.35 + cur / 0.03));
      title.style.opacity = String(1 - smooth(cur / 0.03)); title.style.transform = `scale(${1 + 0.5 * smooth(cur / 0.035)})`;
      closing.style.opacity = String(smooth((q - 0.9) / 0.1));
      const y = String(yearAt(k));
      if (year.textContent !== y) year.textContent = y;
      bar.style.setProperty('--k', String(progressAt(k)));
    }
    if (visible && cur !== to) wake();
  }
  const wake = () => { if (!raf && visible) raf = requestAnimationFrame(tick); };
  const redraw = () => { measure(); dirty = true; wake(); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { cur = -1; dirty = true; wake(); } }).observe(root);
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', redraw);
  document.fonts?.ready.then(redraw);
  new MutationObserver(redraw).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', redraw);
}
