# Demo video and screenshots

Records `assets/videos/demo.mp4` and `demo.dark.mp4` (hero of the home page) from the real Cecil Desktop app, installed on Windows, driven with Playwright through the Chrome DevTools Protocol.

Scenario (`record.cjs`), in Writing mode: Sites → open `SITE` → Home → `PAGE` → type a line → Save → `FORM_PAGE` (the CV, a page without text: it opens in the Form view) → its outline goes to the skills, the level of `SKILL` is changed → Save → Publish, confirmed (**real deployment** on `TARGET`: the site is built, then sent to its hosting provider). `SITE`, `PAGE`, `FORM_PAGE`, `SKILL` and `TARGET` are set at the top of `record.cjs`.

## Requirements

- Cecil Desktop installed (`%LOCALAPPDATA%\Programs\cecil-desktop`, or from the Microsoft Store: `launch.ps1` then starts the executable of its package), with the arnaudligny.fr site, opened in Writing mode, and its "Production" target
- Node.js, PHP (reads the app's SQLite database), ffmpeg (libx264)
- `npm install` in this folder

## Steps

```sh
php setprefs.php appearance=system language=en open_last_site=false  # English UI, starts on the Sites screen; "system" theme, for the emulated dark one
npm run launch        # restarts the app: 1280×800 window, DevTools port 9333
node record.cjs rec-light dry  # rehearsal: stops before Publish; the pages are saved, revert them
npm run record        # light; then revert the edited pages: git -C <site> checkout -- pages/a-propos.md pages/cv.md
npm run record:dark   # dark (emulated prefers-color-scheme); revert the pages again
npm run make          # → ../assets/videos/demo.mp4
npm run make:dark     # → ../assets/videos/demo.dark.mp4
php setprefs.php appearance=system language=system open_last_site=true  # restores the preferences
```

The edits stay online after the recordings: publish the site once more, with the pages reverted, to remove them.

Notes:

- From a VS Code terminal, `ELECTRON_RUN_AS_NODE=1` is inherited and the app exits at once: `launch.ps1` removes it.
- The window must be at 125 % scaling (frames are 1600×1000, scaled down to 1280×800); adapt `launch.ps1` otherwise. `record.cjs` and `screenshots.cjs` force a 1280×800 viewport, should the window have been resized.
- The screencast has no window buttons (drawn by Electron): `make.cjs` adds those of `window-buttons[.dark].png`.
- `make.cjs` speeds up the publication (build and deployment, 3.5 s) and the rest (×1.3 to ×1.5, idle gaps capped); `node make.cjs rec-light light raw` renders the recording in real time, to check it.
- `record.cjs` sets the editor Side by side, without its pane, with the folders collapsed and the Output panel hidden; the layout of the app is restored at the end.
- The cursor is drawn in the page (`#demo-cursor`), the real mouse is not moved.
- The video zooms on what is used (`camera.cjs`): the editor around the typed line, then the line and **Save**; on the CV, the skill (scrolled to the middle beforehand), then its level and **Save**; the whole window for the navigation and the publication. `record.cjs` notes the areas in `timeline.json` (`cams`), `make.cjs` crops each frame with ffmpeg (eased moves, at most ×2). `node make.cjs rec-light light raw` also works on a dry run, to check the zooms without publishing.

## Screenshots of the home page and the documentation

`screenshots.cjs` takes the screenshots of the home page and of the documentation (`pages/docs/`) in the same app, light and dark (emulated `prefers-color-scheme`): `assets/images/screenshots/<name>[.dark].png`. Nothing is created, saved or published in the app: the New site wizard and the New target form are filled in, but not submitted.

| Screenshot | Screen |
|------------|--------|
| `sites` | Sites screen |
| `build` | Overview of `CONTENT_SITE`, in Management mode |
| `content` | Content editor (`CONTENT_SITE`, `CONTENT_PAGE`), Side by side view, folders collapsed |
| `publish` | Publishing targets of `CONTENT_SITE`, with the history of the first one |
| `output` | Overview of `SITE`, with the Output panel (Build tab) |
| `diagnosis` | Results of the last diagnosis of `SITE` (run the SEO diagnosis once before) |
| `palette` | Command palette |
| `frontmatter` | Content editor (`CONTENT_SITE`, `CONTENT_PAGE`), Editor view, with the Front matter pane |
| `images` | Insert an image dialog |
| `writing` | Home of `CONTENT_SITE` in Writing mode |
| `new-site` | New site wizard, step 3 |
| `publish-target` | New target form (Netlify) of `SITE` |
| `themes` | Catalog of the themes of `SITE` |
| `config` | Configuration form of `SITE` |
| `assistant` | Content editor (`CONTENT_SITE`, `CONTENT_PAGE`): **Rephrase** of the AI assistant on its first paragraph, the proposal shown as a diff (only when named: `node screenshots.cjs assistant`) |
| `preferences`, `accounts`, `license` | Preferences › General, Accounts and License, at the size of their window (860×560) |

`SITE`, `CONTENT_SITE` and `CONTENT_PAGE` are set at the top of `screenshots.cjs` (sites listed in the app).

```sh
php setprefs.php appearance=system language=en open_last_site=false  # English UI; "system" theme, for the emulated dark one
npm run launch
npm run screenshots                    # all of them; or: node screenshots.cjs palette themes
node screenshots.cjs --process         # only resizes the screenshots already taken (rec-shots/)
php setprefs.php appearance=system language=system open_last_site=true
```

Notes:

- The screenshots are taken at 1600×1000 (125 % scaling) and resized with ffmpeg to 1280×800, with the window buttons of `window-buttons[.dark].png` (170×45, resized to 136×36 like the frames). Under a modal backdrop (dialogs, palette), the buttons are darkened like the title bar (×0.9, ×0.7).
- `CONTENT_SITE` is switched to Management mode, then to Writing mode for `writing`. Its mode and the layout of the app (Output panel, views of the editor, opened folders) are restored at the end.
- In Management mode, the notices of a site prepared for writing (`.role-band`) are hidden.
- `assistant` needs the AI assistant of the app pointed at a model. Do not spend a real key: use a fake OpenAI-compatible model on this computer, like `scripts/fake-ai.mjs` of the app (`php scripts/fake-ai-account.php on` for the dev app), answering a rephrasing of the paragraph. The proposal is rejected: the page is not changed.

## Clip of the AI assistant

`assistant.cjs` records the clip of the AI assistant feature of the home page (`assets/videos/assistant[.dark].mp4`, played over its `assistant` screenshot): the Content editor on `PAGE` of `SITE`, its first paragraph selected, **Assistant › Rephrase**, the proposal streamed and shown as a diff, then **Accept**. The change is undone at the end and the page is not saved. Like the `assistant` screenshot, it needs the assistant pointed at a model: a fake one on this computer, answering a rephrasing of the paragraph slowly enough to see it streamed (do not spend a real key).

The clip zooms on what is used: the paragraph and the toolbar (selection, menu of the assistant), then the paragraph and its proposal (diff, **Accept**), then back to the whole window, as in the screenshot under the clip, where the loop starts. The areas are measured in the app during the recording (`camera()` of `camera.cjs`, shared with the demo video), then each frame is cropped with ffmpeg (eased moves, at most ×2), with the Output panel hidden and the pointer parked in the title bar at the start. Like the screenshot, the site is shown in Management mode, without the notices of a site prepared for writing (`.role-band`): its mode is switched back at the end.

```sh
npm run launch           # or the dev app of Cecil Desktop with CECIL_DESKTOP_DEBUG_PORT=9333 (then DATABASE=<its database/nativephp.sqlite>)
node assistant.cjs       # light → ../assets/videos/assistant.mp4
node assistant.cjs dark  # dark  → ../assets/videos/assistant.dark.mp4
```
