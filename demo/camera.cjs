// Camera of the clips: zooms on the areas noted during a recording, then renders the clip.
// - camera(rect, dur): notes, at the time of the call, a move to an area (CSS pixels of the 1280×800 viewport) or back
//   to the whole window (null), over `dur` seconds
// - render(): renders the frames at 30 fps, each one cropped to the camera (eased moves, at most ×2), with the window
//   buttons (drawn by Electron, missing from the screencast), then encodes the clip
const { execFile, execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const W = 1280, H = 800, FULL = { x: 0, y: 0, w: W, h: H };

function recorder() {
  const cams = [];
  return { cams, camera: (rect, dur = 0.9) => cams.push({ t: Date.now() / 1000, rect, dur }) };
}

// the area holding rectangles ({x, y, w, h})
const union = (...rs) => {
  const x = Math.min(...rs.map(r => r.x)), y = Math.min(...rs.map(r => r.y));
  return { x, y, w: Math.max(...rs.map(r => r.x + r.w)) - x, h: Math.max(...rs.map(r => r.y + r.h)) - y };
};

// a rectangle at the ratio of the window, with a margin, inside the window (zoom ×2 at most)
const frame = r => {
  if (!r) return FULL;
  let w = Math.max(r.w + 80, (r.h + 80) * W / H, W / 2); w = Math.min(w, W); const h = w * H / W;
  const x = Math.min(Math.max(r.x + r.w / 2 - w / 2, 0), W - w), y = Math.min(Math.max(r.y + r.h / 2 - h / 2, 0), H - h);
  return { x, y, w, h };
};
const ease = k => k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
const camAt = (cams, t) => {
  let cur = FULL;
  for (const c of cams) {
    if (t < c.t) break;
    const to = frame(c.rect), k = ease(Math.min((t - c.t) / c.dur, 1)), from = cur;
    cur = Object.fromEntries(['x', 'y', 'w', 'h'].map(p => [p, from[p] + (to[p] - from[p]) * k]));
  }
  return cur;
};

// the time in the clip of a moment of the recording: frames [{t}], their start (at) and duration (durs) in the clip
const clipTime = (frames, at, durs) => t => {
  let i = frames.findLastIndex(f => f.t <= t); if (i < 0) i = 0;
  return at[i] + Math.min(Math.max(t - frames[i].t, 0), durs[i]);
};

// frames: [{file}] in `dir`, shown from at[i] (clip time) for durs[i]; cams: in clip time
async function render({ dir, frames, at, durs, cams, buttons, out }) {
  const run = args => new Promise((ok, ko) => execFile('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], e => e ? ko(e) : ok()));
  const edited = path.join(path.dirname(dir), 'edited');
  fs.rmSync(edited, { recursive: true, force: true }); fs.mkdirSync(edited, { recursive: true });
  const sw = Number(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width', '-of', 'csv=p=0', path.join(dir, frames[0].file)]).toString().trim());
  const k = 2 * sw / W; // cropped at twice the size of the frames: half-pixel moves, smoother
  const duration = at.at(-1) + durs.at(-1), n = Math.ceil(duration * 30), jobs = [];
  for (let i = 0; i < n; i++) {
    const t = i / 30, src = frames[Math.max(at.findLastIndex(a => a <= t), 0)].file, c = camAt(cams, t);
    const [x, y, w, h] = [c.x, c.y, c.w, c.h].map(v => Math.round(v * k));
    jobs.push(() => run(['-i', path.join(dir, src), '-i', buttons, '-filter_complex',
      `[1:v]scale=${Math.round(136 * sw / W)}:${Math.round(36 * sw / W)}:flags=lanczos[b];[0:v][b]overlay=W-w:0,scale=iw*2:ih*2:flags=lanczos,crop=${w}:${h}:${x}:${y},scale=${W}:${H}:flags=lanczos`,
      '-frames:v', '1', path.join(edited, `e${String(i).padStart(5, '0')}.png`)]));
  }
  for (let i = 0; i < jobs.length; i += 8) { await Promise.all(jobs.slice(i, i + 8).map(j => j())); process.stdout.write(`\r${Math.min(i + 8, n)}/${n} frames`); }
  console.log();
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-framerate', '30', '-i', path.join(edited, 'e%05d.png'), '-an', '-vf', 'format=yuv420p',
    '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '24', '-profile:v', 'high', '-movflags', '+faststart', out], { stdio: 'inherit' });
  console.log(out);
}

module.exports = { recorder, union, clipTime, render };
