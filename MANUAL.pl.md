# EyeMap — Instrukcja obsługi (Polski)

*Pomoc do samodzielnego mapowania pola widzenia. Najpierw przeczytaj [zastrzeżenie](#sec0).*

> 🇬🇧 English version: [MANUAL.en.md](MANUAL.en.md)

---

## Spis treści
- [0. Przeczytaj najpierw (zastrzeżenie)](#sec0)
- [1. Czym EyeMap jest — a czym nie jest](#sec1)
- [2. Szybki start](#sec2)
- [3. Ekran ustawień](#sec3)
- [4. Ekran mapowania](#sec4)
- [5. Układ współrzędnych (jak opisywane są lokalizacje)](#sec5)
- [6. Trzy testy tła — co każdy sprawdza, a czego NIE](#sec6)
- [7. Test prowadzony (migotanie)](#sec7)
- [8. Odpoczynek w ciemności](#sec8)
- [9. Odczyt i interpretacja mapy](#sec9)
- [10. Drukowanie i pokazanie lekarzowi](#sec10)
- [11. Zapis, eksport, prywatność](#sec11)
- [12. Dokładność i ograniczenia](#sec12)
- [13. Skróty klawiszowe](#sec13)
- [14. Rozwiązywanie problemów](#sec14)
- [15. Słowniczek](#sec15)

---

## 0. Przeczytaj najpierw (zastrzeżenie) <a id="sec0"></a>

**EyeMap nie jest wyrobem medycznym i niczego nie diagnozuje.** Zapisuje *Twoje subiektywne wrażenia* dotyczące tego, jak widzisz, aby ułatwić ich opisanie lekarzowi okuliście.

- Wyniki zależą od kalibracji, fiksacji, uwagi i postrzegania — mogą być niedokładne lub niepełne.
- **Nie zastępuje** badania okulistycznego, perymetrii, OCT, ERG, obrazowania dna oka ani porady specjalisty.
- Funkcja rozmiaru tekstu / ostrości **nie jest walidowanym badaniem ostrości wzroku** (zob. [§6.3](#sec63)).
- Zawsze konsultuj swój wzrok z wykwalifikowanym okulistą. Jeśli zauważysz **nagłe** nowe błyski, „kurtynę”/cień, szybko powiększający się ubytek lub nagłą utratę widzenia — **niezwłocznie zgłoś się po pomoc medyczną**: mogą to być objawy odwarstwienia siatkówki lub innego stanu nagłego.
- Oprogramowanie udostępniane „tak jak jest”, bez gwarancji.
- **Żadne dane nie są zbierane.** Aplikacja, jej autor ani serwer **nie** gromadzą, nie przesyłają ani nie przechowują żadnych informacji o Tobie — brak analityki, śledzenia, plików cookie i kont. Nic, co wpiszesz lub narysujesz, nie opuszcza Twojego urządzenia (zob. [§11](#sec11)).

> **W razie jakichkolwiek problemów lub wątpliwości dotyczących wzroku skontaktuj się ze specjalistą (okulistą).**

Zastrzeżenie pojawia się przy każdym uruchomieniu i za każdym razem trzeba je potwierdzić.

---

## 1. Czym EyeMap jest — a czym nie jest <a id="sec1"></a>

EyeMap pozwala **zmapować, gdzie w polu widzenia każdego oka widzisz nieprawidłowo** — błyski, zniekształcenia, ciemne pierścienie, obszary rozmyte lub niewidoczne — przy wzroku utrzymanym na centralnym krzyżyku. Wszystko zapisywane jest w **stopniach kąta widzenia od punktu fiksacji**, czyli w jednostce używanej przez lekarzy, dzięki czemu wydruk jest dla okulisty zrozumiały i powtarzalny w czasie.

**Nadaje się do:** przygotowania na wizytę; śledzenia, jak zmienia się odczuwany ubytek; przekazania *gdzie* i *jakiego rodzaju* zaburzenie widzenia odczuwasz.

**Nie jest:** perymetrem, „urzędowym” zamiennikiem testu Amslera, miernikiem ostrości, diagnozą ani badaniem przesiewowym, które może potwierdzić, że oczy są zdrowe. Prawidłowo wyglądająca mapa EyeMap **nie** oznacza, że z oczami wszystko w porządku.

---

## 2. Szybki start <a id="sec2"></a>

1. **Skalibruj** ekran (zmierz pasek na ekranie linijką — lub przełącz na metodę karty płatniczej/dowodu).
2. Wpisz **odległość patrzenia**, wybierz **oko** i **zasłoń drugie oko**.
3. Naciśnij **Rozpocznij mapowanie**.
4. Patrz cały czas na czerwony **+**. Sprawdź, czy szara kropka plamki ślepej znika.
5. Wybierz **tło**, kolor **objawu** i **intensywność** i maluj tam, gdzie widzisz nieprawidłowo — lub użyj **Testu prowadzonego** (klawisz **G**), aby przejść pole „pole po polu”.
6. **Zapisz** lub **Eksportuj**, a następnie **Drukuj raport**. Powtórz dla drugiego oka.

W każdej chwili naciśnij **? Pomoc**, aby zobaczyć skróconą wersję tych kroków.

---

## 3. Ekran ustawień <a id="sec3"></a>

### 3.1 Język
Selektor w prawym górnym rogu — **English / Polski**. Pojawia się też w oknie zastrzeżenia, więc możesz zmienić język przed przeczytaniem czegokolwiek. Wybór jest zapamiętywany.

### 3.2 Kalibracja (Krok 1) — *zrób to najpierw, to podstawa wszystkiego* <a id="sec32"></a>
EyeMap musi wiedzieć, ile milimetrów ma jeden piksel ekranu — inaczej każdy kąt i rozmiar litery będzie błędny. Wybierz **Metodę** (domyślnie Linijka):

- **Linijka (domyślnie):** przyłóż linijkę do ekranu, odczytaj długość czarnego paska, wpisz tę wartość w milimetrach i naciśnij **Zastosuj**.
- **Karta płatnicza / dowód:** każda karta ISO ID-1 (karta bankowa, większość dowodów, prawo jazdy) ma dokładnie **85,6 × 53,98 mm**. Przyłóż prawdziwą kartę płasko do ekranu i przesuwaj suwak **Szerokość karty**, aż prostokąt na ekranie dokładnie pokryje się z szerokością karty.

Odczyt pokazuje wynikowe **mm / piksel** oraz **PPI**. Skalibruj ponownie po zmianie powiększenia przeglądarki lub skalowania ekranu w systemie. *Kalibracja koryguje je automatycznie, dopóki potem ich nie zmienisz.*

### 3.3 Odległość patrzenia (Krok 2)
Wpisz odległość oko–ekran w milimetrach lub użyj presetów **50 / 70 / 100 cm**. Podpowiedź pokazuje, ile pikseli odpowiada 1° na tej odległości, ile pola mieści się na ekranie, i przypomina, że dołek ma ≈5°, a plamka ≈18° średnicy.

**Bliżej** = pole centralne jest powiększone i łatwiejsze do precyzyjnego zaznaczania, ale mieści się mniej peryferii. **Dalej** = mieści się więcej pola, a małe litery renderują się dokładniej (zob. [§6.3](#sec63)).

### 3.4 Ta sesja (Krok 3)
- **Oko** — Prawe (OD) lub Lewe (OS). **Mapuj jedno oko naraz i zasłoń drugie** (opaska lub dłoń, oko pod spodem otwarte).
- **Data**, **Imię / ID** — do nagłówka raportu.
- **Monitor** — opcjonalny tekst (np. „Dell U2720Q”) do Twoich notatek.
- **Stosowana korekcja** — okulary, soczewki, brak. Mapa ma sens tylko razem z tą informacją.
- **Oświetlenie** — jasność pomieszczenia; wpływa na postrzeganie, więc je zapisz.

### 3.5 Start / Zapisane sesje / Import
- **Rozpocznij mapowanie** otwiera ekran mapowania.
- **Zapisane sesje…** wymienia mapy zapisane w tej przeglądarce — **Wczytaj** lub **Usuń** każdą.
- **Importuj plik** wczytuje mapę `.json` wyeksportowaną wcześniej (np. z innego urządzenia).

---

## 4. Ekran mapowania <a id="sec4"></a>

Czerwony **+** znajduje się w punkcie fiksacji. **Patrz na niego przez cały czas** i opisuj to, co zauważasz *wokół* niego, nie patrząc wprost na te miejsca — spojrzenie przesuwa obraz poza badany obszar.

### 4.1 Tło (rodzaj testu)
Trzy tła, opisane szczegółowo w [§6](#sec6):
- **Białe** — błyski i ciemne pierścienie/cienie.
- **Siatka 1°** — zniekształcenia (idea testu Amslera).
- **Gęsty tekst** — rozmycie i obszary nieczytelne (ubytki), w rozmiarze odpowiadającym poziomowi ostrości.

### 4.2 Narzędzie
- **Pędzel** — maluj swobodnie punkt/obszar.
- **Ciemny pierścień / obszar (odręcznie)** — obrysuj nieregularny kształt; sam się zamyka i wypełnia. Najlepsze do obszarów pierścieniowatych lub o dziwnym kształcie.
- **Gumka** — usuwa zaznaczenia, po których przeciągniesz (na bieżącej warstwie tła + fiksacji).
- **Notatka** — wstaw numerowaną pinezkę i wpisz uwagę; pinezki i ich treści są wymienione w raporcie.

### 4.3 Objaw (kod kolorów) <a id="sec43"></a>
Każdy objaw to kolor, dzięki czemu mapa jest czytelna od razu:

| Kolor | Objaw | Typowe znaczenie |
|---|---|---|
| Żółty | Błysk / fotopsja | Świetlne zjawy, iskry, migotanie światła |
| Pomarańczowy | Migotanie | Drżący/scyntylujący obszar |
| Szary | Ciemny pierścień / cień | Przyciemniony lub zacieniony obszar (mroczek względny) |
| Czarny | Ubytek bezwzględny (mroczek) | W tym miejscu nie widać nic (mroczek bezwzględny) |
| Fioletowy | Zniekształcenie / falowanie | Proste linie wygięte/faliste (metamorfopsja) |
| Niebieski | Rozmycie / brak ostrości | Obszar nieostry / nierozdzielczy |
| Zielony | Wyblakłe barwy | Obniżone/zmienione kolory |

Kliknij kolor na pasku legendy, aby **pokazać/ukryć** dany objaw na ekranie (to filtr widoku, niczego nie usuwa).

### 4.4 Intensywność, Rozmiar pędzla
- **Intensywność** = jak silny/nasilony jest objaw, rysowana jako przezroczystość (słabo = łagodny, mocno = nasilony).
- **Pędzel** = średnica pędzla w pikselach.

### 4.5 Ostrość tekstu (tylko w trybie *Gęsty tekst*) <a id="sec45"></a>
Ustawia rozmiar liter na standardową linię ostrości — **20/20 (6/6, logMAR 0,0) … 20/400 (6/120, logMAR 1,3)**. Litery są skalowane przez *kąt widzenia* (litera 20/20 ma 5 minut kątowych), więc rozmiar jest fizycznie poprawny dla Twojej skalibrowanej odległości. Pasek statusu pokazuje wyrenderowany rozmiar litery oraz **zalecaną minimalną odległość**, aby litery nie były zbyt „grube” na ekranie. Zobacz ważne zastrzeżenie w [§6.3](#sec63).

### 4.6 Jasność
Przyciemnia białe tło (aż do delikatnej szarości), jeśli czysta biel jest niewygodna lub powoduje olśnienie/powidoki. Tylko na ekranie — wydrukowany raport pozostaje biały. Ustawienie jest zapamiętywane.

### 4.7 Patrz na (cele fiksacji)
Zwykle patrzysz na środek. Aby zmapować **dalej w peryferia**, niż obejmuje jedna pozycja, zmień cel **Patrz na** (Góra, Dół, Lewo, Prawo, rogi). Wtedy fiksujesz krzyżyk w nowym położeniu; zaznaczenia nadal są zapisywane jako prawdziwe stopnie od tej fiksacji, a raport łączy wszystkie fiksacje w jedną mapę pola.

### 4.8 Przełączniki nakładek
- **okręgi** — delikatne koła co 5° mimośrodu, z etykietami.
- **zegar** — 12 szprych (kierunki godzin) do opisu położenia.
- **dołek/plamka** — przerywane okręgi odniesienia (dołek ≈5°, plamka ≈18° średnicy).
- **plamka ślepa** — szara kropka kontrolna + spodziewany zarys tarczy nerwu wzrokowego (zob. [§5](#sec5)).

To wyłącznie prowadnice wizualne; nie są drukowane jako wyniki.

### 4.9 Działania
**Cofnij** (Ctrl/Cmd-Z), **Wyczyść warstwę** (czyści bieżącą warstwę tła + fiksacji), **Zapisz** (w tej przeglądarce), **Eksportuj plik** (pobierz `.json`), **Test prowadzony** (G), **Odpoczynek** (B), **Drukuj raport**, **Pełny ekran** (F), **Ukryj pasek** (zwiń pasek narzędzi — najedź kursorem na górną krawędź, aby go podejrzeć), **Pomoc**, **Ustawienia** (powrót do ekranu ustawień).

---

## 5. Układ współrzędnych <a id="sec5"></a>

Wszystko mierzone jest **od krzyżyka fiksacji**, w **stopniach kąta widzenia**:

- **Mimośród (ekscentryczność)** — odległość od środka w stopniach (okręgi: 5°, 10°, 15°…). **Dołek** (ostre widzenie centralne) to centralne ≈5°; **plamka** ma ≈18° średnicy.
- **Pozycja zegarowa** — kierunek jak na tarczy zegara (12 = góra, 3 = prawo, 6 = dół, 9 = lewo). Np. „ciemny pierścień na 6–8°, godzina 7”.
- **Nosowy / Skroniowy / Górny / Dolny** — na wydruku oś pozioma jest opisana w stronę nosa (nosowy) i w stronę ucha (skroniowy) **dla danego oka**, a oś pionowa Górny/Dolny. Opisują **pole widzenia** tak, jak je odczuwasz.
- **Plamka ślepa** — każdy ma naturalną plamkę ślepą ≈15° po stronie **skroniowej** (w stronę ucha), nieco poniżej środka, gdzie nerw wzrokowy opuszcza oko. EyeMap pokazuje tam szarą kropkę: gdy fiksacja, odległość i oko są prawidłowe, **kropka znika** w Twojej plamce ślepej. To wbudowana kontrola poprawności testu — i pokazuje, jak „czuje się” prawdziwa plamka ślepa (mózg „dopełnia” lukę).

---

## 6. Trzy testy tła <a id="sec6"></a>

Każde tło bada inny aspekt widzenia. Używaj kolorów objawów i narzędzi, które pasują. **Mapuj każde oko osobno.**

### 6.1 Białe pole — błyski i ciemne pierścienie <a id="sec61"></a>
**Co robisz:** na jednolitym (opcjonalnie przyciemnionym) polu zaznacz wszystko, co nie jest jednorodne: błyski/iskry światła, migotanie oraz ciemne pierścienie, cienie lub „dziury”.

**Co sprawdza:**
- **Fotopsje** (żółty/pomarańczowy) — postrzegane światło bez obecności światła. Gdzie i jak często.
- **Mroczki** (szary = względny/przyciemniony, czarny = bezwzględny/brak widzenia) — ich **położenie, kształt i wielkość** w polu.

**Czego NIE sprawdza:** *przyczyny* tych objawów; ostrości wzroku; widzenia barw; niczego w oku, którego aktualnie nie badasz. Jednolite pole nie ujawni subtelnych zniekształceń — do tego służy siatka.

*Odpowiednik kliniczny:* mapowanie mroczków i fotopsji na pustym ekranie stycznym.

### 6.2 Siatka jednostopniowa — zniekształcenia (idea Amslera) <a id="sec62"></a>
**Co robisz:** fiksuj środek; pole to siatka kwadratów 1° (pogrubione linie centralne krzyżują się w punkcie fiksacji). Nie ruszając okiem, zaznacz, gdzie linie wyglądają na **faliste, wygięte, przerwane, ściągnięte lub brakujące**, używając koloru **Zniekształcenie** (oraz **Ciemny pierścień/Ubytek**, gdy kwadraty znikają).

**Co sprawdza:**
- **Metamorfopsję** — zniekształcenie prostych linii, klasyczny objaw problemu **plamki** (np. płyn, błona, obrzęk).
- **Mroczki centralne** — brakujące lub szare kwadraty w polu centralnym.

**Czego NIE sprawdza:** peryferii (siatka dotyczy pola centralnego, mniej więcej plamki); ostrości; przyczyny zniekształcenia. Zniekształcenie może zmieniać się z wysiłkiem fiksacji — utrzymuj spokojny wzrok na środku.

*Odpowiednik kliniczny:* **test Amslera** (standardowe kwadraty mają ~1° na odległości testu).

### 6.3 Gęsty tekst — rozmycie i obszary nieczytelne <a id="sec63"></a>
**Co robisz:** pole wypełnia się gęstymi, losowymi literami w rozmiarze wynikającym z wybranej **Ostrości tekstu**. Fiksując środek, zaznacz, gdzie tekst staje się **rozmyty / nieostry** (kolor Rozmycie) lub **całkowicie nieczytelny / nieobecny** (kolor Ubytek). Wypróbuj różne poziomy ostrości, aby z grubsza ustalić, *jak mały* tekst dany obszar jeszcze „obsługuje”.

**Co sprawdza:** *funkcjonalną* rozdzielczość/czytanie w polu — **gdzie** widzenie jest zbyt rozmyte lub nieobecne, by czytać, i z grubsza, jaki rozmiar tekstu tam zawodzi.

**Czego NIE sprawdza — ważne:**
- To **nie jest walidowane badanie ostrości wzroku.** Prawdziwe tablice są standaryzowane co do odległości, luminancji, optotypu i kontrastu. Na samodzielnie skalibrowanym monitorze, z domowej odległości, przy pikselizacji ekranu, rozmiary liter są jedynie **przybliżone**. Najdrobniejsze linie (20/20–20/30) z bliska mogą nawet nie renderować się z wystarczającą liczbą pikseli — zalecana odległość na pasku statusu pomaga, ale traktuj liczby jako *orientacyjne, nie zmierzone.*
- **Nie** mierzy wady refrakcji (mocy okularów), wrażliwości na kontrast ani szybkości czytania.
- Służy do mapowania, **gdzie** obraz się rozmywa, a **nie** do potwierdzenia wartości ostrości.

*Odpowiednik kliniczny:* mapa mroczka czytania/rozdzielczości; koncepcyjnie pokrewna tablicom ostrości, ale nie jest ich zamiennikiem.

---

## 7. Test prowadzony (migotanie) <a id="sec7"></a>

Na sytuacje, gdy malowanie przy utrzymaniu fiksacji jest trudne. Naciśnij **Test prowadzony** (lub **G**).

**Jak działa:** EyeMap przechodzi przez pole **po jednym polu 1° naraz, spiralą od środka na zewnątrz.** Bieżące pole **miga z częstością 2 Hz** (migoczący bodziec ułatwia zauważenie ubytków), gdy patrzysz na **+**. W zależności od tła:
- **Białe** — pole miga jasno/ciemno.
- **Siatka** — pole pokazuje drobną podsiatkę 5×5 (do subtelnych zniekształceń); reszta siatki jest ukryta.
- **Tekst** — pole wypełnia się migoczącym tekstem o wybranej ostrości.

**Sterowanie:** **Spacja** = zaznacz to pole jako nieprawidłowe *i* przejdź do następnego · **→** = pomiń (widzisz je dobrze) · **←** = wstecz · **Enter** = zakończ (zaznaczone pola staną się ciemnoszarymi kwadratami na mapie) · **Esc** = anuluj.

Pasek narzędzi auto-ukrywa się podczas testu i wraca po zakończeniu (najedź kursorem na górną krawędź, aby go podejrzeć). Zaznaczone pola (podczas testu jasnoszare) są zapisywane jako kwadraty 1° i pojawiają się w raporcie.

**Co sprawdza:** **obecność ubytku w danym miejscu**, z większą czułością dzięki migotaniu — uporządkowany sposób pokrycia pola bez pomijania punktów.

**Czego NIE sprawdza:** to **nie jest perymetria progowa.** Nie mierzy, *o ile* spadła czułość (w decybelach), jak perymetr kliniczny; zapisuje „nieprawidłowe tu” tak/nie dla każdego pola, według Twojej oceny.

---

## 8. Odpoczynek w ciemności <a id="sec8"></a>

Naciśnij **B** (lub przycisk **Odpoczynek**), aby uzyskać całkowicie czarny ekran. Wpatrywanie się w punkt fiksacji powoduje lokalną adaptację do światła i powidoki (zanikanie Troxlera), które mogą ukrywać lub udawać ubytki. Krótki odpoczynek w ciemności pozwala siatkówce się zregenerować, by przy następnym spojrzeniu słabe ubytki znów się uwidoczniły. **Auto-powrót po 30 sekundach**; rusz myszą, kliknij lub naciśnij **B**, aby wrócić wcześniej. Wyświetlany jest przyciemniony licznik, by minimalnie dodawać światła.

---

## 9. Odczyt i interpretacja mapy <a id="sec9"></a>

Na ekranie i w wydrukowanym raporcie wyniki są nanoszone w polu **stopni od fiksacji** opisanym w [§5](#sec5).

- **Kolor** = rodzaj objawu (zob. legenda / [§4.3](#sec43)).
- **Przezroczystość** = przypisana intensywność/nasilenie.
- **Położenie** = odczytuj jako mimośród (okręgi) + kierunek zegarowy, a na raporcie jako nosowy/skroniowy/górny/dolny.
- **Ciemnoszare kwadraty** = pola zaznaczone w teście prowadzonym.
- **Przerywane okręgi** = odniesienia dołka (≈5°) i plamki (≈18°); delikatna przerywana elipsa po stronie skroniowej to spodziewana naturalna plamka ślepa — zaznaczenia pokrywające się z nią mogą być po prostu Twoją normalną plamką ślepą.

**Co mapa może sugerować (do rozmowy z lekarzem, nie jako diagnoza):**
- Centralne zniekształcenie (siatka) → proces **w plamce**.
- Pierścień lub plama mroczka bezwzględnego → obszar niefunkcjonującej siatkówki.
- Błyski, zwłaszcza nowe → pociąganie szklistkowo-siatkówkowe (może być pilne — zob. [§0](#sec0)).
- Symetryczne ubytki w obu oczach w tym samym miejscu pola lub ubytki „respektujące” pionową linię środkową → mogą wskazywać na coś wzdłuż drogi wzrokowej; interpretuje to lekarz.

**Czego z mapy wyciągnąć NIE można:** przyczyny, rozpoznania, rokowania ani tego, że oczy są zdrowe. Samodzielna mapa to punkt wyjścia dla specjalisty, który użyje testów obiektywnych.

---

## 10. Drukowanie i pokazanie lekarzowi <a id="sec10"></a>

**Drukuj raport** otwiera osobne, przewijane okno z:
- nagłówkiem (oko, data, imię, odległość, korekcja, oświetlenie, monitor, kalibracja);
- legendą;
- jedną **mapą pola na każde użyte tło**, każda na osobnej stronie wydruku (wykres perymetryczny z okręgami, zegarem, dołkiem/plamką i odniesieniem plamki ślepej);
- **zastrzeżeniem o ostrości tekstu** pod mapą tekstową;
- Twoimi **notatkami**;
- zastrzeżeniem.

Użyj przycisku **Drukuj / Zapisz PDF** w oknie, aby wydrukować lub zapisać PDF. **Wydrukuj jeden raport na oko.** Najbardziej przydatne dla lekarza jest przyniesienie obu oczu, z datą.

---

## 11. Zapis, eksport, prywatność <a id="sec11"></a>

- **Zapisz** przechowuje sesję *tylko w tej przeglądarce* (`localStorage`). Wyczyszczenie danych przeglądarki ją usuwa — **eksportuj to, co chcesz zachować.**
- **Eksportuj plik** pobiera `.json`, który możesz zarchiwizować, przenieść na inne urządzenie lub ponownie zaimportować.
- **Importuj plik** wczytuje taki `.json`.
- **Aplikacja, jej autor ani serwer niczego o Tobie nie zbierają ani nie przechowują** — brak analityki, śledzenia, plików cookie i kont, a żadne wpisane ani narysowane informacje nie są przesyłane. *(Statyczny host, taki jak GitHub Pages, może prowadzić zwykłe dzienniki dostępu serwera WWW, jak każda strona, ale sam EyeMap nie wysyła mu żadnych danych o Tobie i działa w całości w Twojej przeglądarce.)*
- **EyeMap nie wykonuje żadnych połączeń sieciowych** poza wczytaniem własnych plików. Nic nie jest wysyłane; Twoje dane nie opuszczają urządzenia, chyba że *Ty* udostępnisz wyeksportowany plik lub wydruk. Między wizytami zapamiętywany jest tylko język i ustawienie jasności; zastrzeżenie **nie** jest zapamiętywane i pojawia się przy każdym uruchomieniu.

---

## 12. Dokładność i ograniczenia <a id="sec12"></a>

- **Subiektywne i zależne od uwagi.** Dryf fiksacji, zmęczenie, efekt uczenia i „dopełnianie” przez mózg wpływają na wyniki. Powtarzaj w różne dni.
- **Zależne od kalibracji.** Błędna kalibracja → błędne kąty i rozmiary liter. Powtórz ją po każdej zmianie powiększenia/skalowania.
- **Geometria płaskiego ekranu (stycznego).** Kąty liczone jako `atan(odległość_na_ekranie / odległość_patrzenia)`. To dokładne w polu centralnym. Na monitorach **zakrzywionych** kąty poziome powyżej ~25° są przybliżone — do peryferii użyj celów fiksacji (każdy jest dokładny wokół swojego środka).
- **Ostrość jest przybliżona** (zob. [§6.3](#sec63)).
- **EyeMap NIE mierzy:** wady refrakcji, ciśnienia wewnątrzgałkowego, formalnego widzenia barw, progów wrażliwości na kontrast, struktury siatkówki (OCT), funkcji elektrycznej (ERG) ani prawdziwych progów czułości perymetrii.
- **Jedno oko naraz, samoocena jednooczna.** Nie ocenia widzenia obuocznego ani ustawienia oczu.

---

## 13. Skróty klawiszowe <a id="sec13"></a>

| Klawisz | Działanie |
|---|---|
| **G** | Rozpocznij test prowadzony |
| **B** | Odpoczynek w ciemności (czarny ekran) |
| **F** | Przełącz pełny ekran |
| **Ctrl/Cmd + Z** | Cofnij ostatnie zaznaczenie |
| **W teście prowadzonym:** | |
| **→** | Pomiń do następnego pola |
| **←** | Poprzednie pole |
| **Spacja** | Zaznacz bieżące pole + przejdź dalej |
| **Enter** | Zakończ test prowadzony |
| **Esc** | Anuluj test prowadzony (lub zamknij okienko / wyjdź z odpoczynku) |

---

## 14. Rozwiązywanie problemów <a id="sec14"></a>

- **Kropka plamki ślepej nie znika.** Sprawdź, czy zasłonięto właściwe oko, czy jesteś na ustawionej odległości, czy wzrok jest naprawdę na **+** i czy oko zgadza się z selektorem. Przełącz „plamka ślepa” wył./wł.
- **Litery wyglądają jak rozmyte plamy / wszystkie drobne linie ostrości wyglądają tak samo.** Ekran nie potrafi ich tak małych wyrenderować na tej odległości — odsuń się (zgodnie z podpowiedzią na pasku statusu) lub wybierz większą linię.
- **Okno raportu się nie otworzyło.** Zezwól na wyskakujące okna dla tej strony i naciśnij **Drukuj raport** ponownie.
- **Zniknęły moje zapisane mapy.** Są w pamięci tej przeglądarki; wyczyszczenie danych lub inna przeglądarka/profil/urządzenie je traci. Użyj **Eksportuj**, by zachować kopie.
- **Kąty wydają się błędne.** Skalibruj ponownie; upewnij się, że powiększenie przeglądarki wróciło do wartości, przy której kalibrowałeś.

---

## 15. Słowniczek <a id="sec15"></a>

- **Pole widzenia** — wszystko, co widzisz patrząc na wprost.
- **Fiksacja** — utrzymanie wzroku na jednym punkcie (**+**).
- **Mimośród (ekscentryczność)** — jak daleko od środka, w stopniach.
- **Dołek / plamka** — centralna siatkówka odpowiadająca za widzenie ostre (dołek ≈5°) i centralne (plamka ≈18°).
- **Mroczek** — obszar obniżonego (względny) lub braku (bezwzględny) widzenia.
- **Fotopsja** — postrzegany błysk/iskra światła bez rzeczywistego światła.
- **Metamorfopsja** — zniekształcenie, przez które proste linie wyglądają na faliste/wygięte.
- **Plamka ślepa** — naturalny obszar bez widzenia, gdzie wychodzi nerw wzrokowy (~15° skroniowo).
- **OD / OS** — oko prawe / oko lewe (łac. *oculus dexter / sinister*).
- **Kąt widzenia / stopień** — kąt, jaki obiekt tworzy w oku; niezależna od odległości jednostka używana w całej aplikacji.
- **Snellen / logMAR** — zapisy ostrości wzroku (20/20 = 6/6 = logMAR 0,0).
- **Ekran styczny / kampimetria** — badanie pola centralnego na płaskim ekranie przy fiksacji.
- **Perymetria, OCT, ERG** — badania kliniczne (czułość pola; struktura siatkówki; czynność elektryczna siatkówki), których EyeMap **nie** zastępuje.

---

*EyeMap jest oprogramowaniem otwartym, udostępnianym jako pomoc do samodzielnego użytku. W razie wątpliwości dotyczących wzroku zgłoś się do okulisty.*
