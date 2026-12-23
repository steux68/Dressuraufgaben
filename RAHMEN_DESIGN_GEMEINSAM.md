# Gemeinsamer Design-Standard (DOCH!, PASSAGE, dasein-App)

Grundregel: **angleichen, nichts dazuerfinden.** Gleiche Aufgabe = gleiches Aussehen.

## Zwischen den Kapiteln · Stand 22.12.2026 (Steuart) – gilt für alle drei Apps, ersetzt Schatten F
- Nur die Punktlinie (L2, 1,5 px #b8b8b8), volle Breite. Kein Schatten darunter, kein Farbstreifen, auch beim Banner nicht. Abstände: 18 px über der Linie, 37 px darunter (22.12., 21 h).
- Kapiteltitel in allen drei Apps innen Grau #b8b8b8, gepunktete Hülle #6e6e6a 1,2 px, keine Kapitelfarbe im Titel (Steuart, 22.12., 18 h).

## BANNER FEST · Stand 20.12.2026 (Steuart) – NICHT ÄNDERN, gilt vor allem anderen
- „Was PASSAGE bietet“ (PASSAGE) & „Mein Ziel“ (DOCH!) sind **immer genau gleich groß**: Punktlinie bis Punktlinie **97,5 px** (1,5 Linie + 18 Weiß + 60 Inhalt + 18 Weiß). Symbol 44 × 46 px bei 16 px, Text bei 72 px, Titel 22 px, Pfeilspitze im weißen 26-px-Kreis.
- **Allgemeine Abstandsregeln (37 px usw.) gelten für das Banner nicht.** Wer Abstände, Kapitel oder Ränder umbaut, lässt das Banner in Ruhe.
- **Eine einzige Datei** gestaltet es: PASSAGE `1480_banner-fest.css`, DOCH! `2510_banner-fest.css`. Keine Banner-Regel in anderen Dateien.
- `tests/banner_check.py` (gleich in beiden Apps, läuft mit `rundgang.py` bei jedem Push) misst nach & schlägt bei jeder Abweichung an.
- Ändern nur, wenn Steuart es ausdrücklich sagt: dann Datei, Test & diese Regel in **beiden** Apps.

## Kapitel-Look · Stand 19.12.2026 (Steuart) – GILT, ersetzt Kapitelband, Kapitelkästen & Randlos-Endkanten der drei Phone-Apps
- **Titel:** graue **gepunktete Umriss-Buchstaben** (SVG-Strich #6e6e6a, 1,2 px, Punktmuster 0 / 2,1, runde Enden), **links** bündig an der linken Linie, **kein Farbband**, keine Umlautpunkte in Bandfarbe. Schrift wie bisher (35 px, Großbuchstaben). Lesetext bleibt echter Text (Screenreader), die Umrisse sind `aria-hidden`.
- **Trennung:** **eine** gepunktete Linie (L2, 1,5 px #b8b8b8) am Ende jedes Kapitels – auch die Titelseite –, direkt darunter ein **weicher Schatten** (Fassung F: 11 px hoch, von rgba(0,0,0,.13) sanft bis 0, genau unter der Linie, über die ganze Breite gleich). Keine zweite Linie, keine Kantenstreifen, keine Kastenschatten, keine Punktreihen. Seitenende: keine Linie (22.12.).
- **Abstände (Steuart, 22.12.2026, 21 h, gilt in allen drei Apps):** sichtbarer Inhalt → Linie **18 px**, Linie → Titelschrift **37 px**: Das Weiß am Kapitelende ist also halb so hoch wie das Weiß am Kapitelanfang (vorher 37 / 37). Titel → Text 18 px. **Seitenende: keine Linie mehr**, nur Weiß bis zum unteren Tick. Ausgenommen: Banner (siehe „BANNER FEST“) & Titelseite. Beim Ändern von Inhalt nachmessen (letzte sichtbare Kante bis Linie; bei den Leistungen der dasein-App zählt der längste der drei Texte), die Werte stehen als `padding-bottom` je Kapitel am Ende der Umriss-Teile.
- **Schalter oben (Steuart, 22.12.2026, Nacht, gilt in allen drei Apps):** immer der dünne weiße Schalter (38 × 20 px, Rand 1 px #3a3c37) mit gelbem Knopf #cdff3e, in beiden Stellungen gleich; aktives Wort fett #222. Kein roter Knopf, kein gelber Grund, kein rotes Wort.
- **Bewegung im Titel:** das Grau (`.umf`) sinkt einmal 5 px & kommt zurück; gebaut in DOCH! `2530`, PASSAGE `1490`, dasein-App `0990_titel-stups.js`.
- **Zitate (DOCH!, Staunen):** Titel oben im Rahmenkasten, kein Band; nur eine Punktlinie unter dem Rahmen; Seitenende rund 18 px bis zum unteren Tick (`2550_zitate-ruhig.css`).
- **Unten, Reiter:** die vier inaktiven Reiter **blasser** (Kapitelfarbe 38 % auf Weiß, Symbol & Text #6e6e6a); aktiver Reiter wie bisher (Farbe + Schatten, 2 px angehoben).
- **Gebaut:** dasein-App `0950_titel-umriss.css` + `0960_titel-umriss.js`; DOCH! `2490_kapitel-umriss.css` + `2491_kapitel-umriss.js`; PASSAGE `1460_kapitel-umriss.css` + `1461_kapitel-umriss.js`. Wer den Look ändern will, ändert **diese Dateien**, nicht die alten Band-Regeln (die sind nur überdeckt).
- **Kapitelwechsel (22.12.2026, Steuart; gebaut in DOCH! `2530_kapitel-stand.*` & PASSAGE `1490_kapitel-stand.*`, dasein-App folgt):** Die gepunktete Titel-Hülle ist mit Grau #b8b8b8 gefüllt. Beim Vorbeiscrollen & nach einem Tipp auf den Reiter sinkt das Grau einmal 5 px & kommt zurück (420 ms), mehr nicht (Steuart, 22.12., 18 h). Der aktive Reiter füllt sich 0–100 % mit seiner Kapitelfarbe, Kante = feine graue gepunktete Linie, keine Zahl. Die rote Scroll-Anzeige rechts gibt es nur noch in der Theorie. Bei „Bewegung reduzieren“ steht alles still.
- **Untere Leiste auf Handys mit Wischleiste (22.12.2026):** `padding-bottom:max(0px, env(safe-area-inset-bottom) - 18px)`, also rund 14 statt 32 px Luft. Die Höhe der Titelseite wird aufgerundet (`Math.ceil`), sonst schaut die Punktlinie des Banners über der Leiste heraus.
- **Fallen:** alte Regeln haben `:not(#zN)` mit `!important` – neue brauchen gleich viele oder mehr `:not(#zN)` (+ `html body`). Titelseite `overflow:clip` schneidet ein `::after` unten ab: Schatten daher als `::before` am Anfang des nächsten Kapitels. Prüfen: 360 px, Linie & Schatten lückenlos, `standard_check.py` (Sonderwerte 33 / 15 px sind gewollt → `--basis`).
- Ausprobiert & verworfen: bewegter Titel (hineingleitend), Punktreihen als Schatten (H, G), zwei Linien.
- Der Desktop-Webauftritt ist **nicht** umgestellt.

## Kapitelband (Seitentitel) · Stand 14.12.2026
- Titel in dunkler Kapitelfarbe auf blassem Band, Band nur so hoch wie die Großbuchstaben.
- **Keine Linie unter dem Titel**, auch keine gepunktete. Die erste Zwischenüberschrift direkt darunter hat weder Linie noch eigenen Abstand.
- **Buchstaben ganz links**, bündig mit der Bandkante & dem Text darunter (18 px vom Rand). Kein Innenabstand, kein heller Rand vor dem ersten Buchstaben.
- **Weiß unter dem Band:** sichtbar rund 20 px, in allen drei Apps gleich (Außenabstand 18 px; 12 px, wenn die Seite mit Text beginnt, weil die Zeile selbst Weiß mitbringt).

## Aufklapp-Zeilen („Mehr …“) · Stand 14.12.2026
- Runder Knopf immer mit **Pfeil nach unten** (offen: nach oben). Kein Plus, kein Minus. Auch bei Lebensläufen & Impressum, in Apps & Website.
- Ein Wort überall: **„Mehr …“** (Mehr Lebenslauf, Mehr Bio, Mehr Redewendungen, Mehr Projekte), offen **„Weniger …“**. Nicht „ganz“, „ganzer“ oder „alle“.
- **Punktlinie darüber & darunter**, außer die Zeile schließt einen Kapitelkasten ab: dann **keine Linien** (die Kastenkante trennt schon) & wenig Abstand zur Kante (4 px dasein App, 8 px DOCH!).
- **Kompakt:** Zeile 44 px hoch, darunter kein zusätzlicher Abstand.
- **Aussehen (Vorlage: „Mehr Redewendungen“ in DOCH!, seit 15.12.2026 auch „Mehr Zitate“ in PASSAGE):** 30-px-Kreis in Neon #cdff3e mit rotem Rand #e30613 (1,5) & rotem Pfeil (1,9, runde Enden), zwei Neon-Ringe pulsieren nach außen (1,8 s, versetzt 0,9 s; bei „weniger Bewegung“ aus). Offen: Kreis um 180° gedreht, keine Ringe. Text „MEHR …“ 12 px fett, Großbuchstaben, Sperrung .12em, #222; daneben „noch N“ 12 px grau #6e6e6a. Zeile 48 px, Abstand Kreis–Text 12 px. Bausteine: DOCH! `.mrow.rwmehr`, PASSAGE `1412_zitate-kurz.css` (auch die ältere `.zmore`). Derselbe Kreis auch bei aufklappbaren Karten (PASSAGE `rassen.html`): kein „+“ mehr.

## Schrift
35 / 22 / 16 / 14 / 12 / 11 px, Carlito (Ersatz Lato). Kopfzeile in Pop-ups: 14 px fett, Großbuchstaben, Sperrung .12em.

## Abstände
Nur 0 / 4 / 8 / 12 / 18 / 24 px. Seitenrand 18 px. Keine negativen Abstände.

## Linien (6 Arten)
L1 gestrichelter Rahmen 1px #b8b8b8 · L2 gepunktete Trennlinie 1.5px #b8b8b8 · L3 3px Zugehörigkeit · L4 aktiv: Neon + weicher Schatten `0 2px 6px rgba(0,0,0,.28), 0 0 0 1px rgba(0,0,0,.06)` · L5 Rolle · L6 Fehler rot gestrichelt.

## Farben
Neon #cdff3e nur für aktiv. Rot #e30613 Marke & Fehler. Band #e9e9e6. Richtig #1e7d34 auf #e8f3ea mit ✓. Fälle: Nom #ededeb · Akk #f0be83 · Dat #c3ccfc · Gen #a98ae0.

## Bausteine
- Reiter & Auswahlknöpfe: 32 px, grau #ebebeb, aktiv Neon + Schatten, Fuge 2px.
- Aktionsknöpfe: 48 px, grau, weicher Schatten.
- Tab-Leiste unten: 72 px, Zeichen 24 px, aktiv in Kapitelfarbe, 2 px angehoben; Platz darunter 92 px.
- Pop-ups: Kopfzeile 32 px, eckiges × links, keine runden Knöpfe oder Karten.
- Tippfläche mindestens 44 × 44 px.
- Bilder nur gemeinfrei / CC / eigen / mit Erlaubnis, immer mit Nachweis.

## Arbeitsweise
Bei großen Änderungen zuerst Vorher/Nachher-Bild, dann bauen, `tests/rundgang*.py` & `python3 tests/standard_check.py`, pushen, auf Deutsch berichten.

## Chapter boxes, «Ohne Seiten» (14.12., Steuart)
- Every chapter on the scrolling page is a white box reaching the dashed frame lines, with the soft L4 shadow **above & below only, never at the sides**. Content width unchanged. Title page without box.
- Built: PASSAGE `1405_kapitelkaesten.css`, DOCH! `2407_kapitelkaesten.css` (a shadowed strip between chapters, as they have no wrapper), dasein app `0870_kapitelkaesten.css`. The desktop website is unchanged.
- Going back: remove the file's entry from `teile.json`, raise the version & rebuild.

## Titelseite (14.12.)
- Alle Textzeilen der Titelseite stehen ganz über der Tab-Leiste; die letzte endet auf Höhe des oberen unteren Seitenstrichs. PASSAGE: `1406_titel-texte.css`.

## „Hier anfangen“ & Übersichtsbaum · Stand 15.12.2026
- **Eingang:** das Banner, Maße & Aussehen nur nach „BANNER FEST“ ganz oben.
- **Baum:** Stamm & Äste gepunktet (1 an, 2 aus), Pins 23 px grau mit Nummer, gelber Punkt am Ast. Jedes Kapitel ein weißer Kasten mit L4-Schatten, Titelband in blasser Kapitelfarbe mit Zeichen aus der unteren Leiste.
- **Felder im Baum:** schlichte graue Felder #ebebeb, 32 px, 14 px Schrift, 4 px Abstand, **ohne Farbstrich** (keine Kapitelfarbe am Rand). Aktiv = Neon + weicher Schatten (L4), sonst nichts.
- **Karte zum Feld:** unten, 32-px-Kopf in Kapitelfarbe, eckiges × links, Aktionsknopf „Öffnen →“ 48 px; schließt sich beim Scrollen.
- Bausteine: DOCH! `2410/2411_hier-anfangen`, PASSAGE `1410/1411_hier-anfangen`.


## Randlos in PASSAGE (16.12.2026, Version randlos-1)
- Gleiche Regeln wie in DOCH! („Randlos, Stand 16.12.2026“), gebaut in `src/app/1420_randlos.css` + `0850_ticks-js.js`.
- Kapitelkästen bis zum Bildschirmrand, Bänder, Text & graue Zeilen von Linie zu Linie (8 px). Linien & Ticks über allem, **vier** Ticks je Seite (oben, unten, zwei gleichmäßig dazwischen).
- Seitenende: Unterkante des letzten Kastens steht am unteren Tick, danach kein Weiß (`--endpb`). Impressum-Leiste: blauer Kasten auf der rechten Linie.
- Noch nicht übernommen: Kopfzeile größer, „Mehr …“-Zeilen (PASSAGE hat keine).

## Untere Leiste & Weiterlernen gleich · Stand 20.12.2026
- **Leiste:** Alle fünf Felder haben denselben feinen Rand (1 px, rgba(0,0,0,.08)), das weiße Feld #d6d6d2. Alle Zeichen sind Linien, keines ist gefüllt (auch Zitate).
- **„Weiterlernen“ (PASSAGE), „Weiter geht’s“ & „Nochmal“ (DOCH!):** rechts derselbe lange Pfeil, 24 px; gespiegelter Zurück-Pfeil (`--pfeilvor`). Ganze Breite = eine Zeile, halbe Breite = zwei Zeilen.
- Bausteine: PASSAGE `1470_einheit-leiste-pfeil.css`, DOCH! `2500_einheit-leiste-pfeil.css`.
- **Rand (Entscheidung 20.12.2026, gilt in allen drei Apps):** feiner Rand um jedes Feld der unteren Leiste (1 px rgba(0,0,0,.08)), das aktive Feld 1 px #d6d6d2 plus Schatten. Auch in der dasein-App.


## Pfeile: ein Zeichen = eine Aktion · Stand 20.12.2026 (gilt vor älteren Angaben oben)
- **Langer Pfeil →** (24 px, `--pfeilvor`): Übung starten (Weiterlernen, Weiter geht’s, Nochmal, Öffnen). Gespiegelt **←**: zurück.
- **Pfeilspitze im weißen 26-px-Kreis:** nächste Seite, blättern, Karte öffnen („Mein Ziel“, „Was PASSAGE bietet“). Kein Neon, kein Blinken.
- **Winkel nach unten / oben:** auf- & zuklappen auf derselben Seite, nie nach rechts. „Mehr …“ im Neonkreis, Kapitelzeilen in DOCH! ohne Kreis (24 px, 1,8). Nie „+“ oder „–“.
- **↗** nur klein im Text hinter Links ins Internet, nie als Knopf. **PDF** behält sein eigenes Symbol.
- „Was DOCH bietet“ gibt es seit 18.12. nicht mehr; dort steht „Mein Ziel“.

## Eine linke Kante & zwei halbe Knöpfe · Stand 20.12.2026 (gilt vor älteren Angaben oben)
- **Linke Kante 16 px:** Punkttitel, Zeichen, Kreise & Texte beginnen überall bei 16 px (8 px neben der Rahmenlinie), rechts genauso. Graue & grüne Flächen, Bilder & Zeitleisten gehen bis zur Linie (8 px).
- **Punkttitel:** Größe so, dass der längste Titel zwischen 16 px links & rechts passt (Rechnung `(W-32)*1.01`).
- **Unter dem ersten Titel zwei halbe Knöpfe**, 56 px hoch, Fuge 2 px: DOCH! „Weiter geht’s“ & „Nochmal“, PASSAGE „Weiterlernen“ & „Spielen“ (vor der ersten Aufgabe „Anfangen“ mit R1). Kein Erklärsatz darüber oder darunter.
- **Markierung unten:** Beim Öffnen ist nichts markiert. Sobald der Banner oben ankommt, ist das erste Kapitel markiert, in beiden Apps.

## Notizen · Stand 20.12.2026 (Steuart)
- Kleine Anmerkungen (Varianten, Ausnahmen, Österreich / Deutschland) stehen **in eckigen Klammern**, 12 px, grau #6e6e6a, **direkt hinter dem Wort, zu dem sie gehören** (8 px Abstand, gleiche Zeile). Nie als eigener Absatz darunter: das wirkt wie etwas Getrenntes. Nur das Nötigste, nicht kleiner als 12 px, nie rot, nie fett.
- Beispiel: bin + gestanden [in Deutschland: habe]. Baustein DOCH!: Klasse `.notiz` (`2500_einheit-leiste-pfeil.css`).

## Seitenmenü „Übersicht“ · Stand 23.12.2026 (Steuart), gleich in DOCH!, PASSAGE & dasein-App
- **Lasche = Haus auf der Seite:** Neonstreifen vom Bildschirmrand genau bis zur gestrichelten Rahmenlinie (DOCH! 8 px, PASSAGE & dasein-App 7 px), dann durchsichtig graue Spitze, 72 px hoch, Tippfläche 44 × 72. Der Neonstreifen ist eine bewusste Ausnahme zu „Neon nur für aktiv“.
- Antippen = auf. **Kein Wischen am Rand.** Lange drücken (0,45 s) = verschieben; springt an den näheren Rand, Seite & Höhe gemerkt. Immer da, nur nicht unter Pop-ups; rechts nicht auf der Titelseite (Impressum).
- **Menü sieht aus wie eine Themenseite:** gestrichelter Rahmen, weißes ×, roter Titel, gestrichelte Linie, Logo («zur Titelseite»). Keine Kapitelfarben, keine grauen Zeilen: feine Punktlinien nur zwischen den fünf Kapiteln. Neon mit weichem Schatten = hier bist du.
- Kapitel 58 px mit Zeichen aus der unteren Leiste, Zeilen 44 px, Textachse 54 px. **Der erste Tipp klappt immer auf.** Immer nur ein Kapitel offen. Kein Fortschritt im Menü.
- Teile: DOCH! `2560`/`2561`, PASSAGE `1119`/`1500`, dasein-App `0665`/`1010`. PASSAGE & dasein-App haben denselben Motor (`…_seitenmenue.js`), nur `…_seitenmenue-inhalt.js` ist verschieden. Die Ebene für die Zurück-Taste steht vor allen anderen.
- Zurück: Branch `vor-seitenmenue` in jedem Repo.
- Noch ohne Menü: die Einzelseiten von PASSAGE (Gangarten, Skala, Reitsprache, Rassen, Theorie) & die Desktop-Website.
