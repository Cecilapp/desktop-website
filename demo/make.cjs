// Edits a recording (see record.cjs) into the demo video of the home page.
// usage: node make.cjs <recdir> [light|dark] [raw]
// - output: ../assets/videos/demo.mp4 (light) or demo.dark.mp4 (dark); `raw`: real time, in <recdir>/raw.mp4
// - the window buttons (drawn by Electron, missing from the screencast) are those of window-buttons[.dark].png
// - zoomed on the areas of the camera noted by record.cjs (camera.cjs); `raw` of a dry run: up to the last Save
const fs = require('fs'), path = require('path'); const { execFileSync } = require('child_process');
const [dir, scheme = 'light', raw] = process.argv.slice(2);
const suffix = scheme === 'dark' ? '.dark' : '';
const root = path.resolve(__dirname, '..');
const out = raw ? path.join(dir, 'raw.mp4') : path.join(root, 'assets', 'videos', `demo${suffix}.mp4`);
const { clipTime, render } = require('./camera.cjs');
const { frames, marks, cams = [] } = JSON.parse(fs.readFileSync(path.join(dir, 'timeline.json')));
const M = Object.fromEntries(marks.map(m => [m.name, m.t]));

// segments [from, to, mode]: mode > 0 = target duration (s), mode < 0 = speed factor (idle gaps capped), null = real time
const go = M.confirm ?? M.deploy; // the publication starts once confirmed, if the app asks
const segs = raw ? [[M.start, M.end, null]] : [
  [M.start, go + 1.8, -1.5],
  [go + 1.8, M.deployed - 0.4, 3.5], // publication: build, then deployment
  [M.deployed - 0.4, M.end + 1, -1.3],
];
const CAP = raw ? Infinity : 0.7, HOLD_END = 1.5;
const segOf = t => segs.find(([a, b]) => t >= a && t < b) || segs.at(-1);
const fr = frames.filter(f => f.t >= M.start);
const durs = [];
fr.forEach((f, i) => {
  const last = i + 1 === fr.length;
  const nt = last ? M.end : fr[i + 1].t;
  const [a, b, d] = segOf(f.t);
  let dur = nt - f.t;
  if (d != null && d > 0) dur = dur * d / (b - a);
  else { if (!last && f.t > M.start + 1.6) dur = Math.min(dur, CAP); if (d < 0) dur /= -d; }
  if (last && !raw) dur = HOLD_END;
  durs.push(Math.max(dur, 0));
});
const at = []; const total = durs.reduce((c, d, i) => (at[i] = c) + d, 0);
console.log('duration', total.toFixed(2), 's');
const time = clipTime(fr, at, durs);
render({ dir: path.join(dir, 'frames'), frames: fr, at, durs, cams: cams.map(c => ({ ...c, t: time(c.t) })),
  buttons: path.join(__dirname, `window-buttons${suffix}.png`), out }).catch(e => { console.error(e); process.exit(1); });

