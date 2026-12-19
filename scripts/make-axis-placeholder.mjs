// Stand-in frames for the "EVERY AXIS" scroll film on the home page, until the real frames arrive.
//
//   node scripts/make-axis-placeholder.mjs
//
// Writes public/media/axis/d/000.webp to 239.webp (1600 x 900), public/media/axis/m/000.webp to 239.webp
// (720 x 1280), poster-d.webp and poster-m.webp. Each frame is a dark sheet with a simple three-axis diagram
// that advances with the frame number (X line, Y grid, Z columns, then a ring traced round it) and the frame
// number in the corner, so the scrubbing can be judged.
//
// The real frames replace these by a plain file copy into the same folders. Once they are in, put an empty
// file named REAL in public/media/axis/ and this script refuses to run, so it can never overwrite them.
// Needs a webp video encoder on the PATH (see the spawn call below).

import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'public', 'media', 'axis');
const N = 240;

if (existsSync(join(OUT, 'REAL'))) {
  console.error('public/media/axis/REAL exists: the real film frames are in place. Not overwriting them.');
  process.exit(1);
}

const INK = [7, 8, 15];
const GRIDC = [22, 26, 46];
const STEEL = [140, 141, 144];
const CYAN = [0, 212, 255];
const WHITE = [238, 241, 246];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => 1 - (1 - clamp(t)) ** 3;
const seg = (f, a, b) => clamp((f - a) / (b - a));

// Frame shares of each beat. They follow the beat ranges of the film on the page (AXES, TEAM and END in src/components/home/AxisFilm.jsx)
// once the hold at the start and the end is taken off.
const PH = { x: [0.05, 0.27], y: [0.28, 0.5], z: [0.51, 0.73], team: [0.74, 0.86], trace: [0.87, 1] };

function canvas(w, h) {
  const buf = Buffer.alloc(w * h * 3);
  const base = Buffer.alloc(w * h * 3);
  // sheet: ink, a faint 48 px grid, a soft vignette
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 3;
      const onGrid = x % 48 === 0 || y % 48 === 0;
      const dx = (x - w / 2) / (w / 2);
      const dy = (y - h / 2) / (h / 2);
      const v = 1 - 0.45 * clamp(Math.sqrt(dx * dx + dy * dy) - 0.3);
      const c = onGrid ? GRIDC : INK;
      base[i] = c[0] * v;
      base[i + 1] = c[1] * v;
      base[i + 2] = c[2] * v;
    }
  }
  const blend = (x, y, c, a) => {
    if (x < 0 || y < 0 || x >= w || y >= h || a <= 0) return;
    const i = (y * w + x) * 3;
    buf[i] = buf[i] + (c[0] - buf[i]) * a;
    buf[i + 1] = buf[i + 1] + (c[1] - buf[i + 1]) * a;
    buf[i + 2] = buf[i + 2] + (c[2] - buf[i + 2]) * a;
  };
  const line = (x0, y0, x1, y1, width, c, alpha = 1) => {
    const r = width / 2 + 1;
    const minX = Math.floor(Math.min(x0, x1) - r);
    const maxX = Math.ceil(Math.max(x0, x1) + r);
    const minY = Math.floor(Math.min(y0, y1) - r);
    const maxY = Math.ceil(Math.max(y0, y1) + r);
    const vx = x1 - x0;
    const vy = y1 - y0;
    const len2 = vx * vx + vy * vy || 1;
    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        const t = clamp(((x - x0) * vx + (y - y0) * vy) / len2);
        const px = x0 + vx * t - x;
        const py = y0 + vy * t - y;
        const d = Math.sqrt(px * px + py * py);
        blend(x, y, c, clamp(width / 2 + 0.5 - d) * alpha);
      }
    }
  };
  const glowLine = (x0, y0, x1, y1, width, c, alpha = 1) => {
    line(x0, y0, x1, y1, width * 5, c, 0.08 * alpha);
    line(x0, y0, x1, y1, width * 2.4, c, 0.16 * alpha);
    line(x0, y0, x1, y1, width, c, alpha);
  };
  const dot = (x, y, rad, c, alpha = 1) => line(x, y, x + 0.01, y, rad * 2, c, alpha);
  // seven-segment digits, for the frame number
  const SEGS = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
  const digit = (n, x, y, s, c) => {
    const p = { a: [0, 0, 1, 0], b: [1, 0, 1, 1], c: [1, 1, 1, 2], d: [0, 2, 1, 2], e: [0, 1, 0, 2], f: [0, 0, 0, 1], g: [0, 1, 1, 1] };
    for (const k of SEGS[n]) {
      const [a, b, cc, d] = p[k];
      line(x + a * s, y + b * s, x + cc * s, y + d * s, Math.max(1.5, s / 6), c, 0.9);
    }
  };
  return { buf, base, w, h, line, glowLine, dot, digit, reset: () => base.copy(buf) };
}

function drawFrame(cv, frame, layout) {
  const { line, glowLine, dot, digit, w, h } = cv;
  cv.reset();
  const f = frame / (N - 1);
  const { ox, oy, L } = layout;
  // isometric axes: X right and down, Y left and down, Z up
  const X = [Math.cos(Math.PI / 6), Math.sin(Math.PI / 6)];
  const Y = [-Math.cos(Math.PI / 6), Math.sin(Math.PI / 6)];
  const P = (x, y, z) => [ox + (X[0] * x + Y[0] * y) * L, oy + (X[1] * x + Y[1] * y) * L - z * L];

  // the frame of the machine, always there, faint
  const [ax, ay] = P(1, 0, 0);
  const [bx, by] = P(0, 1, 0);
  const [cx, cy] = P(0, 0, 0.8);
  line(ox, oy, ax, ay, 1.5, STEEL, 0.35);
  line(ox, oy, bx, by, 1.5, STEEL, 0.35);
  line(ox, oy, cx, cy, 1.5, STEEL, 0.35);
  dot(ox, oy, 4, STEEL, 0.8);

  // X: a line drawn out along X, the tool at its tip
  const kx = ease(seg(f, ...PH.x));
  if (kx > 0) {
    const [tx, ty] = P(kx, 0, 0);
    glowLine(ox, oy, tx, ty, 3, CYAN);
    if (kx < 1) dot(tx, ty, 6, WHITE);
  }

  // Y: the grid lights up row by row
  const ky = seg(f, ...PH.y);
  const ROWS = 6;
  for (let r = 1; r <= ROWS; r++) {
    const k = ease(clamp(ky * ROWS - (r - 1)));
    if (k <= 0) continue;
    const yy = r / ROWS;
    const [x0, y0] = P(0, yy, 0);
    const [x1, y1] = P(k, yy, 0);
    line(x0, y0, x1, y1, 1.6, CYAN, 0.55);
    const [cx0, cy0] = P(r / ROWS, 0, 0);
    const [cx1, cy1] = P(r / ROWS, k, 0);
    line(cx0, cy0, cx1, cy1, 1.6, CYAN, 0.55);
  }
  if (ky > 0) {
    const [yx, yy2] = P(0, ease(ky), 0);
    glowLine(ox, oy, yx, yy2, 3, CYAN);
  }

  // Z: columns rise from the grid
  const kz = seg(f, ...PH.z);
  const cols = [
    [0.25, 0.25, 0.35], [0.58, 0.25, 0.55], [0.25, 0.58, 0.45], [0.58, 0.58, 0.8], [0.92, 0.42, 0.3], [0.42, 0.92, 0.25],
  ];
  cols.forEach(([gx, gy, hgt], i) => {
    const k = ease(clamp(kz * 1.6 - i * 0.12));
    if (k <= 0) return;
    const s = 0.07;
    for (const [dx, dy] of [[-s, -s], [s, -s], [s, s], [-s, s]]) {
      const [x0, y0] = P(gx + dx, gy + dy, 0);
      const [x1, y1] = P(gx + dx, gy + dy, hgt * k);
      line(x0, y0, x1, y1, 1.6, CYAN, 0.75);
    }
    const top = [[-s, -s], [s, -s], [s, s], [-s, s], [-s, -s]].map(([dx, dy]) => P(gx + dx, gy + dy, hgt * k));
    for (let j = 0; j < 4; j++) line(top[j][0], top[j][1], top[j + 1][0], top[j + 1][1], 2, WHITE, 0.85);
  });
  if (kz > 0) {
    const [zx, zy] = P(0, 0, 0.8 * ease(kz));
    glowLine(ox, oy, zx, zy, 3, CYAN);
  }

  // one team: the three axes pulse together once
  const kt = seg(f, ...PH.team);
  if (kt > 0 && kt < 1) {
    const a = Math.sin(kt * Math.PI) * 0.6;
    glowLine(ox, oy, ax, ay, 3, WHITE, a);
    glowLine(ox, oy, bx, by, 3, WHITE, a);
    glowLine(ox, oy, cx, cy, 3, WHITE, a);
  }

  // the trace: a ring drawn round the whole machine, as in the logo
  const kr = ease(seg(f, ...PH.trace));
  if (kr > 0) {
    const [mx, my] = P(0.5, 0.5, 0.3);
    const rx = L * 1.25;
    const ry = L * 0.62;
    const tilt = -0.32;
    const steps = Math.max(2, Math.round(160 * kr));
    let prev = null;
    for (let s = 0; s <= steps; s++) {
      const t = Math.PI * 0.8 + (s / 160) * Math.PI * 2;
      const ex = rx * Math.cos(t);
      const ey = ry * Math.sin(t);
      const pt = [mx + ex * Math.cos(tilt) - ey * Math.sin(tilt), my + ex * Math.sin(tilt) + ey * Math.cos(tilt)];
      if (prev) glowLine(prev[0], prev[1], pt[0], pt[1], 3.2, CYAN);
      prev = pt;
    }
    if (kr < 1 && prev) dot(prev[0], prev[1], 6, WHITE);
  }

  // frame number, bottom right
  const s = Math.round(h / 60);
  const digits = String(frame).padStart(3, '0').split('').map(Number);
  digits.forEach((d, i) => digit(d, w - (4 - i) * s * 1.7 - s, h - s * 3.2, s, STEEL));
}

function render(set, w, h, layout) {
  return new Promise((resolve, reject) => {
    const dir = join(OUT, set);
    mkdirSync(dir, { recursive: true });
    const ff = spawn('ffmpeg', [
      '-hide_banner', '-loglevel', 'error', '-y',
      '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${w}x${h}`, '-r', '30', '-i', '-',
      '-start_number', '0', '-c:v', 'libwebp', '-quality', '62', '-compression_level', '5',
      join(dir, '%03d.webp'),
    ], { stdio: ['pipe', 'inherit', 'inherit'] });
    ff.on('error', reject);
    ff.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`encoder exited ${code}`))));
    const cv = canvas(w, h);
    let i = 0;
    const next = () => {
      while (i < N) {
        drawFrame(cv, i, layout);
        i++;
        if (!ff.stdin.write(Buffer.from(cv.buf))) {
          ff.stdin.once('drain', next);
          return;
        }
      }
      ff.stdin.end();
    };
    next();
  });
}

// Desktop: the machine sits right of centre, clear of the panels low left. Phone: high, clear of the panels below.
await render('d', 1600, 900, { ox: 1040, oy: 340, L: 300 });
await render('m', 720, 1280, { ox: 360, oy: 330, L: 250 });
copyFileSync(join(OUT, 'd', '000.webp'), join(OUT, 'poster-d.webp'));
copyFileSync(join(OUT, 'm', '000.webp'), join(OUT, 'poster-m.webp'));
console.log(`Wrote ${N} frames each to public/media/axis/d and /m, and the two posters.`);
