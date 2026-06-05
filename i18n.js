'use strict';
/* i18n.js — tiny dependency-free translation layer (English + Polski).
 *
 * Apply to markup with data-i18n / data-i18n-html / data-i18n-ph / data-i18n-title.
 * Use t(key, vars) for dynamic strings. {app} is auto-filled with APP_NAME, so the
 * product name lives in exactly one place. {placeholders} are substituted from vars. */
(function (global) {
  // ---- the single source of truth for the product name ----
  const APP_NAME = 'EyeMap';

  const STRINGS = {
    en: {
      'app.tagline': 'A self-mapping aid to bring to your eye doctor. Subjective notes only — not a diagnostic test.',
      'nav.help': '? Help',
      'lang.label': 'Language',

      'cal.legend': '1 · Calibrate the screen',
      'cal.method': 'Method',
      'cal.card': 'Bank / ID card',
      'cal.ruler': 'Ruler',
      'cal.cardHint': 'Hold a real card (any ISO bank/ID card is 85.6 × 53.98 mm) against the screen and drag the slider until the rectangle matches its size.',
      'cal.cardWidth': 'Card width',
      'cal.rulerHint': 'Hold a ruler against the screen, measure the black bar, then type its real length. Corrects for OS/browser scaling.',
      'cal.barMeasures': 'Bar measures',
      'cal.unitMm': 'mm',
      'cal.apply': 'Apply',
      'cal.result': 'mm / pixel: {mm}  ({ppi} PPI)',
      'cal.note': 'Calibration makes on-screen sizes physically real on any monitor. Re-do it if you change zoom or display scaling.',

      'dist.legend': '2 · Viewing distance',
      'dist.label': 'Distance',
      'dist.p1': '50 cm',
      'dist.p2': '70 cm',
      'dist.p3': '100 cm',
      'dist.info': 'At {cm} cm: 1° ≈ {ppd} px ({mm} mm). This window fits ≈ ±{h}° wide × ±{v}° tall. Fovea ≈ 5° • macula ≈ 18° diameter.',

      'sess.legend': '3 · This session',
      'sess.eye': 'Eye',
      'eye.right': 'Right (OD)',
      'eye.left': 'Left (OS)',
      'sess.date': 'Date',
      'sess.name': 'Name / ID',
      'sess.monitor': 'Monitor',
      'sess.correction': 'Correction worn',
      'sess.lighting': 'Lighting',
      'light.normal': 'normal room',
      'light.dim': 'dim',
      'light.bright': 'bright',
      'light.dark': 'dark',
      'sess.coverHint': 'Cover the other eye (patch or hand). Keep the covered eye open.',

      'act.start': 'Start mapping →',
      'act.load': 'Saved sessions…',
      'act.export': 'Export file',
      'act.import': 'Import file',
      'act.undo': 'Undo',
      'act.clear': 'Clear layer',
      'act.save': 'Save',
      'act.dark': 'Dark rest (B)',
      'act.guided': 'Guided test (G)',
      'act.print': 'Print report',
      'act.setup': 'Setup',
      'act.fullscreen': 'Full screen (F)',
      'act.hideUI': 'Hide bar',
      'act.showUI': 'Show bar',
      'tb.bright': 'Brightness',
      'status.guided': 'Guided test · {mode} · cell {n}/{total} at ({x}, {y})° · this cell: {cur} · {marked} marked.  Space mark+next · → skip · ← back · Enter finish · Esc cancel.',
      'status.acuityHint': '  ·  {ac}: letter ≈ {px} px here · recommended distance ≥ {dmin} cm for accurate size.',
      'guided.marked': 'MARKED',
      'guided.unmarked': 'not marked',
      'report.guidedCell': 'Guided-test cell (marked defect)',
      'report.acuityNote': 'Letter sizes are approximate (limited by viewing distance and screen pixels) — this shows WHERE vision blurs, not a measured visual acuity.',

      'tb.bg': 'Background',
      'mode.white': 'White (flashes / dark rings)',
      'mode.grid': '1° grid (distortion)',
      'mode.text': 'Dense text (blur / blind)',
      'modeShort.white': 'white', 'modeShort.grid': 'grid', 'modeShort.text': 'text',
      'confirm.clear': 'Clear all marks on this background + fixation layer?',
      'tb.tool': 'Tool',
      'tool.brush': 'Brush',
      'tool.region': 'Dark ring / region (freehand)',
      'tool.erase': 'Erase',
      'tool.note': 'Text pin',
      'tb.symptom': 'Symptom',
      'tb.intensity': 'Intensity',
      'tb.brush': 'Brush',
      'tb.acuity': 'Text acuity',
      'tb.fixate': 'Fixate',
      'tg.rings': 'rings',
      'tg.clock': 'clock',
      'tg.macula': 'fovea/macula',
      'tg.blind': 'blind spot',

      'sym.flash': 'Flash / photopsia',
      'sym.shimmer': 'Shimmer / flicker',
      'sym.darkring': 'Dark ring / shadow',
      'sym.absolute': 'Blind spot (absolute)',
      'sym.morph': 'Distortion / wavy',
      'sym.blur': 'Blur / can’t focus',
      'sym.colorloss': 'Colour washed out',

      'fix.center': 'Center', 'fix.N': 'Up', 'fix.S': 'Down', 'fix.E': 'Right', 'fix.W': 'Left',
      'fix.NE': 'Up-right', 'fix.NW': 'Up-left', 'fix.SE': 'Down-right', 'fix.SW': 'Down-left',

      'legend.opacity': 'opacity = intensity / severity',
      'status.line': 'Showing {mode} · fixation “{fix}” — {n} mark(s) on this layer. {total} total. Distance {cm} cm, 1°≈{ppd}px. Switch fixation/background to map other layers; the printed report merges them all.',
      'status.saved': 'Saved ✓ in this browser ({id})',
      'status.exported': 'Exported file ✓',
      'status.imported': 'Imported ✓',
      'status.saveErr': 'Save error: {msg}',

      'note.prompt': 'Note text for this pin:',
      'btn.add': 'Add', 'btn.cancel': 'Cancel', 'btn.close': 'Close', 'btn.delete': 'Delete', 'btn.load': 'Load',

      'dark.hint': 'dark rest · auto-resume in {s}s — move mouse, click, or press B to resume now',

      'disc.title': 'Please read first',
      'disc.body':
        '<p><b>{app}</b> records your own subjective visual experience to help you talk to an eye-care professional.</p>' +
        '<ul><li>It is <b>not a medical device</b> and does <b>not diagnose</b> anything.</li>' +
        '<li>Results depend on calibration, fixation and your perception — they may be inaccurate.</li>' +
        '<li>It does <b>not replace</b> an eye exam, perimetry, OCT, ERG, or professional advice.</li>' +
        '<li>Always consult a qualified ophthalmologist about your vision.</li>' +
        '<li><b>Nothing is collected.</b> The app and its author do <b>not</b> gather, transmit or store any of your information — no analytics, accounts or uploads; everything stays in your browser. <i>(A static host may keep ordinary access logs like any website, but the app sends it no data about you.)</i></li>' +
        '<li>The <b>text size / acuity</b> tool is <b>not a validated sharpness (visual-acuity) test</b>: viewing distance and screen pixelation make letter sizes only approximate — use it to find <i>where</i> vision blurs, not to measure acuity.</li>' +
        '<li>Provided “as is”, with no warranty of any kind. Your data stays in your browser.</li></ul>' +
        '<p>By continuing you confirm you understand this. <b>In case of any problems or doubts about your vision, contact an eye specialist (ophthalmologist).</b></p>',
      'disc.accept': 'I understand',
      'disc.reopen': 'Disclaimer',

      'instr.title': 'How to use it',
      'instr.body':
        '<p><b>Goal:</b> map how you see, one eye at a time, in degrees from a fixation point, to print for your eye doctor.</p>' +
        '<ol>' +
        '<li><b>Calibrate</b> the screen with a card or ruler so on-screen sizes are physically real.</li>' +
        '<li>Set your <b>viewing distance</b> and pick the <b>eye</b> — cover the other eye.</li>' +
        '<li>Keep your gaze on the red <b>+</b>. Report what you see <i>around</i> it, without looking directly at it.</li>' +
        '<li>The grey dot ~15° to the side should <b>disappear</b> when fixation and distance are right (your natural blind spot) — a built-in check.</li>' +
        '<li>Work through the three <b>backgrounds</b>: white (flashes / dark rings), 1° grid (distortion), dense text (blur / blind). Pick a <b>symptom</b> colour, set <b>intensity</b> (severity) and paint. Use <b>Dark ring / region</b> to trace irregular shapes and <b>Text pin</b> for notes.</li>' +
        '<li><b>Guided test</b> (button or <b>G</b>) — when free-painting while fixating is hard: step through 1° cells one at a time. Each flickers at 2 Hz to reveal defects while you keep your gaze on the <b>+</b>. <b>Space</b> marks the current cell and jumps to the next (marks shown light grey), <b>→</b> skips a cell you see fine, <b>←</b> goes back, <b>Enter</b> finishes (marked cells become dark grey), <b>Esc</b> cancels.</li>' +
        '<li>Press <b>B</b> for a black <b>dark rest</b> between observations to clear after-images (auto-resumes after 30 s).</li>' +
        '<li>Use the <b>Fixate</b> targets to map further into the periphery than one fixation reaches.</li>' +
        '<li><b>Save</b> (kept in this browser) or <b>Export</b> a file; then <b>Print report</b> for each eye.</li>' +
        '</ol><p><i>Subjective aid only — not a diagnosis.</i></p>' +
        '<p><a href="MANUAL.en.html" target="_blank" rel="noopener">📖 Open the full manual ↗</a></p>',

      'sessions.none': 'No saved sessions in this browser yet.',
      'sessions.confirmDel': 'Delete this saved session?',

      'report.docTitle': '{app} report — {eye} — {date}',
      'report.h2': 'Visual field self-map — {eye}',
      'report.eyeR': 'RIGHT eye (OD)',
      'report.eyeL': 'LEFT eye (OS)',
      'report.mDate': 'Date', 'report.mName': 'Name/ID', 'report.mDistance': 'Distance',
      'report.mCorrection': 'Correction', 'report.mLighting': 'Lighting', 'report.mMonitor': 'Monitor',
      'report.calib': 'Calibrated {mm} mm/px ({method}), 1° ≈ {ppd} px. Monocular, central fixation maintained.',
      'report.legendOpacity': 'opacity = intensity / severity',
      'report.modeWhite': '1 · Flashes / dark rings (white field)',
      'report.modeGrid': '2 · Distortion (1° grid)',
      'report.modeText': '3 · Blur / blind areas (dense text)',
      'report.emptyTitle': 'Empty grid',
      'report.superior': 'Superior', 'report.inferior': 'Inferior',
      'report.temporal': 'Temporal', 'report.nasal': 'Nasal',
      'report.patR': '(patient’s R)', 'report.patL': '(patient’s L)',
      'report.blind': 'blind spot',
      'report.notes': 'Pinned notes',
      'report.disclaimer': 'Subjective patient self-report produced at home as a discussion aid — not a perimetry, OCT, or ERG result and not a diagnostic test. Locations are degrees of visual angle from fixation (flat tangent-screen estimate; on curved screens, horizontal angles beyond ~25° are approximate). Generated with {app}.',
      'report.print': 'Print / Save PDF',
      'report.confirmEmpty': 'No marks yet — print an empty grid anyway?',
      'report.popup': 'Pop-up blocked — allow pop-ups for this site, then click “Print report” again.',
      'report.method.card': 'card', 'report.method.ruler': 'ruler',

      'common.eccClock': '{deg}° @ {clock} o’clock',
    },

    pl: {
      'app.tagline': 'Pomoc do samodzielnego mapowania wzroku — na wizytę u okulisty. Tylko subiektywne notatki, nie badanie diagnostyczne.',
      'nav.help': '? Pomoc',
      'lang.label': 'Język',

      'cal.legend': '1 · Skalibruj ekran',
      'cal.method': 'Metoda',
      'cal.card': 'Karta (płatnicza / dowód)',
      'cal.ruler': 'Linijka',
      'cal.cardHint': 'Przyłóż prawdziwą kartę do ekranu (każda karta ISO ma 85,6 × 53,98 mm) i przesuwaj suwak, aż prostokąt dopasuje się do jej rozmiaru.',
      'cal.cardWidth': 'Szerokość karty',
      'cal.rulerHint': 'Przyłóż linijkę do ekranu, zmierz czarny pasek i wpisz jego rzeczywistą długość. Koryguje skalowanie systemu/przeglądarki.',
      'cal.barMeasures': 'Pasek ma',
      'cal.unitMm': 'mm',
      'cal.apply': 'Zastosuj',
      'cal.result': 'mm / piksel: {mm}  ({ppi} PPI)',
      'cal.note': 'Kalibracja sprawia, że rozmiary na ekranie są fizycznie prawdziwe na każdym monitorze. Powtórz ją po zmianie powiększenia lub skalowania ekranu.',

      'dist.legend': '2 · Odległość patrzenia',
      'dist.label': 'Odległość',
      'dist.p1': '50 cm',
      'dist.p2': '70 cm',
      'dist.p3': '100 cm',
      'dist.info': 'Przy {cm} cm: 1° ≈ {ppd} px ({mm} mm). To okno mieści ≈ ±{h}° w poziomie × ±{v}° w pionie. Dołek ≈ 5° • plamka ≈ 18° średnicy.',

      'sess.legend': '3 · Ta sesja',
      'sess.eye': 'Oko',
      'eye.right': 'Prawe (OD)',
      'eye.left': 'Lewe (OS)',
      'sess.date': 'Data',
      'sess.name': 'Imię / ID',
      'sess.monitor': 'Monitor',
      'sess.correction': 'Stosowana korekcja',
      'sess.lighting': 'Oświetlenie',
      'light.normal': 'normalne',
      'light.dim': 'przyćmione',
      'light.bright': 'jasne',
      'light.dark': 'ciemno',
      'sess.coverHint': 'Zasłoń drugie oko (opaską lub dłonią). Zasłonięte oko trzymaj otwarte.',

      'act.start': 'Rozpocznij mapowanie →',
      'act.load': 'Zapisane sesje…',
      'act.export': 'Eksportuj plik',
      'act.import': 'Importuj plik',
      'act.undo': 'Cofnij',
      'act.clear': 'Wyczyść warstwę',
      'act.save': 'Zapisz',
      'act.dark': 'Odpoczynek (B)',
      'act.guided': 'Test prowadzony (G)',
      'act.print': 'Drukuj raport',
      'act.setup': 'Ustawienia',
      'act.fullscreen': 'Pełny ekran (F)',
      'act.hideUI': 'Ukryj pasek',
      'act.showUI': 'Pokaż pasek',
      'tb.bright': 'Jasność',
      'status.guided': 'Test prowadzony · {mode} · pole {n}/{total} w ({x}, {y})° · to pole: {cur} · zaznaczone: {marked}.  Spacja zaznacz+dalej · → pomiń · ← wstecz · Enter zakończ · Esc anuluj.',
      'status.acuityHint': '  ·  {ac}: litera ≈ {px} px tutaj · zalecana odległość ≥ {dmin} cm dla właściwego rozmiaru.',
      'guided.marked': 'ZAZNACZONE',
      'guided.unmarked': 'niezaznaczone',
      'report.guidedCell': 'Pole testu prowadzonego (zaznaczony ubytek)',
      'report.acuityNote': 'Rozmiary liter są przybliżone (ograniczone odległością i pikselami ekranu) — pokazują, GDZIE obraz się rozmywa, a nie zmierzoną ostrość wzroku.',

      'tb.bg': 'Tło',
      'mode.white': 'Białe (błyski / ciemne pierścienie)',
      'mode.grid': 'Siatka 1° (zniekształcenia)',
      'mode.text': 'Gęsty tekst (rozmycie / ubytki)',
      'modeShort.white': 'białe', 'modeShort.grid': 'siatka', 'modeShort.text': 'tekst',
      'confirm.clear': 'Wyczyścić wszystkie zaznaczenia na tej warstwie (tło + fiksacja)?',
      'tb.tool': 'Narzędzie',
      'tool.brush': 'Pędzel',
      'tool.region': 'Ciemny pierścień / obszar (odręcznie)',
      'tool.erase': 'Gumka',
      'tool.note': 'Notatka',
      'tb.symptom': 'Objaw',
      'tb.intensity': 'Intensywność',
      'tb.brush': 'Pędzel',
      'tb.acuity': 'Ostrość tekstu',
      'tb.fixate': 'Patrz na',
      'tg.rings': 'okręgi',
      'tg.clock': 'zegar',
      'tg.macula': 'dołek/plamka',
      'tg.blind': 'plamka ślepa',

      'sym.flash': 'Błysk / fotopsja',
      'sym.shimmer': 'Migotanie',
      'sym.darkring': 'Ciemny pierścień / cień',
      'sym.absolute': 'Ubytek bezwzględny (mroczek)',
      'sym.morph': 'Zniekształcenie / falowanie',
      'sym.blur': 'Rozmycie / brak ostrości',
      'sym.colorloss': 'Wyblakłe barwy',

      'fix.center': 'Środek', 'fix.N': 'Góra', 'fix.S': 'Dół', 'fix.E': 'Prawo', 'fix.W': 'Lewo',
      'fix.NE': 'Prawy górny', 'fix.NW': 'Lewy górny', 'fix.SE': 'Prawy dolny', 'fix.SW': 'Lewy dolny',

      'legend.opacity': 'przezroczystość = intensywność / nasilenie',
      'status.line': 'Pokazane {mode} · fiksacja „{fix}” — {n} zaznacz. na tej warstwie. Razem {total}. Odległość {cm} cm, 1°≈{ppd}px. Zmień fiksację/tło, aby mapować inne warstwy; raport łączy je wszystkie.',
      'status.saved': 'Zapisano ✓ w tej przeglądarce ({id})',
      'status.exported': 'Wyeksportowano plik ✓',
      'status.imported': 'Zaimportowano ✓',
      'status.saveErr': 'Błąd zapisu: {msg}',

      'note.prompt': 'Treść notatki:',
      'btn.add': 'Dodaj', 'btn.cancel': 'Anuluj', 'btn.close': 'Zamknij', 'btn.delete': 'Usuń', 'btn.load': 'Wczytaj',

      'dark.hint': 'odpoczynek w ciemności · powrót za {s}s — rusz myszą, kliknij lub naciśnij B, aby wrócić',

      'disc.title': 'Przeczytaj najpierw',
      'disc.body':
        '<p><b>{app}</b> zapisuje Twoje subiektywne wrażenia wzrokowe, aby ułatwić rozmowę z lekarzem okulistą.</p>' +
        '<ul><li>To <b>nie jest wyrób medyczny</b> i <b>nie diagnozuje</b> żadnej choroby.</li>' +
        '<li>Wyniki zależą od kalibracji, fiksacji i Twojego postrzegania — mogą być niedokładne.</li>' +
        '<li><b>Nie zastępuje</b> badania okulistycznego, perymetrii, OCT, ERG ani porady specjalisty.</li>' +
        '<li>Zawsze skonsultuj swój wzrok z wykwalifikowanym okulistą.</li>' +
        '<li><b>Niczego nie zbieramy.</b> Aplikacja i jej autor <b>nie</b> gromadzą, nie przesyłają ani nie przechowują żadnych Twoich informacji — brak analityki, kont i przesyłania danych; wszystko pozostaje w Twojej przeglądarce. <i>(Statyczny host może prowadzić zwykłe dzienniki dostępu, jak każda strona, ale aplikacja nie wysyła mu żadnych danych o Tobie.)</i></li>' +
        '<li>Narzędzie <b>rozmiaru tekstu / ostrości</b> <b>nie jest walidowanym badaniem ostrości wzroku</b>: odległość i pikselizacja ekranu sprawiają, że rozmiary liter są tylko przybliżone — służy do wskazania, <i>gdzie</i> obraz się rozmywa, a nie do pomiaru ostrości.</li>' +
        '<li>Udostępniane „tak jak jest”, bez jakiejkolwiek gwarancji. Twoje dane pozostają w przeglądarce.</li></ul>' +
        '<p>Kontynuując, potwierdzasz, że rozumiesz powyższe. <b>W razie jakichkolwiek problemów lub wątpliwości dotyczących wzroku skontaktuj się ze specjalistą (okulistą).</b></p>',
      'disc.accept': 'Rozumiem',
      'disc.reopen': 'Zastrzeżenie',

      'instr.title': 'Jak używać',
      'instr.body':
        '<p><b>Cel:</b> zmapować, jak widzisz, każde oko osobno, w stopniach od punktu fiksacji, aby wydrukować dla okulisty.</p>' +
        '<ol>' +
        '<li><b>Skalibruj</b> ekran kartą lub linijką, aby rozmiary na ekranie były fizycznie prawdziwe.</li>' +
        '<li>Ustaw <b>odległość patrzenia</b> i wybierz <b>oko</b> — zasłoń drugie oko.</li>' +
        '<li>Patrz cały czas na czerwony <b>+</b>. Opisuj, co widzisz <i>wokół</i> niego, nie patrząc na to wprost.</li>' +
        '<li>Szara kropka ~15° z boku powinna <b>zniknąć</b>, gdy fiksacja i odległość są prawidłowe (Twoja naturalna plamka ślepa) — wbudowany test.</li>' +
        '<li>Przejdź przez trzy <b>tła</b>: białe (błyski / ciemne pierścienie), siatka 1° (zniekształcenia), gęsty tekst (rozmycie / ubytki). Wybierz kolor <b>objawu</b>, ustaw <b>intensywność</b> (nasilenie) i maluj. Użyj <b>Ciemny pierścień / obszar</b> do nieregularnych kształtów i <b>Notatki</b> do uwag.</li>' +
        '<li><b>Test prowadzony</b> (przycisk lub <b>G</b>) — gdy malowanie przy fiksacji jest trudne: przechodzisz po polach 1° po kolei. Każde miga z częstością 2 Hz, by ujawnić ubytki, gdy patrzysz na <b>+</b>. <b>Spacja</b> zaznacza bieżące pole i przechodzi do następnego (zaznaczenia jasnoszare), <b>→</b> pomija pole, które widzisz dobrze, <b>←</b> cofa, <b>Enter</b> kończy (zaznaczone pola staną się ciemnoszare), <b>Esc</b> anuluje.</li>' +
        '<li>Naciśnij <b>B</b>, aby zrobić czarny <b>odpoczynek</b> między obserwacjami i usunąć powidoki (powrót po 30 s).</li>' +
        '<li>Użyj celów <b>Patrz na</b>, aby zmapować dalej w peryferia, niż sięga jedna fiksacja.</li>' +
        '<li><b>Zapisz</b> (w tej przeglądarce) lub <b>Eksportuj</b> plik; potem <b>Drukuj raport</b> dla każdego oka.</li>' +
        '</ol><p><i>Wyłącznie pomoc subiektywna — nie diagnoza.</i></p>' +
        '<p><a href="MANUAL.pl.html" target="_blank" rel="noopener">📖 Otwórz pełną instrukcję ↗</a></p>',

      'sessions.none': 'Brak zapisanych sesji w tej przeglądarce.',
      'sessions.confirmDel': 'Usunąć tę zapisaną sesję?',

      'report.docTitle': 'Raport {app} — {eye} — {date}',
      'report.h2': 'Własna mapa pola widzenia — {eye}',
      'report.eyeR': 'Oko PRAWE (OD)',
      'report.eyeL': 'Oko LEWE (OS)',
      'report.mDate': 'Data', 'report.mName': 'Imię/ID', 'report.mDistance': 'Odległość',
      'report.mCorrection': 'Korekcja', 'report.mLighting': 'Oświetlenie', 'report.mMonitor': 'Monitor',
      'report.calib': 'Kalibracja {mm} mm/px ({method}), 1° ≈ {ppd} px. Jednoocznie, z utrzymaną fiksacją centralną.',
      'report.legendOpacity': 'przezroczystość = intensywność / nasilenie',
      'report.modeWhite': '1 · Błyski / ciemne pierścienie (białe tło)',
      'report.modeGrid': '2 · Zniekształcenia (siatka 1°)',
      'report.modeText': '3 · Rozmycie / ubytki (gęsty tekst)',
      'report.emptyTitle': 'Pusta siatka',
      'report.superior': 'Górne', 'report.inferior': 'Dolne',
      'report.temporal': 'Skroniowe', 'report.nasal': 'Nosowe',
      'report.patR': '(prawe pacjenta)', 'report.patL': '(lewe pacjenta)',
      'report.blind': 'plamka ślepa',
      'report.notes': 'Notatki',
      'report.disclaimer': 'Subiektywny opis własny pacjenta sporządzony w domu jako pomoc do rozmowy — to nie jest wynik perymetrii, OCT ani ERG i nie jest badaniem diagnostycznym. Lokalizacje to stopnie kąta widzenia od fiksacji (model płaskiego ekranu stycznego; na ekranach zakrzywionych kąty poziome powyżej ~25° są przybliżone). Wygenerowano w {app}.',
      'report.print': 'Drukuj / Zapisz PDF',
      'report.confirmEmpty': 'Brak zaznaczeń — wydrukować pustą siatkę mimo to?',
      'report.popup': 'Wyskakujące okno zablokowane — zezwól na nie dla tej strony i kliknij „Drukuj raport” ponownie.',
      'report.method.card': 'karta', 'report.method.ruler': 'linijka',

      'common.eccClock': '{deg}° godz. {clock}',
    },
  };

  let LANG = 'en';

  function t(key, vars) {
    const lang = STRINGS[LANG] ? LANG : 'en';
    let s = (STRINGS[lang] && STRINGS[lang][key]);
    if (s == null) s = STRINGS.en[key];
    if (s == null) return key;
    const v = Object.assign({ app: APP_NAME }, vars || {});
    return s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));
  }

  function setLang(l) {
    LANG = STRINGS[l] ? l : 'en';
    try { localStorage.setItem('eyemap:lang', LANG); } catch (_) {}
    return LANG;
  }

  function initLang() {
    let saved = null;
    try { saved = localStorage.getItem('eyemap:lang'); } catch (_) {}
    if (saved && STRINGS[saved]) LANG = saved;
    else {
      const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
      LANG = STRINGS[nav] ? nav : 'en';
    }
    return LANG;
  }

  function applyI18n(root) {
    root = root || document;
    root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    root.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.setAttribute('placeholder', t(el.dataset.i18nPh)); });
    root.querySelectorAll('[data-i18n-title]').forEach((el) => { el.setAttribute('title', t(el.dataset.i18nTitle)); });
  }

  global.t = t;
  global.I18N = {
    APP_NAME, t, setLang, initLang, applyI18n,
    get lang() { return LANG; },
    langs: Object.keys(STRINGS),
  };
})(window);
