'use strict';
/* EyeMap — mapping app. Vanilla JS, no dependencies.
 * Depends on i18n.js (window.I18N / t) and geometry.js (window.EM).
 * Fully client-side: sessions live in localStorage + JSON import/export, so it
 * runs as a static site (e.g. GitHub Pages) with no server. */

const STORE_KEY = 'eyemap:sessions';

// ----------------------------- catalogue -----------------------------
// Labels come from i18n: symptom id → t('sym.'+id), fixation id → t('fix.'+id).
const SYMPTOMS = [
  { id: 'flash', color: '#ffd400' },
  { id: 'shimmer', color: '#ff9f1c' },
  { id: 'darkring', color: '#6b7280' },
  { id: 'absolute', color: '#111111' },
  { id: 'morph', color: '#b05cff' },
  { id: 'blur', color: '#2e8bff' },
  { id: 'colorloss', color: '#19c37d' },
];
const SYMP = Object.fromEntries(SYMPTOMS.map((s) => [s.id, s]));
const symLabel = (id) => t('sym.' + id);

// Fixation targets as fractions of the canvas; eye fixates one, marks are
// stored as degrees relative to it (= retinal eccentricity from the fovea).
const FIXATIONS = [
  { id: 'center', fx: 0.5, fy: 0.5 },
  { id: 'N', fx: 0.5, fy: 0.13 },
  { id: 'S', fx: 0.5, fy: 0.87 },
  { id: 'E', fx: 0.87, fy: 0.5 },
  { id: 'W', fx: 0.13, fy: 0.5 },
  { id: 'NE', fx: 0.82, fy: 0.17 },
  { id: 'NW', fx: 0.18, fy: 0.17 },
  { id: 'SE', fx: 0.82, fy: 0.83 },
  { id: 'SW', fx: 0.18, fy: 0.83 },
];
const FIX = Object.fromEntries(FIXATIONS.map((f) => [f.id, f]));

// Visual-acuity steps for text mode. A letter optotype subtends 5×MAR arcmin
// (MAR = minimum angle of resolution; 20/20 → MAR 1', letter 5'). Sized by
// angle, so it is correct at any viewing distance.
const ACUITY = [
  { snellen: '20/20', metric: '6/6', logMAR: 0.0, mar: 1.0 },
  { snellen: '20/25', metric: '6/7.5', logMAR: 0.1, mar: 1.25 },
  { snellen: '20/30', metric: '6/9', logMAR: 0.2, mar: 1.5 },
  { snellen: '20/40', metric: '6/12', logMAR: 0.3, mar: 2.0 },
  { snellen: '20/50', metric: '6/15', logMAR: 0.4, mar: 2.5 },
  { snellen: '20/70', metric: '6/21', logMAR: 0.5, mar: 3.5 },
  { snellen: '20/100', metric: '6/30', logMAR: 0.7, mar: 5.0 },
  { snellen: '20/200', metric: '6/60', logMAR: 1.0, mar: 10.0 },
  { snellen: '20/400', metric: '6/120', logMAR: 1.3, mar: 20.0 },
];
const acuityLetterDeg = () => (5 * ACUITY[state.acuityIdx].mar) / 60;
const REC_LETTER_PX = 10; // letters this tall render cleanly enough to be a fair size

// ----------------------------- state -----------------------------
const state = {
  id: null,
  mmPerPx: 0.2675, // overwritten by calibration on load (card default 320px)
  distMm: 500,
  eye: 'right',
  date: '',
  patient: '',
  monitor: '',
  correction: '',
  lighting: 'normal',
  calMethod: 'ruler',
  acuityIdx: 3, // default 20/40
  bgLevel: 255, // white-background brightness 60..255 (comfort, on-screen only)
  notes: '',
  createdAt: null,
  strokes: [],
  // UI-only
  mode: 'white',
  tool: 'brush',
  symptom: 'flash',
  intensity: 0.6,
  brushPx: 14,
  fixationId: 'center',
  visibleTypes: new Set(SYMPTOMS.map((s) => s.id)),
};

let cssW = 0, cssH = 0, dpr = 1;
let textCache = null;
let saveTimer = null;
let guided = null; // active guided-test session (see GUIDED TEST section)

const $ = (id) => document.getElementById(id);

// ----------------------------- geometry shims -----------------------------
function pxPerDeg() { return EM.pxPerDegCenter(state.distMm, state.mmPerPx); }
function bgColor() { const L = state.bgLevel; return `rgb(${L},${L},${L})`; }
function activeFix() { const f = FIX[state.fixationId]; return { xPx: f.fx * cssW, yPx: f.fy * cssH }; }
function fixPx(id) { const f = FIX[id]; return { xPx: f.fx * cssW, yPx: f.fy * cssH }; }
function toDeg(px, py, id) { return EM.pxToDeg(px, py, fixPx(id || state.fixationId), state.distMm, state.mmPerPx); }
function toPx(dx, dy, id) { return EM.degToPx(dx, dy, fixPx(id || state.fixationId), state.distMm, state.mmPerPx); }

// =====================================================================
//  LANGUAGE
// =====================================================================
function setLanguage(l) {
  I18N.setLang(l);
  document.documentElement.lang = I18N.lang;
  document.querySelectorAll('.js-lang').forEach((s) => { s.value = I18N.lang; });
  I18N.applyI18n(document);
  updateCalResult();
  updateDistInfo();
  if (!$('map').hidden) {
    buildSymptomSelect(); buildFixationSelect(); buildLegend();
    setEyeBadge(); updateUIButtons(); renderAll();
  }
  if (!$('blackout').hidden) updateBlackHint();
}

// =====================================================================
//  SETUP VIEW
// =====================================================================
function initSetup() {
  $('date').value = new Date().toISOString().slice(0, 10);

  document.querySelectorAll('.js-lang').forEach((s) => { s.onchange = (e) => setLanguage(e.target.value); });
  $('helpBtn').onclick = showInstructions;
  $('discAccept').onclick = () => { $('discModal').hidden = true; };
  $('instrClose').onclick = () => { $('instrModal').hidden = true; };
  $('instrModal').onclick = (e) => { if (e.target === $('instrModal')) $('instrModal').hidden = true; };

  // calibration: card vs ruler
  $('calMethod').onchange = (e) => {
    const m = e.target.value;
    $('calCard').hidden = m !== 'card';
    $('calRuler').hidden = m !== 'ruler';
  };
  $('cardWidth').oninput = applyCard;
  $('calApply').onclick = () => {
    const mm = parseFloat($('calMm').value);
    const barW = $('calBar').getBoundingClientRect().width;
    if (mm > 0 && barW > 0) {
      state.mmPerPx = mm / barW; state.calMethod = 'ruler';
      updateCalResult(); updateDistInfo();
    }
  };
  sizeCardBox(); // size the card preview without changing the default method (ruler)

  document.querySelectorAll('.preset').forEach((b) => {
    b.onclick = () => { $('distMm').value = b.dataset.d; state.distMm = +b.dataset.d; updateDistInfo(); };
  });
  $('distMm').oninput = () => { state.distMm = +$('distMm').value || 500; updateDistInfo(); };

  $('startBtn').onclick = startSession;
  $('loadBtn').onclick = toggleSessionList;
  $('importBtn').onclick = () => $('importFile').click();
  $('importFile').onchange = importFromFile;

  updateCalResult();
  updateDistInfo();
}

function sizeCardBox() {
  const wpx = +$('cardWidth').value;
  $('cardBox').style.width = wpx + 'px';
  $('cardBox').style.height = (wpx * 53.98 / 85.6) + 'px';
}
function applyCard() {
  sizeCardBox();
  state.mmPerPx = 85.6 / (+$('cardWidth').value); // ISO/IEC 7810 ID-1 card width
  state.calMethod = 'card';
  updateCalResult();
  updateDistInfo();
}

function updateCalResult() {
  $('calResult').textContent = t('cal.result', { mm: state.mmPerPx.toFixed(4), ppi: (25.4 / state.mmPerPx).toFixed(0) });
}

function updateDistInfo() {
  const w = window.innerWidth, h = window.innerHeight - 120;
  const fit = EM.fieldFitDeg(state.distMm, state.mmPerPx, w, h);
  $('distInfo').textContent = t('dist.info', {
    cm: (state.distMm / 10).toFixed(0), ppd: pxPerDeg().toFixed(0),
    mm: (state.distMm * Math.tan(EM.RAD)).toFixed(1),
    h: fit.horizDeg.toFixed(0), v: fit.vertDeg.toFixed(0),
  });
}

function showInstructions() { $('instrModal').hidden = false; }

function startSession() {
  state.eye = $('eye').value;
  state.date = $('date').value;
  state.patient = $('patient').value.trim();
  state.monitor = $('monitor').value.trim();
  state.correction = $('correction').value.trim();
  state.lighting = $('lighting').value;
  state.distMm = +$('distMm').value || 500;
  if (!state.id) {
    const rnd = Math.floor(Math.random() * 1e4).toString(36);
    state.id = `${state.date}_${state.eye}_${rnd}`;
  }
  if (!state.createdAt) state.createdAt = new Date().toISOString();
  enterMap();
}

// =====================================================================
//  PERSISTENCE — localStorage + JSON import/export (no server)
// =====================================================================
function readStore() { try { return JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); } catch (_) { return {}; } }
function writeStore(m) { try { localStorage.setItem(STORE_KEY, JSON.stringify(m)); return true; } catch (_) { return false; } }

function buildSessionObject() {
  return {
    app: 'EyeMap', version: 1,
    id: state.id, date: state.date, patient: state.patient, eye: state.eye,
    monitor: state.monitor, correction: state.correction, lighting: state.lighting, notes: state.notes,
    createdAt: state.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    geometry: {
      mmPerPx: state.mmPerPx, distanceMm: state.distMm, pxPerDeg: pxPerDeg(),
      calMethod: state.calMethod, textAcuityIdx: state.acuityIdx,
      screenWidthPx: cssW, screenHeightPx: cssH,
    },
    fixations: FIXATIONS,
    strokes: state.strokes,
  };
}

function scheduleSave() { clearTimeout(saveTimer); saveTimer = setTimeout(() => saveSession(false), 1500); }

function saveSession(explicit) {
  const obj = buildSessionObject();
  const m = readStore();
  m[obj.id] = obj;
  const ok = writeStore(m);
  if (explicit) $('status').textContent = ok ? t('status.saved', { id: obj.id }) : t('status.saveErr', { msg: 'localStorage' });
}

function exportSession() {
  const obj = buildSessionObject();
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = obj.id + '.json'; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  $('status').textContent = t('status.exported');
}

function importFromFile(e) {
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const s = JSON.parse(rd.result);
      if (!s || !s.id || !s.geometry) throw new Error('not an EyeMap session');
      const m = readStore(); m[s.id] = s; writeStore(m);
      loadSessionObject(s);
    } catch (err) { alert('Import error: ' + err.message); }
  };
  rd.readAsText(f);
  e.target.value = '';
}

function toggleSessionList() {
  const el = $('sessionList');
  if (el.hidden) { el.hidden = false; renderSessionList(); } else el.hidden = true;
}

function renderSessionList() {
  const el = $('sessionList');
  el.innerHTML = '';
  const arr = Object.values(readStore()).sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
  if (!arr.length) { el.textContent = t('sessions.none'); return; }
  for (const s of arr) {
    const row = document.createElement('div'); row.className = 'session-row';
    const eye = s.eye === 'right' ? 'OD' : 'OS';
    const cm = s.geometry ? Math.round(s.geometry.distanceMm / 10) : '?';
    const meta = document.createElement('span'); meta.className = 'meta';
    meta.textContent = `${eye} · ${s.date} · ${s.patient || ''} · ${cm} cm · ${(s.strokes || []).length} · ${s.id}`;
    const load = document.createElement('button'); load.textContent = t('btn.load'); load.onclick = () => loadSessionObject(s);
    const del = document.createElement('button'); del.textContent = t('btn.delete');
    del.onclick = () => { if (confirm(t('sessions.confirmDel'))) { const m = readStore(); delete m[s.id]; writeStore(m); renderSessionList(); } };
    row.append(meta, load, del);
    el.append(row);
  }
}

function loadSessionObject(s) {
  state.id = s.id; state.eye = s.eye; state.date = s.date; state.patient = s.patient || '';
  state.monitor = s.monitor || ''; state.correction = s.correction || '';
  state.lighting = s.lighting || 'normal'; state.notes = s.notes || '';
  state.createdAt = s.createdAt || null;
  state.calMethod = (s.geometry && s.geometry.calMethod) || 'card';
  if (s.geometry && s.geometry.textAcuityIdx != null) state.acuityIdx = s.geometry.textAcuityIdx;
  state.mmPerPx = s.geometry.mmPerPx; state.distMm = s.geometry.distanceMm;
  state.strokes = s.strokes || [];
  enterMap();
}

// =====================================================================
//  MAP VIEW
// =====================================================================
let bg, draw, ov, bgCtx, drawCtx, ovCtx, resizeBound = false;

function setEyeBadge() { $('eyeBadge').textContent = state.eye === 'right' ? 'OD' : 'OS'; }

function enterMap() {
  $('setup').hidden = true;
  $('map').hidden = false;

  bg = $('bgCanvas'); draw = $('drawCanvas'); ov = $('overlayCanvas');
  bgCtx = bg.getContext('2d'); drawCtx = draw.getContext('2d'); ovCtx = ov.getContext('2d');

  uiHidden = false;
  $('map').classList.remove('ui-hidden', 'peek');
  buildSymptomSelect();
  buildFixationSelect();
  buildAcuitySelect();
  buildLegend();
  wireToolbar();
  setEyeBadge();
  updateAcuityVisibility();
  updateUIButtons();
  installViewportHandlers();

  wirePointer();
  if (!resizeBound) { window.addEventListener('resize', fitCanvases); resizeBound = true; }
  fitCanvases();
}

function buildSymptomSelect() {
  const sel = $('symptom'); sel.innerHTML = '';
  for (const s of SYMPTOMS) { const o = document.createElement('option'); o.value = s.id; o.textContent = symLabel(s.id); sel.append(o); }
  sel.value = state.symptom;
}
function buildFixationSelect() {
  const sel = $('fixation'); sel.innerHTML = '';
  for (const f of FIXATIONS) { const o = document.createElement('option'); o.value = f.id; o.textContent = t('fix.' + f.id); sel.append(o); }
  sel.value = state.fixationId;
}
function buildAcuitySelect() {
  const sel = $('acuity'); sel.innerHTML = '';
  ACUITY.forEach((a, i) => { const o = document.createElement('option'); o.value = i; o.textContent = `${a.snellen} · ${a.metric} · logMAR ${a.logMAR.toFixed(1)}`; sel.append(o); });
  sel.value = state.acuityIdx;
}
function updateAcuityVisibility() { $('acuityGroup').hidden = state.mode !== 'text'; }
function buildLegend() {
  const el = $('legend'); el.innerHTML = '';
  for (const s of SYMPTOMS) {
    const item = document.createElement('span');
    item.className = 'legend-item' + (state.visibleTypes.has(s.id) ? ' active' : '');
    item.innerHTML = `<span class="legend-swatch" style="background:${s.color}"></span>`;
    item.append(document.createTextNode(symLabel(s.id)));
    item.onclick = () => {
      if (state.visibleTypes.has(s.id)) state.visibleTypes.delete(s.id); else state.visibleTypes.add(s.id);
      item.classList.toggle('active');
      renderStrokes();
    };
    el.append(item);
  }
}

function wireToolbar() {
  $('mode').value = state.mode;
  $('mode').onchange = (e) => { state.mode = e.target.value; textCache = null; updateAcuityVisibility(); renderAll(); };
  $('tool').value = state.tool;
  $('tool').onchange = (e) => { state.tool = e.target.value; };
  $('acuity').onchange = (e) => { state.acuityIdx = +e.target.value; textCache = null; renderAll(); };
  $('symptom').onchange = (e) => { state.symptom = e.target.value; };
  $('intensity').oninput = (e) => { state.intensity = +e.target.value; $('intOut').textContent = (+e.target.value).toFixed(2); };
  $('brushSize').oninput = (e) => { state.brushPx = +e.target.value; $('sizeOut').textContent = e.target.value; };
  $('fixation').onchange = (e) => { state.fixationId = e.target.value; renderAll(); };

  for (const id of ['tgRings', 'tgClock', 'tgMac', 'tgBlind']) $(id).onchange = renderOverlay;

  $('undoBtn').onclick = () => { state.strokes.pop(); renderStrokes(); scheduleSave(); };
  $('clearBtn').onclick = () => {
    if (!confirm(t('confirm.clear'))) return;
    state.strokes = state.strokes.filter((s) => !(s.mode === state.mode && s.fixationId === state.fixationId));
    renderStrokes(); scheduleSave();
  };
  $('bgBright').value = state.bgLevel;
  $('bgBright').oninput = (e) => {
    state.bgLevel = +e.target.value;
    try { localStorage.setItem('eyemap:bgLevel', state.bgLevel); } catch (_) {}
    renderBackground();
  };
  $('saveBtn').onclick = () => saveSession(true);
  $('exportBtn').onclick = exportSession;
  $('guidedBtn').onclick = startGuided;
  $('fullBtn').onclick = toggleFullscreen;
  $('hideUiBtn').onclick = toggleUI;
  $('blackBtn').onclick = toggleBlackout;
  $('printBtn').onclick = buildReport;
  $('helpBtn2').onclick = showInstructions;
  $('backBtn').onclick = () => { if (guided) finishGuided(false); $('map').hidden = true; $('setup').hidden = false; };
  $('blackout').onclick = () => setBlackout(false);
}

function installKeyboard() {
  document.onkeydown = (e) => {
    // Guided test grabs the arrows/space/enter first (before any focus guard),
    // so a focused <select>/<button> can't steal them.
    if (guided) {
      if (e.key === 'ArrowRight') { e.preventDefault(); guided.idx = Math.min(guided.idx + 1, guided.cells.length - 1); renderGuided(); updateStatus(); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); guided.idx = Math.max(guided.idx - 1, 0); renderGuided(); updateStatus(); return; }
      if (e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); toggleGuidedCell(); guided.idx = Math.min(guided.idx + 1, guided.cells.length - 1); renderGuided(); updateStatus(); return; }
      if (e.key === 'Enter') { e.preventDefault(); finishGuided(true); return; }
      if (e.key === 'Escape') { e.preventDefault(); finishGuided(false); return; }
      return;
    }
    if (e.key === 'Escape') {
      if (!$('instrModal').hidden) { $('instrModal').hidden = true; return; }
      if (!$('noteModal').hidden) { $('noteModal').hidden = true; return; }
      if (!$('blackout').hidden) { setBlackout(false); return; }
    }
    if (!$('discModal').hidden || !$('instrModal').hidden || !$('noteModal').hidden) return;
    const tag = (e.target && e.target.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); $('undoBtn').click(); return; }
    if (e.key === 'b' || e.key === 'B') { e.preventDefault(); toggleBlackout(); return; }
    if (e.key === 'g' || e.key === 'G') { e.preventDefault(); startGuided(); return; }
    if (e.key === 'f' || e.key === 'F') { e.preventDefault(); toggleFullscreen(); }
  };
}

// ----------------------------- dark rest -----------------------------
const REST_SECONDS = 30;
let blackTimer = null, blackFade = null, blackAuto = null, blackStart = 0;
function setBlackout(on) {
  const b = $('blackout');
  if (on) {
    blackStart = Date.now(); b.hidden = false;
    updateBlackHint(); blackTimer = setInterval(updateBlackHint, 250);
    blackAuto = setTimeout(() => setBlackout(false), REST_SECONDS * 1000);
    armBlackFade(); b.onmousemove = armBlackFade;
  } else {
    b.hidden = true;
    clearInterval(blackTimer); blackTimer = null;
    clearTimeout(blackFade); clearTimeout(blackAuto); blackAuto = null;
  }
}
function toggleBlackout() { setBlackout($('blackout').hidden); }
function updateBlackHint() {
  const left = Math.max(0, REST_SECONDS - Math.floor((Date.now() - blackStart) / 1000));
  $('blackoutHint').textContent = t('dark.hint', { s: left });
}
function armBlackFade() {
  const h = $('blackoutHint'); h.style.opacity = '1';
  clearTimeout(blackFade); blackFade = setTimeout(() => { h.style.opacity = '0'; }, 4000);
}

// ----------------------------- view controls -----------------------------
let uiHidden = false, viewportBound = false;

function updateUIButtons() {
  const b = $('hideUiBtn'); if (b) b.textContent = uiHidden ? t('act.showUI') : t('act.hideUI');
}
function setUIHidden(h) {
  uiHidden = h;
  const m = $('map');
  m.classList.toggle('ui-hidden', h);
  if (!h) m.classList.remove('peek');
  updateUIButtons();
  fitCanvases(); // stage height changes when the toolbar leaves/returns to flow
}
function toggleUI() { setUIHidden(!uiHidden); }

function toggleFullscreen() {
  try {
    if (!document.fullscreenElement) {
      const el = document.documentElement;
      if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
    } else if (document.exitFullscreen) { document.exitFullscreen().catch(() => {}); }
  } catch (_) {}
}

function installViewportHandlers() {
  if (viewportBound) return; viewportBound = true;
  // peek the hidden toolbar back when the cursor reaches the very top edge
  document.addEventListener('mousemove', (e) => {
    if ($('map').hidden || !uiHidden) return;
    const m = $('map');
    if (e.clientY <= 6) m.classList.add('peek');
    else if (m.classList.contains('peek') && e.clientY > $('toolbar').offsetHeight + 6) m.classList.remove('peek');
  });
  document.addEventListener('fullscreenchange', () => { if (!$('map').hidden) fitCanvases(); });
}

function fitCanvases() {
  const stage = $('stage');
  cssW = stage.clientWidth; cssH = stage.clientHeight;
  dpr = window.devicePixelRatio || 1;
  for (const c of [bg, draw, ov]) { c.width = Math.round(cssW * dpr); c.height = Math.round(cssH * dpr); }
  for (const ctx of [bgCtx, drawCtx, ovCtx]) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  textCache = null;
  renderAll();
}

function renderAll() {
  renderBackground();
  if (guided) renderGuided(); else renderStrokes();
  renderOverlay();
  updateStatus();
}

function updateStatus() {
  if (guided) {
    const c = guided.cells[guided.idx];
    const key = c.i + ',' + c.j;
    $('status').textContent = t('status.guided', {
      mode: t('modeShort.' + guided.mode), n: guided.idx + 1, total: guided.cells.length,
      x: c.i, y: c.j, cur: guided.marked.has(key) ? t('guided.marked') : t('guided.unmarked'),
      marked: guided.marked.size,
    });
    return;
  }
  const n = state.strokes.filter((s) => s.mode === state.mode && s.fixationId === state.fixationId).length;
  let s = t('status.line', {
    mode: t('modeShort.' + state.mode), fix: t('fix.' + state.fixationId),
    n, total: state.strokes.length, cm: (state.distMm / 10).toFixed(0), ppd: pxPerDeg().toFixed(0),
  });
  if (state.mode === 'text') {
    const px = acuityLetterDeg() * pxPerDeg();
    const dmin = Math.round((state.distMm * (REC_LETTER_PX / px)) / 10);
    s += t('status.acuityHint', { ac: ACUITY[state.acuityIdx].snellen, px: px.toFixed(1), dmin });
  }
  $('status').textContent = s;
}

// ----------------------------- backgrounds -----------------------------
function renderBackground() {
  bgCtx.clearRect(0, 0, cssW, cssH);
  bgCtx.fillStyle = bgColor(); bgCtx.fillRect(0, 0, cssW, cssH);
  if (guided) return; // guided test draws only the current cell on a blank field
  if (state.mode === 'grid') drawGrid();
  else if (state.mode === 'text') drawText();
}

function drawGrid() {
  const c0 = toDeg(0, 0), c1 = toDeg(cssW, cssH);
  const minDX = Math.floor(Math.min(c0.x, c1.x)), maxDX = Math.ceil(Math.max(c0.x, c1.x));
  const minDY = Math.floor(Math.min(c0.y, c1.y)), maxDY = Math.ceil(Math.max(c0.y, c1.y));
  bgCtx.lineWidth = 1;
  for (let d = minDX; d <= maxDX; d++) {
    const x = toPx(d, 0).x;
    bgCtx.strokeStyle = d === 0 ? '#000' : (d % 5 === 0 ? '#9aa3ad' : '#cfd5dc');
    bgCtx.beginPath(); bgCtx.moveTo(x, 0); bgCtx.lineTo(x, cssH); bgCtx.stroke();
  }
  for (let d = minDY; d <= maxDY; d++) {
    const y = toPx(0, d).y;
    bgCtx.strokeStyle = d === 0 ? '#000' : (d % 5 === 0 ? '#9aa3ad' : '#cfd5dc');
    bgCtx.beginPath(); bgCtx.moveTo(0, y); bgCtx.lineTo(cssW, y); bgCtx.stroke();
  }
}

function lcg(seed) { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }

function drawText() {
  const fontPx = Math.max(5, acuityLetterDeg() * pxPerDeg());
  if (!textCache || textCache.fontPx !== fontPx) {
    const chars = 'ABCDEFGHJKLMNPRSTUVWXYZ23456789';
    const rnd = lcg(12345);
    const cols = Math.ceil(cssW / (fontPx * 0.62)) + 2;
    const rows = Math.ceil(cssH / (fontPx * 1.15)) + 2;
    const lines = [];
    for (let r = 0; r < rows; r++) {
      let line = '';
      for (let c = 0; c < cols; c++) line += chars[Math.floor(rnd() * chars.length)] + (rnd() < 0.18 ? ' ' : '');
      lines.push(line);
    }
    textCache = { fontPx, lines };
  }
  bgCtx.fillStyle = '#1b1b1b';
  bgCtx.font = `${fontPx}px ui-monospace, "Courier New", monospace`;
  bgCtx.textBaseline = 'top';
  const lh = fontPx * 1.15;
  textCache.lines.forEach((ln, i) => bgCtx.fillText(ln, 2, i * lh));
}

// ----------------------------- overlays -----------------------------
function ringPoints(eccDeg, n = 96, id) {
  const pts = [];
  for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2; pts.push(toPx(eccDeg * Math.cos(a), eccDeg * Math.sin(a), id)); }
  return pts;
}
function strokePoly(ctx, pts) {
  ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.stroke();
}

function renderOverlay() {
  ovCtx.clearRect(0, 0, cssW, cssH);
  const F = activeFix();

  if (!guided) {
  if ($('tgClock').checked) {
    ovCtx.strokeStyle = 'rgba(40,90,160,0.30)'; ovCtx.lineWidth = 1;
    for (let h = 0; h < 12; h++) {
      const a = (h / 12) * Math.PI * 2;
      const p = toPx(60 * Math.sin(a), -60 * Math.cos(a));
      ovCtx.beginPath(); ovCtx.moveTo(F.xPx, F.yPx); ovCtx.lineTo(p.x, p.y); ovCtx.stroke();
    }
  }
  if ($('tgRings').checked) {
    ovCtx.lineWidth = 1; ovCtx.fillStyle = 'rgba(40,90,160,0.55)'; ovCtx.font = '11px system-ui';
    for (let e = 5; e <= 60; e += 5) {
      ovCtx.strokeStyle = e % 10 === 0 ? 'rgba(40,90,160,0.40)' : 'rgba(40,90,160,0.20)';
      strokePoly(ovCtx, ringPoints(e));
      const lbl = toPx(0, -e); ovCtx.fillText(e + '°', lbl.x + 2, lbl.y);
    }
  }
  if ($('tgMac').checked) {
    ovCtx.setLineDash([6, 5]);
    ovCtx.strokeStyle = 'rgba(0,150,80,0.8)'; ovCtx.lineWidth = 1.5;
    strokePoly(ovCtx, ringPoints(EM.ANATOMY.foveaRadiusDeg));
    ovCtx.strokeStyle = 'rgba(0,120,60,0.6)';
    strokePoly(ovCtx, ringPoints(EM.ANATOMY.maculaRadiusDeg));
    ovCtx.setLineDash([]);
  }
  if ($('tgBlind').checked) {
    const bs = EM.blindSpotDeg(state.eye);
    const c = toPx(bs.x, bs.y);
    const rPx = 1.0 * pxPerDeg();
    ovCtx.fillStyle = 'rgba(90,90,90,0.85)';
    ovCtx.beginPath(); ovCtx.arc(c.x, c.y, rPx, 0, Math.PI * 2); ovCtx.fill();
    ovCtx.setLineDash([4, 4]); ovCtx.strokeStyle = 'rgba(120,120,120,0.7)';
    const pts = [];
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      pts.push(toPx(bs.x + (EM.ANATOMY.blindSpot.widthDeg / 2) * Math.cos(a), bs.y + (EM.ANATOMY.blindSpot.heightDeg / 2) * Math.sin(a)));
    }
    strokePoly(ovCtx, pts); ovCtx.setLineDash([]);
    ovCtx.fillStyle = 'rgba(90,90,90,0.9)'; ovCtx.font = '11px system-ui';
    ovCtx.fillText(t('tg.blind'), c.x + rPx + 3, c.y);
  }
  }

  ovCtx.strokeStyle = '#d11'; ovCtx.lineWidth = 2;
  const s = 10;
  ovCtx.beginPath();
  ovCtx.moveTo(F.xPx - s, F.yPx); ovCtx.lineTo(F.xPx + s, F.yPx);
  ovCtx.moveTo(F.xPx, F.yPx - s); ovCtx.lineTo(F.xPx, F.yPx + s);
  ovCtx.stroke();
}

// ----------------------------- strokes -----------------------------
function renderStrokes() {
  drawCtx.clearRect(0, 0, cssW, cssH);
  for (const st of state.strokes) {
    if (st.mode !== state.mode || st.fixationId !== state.fixationId) continue;
    if (!state.visibleTypes.has(st.type)) continue;
    paintStroke(drawCtx, st);
  }
  updateStatus();
}

function paintStroke(ctx, st) {
  const col = (SYMP[st.type] || {}).color || '#f00';
  ctx.globalAlpha = st.intensity != null ? st.intensity : 0.6;
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (st.tool === 'brush') {
    ctx.strokeStyle = col;
    ctx.lineWidth = Math.max(2, (st.sizeDeg || 0.5) * pxPerDeg());
    const pts = st.pointsDeg.map((p) => toPx(p.x, p.y, st.fixationId));
    if (pts.length === 1) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(pts[0].x, pts[0].y, ctx.lineWidth / 2, 0, 7); ctx.fill(); }
    else strokePoly(ctx, pts);
  } else if (st.tool === 'ring') { // legacy ellipse (older saved files)
    const e = st.ellipseDeg; const pts = [];
    for (let i = 0; i <= 96; i++) { const a = (i / 96) * Math.PI * 2; pts.push(toPx(e.cx + e.rx * Math.cos(a), e.cy + e.ry * Math.sin(a), st.fixationId)); }
    ctx.fillStyle = col; ctx.globalAlpha = (st.intensity || 0.6) * 0.22;
    ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.fill();
    ctx.globalAlpha = st.intensity || 0.6; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, 0.3 * pxPerDeg());
    strokePoly(ctx, pts);
  } else if (st.tool === 'region') {
    const pts = st.pointsDeg.map((p) => toPx(p.x, p.y, st.fixationId));
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.closePath();
    ctx.fillStyle = col; ctx.globalAlpha = (st.intensity || 0.6) * 0.22; ctx.fill();
    ctx.globalAlpha = st.intensity || 0.6; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, 0.3 * pxPerDeg());
    ctx.stroke();
  } else if (st.tool === 'cell') { // guided-test cell → dark grey square
    const c = st.cellDeg;
    const pts = [[c.x - 0.5, c.y - 0.5], [c.x + 0.5, c.y - 0.5], [c.x + 0.5, c.y + 0.5], [c.x - 0.5, c.y + 0.5]].map(([dx, dy]) => toPx(dx, dy, st.fixationId));
    ctx.fillStyle = '#444';
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.closePath(); ctx.fill();
  } else if (st.tool === 'note') {
    const p = toPx(st.anchorDeg.x, st.anchorDeg.y, st.fixationId);
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p.x, p.y, 7, 0, 7); ctx.fill();
    ctx.fillStyle = '#000'; ctx.font = 'bold 12px system-ui'; ctx.textBaseline = 'middle';
    const idx = state.strokes.filter((x) => x.tool === 'note').indexOf(st) + 1;
    ctx.fillText(String(idx), p.x + 10, p.y);
  }
  ctx.globalAlpha = 1;
}

// ----------------------------- pointer / drawing -----------------------------
function evtPos(e) { const r = draw.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
let drawing = null;

function wirePointer() {
  draw.onpointerdown = (e) => {
    if (guided) return;
    try { draw.setPointerCapture(e.pointerId); } catch (_) {}
    const p = evtPos(e);
    if (state.tool === 'note') { openNote(p); return; }
    if (state.tool === 'erase') { eraseAt(p); drawing = { erase: true }; return; }
    drawing = { tool: state.tool, start: p, pts: [p] };
  };
  draw.onpointermove = (e) => {
    if (!drawing) return;
    const p = evtPos(e);
    if (drawing.erase) { eraseAt(p); return; }
    if (drawing.tool === 'brush' || drawing.tool === 'region') { drawing.pts.push(p); livePreview(); }
  };
  draw.onpointerup = () => {
    if (!drawing || drawing.erase) { drawing = null; return; }
    commitStroke(); drawing = null;
  };
}

function livePreview() {
  renderStrokes();
  const col = SYMP[state.symptom].color;
  drawCtx.globalAlpha = state.intensity; drawCtx.strokeStyle = col;
  drawCtx.lineJoin = 'round'; drawCtx.lineCap = 'round';
  const pts = drawing.pts;
  if (drawing.tool === 'brush') {
    drawCtx.lineWidth = state.brushPx;
    drawCtx.beginPath(); drawCtx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) drawCtx.lineTo(pts[i].x, pts[i].y);
    drawCtx.stroke();
  } else if (drawing.tool === 'region') {
    drawCtx.beginPath(); drawCtx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) drawCtx.lineTo(pts[i].x, pts[i].y);
    drawCtx.closePath();
    drawCtx.fillStyle = col; drawCtx.globalAlpha = state.intensity * 0.22; drawCtx.fill();
    drawCtx.globalAlpha = state.intensity; drawCtx.strokeStyle = col;
    drawCtx.lineWidth = Math.max(2, 0.3 * pxPerDeg()); drawCtx.stroke();
  }
  drawCtx.globalAlpha = 1;
}

function commitStroke() {
  if (drawing.tool === 'brush') {
    if (drawing.pts.length < 1) return;
    state.strokes.push({
      tool: 'brush', mode: state.mode, fixationId: state.fixationId, type: state.symptom,
      intensity: state.intensity, sizeDeg: state.brushPx / pxPerDeg(),
      pointsDeg: drawing.pts.map((p) => toDeg(p.x, p.y)),
    });
  } else if (drawing.tool === 'region') {
    if (drawing.pts.length < 2) return;
    state.strokes.push({
      tool: 'region', mode: state.mode, fixationId: state.fixationId, type: state.symptom,
      intensity: state.intensity, pointsDeg: drawing.pts.map((p) => toDeg(p.x, p.y)),
    });
  }
  renderStrokes(); scheduleSave();
}

function eraseAt(p) {
  const R = Math.max(12, state.brushPx);
  const before = state.strokes.length;
  state.strokes = state.strokes.filter((st) => {
    if (st.mode !== state.mode || st.fixationId !== state.fixationId) return true;
    let hit = false;
    if (st.tool === 'brush' || st.tool === 'region') hit = st.pointsDeg.some((d) => { const q = toPx(d.x, d.y, st.fixationId); return Math.hypot(q.x - p.x, q.y - p.y) < R; });
    else if (st.tool === 'note') { const q = toPx(st.anchorDeg.x, st.anchorDeg.y, st.fixationId); hit = Math.hypot(q.x - p.x, q.y - p.y) < R; }
    else if (st.tool === 'cell') { const q = toPx(st.cellDeg.x, st.cellDeg.y, st.fixationId); hit = Math.hypot(q.x - p.x, q.y - p.y) < Math.max(R, 0.6 * pxPerDeg()); }
    else if (st.tool === 'ring') { const q = toPx(st.ellipseDeg.cx, st.ellipseDeg.cy, st.fixationId); hit = Math.hypot(q.x - p.x, q.y - p.y) < R + st.ellipseDeg.rx * pxPerDeg(); }
    return !hit;
  });
  if (state.strokes.length !== before) { renderStrokes(); scheduleSave(); }
}

function openNote(p) {
  const m = $('noteModal'); m.hidden = false; $('noteText').value = ''; $('noteText').focus();
  $('noteOk').onclick = () => {
    const text = $('noteText').value.trim();
    if (text) {
      state.strokes.push({ tool: 'note', mode: state.mode, fixationId: state.fixationId, type: state.symptom, intensity: 1, anchorDeg: toDeg(p.x, p.y), text });
      renderStrokes(); scheduleSave();
    }
    m.hidden = true;
  };
  $('noteCancel').onclick = () => { m.hidden = true; };
}

// =====================================================================
//  PRINT REPORT — field-centred SVG in a popped-out window (scroll + page breaks)
// =====================================================================
function esc(s) { return String(s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c])); }

const REPORT_CSS = `
  body { margin: 0; padding: 18px 22px; background: #fff; color: #111;
         font: 14px/1.45 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
  h2 { margin: 0 0 4px; } h3 { margin: 18px 0 6px; }
  .rmeta { font-size: 13px; color: #333; margin-bottom: 8px; } .rmeta b { color: #000; }
  .rmap { border: 1px solid #ccc; max-width: 100%; height: auto; }
  .rlegend { font-size: 12px; color: #222; display: flex; flex-wrap: wrap; gap: 12px; margin: 6px 0 14px; }
  .disclaimer { font-size: 11px; color: #555; border-top: 1px solid #ddd; padding-top: 8px; margin-top: 14px; }
  .rbtns { margin-bottom: 14px; display: flex; gap: 10px; }
  .rbtns button { font: inherit; color: #111; background: #eee; border: 1px solid #bbb; border-radius: 6px; padding: 7px 13px; cursor: pointer; }
  .rnotes { font-size: 12px; } .rnotes li { margin: 2px 0; }
  .rmap-section { page-break-inside: avoid; break-inside: avoid; }
  .rmap-section + .rmap-section { page-break-before: always; }
  .rnotes-section { page-break-inside: avoid; break-inside: avoid; }
  @page { margin: 14mm; }
  @media print { .no-print { display: none; } body { padding: 0; } }
`;

function buildReport() {
  if (!state.strokes.length && !confirm(t('report.confirmEmpty'))) return;

  let maxE = 12;
  const acc = (x, y) => { maxE = Math.max(maxE, Math.hypot(x, y)); };
  for (const st of state.strokes) {
    if (st.tool === 'brush' || st.tool === 'region') st.pointsDeg.forEach((p) => acc(p.x, p.y));
    else if (st.tool === 'ring') acc(st.ellipseDeg.cx + st.ellipseDeg.rx, st.ellipseDeg.cy + st.ellipseDeg.ry);
    else if (st.tool === 'note') acc(st.anchorDeg.x, st.anchorDeg.y);
    else if (st.tool === 'cell') { acc(st.cellDeg.x + 0.5, st.cellDeg.y + 0.5); acc(st.cellDeg.x - 0.5, st.cellDeg.y - 0.5); }
  }
  const R = Math.min(40, Math.ceil(maxE / 5) * 5 + 5);

  const modes = ['white', 'grid', 'text'].filter((m) => state.strokes.some((s) => s.mode === m));
  const ac = ACUITY[state.acuityIdx];
  const MODE_TITLE = {
    white: t('report.modeWhite'), grid: t('report.modeGrid'),
    text: `${t('report.modeText')} · ${ac.snellen} (${ac.metric}, logMAR ${ac.logMAR.toFixed(1)})`,
  };
  const eyeFull = state.eye === 'right' ? t('report.eyeR') : t('report.eyeL');

  const meta =
    `<h2>${esc(t('report.h2', { eye: eyeFull }))}</h2>` +
    `<div class="rmeta">` +
    `<b>${esc(t('report.mDate'))}:</b> ${esc(state.date)} &nbsp; ` +
    `<b>${esc(t('report.mName'))}:</b> ${esc(state.patient || '—')} &nbsp; ` +
    `<b>${esc(t('report.mDistance'))}:</b> ${(state.distMm / 10).toFixed(0)} cm &nbsp; ` +
    `<b>${esc(t('report.mCorrection'))}:</b> ${esc(state.correction || '—')} &nbsp; ` +
    `<b>${esc(t('report.mLighting'))}:</b> ${esc(t('light.' + state.lighting))}` +
    (state.monitor ? ` &nbsp; <b>${esc(t('report.mMonitor'))}:</b> ${esc(state.monitor)}` : '') +
    `<br>${esc(t('report.calib', { mm: state.mmPerPx.toFixed(4), ppd: pxPerDeg().toFixed(1), method: t('report.method.' + state.calMethod) }))}` +
    `</div>`;

  const hasCells = state.strokes.some((s) => s.tool === 'cell');
  const legend = '<div class="rlegend">' +
    SYMPTOMS.filter((s) => state.strokes.some((x) => x.type === s.id && x.tool !== 'cell'))
      .map((s) => `<span><span style="display:inline-block;width:12px;height:12px;background:${s.color};border:1px solid #0006;vertical-align:middle"></span> ${esc(symLabel(s.id))}</span>`)
      .join('') +
    (hasCells ? `<span><span style="display:inline-block;width:12px;height:12px;background:#444;border:1px solid #0006;vertical-align:middle"></span> ${esc(t('report.guidedCell'))}</span>` : '') +
    ` &nbsp;|&nbsp; ${esc(t('report.legendOpacity'))}</div>`;

  const maps = modes.map((m) => {
    const note = m === 'text' ? `<div style="font-size:11px;color:#666;margin-top:4px">${esc(t('report.acuityNote'))}</div>` : '';
    return `<div class="rmap-section"><h3>${esc(MODE_TITLE[m])}</h3>${svgMap(m, R)}${note}</div>`;
  }).join('') ||
    `<div class="rmap-section"><h3>${esc(t('report.emptyTitle'))}</h3>${svgMap(null, R)}</div>`;

  const notes = state.strokes.filter((s) => s.tool === 'note');
  const noteList = notes.length
    ? `<div class="rnotes-section"><h3>${esc(t('report.notes'))}</h3><ol class="rnotes">` +
      notes.map((n) => `<li>(${esc(symLabel(n.type))}, ${esc(ecc(n.anchorDeg))}) ${esc(n.text)}</li>`).join('') + '</ol></div>'
    : '';

  const disclaimer = `<div class="disclaimer">${esc(t('report.disclaimer'))}</div>`;

  const docHtml =
    `<!DOCTYPE html><html lang="${I18N.lang}"><head><meta charset="utf-8">` +
    `<title>${esc(t('report.docTitle', { eye: eyeFull, date: state.date }))}</title>` +
    `<style>${REPORT_CSS}</style></head><body>` +
    `<div class="rbtns no-print"><button onclick="window.print()">${esc(t('report.print'))}</button>` +
    `<button onclick="window.close()">${esc(t('btn.close'))}</button></div>` +
    meta + legend + maps + noteList + disclaimer +
    `</body></html>`;

  const w = window.open('', '_blank');
  if (!w) { alert(t('report.popup')); return; }
  w.document.open(); w.document.write(docHtml); w.document.close(); w.focus();
}

function ecc(d) {
  const e = Math.hypot(d.x, d.y).toFixed(0);
  const clock = ((Math.round(Math.atan2(d.x, -d.y) / (Math.PI / 6)) + 12) % 12) || 12;
  return t('common.eccClock', { deg: e, clock });
}

function svgMap(mode, R) {
  const U = 9, M = 46;
  const size = 2 * R * U + 2 * M;
  const C = M + R * U;
  const sx = (dx) => (C + dx * U).toFixed(1);
  const sy = (dy) => (C + dy * U).toFixed(1);

  let g = '';
  for (let h = 0; h < 12; h++) {
    const a = (h / 12) * Math.PI * 2;
    g += `<line x1="${C}" y1="${C}" x2="${sx(R * Math.sin(a))}" y2="${sy(-R * Math.cos(a))}" stroke="#e3e7eb"/>`;
  }
  for (let e = 5; e <= R; e += 5) {
    g += `<circle cx="${C}" cy="${C}" r="${e * U}" fill="none" stroke="${e % 10 ? '#eef1f4' : '#d7dde3'}"/>`;
    g += `<text x="${C + 2}" y="${sy(-e) - 2}" font-size="9" fill="#8a94a0">${e}°</text>`;
  }
  g += `<circle cx="${C}" cy="${C}" r="${EM.ANATOMY.foveaRadiusDeg * U}" fill="none" stroke="#1aa35a" stroke-dasharray="4 3"/>`;
  g += `<circle cx="${C}" cy="${C}" r="${EM.ANATOMY.maculaRadiusDeg * U}" fill="none" stroke="#1aa35a" stroke-dasharray="6 4"/>`;
  const bs = EM.blindSpotDeg(state.eye);
  g += `<ellipse cx="${sx(bs.x)}" cy="${sy(bs.y)}" rx="${(EM.ANATOMY.blindSpot.widthDeg / 2) * U}" ry="${(EM.ANATOMY.blindSpot.heightDeg / 2) * U}" fill="#f0f0f0" stroke="#bbb" stroke-dasharray="3 3"/>`;
  g += `<text x="${sx(bs.x)}" y="${sy(bs.y) + 3}" font-size="8" fill="#999" text-anchor="middle">${esc(t('report.blind'))}</text>`;

  const tempRight = state.eye === 'right';
  g += `<text x="${C}" y="${M - 16}" font-size="11" text-anchor="middle" fill="#333">${esc(t('report.superior'))}</text>`;
  g += `<text x="${C}" y="${size - M + 24}" font-size="11" text-anchor="middle" fill="#333">${esc(t('report.inferior'))}</text>`;
  g += `<text x="${size - 6}" y="${C}" font-size="11" text-anchor="end" fill="#333">${esc((tempRight ? t('report.temporal') : t('report.nasal')) + ' ' + t('report.patR'))}</text>`;
  g += `<text x="6" y="${C}" font-size="11" fill="#333">${esc((tempRight ? t('report.nasal') : t('report.temporal')) + ' ' + t('report.patL'))}</text>`;
  g += `<line x1="${M}" y1="${C}" x2="${size - M}" y2="${C}" stroke="#c2c9d0"/>`;
  g += `<line x1="${C}" y1="${M}" x2="${C}" y2="${size - M}" stroke="#c2c9d0"/>`;

  if (mode) {
    for (const st of state.strokes) {
      if (st.mode !== mode) continue;
      const col = (SYMP[st.type] || {}).color || 'red';
      const op = st.intensity != null ? st.intensity : 0.6;
      if (st.tool === 'brush') {
        const pts = st.pointsDeg.map((p) => `${sx(p.x)},${sy(p.y)}`).join(' ');
        const w = Math.max(1.5, (st.sizeDeg || 0.5) * U);
        if (st.pointsDeg.length === 1) g += `<circle cx="${sx(st.pointsDeg[0].x)}" cy="${sy(st.pointsDeg[0].y)}" r="${w / 2}" fill="${col}" opacity="${op}"/>`;
        else g += `<polyline points="${pts}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`;
      } else if (st.tool === 'ring') {
        const e = st.ellipseDeg;
        g += `<ellipse cx="${sx(e.cx)}" cy="${sy(e.cy)}" rx="${e.rx * U}" ry="${e.ry * U}" fill="${col}" fill-opacity="${op * 0.22}" stroke="${col}" stroke-width="2" opacity="${op}"/>`;
      } else if (st.tool === 'region') {
        const poly = st.pointsDeg.map((p) => `${sx(p.x)},${sy(p.y)}`).join(' ');
        g += `<polygon points="${poly}" fill="${col}" fill-opacity="${op * 0.22}" stroke="${col}" stroke-width="2" stroke-linejoin="round" opacity="${op}"/>`;
      } else if (st.tool === 'cell') {
        const c = st.cellDeg;
        const poly = [[c.x - 0.5, c.y - 0.5], [c.x + 0.5, c.y - 0.5], [c.x + 0.5, c.y + 0.5], [c.x - 0.5, c.y + 0.5]].map(([dx, dy]) => `${sx(dx)},${sy(dy)}`).join(' ');
        g += `<polygon points="${poly}" fill="#444" fill-opacity="${op}"/>`;
      } else if (st.tool === 'note') {
        const idx = state.strokes.filter((x) => x.tool === 'note').indexOf(st) + 1;
        g += `<circle cx="${sx(st.anchorDeg.x)}" cy="${sy(st.anchorDeg.y)}" r="6" fill="${col}"/>`;
        g += `<text x="${sx(st.anchorDeg.x) + 9}" y="${sy(st.anchorDeg.y) + 4}" font-size="11" font-weight="bold" fill="#000">${idx}</text>`;
      }
    }
  }

  return `<svg class="rmap" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg"><rect width="${size}" height="${size}" fill="#fff"/>${g}</svg>`;
}

// =====================================================================
//  GUIDED TEST — step through 1° cells (spiral from centre) that flicker at
//  2 Hz, mark defects by keyboard. Easier than free-painting while fixating.
// =====================================================================
const BLINK_MS = 250; // 250 ms on / 250 ms off = 2 Hz

// Outward square spiral of integer cell indices within chebyshev radius R.
function spiralCells(R) {
  const cells = [{ i: 0, j: 0 }];
  let x = 0, y = 0, leg = 1, dir = 0;
  const dx = [1, 0, -1, 0], dy = [0, 1, 0, -1];
  const maxLeg = 2 * R + 2;
  while (leg <= maxLeg) {
    for (let s = 0; s < 2; s++) {
      for (let k = 0; k < leg; k++) { x += dx[dir]; y += dy[dir]; cells.push({ i: x, j: y }); }
      dir = (dir + 1) % 4;
    }
    leg++;
  }
  return cells.filter((c) => Math.max(Math.abs(c.i), Math.abs(c.j)) <= R);
}

// Spiral cells whose centre falls on the canvas at the current geometry/fixation.
function visibleSpiral() {
  const fit = EM.fieldFitDeg(state.distMm, state.mmPerPx, cssW, cssH);
  const R = Math.min(40, Math.ceil(Math.max(fit.horizDeg, fit.vertDeg)));
  return spiralCells(R).filter((c) => { const p = toPx(c.i, c.j); return p.x >= 0 && p.x <= cssW && p.y >= 0 && p.y <= cssH; });
}

function cellCorners(i, j) {
  return [toPx(i - 0.5, j - 0.5), toPx(i + 0.5, j - 0.5), toPx(i + 0.5, j + 0.5), toPx(i - 0.5, j + 0.5)];
}
function fillCell(ctx, i, j) {
  const c = cellCorners(i, j);
  ctx.beginPath(); c.forEach((p, k) => (k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.closePath(); ctx.fill();
}
function drawCellSubgrid(i, j) {
  drawCtx.strokeStyle = '#000'; drawCtx.lineWidth = 1;
  for (let k = 0; k <= 5; k++) {
    const xv = i - 0.5 + k * 0.2, a = toPx(xv, j - 0.5), b = toPx(xv, j + 0.5);
    drawCtx.beginPath(); drawCtx.moveTo(a.x, a.y); drawCtx.lineTo(b.x, b.y); drawCtx.stroke();
    const yh = j - 0.5 + k * 0.2, c = toPx(i - 0.5, yh), d = toPx(i + 0.5, yh);
    drawCtx.beginPath(); drawCtx.moveTo(c.x, c.y); drawCtx.lineTo(d.x, d.y); drawCtx.stroke();
  }
}
function drawCellText(i, j) {
  const c = cellCorners(i, j);
  const xs = c.map((p) => p.x), ys = c.map((p) => p.y);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  drawCtx.save();
  drawCtx.beginPath(); c.forEach((p, k) => (k ? drawCtx.lineTo(p.x, p.y) : drawCtx.moveTo(p.x, p.y))); drawCtx.closePath(); drawCtx.clip();
  drawCtx.fillStyle = '#000';
  const fpx = Math.max(5, acuityLetterDeg() * pxPerDeg()); // letter size = chosen acuity
  drawCtx.font = `${fpx}px ui-monospace, "Courier New", monospace`; drawCtx.textBaseline = 'top';
  const rnd = lcg(((i * 73856093) ^ (j * 19349663)) >>> 0);
  const chars = 'ABCDEFGHJKLMNPRSTUVWXYZ23456789';
  const n = Math.ceil((x1 - x0) / (fpx * 0.62)) + 1;
  for (let y = y0; y < y1; y += fpx * 1.15) {
    let line = ''; for (let k = 0; k < n; k++) line += chars[Math.floor(rnd() * chars.length)];
    drawCtx.fillText(line, x0, y);
  }
  drawCtx.restore();
}

function renderGuided() {
  drawCtx.clearRect(0, 0, cssW, cssH);
  const active = guided.cells[guided.idx];
  const akey = active.i + ',' + active.j;
  // previously marked cells (not the active one) — light grey, non-interfering
  drawCtx.fillStyle = 'rgba(0,0,0,0.10)';
  for (const key of guided.marked) {
    if (key === akey) continue;
    const [i, j] = key.split(',').map(Number);
    fillCell(drawCtx, i, j);
  }
  // active cell: flicker at 2 Hz per background
  const marked = guided.marked.has(akey);
  if (guided.on) {
    if (guided.mode === 'white') { drawCtx.fillStyle = '#000'; fillCell(drawCtx, active.i, active.j); }
    else if (guided.mode === 'grid') drawCellSubgrid(active.i, active.j);
    else drawCellText(active.i, active.j);
  } else if (marked) { // keep marked active cell faintly visible in the off phase
    drawCtx.fillStyle = 'rgba(0,0,0,0.10)'; fillCell(drawCtx, active.i, active.j);
  }
}

function startGuided() {
  if ($('map').hidden || guided) return;
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  const cells = visibleSpiral();
  if (!cells.length) return;
  const marked = new Set();
  for (const st of state.strokes) {
    if (st.tool === 'cell' && st.mode === state.mode && st.fixationId === state.fixationId) marked.add(st.cellDeg.x + ',' + st.cellDeg.y);
  }
  guided = { mode: state.mode, fixationId: state.fixationId, cells, idx: 0, marked, on: true, timer: null, wasHidden: uiHidden };
  guided.timer = setInterval(() => { guided.on = !guided.on; renderGuided(); }, BLINK_MS);
  setUIHidden(true); // clear the toolbar during the test (peek at the top edge, or finish, to bring it back)
}

function toggleGuidedCell() {
  const c = guided.cells[guided.idx];
  const key = c.i + ',' + c.j;
  if (guided.marked.has(key)) guided.marked.delete(key); else guided.marked.add(key);
  renderGuided(); updateStatus();
}

function finishGuided(commit) {
  if (!guided) return;
  clearInterval(guided.timer);
  if (commit) {
    const mode = guided.mode, fix = guided.fixationId;
    state.strokes = state.strokes.filter((st) => !(st.tool === 'cell' && st.mode === mode && st.fixationId === fix));
    for (const key of guided.marked) {
      const [i, j] = key.split(',').map(Number);
      state.strokes.push({ tool: 'cell', mode, fixationId: fix, type: state.symptom, intensity: state.intensity, cellDeg: { x: i, y: j } });
    }
    scheduleSave();
  }
  const wasHidden = guided.wasHidden;
  guided = null;
  setUIHidden(wasHidden); // restore the toolbar to its pre-test state (also re-renders)
}

// ----------------------------- boot -----------------------------
function boot() {
  I18N.initLang();
  let bgp = null; try { bgp = localStorage.getItem('eyemap:bgLevel'); } catch (_) {}
  if (bgp != null) state.bgLevel = Math.min(255, Math.max(60, +bgp || 255));
  $('brand').textContent = I18N.APP_NAME;
  document.title = I18N.APP_NAME;
  document.documentElement.lang = I18N.lang;
  document.querySelectorAll('.js-lang').forEach((s) => { s.value = I18N.lang; });
  I18N.applyI18n(document);
  initSetup();
  installKeyboard();
  $('discModal').hidden = false; // always show the disclaimer on every load (never remembered)
}

boot();
