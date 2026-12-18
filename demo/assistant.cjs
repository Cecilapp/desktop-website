// Records the clip of the AI assistant (feature of the home page) in the running app, then edits it:
// ../assets/videos/assistant[.dark].mp4. Scenario: the Content editor on PAGE of SITE, its first paragraph
// selected, Assistant › Rephrase, the proposal streamed and shown as a diff, then Accept. Not saved: the
// change is undone at the end, the page is not written.
// usage: node assistant.cjs [dark]   (needs a model: a fake one answering a rephrasing, see README)
const SITE = 'arnaudligny.fr', PAGE = 'a-propos.md', PARAGRAPH = 'Ce site web a pour objectif';
const APP = process.env.APP ?? 'http://127.0.0.1:8100';

const { chromium } = require('playwright-core');
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const dark = process.argv.includes('dark'), suffix = dark ? '.dark' : '';
const out = path.join(__dirname, 'rec-assistant' + suffix);
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(path.join(out, 'frames'), { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const CURSOR = `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><path d="M5 2.5v17.2l4.3-4.1 2.8 6.4 3.1-1.4-2.8-6.3h6z" fill="#fff" stroke="#000" stroke-width="1.3" stroke-linejoin="round"/></svg>`;
// ID of the site in the app (its database: DATABASE, otherwise that of the installed app)
const database = process.env.DATABASE ?? path.join(process.env.APPDATA, 'cecil-desktop', 'database', 'database.sqlite');
const siteId = execFileSync('php', ['-r', `$p = new PDO('sqlite:'.$argv[1]); $s = $p->prepare('select id from projects where name = ?'); $s->execute([$argv[2]]); echo $s->fetchColumn();`, database, SITE]).toString().trim();

(async () => {
  if (!siteId) throw new Error(`site not found in the app: ${SITE}`);
  const b = await chromium.connectOverCDP('http://127.0.0.1:9333');
  const page = b.contexts()[0].pages().find(p => p.url().startsWith('http'));
  const emu = await page.context().newCDPSession(page);
  await emu.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1.25, mobile: false });
  await emu.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: dark ? 'dark' : 'light' }] });
  const labelled = l => page.locator(`button[aria-label="${l}"]:visible, button[title="${l}"]:visible`).first();

  // preparation, not recorded: the Editor view, with the front matter pane, the folders collapsed
  await page.goto(`${APP}/projects/${siteId}/pages?path=${encodeURIComponent(PAGE)}`); await sleep(4000);
  if (await labelled('Editor').count()) { await labelled('Editor').click(); await sleep(400); }
  if (await labelled('Collapse all folders').count()) { await labelled('Collapse all folders').click(); await sleep(500); }
  if (await labelled('Show the front matter and the outline').count()) { await labelled('Show the front matter and the outline').click(); await sleep(800); }
  // the Output panel hidden (restored at the end), the pointer parked in the title bar: no tooltip
  const outputOpen = !!await page.locator('section.output.output-open').count();
  const toggleOutput = async () => { await labelled('Show or hide the output').click(); await sleep(600); };
  if (outputOpen) await toggleOutput();
  await page.mouse.move(600, 18); await sleep(400);

  // the cursor, drawn in the page (the real mouse is not recorded)
  let cur = { x: 900, y: 600 };
  await page.evaluate(({ svg, cur }) => {
    const c = document.createElement('div'); c.id = 'demo-cursor'; c.innerHTML = svg;
    Object.assign(c.style, { position: 'fixed', left: '0', top: '0', zIndex: 2147483647, pointerEvents: 'none', transform: `translate(${cur.x - 5}px, ${cur.y - 2}px)`, filter: 'drop-shadow(0 1px 2px rgba(0,0,0,.35))' });
    document.documentElement.appendChild(c);
    const r = document.createElement('div'); r.id = 'demo-ripple';
    Object.assign(r.style, { position: 'fixed', left: '0', top: '0', width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(240,190,60,.45)', zIndex: 2147483646, pointerEvents: 'none', opacity: 0 });
    document.documentElement.appendChild(r);
  }, { svg: CURSOR, cur });
  const moveTo = async (x, y, ms = 650) => {
    await page.evaluate(({ x, y, ms }) => {
      const c = document.getElementById('demo-cursor');
      c.style.transition = `transform ${ms}ms cubic-bezier(.45,.05,.25,1)`;
      c.style.transform = `translate(${x - 5}px, ${y - 2}px)`;
    }, { x, y, ms });
    await sleep(ms + 60); cur = { x, y };
    await page.mouse.move(x, y);
  };
  const ripple = () => page.evaluate(({ x, y }) => {
    document.getElementById('demo-ripple').animate([{ transform: `translate(${x - 14}px, ${y - 14}px) scale(.3)`, opacity: .9 }, { transform: `translate(${x - 14}px, ${y - 14}px) scale(1.4)`, opacity: 0 }], { duration: 450, easing: 'ease-out' });
  }, cur);
  const clickOn = async (locator, { dx, clicks = 1, after = 600 } = {}) => {
    const bb = await locator.boundingBox();
    const x = Math.round(bb.x + (dx ?? bb.width / 2)), y = Math.round(bb.y + bb.height / 2);
    await moveTo(x, y); await sleep(120); await ripple();
    await page.mouse.click(x, y, { clickCount: clicks }); await sleep(after);
  };

  // camera: the areas to zoom on (CSS pixels of the 1280×800 viewport, null for the whole window), applied when editing
  const cams = [];
  const camera = (rect, dur = 0.9) => cams.push({ t: Date.now() / 1000, rect, dur });
  const box = async locator => { const b = await locator.boundingBox(); return { x: b.x, y: b.y, w: b.width, h: b.height }; };
  const union = (...rs) => {
    const x = Math.min(...rs.map(r => r.x)), y = Math.min(...rs.map(r => r.y));
    return { x, y, w: Math.max(...rs.map(r => r.x + r.w)) - x, h: Math.max(...rs.map(r => r.y + r.h)) - y };
  };

  // screencast
  const s = await page.context().newCDPSession(page);
  let n = 0; const frames = [];
  s.on('Page.screencastFrame', async f => {
    const file = `f${String(n++).padStart(5, '0')}.jpg`;
    fs.writeFileSync(path.join(out, 'frames', file), Buffer.from(f.data, 'base64'));
    frames.push({ file, t: f.metadata.timestamp });
    s.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
  });
  await s.send('Page.startScreencast', { format: 'jpeg', quality: 95, everyNthFrame: 1 });
  const start = Date.now() / 1000;
  await sleep(1200);

  // the paragraph selected (a triple click selects its line), then Assistant › Rephrase: zoom on the paragraph and the
  // toolbar, with room below the Assistant button for its menu
  const paragraph = page.locator('.cm-line', { hasText: PARAGRAPH }).first();
  const p = await box(paragraph), a = await box(labelled('Assistant'));
  camera(union(p, a, { x: a.x, y: a.y, w: a.w, h: 240 }));
  await clickOn(paragraph, { dx: 120, clicks: 3, after: 700 });
  await clickOn(labelled('Assistant'), { after: 700 });
  await clickOn(page.locator('[role=menu] button:visible, ui-menu button:visible', { hasText: 'Rephrase' }).first(), { after: 300 });
  // streamed, then shown as a diff: zoom on the paragraph and its proposal (the block holding Accept)
  const accept = page.locator('button:visible', { hasText: 'Accept' }).first();
  await accept.waitFor({ timeout: 20000 });
  await sleep(400);
  const proposal = await accept.evaluate(el => {
    let e = el; while (e.parentElement && e.getBoundingClientRect().height < 100) e = e.parentElement;
    const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height };
  });
  camera(union(await box(paragraph), proposal), 0.8);
  await sleep(2600);
  await clickOn(accept, { after: 1400 });
  // back to the whole window, as in the screenshot under the clip (the loop starts there)
  camera(null, 1.0);
  await sleep(2000);
  const end = Date.now() / 1000;
  await s.send('Page.stopScreencast');
  await sleep(300);

  // not saved: the change undone, the cursor removed
  await page.locator('.cm-content').first().click(); await page.keyboard.press('Control+z'); await sleep(500);
  await page.evaluate(() => { document.getElementById('demo-cursor')?.remove(); document.getElementById('demo-ripple')?.remove(); });
  if (outputOpen) await toggleOutput();
  await emu.send('Emulation.clearDeviceMetricsOverride');
  await emu.send('Emulation.setEmulatedMedia', { features: [] });
  await b.close().catch(() => {});

  // edit: real time, idle gaps capped, the last frame held
  const fr = frames.filter(f => f.t >= start && f.t <= end);
  const durs = fr.map((f, i) => i + 1 === fr.length ? 1.5 : Math.min(fr[i + 1].t - f.t, 0.8));
  const at = []; durs.reduce((c, d, i) => (at[i] = c) + d, 0);
  // time of the clip of a moment of the recording
  const clipTime = t => { let i = fr.findLastIndex(f => f.t <= t); if (i < 0) i = 0; return at[i] + Math.min(Math.max(t - fr[i].t, 0), durs[i]); };
  await edit(fr, at, at.at(-1) + durs.at(-1), cams.map(c => ({ ...c, t: clipTime(c.t) })));
})().catch(e => { console.error(e); process.exit(1); });

// renders the clip at 30 fps, each frame cropped to the camera (eased moves between its areas, at most ×2), with the
// window buttons of window-buttons[.dark].png (drawn by Electron, missing from the screencast), then encodes it
async function edit(fr, at, duration, cams) {
  const { execFile } = require('child_process');
  const run = args => new Promise((ok, ko) => execFile('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], e => e ? ko(e) : ok()));
  const W = 1280, H = 800, FULL = { x: 0, y: 0, w: W, h: H };
  // an area at the ratio of the window, with a margin, inside the window
  const frame = r => {
    if (!r) return FULL;
    let w = Math.max(r.w + 80, (r.h + 80) * W / H, W / 2); w = Math.min(w, W); const h = w * H / W;
    const x = Math.min(Math.max(r.x + r.w / 2 - w / 2, 0), W - w), y = Math.min(Math.max(r.y + r.h / 2 - h / 2, 0), H - h);
    return { x, y, w, h };
  };
  const ease = k => k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
  const camAt = t => {
    let cur = FULL;
    for (const c of cams) {
      if (t < c.t) break;
      const to = frame(c.rect), k = ease(Math.min((t - c.t) / c.dur, 1)), from = cur;
      cur = Object.fromEntries(['x', 'y', 'w', 'h'].map(p => [p, from[p] + (to[p] - from[p]) * k]));
    }
    return cur;
  };
  const dir = path.join(out, 'edited'); fs.mkdirSync(dir, { recursive: true });
  const [sw] = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width', '-of', 'csv=p=0', path.join(out, 'frames', fr[0].file)]).toString().trim().split(',').map(Number);
  const k = 2 * sw / W; // crop at twice the size of the frames: half-pixel moves, smoother
  const buttons = path.join(__dirname, `window-buttons${suffix}.png`);
  const n = Math.ceil(duration * 30), jobs = [];
  for (let i = 0; i < n; i++) {
    const t = i / 30, src = fr[Math.max(at.findLastIndex(a => a <= t), 0)].file, c = camAt(t);
    const [x, y, w, h] = [c.x, c.y, c.w, c.h].map(v => Math.round(v * k));
    jobs.push(() => run(['-i', path.join(out, 'frames', src), '-i', buttons, '-filter_complex',
      `[1:v]scale=${Math.round(136 * sw / W)}:${Math.round(36 * sw / W)}:flags=lanczos[b];[0:v][b]overlay=W-w:0,scale=iw*2:ih*2:flags=lanczos,crop=${w}:${h}:${x}:${y},scale=${W}:${H}:flags=lanczos`,
      '-frames:v', '1', path.join(dir, `e${String(i).padStart(5, '0')}.png`)]));
  }
  for (let i = 0; i < jobs.length; i += 8) { await Promise.all(jobs.slice(i, i + 8).map(j => j())); process.stdout.write(`\r${Math.min(i + 8, n)}/${n} frames`); }
  console.log();
  const video = path.resolve(__dirname, '..', 'assets', 'videos', `assistant${suffix}.mp4`);
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-framerate', '30', '-i', path.join(dir, 'e%05d.png'), '-an', '-vf', 'format=yuv420p',
    '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '24', '-profile:v', 'high', '-movflags', '+faststart', video], { stdio: 'inherit' });
  console.log(video);
}
