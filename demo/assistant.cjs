// Records the clip of the AI assistant (feature of the home page) in the running app, then edits it:
// ../assets/videos/assistant[.dark].mp4. Scenario: the Content editor on PAGE of SITE, its first paragraph
// selected, Assistant › Rephrase, the proposal streamed and shown as a diff, then Accept. Not saved: the
// change is undone at the end, the page is not written.
// usage: node assistant.cjs [dark]   (needs a model: a fake one answering a rephrasing, see README)
const SITE = 'arnaudligny.fr', PAGE = 'a-propos.md', PARAGRAPH = 'Ce site web a pour objectif';
const APP = process.env.APP ?? 'http://127.0.0.1:8100';

const { chromium } = require('playwright-core');
const { recorder, union, clipTime, render } = require('./camera.cjs');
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

  // the notices of a site prepared for writing, shown in Management mode, are hidden (as in the screenshots)
  await page.addInitScript(() => document.addEventListener('DOMContentLoaded', () => {
    document.head.appendChild(document.createElement('style')).textContent = '.role-band { display: none !important }';
  }));

  // preparation, not recorded: Management mode, as in the screenshot under the clip (a choice of this computer,
  // restored at the end), the Editor view, with the front matter pane, the folders collapsed
  await page.goto(`${APP}/projects/${siteId}/pages?path=${encodeURIComponent(PAGE)}`); await sleep(4000);
  const writing = !!await labelled('Switch to Management mode').count();
  const switchMode = async to => {
    await page.keyboard.press('Control+k'); await sleep(1200);
    await page.keyboard.type(`Switch to ${to} mode`); await sleep(800);
    await page.keyboard.press('Enter'); await sleep(2500);
    await page.goto(`${APP}/projects/${siteId}/pages?path=${encodeURIComponent(PAGE)}`); await sleep(4000);
  };
  if (writing) await switchMode('Management');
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
  const { cams, camera } = recorder();
  const box = async locator => { const b = await locator.boundingBox(); return { x: b.x, y: b.y, w: b.width, h: b.height }; };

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
  if (writing) await switchMode('Writing');
  await emu.send('Emulation.clearDeviceMetricsOverride');
  await emu.send('Emulation.setEmulatedMedia', { features: [] });
  await b.close().catch(() => {});

  // edit: real time, idle gaps capped, the last frame held; zoomed on the areas of the camera (camera.cjs)
  const fr = frames.filter(f => f.t >= start && f.t <= end);
  const durs = fr.map((f, i) => i + 1 === fr.length ? 1.5 : Math.min(fr[i + 1].t - f.t, 0.8));
  const at = []; durs.reduce((c, d, i) => (at[i] = c) + d, 0);
  const time = clipTime(fr, at, durs);
  await render({ dir: path.join(out, 'frames'), frames: fr, at, durs, cams: cams.map(c => ({ ...c, t: time(c.t) })),
    buttons: path.join(__dirname, `window-buttons${suffix}.png`), out: path.resolve(__dirname, '..', 'assets', 'videos', `assistant${suffix}.mp4`) });
})().catch(e => { console.error(e); process.exit(1); });
