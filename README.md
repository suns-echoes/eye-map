# EyeMap

**Map how you see — to show your eye doctor.**

EyeMap is a small, free, **fully client-side** web app for recording your own
subjective visual experience — flashes, distortion, dark rings, blurry and blind
spots — **one eye at a time, in degrees of visual angle**, and printing a clean
field map to bring to an ophthalmologist or ophthalmic geneticist.

> ⚠️ **EyeMap is a communication aid, not a medical device.** It does not
> diagnose anything and does not replace an eye exam, perimetry, OCT, ERG, or
> professional advice. **In case of any problems or doubts about your vision,
> contact an eye specialist (ophthalmologist).**

📖 **Full manual — what every test checks, how to use it, and how to read the
results:** [English](MANUAL.en.md) · [Polski](MANUAL.pl.md)

- **No install, no server, no account.** Runs in the browser; works on GitHub Pages.
- **Your data stays on your device** (browser `localStorage` + JSON files you export). Nothing is uploaded.
- **Languages:** English, Polski.
- **Any monitor:** calibrate with a ruler or a bank/ID card — sizes become physically real on any screen.

## The three mapping backgrounds

| Background | What you mark | Clinical analogue |
|---|---|---|
| **White** | flashes / photopsias, dark rings, shadows | scotoma + photopsia map |
| **1° grid** | distortion / wavy / missing squares | Amsler grid (metamorphopsia) |
| **Dense text** | where text blurs or disappears | reading-scotoma / functional acuity |

Tools: brush, **freehand dark-ring/region** (trace irregular shapes), eraser,
text pins. Intensity = opacity = severity. A red **+** fixation cross with
eccentricity rings, clock spokes, fovea/macula reference circles and a
**blind-spot validation dot**. Movable **fixation targets** reach into the
periphery. A **Dark rest** (press **B**) blanks the screen to clear after-images
(auto-resumes after 30 s). **Print report** opens a clean, paginated field map
per background in a new window.

## Use it

1. **Calibrate** — measure the on-screen bar with a *Ruler* (the default), or
   switch to the *Bank/ID card* method and drag the slider to match a real card
   (any ISO card is 85.6 × 53.98 mm). This cancels OS/browser scaling so
   on-screen sizes are real.
2. Set your **viewing distance**, pick the **eye**, and **cover the other eye**.
3. Keep your gaze on the **+**; report what you see *around* it. Check that the
   grey blind-spot dot disappears — that confirms fixation, distance and eye.
4. Map each background; for the periphery, switch the **Fixate** target.
5. **Save** (in your browser) or **Export** a `.json` file; **Print report** for
   each eye. Repeat for the other eye.

Press **?** **Help** any time for these steps in-app.

## How the geometry works

Everything is stored in **degrees of visual angle from the fixation point**,
using the flat **tangent-screen** model (`angle = atan(offset_mm / distance)`) —
the classic Bjerrum tangent-screen method. It is exact across the central
macula; on **curved** monitors, horizontal angles beyond ~25° are approximate
(use the fixation targets to reach the periphery). Because marks are stored in
degrees relative to the active fixation, a saved map is independent of distance,
zoom and screen, and all fixations/backgrounds merge into one field plot in the
printed report.

## Run / deploy

**Just open it:** `index.html` works directly in any modern browser.

**Local dev server (optional, Node, no dependencies):**
```bash
node server.js            # http://localhost:5173
PORT=8080 node server.js
```

**GitHub Pages:**
1. Create a repo (e.g. `eyemap`) and push these files to the default branch.
2. Settings → **Pages** → *Deploy from a branch* → branch `main`, folder `/ (root)`.
3. Your app will be live at `https://<user>.github.io/eyemap/`.

(`.nojekyll` is included so Pages serves the files as-is.)

## Privacy

EyeMap makes **no network requests**. Saved sessions live in your browser's
`localStorage`; exported/imported `.json` files stay on your computer. Clearing
browser data removes saved sessions — export anything you want to keep.

## Add a language

Translations live in [`i18n.js`](i18n.js) as a `STRINGS` map. Copy the `en`
block to a new language code (e.g. `de`), translate the values, add an
`<option>` to the language selector in `index.html`, and that's it. The product
name is the single `APP_NAME` constant at the top of `i18n.js`.

## Files

- `index.html`, `style.css` — UI
- `i18n.js` — translations + product name (`APP_NAME`)
- `geometry.js` — visual-angle math (testable in isolation)
- `app.js` — calibration, drawing engine, storage, report generator
- `server.js` — optional local static server
- `MANUAL.en.md` / `MANUAL.pl.md` — full manuals; `MANUAL.*.html` are the
  generated HTML copies (the in-app Help links to them). Regenerate with
  `node build-manuals.js` after editing the Markdown.
- `build-manuals.js` — dependency-free Markdown→HTML converter for the manuals
- `.nojekyll` — tells GitHub Pages to skip Jekyll

## Privacy

EyeMap collects **nothing**. The application, its author and the server do not
gather, transmit or store any of your information — no analytics, trackers,
cookies or accounts. Everything you enter or draw stays in your browser
(`localStorage` + files you export); the app makes no network requests beyond
loading its own files.

## License

[MIT](LICENSE).
