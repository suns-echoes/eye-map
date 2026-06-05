# EyeMap — User Manual (English)

*A self-mapping aid for your visual field. Read the [disclaimer](#0-please-read-first-disclaimer) before anything else.*

> 🇵🇱 Polska wersja: [MANUAL.pl.md](MANUAL.pl.md)

---

## Contents
- [0. Please read first (disclaimer)](#0-please-read-first-disclaimer)
- [1. What EyeMap is — and is not](#1-what-eyemap-is--and-is-not)
- [2. Quick start](#2-quick-start)
- [3. The setup screen](#3-the-setup-screen)
- [4. The mapping screen](#4-the-mapping-screen)
- [5. The coordinate system (how locations are described)](#5-the-coordinate-system)
- [6. The three background tests — what each checks and does NOT check](#6-the-three-background-tests)
- [7. The guided test (flicker)](#7-the-guided-test)
- [8. Dark rest](#8-dark-rest)
- [9. Reading and interpreting your map](#9-reading-and-interpreting-your-map)
- [10. Printing and sharing with your doctor](#10-printing-and-sharing-with-your-doctor)
- [11. Saving, exporting, privacy](#11-saving-exporting-privacy)
- [12. Accuracy and limitations](#12-accuracy-and-limitations)
- [13. Keyboard shortcuts](#13-keyboard-shortcuts)
- [14. Troubleshooting](#14-troubleshooting)
- [15. Glossary](#15-glossary)

---

## 0. Please read first (disclaimer)

**EyeMap is not a medical device and does not diagnose anything.** It records *your own subjective impressions* of how you see, to help you describe them to an eye-care professional.

- Results depend on calibration, your fixation, attention and perception — they may be inaccurate or incomplete.
- It does **not replace** an eye examination, perimetry, OCT, ERG, fundus imaging, or professional advice.
- The text-size / acuity feature is **not a validated visual-acuity test** (see [§6.3](#63-dense-text--blur-and-unreadable-areas)).
- Always consult a qualified ophthalmologist about your vision. If you notice **sudden** new flashes, a curtain/shadow, a rapidly growing blind spot, or sudden vision loss, **seek urgent medical care** — these can be signs of retinal detachment or other emergencies.
- The software is provided "as is", without warranty.
- **No data is collected.** The application, its author and the server do **not** gather, transmit or store any information about you — no analytics, trackers, cookies or accounts. Nothing you type or draw ever leaves your device (see [§11](#11-saving-exporting-privacy)).

> **In case of any problems or doubts about your vision, contact an eye specialist (ophthalmologist).**

The disclaimer is shown on every load and must be acknowledged each time.

---

## 1. What EyeMap is — and is not

EyeMap lets you **map where, in each eye's visual field, your vision is abnormal** — flashes, distortion, dark rings, blurry or blind spots — while you keep your gaze fixed on a central cross. Everything is recorded in **degrees of visual angle from the fixation point**, the same unit clinicians use, so a printout is meaningful to your doctor and reproducible later.

**It is good for:** preparing for an appointment; tracking how a self-perceived defect changes over time; communicating *where* and *what kind* of visual disturbance you experience.

**It is not:** a perimeter, an Amsler-grid replacement that a doctor signs off on, an acuity meter, a diagnosis, or a screening tool that can tell you that your eyes are healthy. A normal-looking EyeMap map does **not** mean your eyes are fine.

---

## 2. Quick start

1. **Calibrate** the screen (measure the on-screen bar with a ruler — or switch to the bank/ID-card method).
2. Enter your **viewing distance**, choose the **eye**, and **cover the other eye**.
3. Press **Start mapping**.
4. Keep your gaze on the red **+**. Check that the grey blind-spot dot disappears.
5. Pick a **background**, a **symptom** colour and **intensity**, and paint where your vision is abnormal — or use the **Guided test** (press **G**) to step through the field cell by cell.
6. **Save** or **Export**, then **Print report**. Repeat for the other eye.

Press **? Help** at any time for the short version of these steps.

---

## 3. The setup screen

### 3.1 Language
Top-right selector — **English / Polski**. It also appears on the disclaimer pop-up, so you can switch before reading anything. Your choice is remembered.

### 3.2 Calibration (Step 1) — *do this first, it underpins everything*
EyeMap must know how big one screen pixel is in millimetres, otherwise every angle and letter size is wrong. Pick a **Method** (Ruler is the default):

- **Ruler (default):** hold a ruler to the screen, read the length of the black bar, type that value in millimetres, and press **Apply**.
- **Bank / ID card:** every ISO ID-1 card (bank card, most ID cards, driving licences) is exactly **85.6 × 53.98 mm**. Hold a real card flat against the screen and drag the **Card width** slider until the on-screen rectangle matches the card's width exactly.

The readout shows the resulting **mm / pixel** and **PPI**. Re-calibrate if you change browser zoom or OS display scaling. *Calibration corrects for those automatically as long as you don't change them afterwards.*

### 3.3 Viewing distance (Step 2)
Type your eye-to-screen distance in millimetres, or use the **50 / 70 / 100 cm** presets. The hint line shows how many pixels = 1° at that distance, how much field fits on screen, and reminds you the fovea is ≈5° and the macula ≈18° in diameter.

**Closer** = the central field is magnified and finer to mark, but less of the periphery fits. **Farther** = more field fits and small letters render more accurately (see [§6.3](#63-dense-text--blur-and-unreadable-areas)).

### 3.4 This session (Step 3)
- **Eye** — Right (OD) or Left (OS). **Map one eye at a time and cover the other** (patch or palm, kept open underneath).
- **Date**, **Name / ID** — for the report header.
- **Monitor** — optional free text (e.g. "Dell U2720Q") for your records.
- **Correction worn** — glasses, contacts, none. Your map is only meaningful alongside this.
- **Lighting** — room brightness; affects what you perceive, so record it.

### 3.5 Start / Saved sessions / Import
- **Start mapping** opens the mapping screen.
- **Saved sessions…** lists maps stored in this browser — **Load** or **Delete** each.
- **Import file** loads a `.json` map you previously exported (e.g. from another device).

---

## 4. The mapping screen

A red **+** sits at your fixation point. **Keep your eye on it at all times** and report what you notice *around* it without looking directly at those spots — looking moves the image off the area you're testing.

### 4.1 Background (the test type)
Three backgrounds, described in detail in [§6](#6-the-three-background-tests):
- **White** — for flashes and dark rings/shadows.
- **1° grid** — for distortion (the Amsler-grid idea).
- **Dense text** — for blur and unreadable (blind) areas, sized to an acuity level.

### 4.2 Tool
- **Brush** — free paint a spot/area.
- **Dark ring / region (freehand)** — trace an irregular outline; it auto-closes and fills. Best for ring-shaped or oddly-shaped dark areas.
- **Erase** — remove marks you drag over (on the current background + fixation layer).
- **Text pin** — drop a numbered pin and type a note; pins and their notes are listed in the report.

### 4.3 Symptom (colour code)
Each symptom is a colour, so the map is readable at a glance:

| Colour | Symptom | Typical meaning |
|---|---|---|
| Yellow | Flash / photopsia | Phantom light, sparkles, shimmer of light |
| Orange | Shimmer / flicker | Trembling/scintillating area |
| Grey | Dark ring / shadow | Dimmed or shadowed area (relative scotoma) |
| Black | Blind spot (absolute) | Nothing seen there at all (absolute scotoma) |
| Purple | Distortion / wavy | Straight lines bent/wavy (metamorphopsia) |
| Blue | Blur / can't focus | Out-of-focus / unresolved area |
| Green | Colour washed out | Reduced/altered colour |

Click a colour in the legend bar to **show/hide** that symptom on screen (a viewing filter; it doesn't delete anything).

### 4.4 Intensity, Brush size
- **Intensity** = how strong/severe the symptom is, drawn as opacity (faint = mild, solid = severe).
- **Brush** = brush diameter in pixels.

### 4.5 Text acuity (only in *Dense text* mode)
Sets the letter size to a standard acuity line — **20/20 (6/6, logMAR 0.0) … 20/400 (6/120, logMAR 1.3)**. Letters are sized by *visual angle* (a 20/20 letter subtends 5 arc-minutes), so the size is physically correct for your calibrated distance. The status bar shows the rendered letter size and a **recommended minimum distance** so the letters aren't too coarse on screen. See the important caveat in [§6.3](#63-dense-text--blur-and-unreadable-areas).

### 4.6 Brightness
Dims the white background (down to a soft grey) if pure white is uncomfortable or causes glare/after-images. On-screen only — the printed report stays white. Your setting is remembered.

### 4.7 Fixate (fixation targets)
Normally you fixate the centre. To map **further into the periphery** than one position can cover, switch the **Fixate** target (Up, Down, Left, Right, corners). You then fixate the cross in its new position; marks are still stored as true degrees from that fixation, and the report merges every fixation into one field map.

### 4.8 Overlay toggles
- **rings** — faint circles every 5° of eccentricity, with labels.
- **clock** — 12 spokes (clock-hour directions) for describing position.
- **fovea/macula** — dashed reference circles (fovea ≈5°, macula ≈18° diameter).
- **blind spot** — the grey validation dot + the expected optic-disc outline (see [§5](#5-the-coordinate-system)).

These are visual guides only; they are not printed as findings.

### 4.9 Actions
**Undo** (Ctrl/Cmd-Z), **Clear layer** (clears the current background + fixation layer), **Save** (to this browser), **Export file** (download `.json`), **Guided test** (G), **Dark rest** (B), **Print report**, **Full screen** (F), **Hide bar** (collapse the toolbar — move the cursor to the top edge to peek it back), **Help**, **Setup** (back to the setup screen).

---

## 5. The coordinate system

Everything is measured **from the fixation cross**, in **degrees of visual angle**:

- **Eccentricity** — distance from the centre in degrees (the rings: 5°, 10°, 15°…). The **fovea** (sharp central vision) is the central ≈5°; the **macula** is ≈18° across.
- **Clock position** — direction, like a clock face (12 = up, 3 = right, 6 = down, 9 = left). A finding might be "a dark ring at 6–8°, 7 o'clock".
- **Nasal / Temporal / Superior / Inferior** — on the printed report the horizontal axis is labelled toward the nose (nasal) and toward the ear (temporal) **for that eye**, and the vertical axis Superior/Inferior. These describe the **visual field** as you experience it.
- **Blind spot** — everyone has a natural blind spot ≈15° to the **temporal** side (toward the ear), slightly below centre, where the optic nerve leaves the eye. EyeMap shows a grey dot there: when your fixation, distance and eye are correct, **the dot disappears** into your blind spot. This is a built-in check that you're doing the test correctly — and it shows you what a real blind spot feels like (your brain "fills in" the gap).

---

## 6. The three background tests

Each background probes a different aspect of vision. Use the symptom colours and tools that fit. **Map both eyes separately.**

### 6.1 White field — flashes and dark rings
**What you do:** against a plain (optionally dimmed) field, mark anything that isn't uniform: flashes/sparkles of light, shimmering, and dark rings, shadows or holes.

**What it checks:**
- **Photopsias** (yellow/orange) — perceived light with no light present. Where and how often.
- **Scotomas** (grey = relative/dimmed, black = absolute/no vision) — their **location, shape and size** in the field.

**What it does NOT check:** the *cause* of these symptoms; your sharpness/acuity; colour vision; anything in an eye you're not currently testing. A plain field cannot reveal subtle distortion — use the grid for that.

*Clinical analogue:* scotoma and photopsia mapping on a blank tangent screen.

### 6.2 One-degree grid — distortion (the Amsler idea)
**What you do:** fixate the centre; the field is a grid of 1° squares (the central bold lines cross at fixation). Without moving your eye, mark where the lines look **wavy, bent, broken, pulled, or missing**, using the **Distortion** colour (and **Dark ring/Blind** where squares vanish).

**What it checks:**
- **Metamorphopsia** — distortion of straight lines, a classic sign of a **macular** problem (e.g. fluid, a membrane, swelling).
- **Central scotomas** — missing or grey squares within the central field.

**What it does NOT check:** the periphery (the grid is for the central field, roughly the macula); acuity; the cause of the distortion. Distortion can change with fixation effort — keep your gaze steady on the centre.

*Clinical analogue:* the **Amsler grid** (standard squares are ~1° at the test distance).

### 6.3 Dense text — blur and unreadable areas
**What you do:** the field fills with dense random letters sized to the **Text acuity** you choose. Fixating the centre, mark where text becomes **blurry / out of focus** (Blur colour) or **completely unreadable / absent** (Blind colour). Try different acuity levels to find roughly *how small* text can be before an area fails.

**What it checks:** *functional* resolution/reading across the field — **where** vision is too blurred or absent to read, and a rough sense of the size of text that fails there.

**What it does NOT check — important:**
- It is **not a validated visual-acuity (sharpness) test.** True acuity charts are standardised for distance, luminance, optotype and contrast. On a self-calibrated monitor, at a home viewing distance, with screen pixelation, the letter sizes are only **approximate**. The fine lines (20/20–20/30) may not even render with enough pixels close up — the status bar's recommended distance helps, but treat the numbers as *indicative, not measured.*
- It does **not** measure your refractive error (glasses prescription), contrast sensitivity, or reading speed.
- Use it to map **where** vision blurs, **not** to certify an acuity value.

*Clinical analogue:* a reading/resolution scotoma map; conceptually related to acuity charts but not a substitute for them.

---

## 7. The guided test

For when free-painting while holding fixation is hard. Press **Guided test** (or **G**).

**How it works:** EyeMap steps through the field **one 1° cell at a time, in a spiral outward from the centre.** The current cell **flickers at 2 Hz** (a flickering stimulus makes defects easier to notice) while you keep your gaze on the **+**. Per background:
- **White** — the cell flickers light/dark.
- **Grid** — the cell shows a fine 5×5 sub-grid (for fine distortion); the rest of the grid is hidden.
- **Text** — the cell fills with flickering text at the chosen acuity.

**Controls:** **Space** = mark this cell as abnormal *and* move to the next · **→** = skip (you see it fine) · **←** = go back · **Enter** = finish (marked cells become dark-grey squares on your map) · **Esc** = cancel.

The toolbar auto-hides during the test and returns when you finish (move the cursor to the top edge to peek it). Marked cells (light grey while testing) are saved as 1° squares and appear on the report.

**What it checks:** the **presence of a defect per location**, made more sensitive by flicker — a structured way to cover the field without missing spots.

**What it does NOT check:** it is **not threshold perimetry.** It does not measure *how much* sensitivity is lost (in decibels) the way a clinical perimeter does; it records a yes/no "abnormal here" per cell, by your judgement.

---

## 8. Dark rest

Press **B** (or the **Dark rest** button) for a full black screen. Staring at a fixation point causes local light-adaptation and after-images (Troxler fading) that can hide or mimic defects. A short dark rest lets your retina recover so faint defects stand out again on the next look. It **auto-resumes after 30 seconds**; move the mouse, click, or press **B** to resume sooner. A dim countdown is shown so it barely adds light.

---

## 9. Reading and interpreting your map

On screen and in the printed report, findings are plotted in the **degrees-from-fixation** field described in [§5](#5-the-coordinate-system).

- **Colour** = symptom type (see the legend / [§4.3](#43-symptom-colour-code)).
- **Opacity** = intensity/severity you assigned.
- **Position** = read it as eccentricity (rings) + clock direction, and as nasal/temporal/superior/inferior on the report.
- **Dark-grey squares** = cells you marked in the guided test.
- **Dashed circles** = fovea (≈5°) and macula (≈18°) references; the faint dashed ellipse on the temporal side is the expected natural blind spot — findings overlapping it may just be your normal blind spot.

**What a map can suggest (for discussion with your doctor, not as a diagnosis):**
- Central distortion (grid) → a **macular** process.
- A ring or patch of absolute scotoma → an area of non-functioning retina.
- Flashes, especially new ones → vitreoretinal traction (can be urgent — see [§0](#0-please-read-first-disclaimer)).
- Symmetric defects in both eyes at the same field location, or defects respecting the vertical midline → may point to something along the visual pathway; your doctor interprets this.

**What you cannot conclude from a map:** the cause, the diagnosis, the prognosis, or that your eyes are healthy. A self-map is a starting point for a professional, who will use objective tests.

---

## 10. Printing and sharing with your doctor

**Print report** opens a separate, scrollable window with:
- a header (eye, date, name, distance, correction, lighting, monitor, calibration);
- a legend;
- one **field map per background** you used, each on its own printed page (a perimetry-style plot with rings, clock, fovea/macula and the blind-spot reference);
- the **text-mode acuity caveat** under the text map;
- your **pinned notes**;
- a disclaimer.

Use the window's **Print / Save PDF** button to print or save a PDF. **Print one report per eye.** Bringing both eyes, dated, is most useful to your doctor.

---

## 11. Saving, exporting, privacy

- **Save** stores the session in *this browser only* (`localStorage`). Clearing your browser data deletes it — **export anything you want to keep.**
- **Export file** downloads a `.json` you can archive, move to another device, or re-import.
- **Import file** loads such a `.json`.
- **The application, its author and the server collect and store nothing about you** — no analytics, trackers, cookies or accounts, and no information you enter or draw is ever transmitted. *(A static host such as GitHub Pages may keep ordinary web-server access logs, like any website, but EyeMap itself sends it no data about you and runs entirely in your browser.)*
- **EyeMap makes no network requests** beyond loading its own files. Nothing is uploaded; your data never leaves your device unless *you* share an exported file or printout. The only things remembered between visits are your language and brightness preference; the disclaimer is **not** remembered and appears every load.

---

## 12. Accuracy and limitations

- **Subjective and attention-dependent.** Fixation drift, tiredness, learning effects and your brain's "filling-in" all affect results. Repeat on different days.
- **Calibration-dependent.** Wrong calibration → wrong angles and letter sizes. Re-do it after any zoom/scaling change.
- **Flat-screen (tangent) geometry.** Angles are computed as `atan(offset / distance)`. This is accurate across the central field. On **curved** monitors, horizontal angles beyond ~25° are approximate — use the fixation targets (each is accurate around its own centre) for the periphery.
- **Acuity is approximate** (see [§6.3](#63-dense-text--blur-and-unreadable-areas)).
- **Not measured by EyeMap:** refraction, intraocular pressure, formal colour vision, contrast-sensitivity thresholds, the retina's structure (OCT), electrical function (ERG), or the true sensitivity thresholds of perimetry.
- **One eye at a time, monocular self-report.** It cannot assess binocular vision or eye alignment.

---

## 13. Keyboard shortcuts

| Key | Action |
|---|---|
| **G** | Start the guided test |
| **B** | Dark rest (black screen) |
| **F** | Toggle full screen |
| **Ctrl/Cmd + Z** | Undo last mark |
| **In guided test:** | |
| **→** | Skip to next cell |
| **←** | Previous cell |
| **Space** | Mark current cell + advance |
| **Enter** | Finish guided test |
| **Esc** | Cancel guided test (or close a pop-up / exit dark rest) |

---

## 14. Troubleshooting

- **The blind-spot dot won't disappear.** Check you covered the correct eye, you're at the set distance, your gaze is truly on the **+**, and the eye matches the selector. Toggle "blind spot" off/on.
- **Letters look like blurry blobs / all the small acuity lines look the same.** Your screen can't render them that small at this distance — sit farther back (follow the status-bar recommendation) or pick a larger line.
- **The report window didn't open.** Allow pop-ups for the site, then press **Print report** again.
- **My saved maps vanished.** They live in this browser's storage; clearing browsing data or using a different browser/profile/device loses them. Use **Export** to keep copies.
- **Angles seem off.** Re-calibrate; make sure browser zoom is back to the value you calibrated at.

---

## 15. Glossary

- **Visual field** — everything you can see while looking straight ahead.
- **Fixation** — keeping your gaze on one point (the **+**).
- **Eccentricity** — how far from the centre, in degrees.
- **Fovea / macula** — the central retina responsible for sharp (fovea ≈5°) and central (macula ≈18°) vision.
- **Scotoma** — an area of reduced (relative) or absent (absolute) vision.
- **Photopsia** — a perceived flash/spark of light with no real light.
- **Metamorphopsia** — distortion that makes straight lines look wavy/bent.
- **Blind spot** — the natural no-vision area where the optic nerve exits (~15° temporal).
- **OD / OS** — right eye / left eye (Latin *oculus dexter / sinister*).
- **Visual angle / degree** — the angle a feature subtends at your eye; the distance-independent unit used throughout.
- **Snellen / logMAR** — visual-acuity notations (20/20 = 6/6 = logMAR 0.0).
- **Tangent screen / campimetry** — testing the central field on a flat screen while fixating.
- **Perimetry, OCT, ERG** — clinical tests (field sensitivity; retinal structure; retinal electrical function) that EyeMap does **not** replace.

---

*EyeMap is open-source and provided as a self-help aid. When in doubt about your vision, see an ophthalmologist.*
