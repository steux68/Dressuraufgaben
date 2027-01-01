# Product

<!-- impeccable:product-schema 1 -->

<!-- PASSAGE a–x · Stand 29.12.2026 · Grundlage: Antworten von Steuart (29.12.2026), Repo-Stand 2026-12-28-gaps-1, Projektdokumente. Hier steht nur, was das Produkt ist. Aussehen & Maße: RAHMEN_DESIGN_GEMEINSAM.md. -->

## Platform

web

Heute eine installierbare Web-App (GitHub Pages, Hochformat). Eine Store-App ist ein späteres Ziel, erst wenn alles gelöst & geprüft ist.

## Users

**In erster Linie:** Reitschüler in Österreich vor der Prüfung (Reiterpass, Reiternadel, Dressurnadel, Lizenz). Sie lernen am Handy, zu Hause oder im Stall.

**Danach:** ernsthafte Reiter ohne Prüfungstermin, die mehr über ihr Pferd wissen wollen. Reitschulen geben die App & die Lernkarten weiter (Aushang mit QR-Code).

Bei Zielkonflikten gewinnt der Reitschüler vor der Prüfung.

**Kein Prüfungsversprechen (Steuart, 01.01.2027):** PASSAGE hilft beim Lernen, sie ist keine Prüfungsvorbereitung mit Garantie. Die Aufgaben R1–R6 stammen vom OEPS. Die Theoriefragen sind eigene, nicht amtlich; in der Prüfung können andere kommen. Ziel für später: die Zustimmung des OEPS & am besten die offiziellen Fragen. Offizielle Fragen leicht umschreiben kommt nicht infrage.

## Product Purpose

**Die eine Hauptaufgabe:** die eigene Dressuraufgabe auswendig können. Lektionen & Bahnfiguren von R1–R6 sitzen sicher im Kopf, bevor man bei A einreitet.

Alles andere (Pferdewissen, Geschichte, Zitate, Wunder) ordnet sich dieser Aufgabe unter. Es gibt dem Lernen Sinn: Wer reitet, soll sein Pferd kennen.

**Erfolg heißt:** Der Schüler sagt die Aufgabe ohne Vorlage auf & weiß zu jeder Lektion, wo im Viereck er gerade ist.

## Positioning

PASSAGE zeigt jede Lektion als Weg im Viereck & verbindet die sechs österreichischen Aufgaben mit Pferdewissen, Geschichte & alten Bildern in einer App.

## Operating Context

- Lernen in kurzen Einheiten am Handy, auch im Stall mit schwachem Netz. Steuart testet auf einem Android-Handy & einem Samsung Galaxy Tab S24 Ultra (Chrome).
- Verbindlich ist immer das Aufgabenblatt des OEPS. PASSAGE ist eine inoffizielle Lernhilfe ohne Gewähr. Im Zweifel fragt man den Reitlehrer.
- Dazu auf Papier: Lernkarten R1–R6 (A4, PDF) & ein Aushang mit QR-Code für die Stalltafel.
- Entstanden mit der Reitschule Steinbach. Die App bleibt allgemein, es gibt keine eigene Fassung je Stall.

## Capabilities and Constraints

**Vorhanden**
- Dressuraufgaben R1 Reiterpass · R2 Reiterpass · R3 Reiternadel · R4 Dressurnadel · R5 Lizenz R1 · R6 Lizenzprüfung RD1, mit Lernen, Selbsttest & Spiel, dazu Figuren & Figuren-Spiel.
- Pferdewissen: Viereck, Anatomie, Sehen, Körpersprache, Situationen, Hilfen, Gangarten, Skala der Ausbildung, Reitsprache, Rassen.
- Geschichte (Zeitleiste) · Zitate · Material & Links · Wunder (Galerie, eine kleine Überraschung hinter dem Schalter „Wissen / Wunder“; nie „Galerie“ nennen).
- Lernstand nur auf dem Gerät. Offline nach dem ersten Start; große Bilder der Galerie nur, wenn sie schon geladen waren.

**Grenzen**
- Keine medizinischen Ratschläge. Es gilt „beobachten & melden“.
- Keine Funktionen mit persönlichen Daten (keine Notizen, kein Wochenplan, keine Konten).
- Nur Bilder mit geklärten Rechten, jedes mit Nachweis. Unsicher = Initialen oder Platzhalter.
- Logo des OEPS nie nachbauen, das echte erst nach schriftlicher Freigabe.
- `index.html` wird aus `src/app/` gebaut (`src/LIESMICH.md`), nie von Hand ändern. Push erst nach Steuarts Ja.

**Begriffe:** Dressuraufgabe, Lektion, Viereck, Bahnfigur, Hilfen, Skala der Ausbildung. „&“ statt „und“ auf Knöpfen & Titeln.

**Noch offen (nicht als entschieden behandeln)**
- Offizielle Freigabe: Rechtliches & die Zustimmung des OEPS stehen aus. Die Blätter R3–R6 stammen von 2011/2012 & sind vom OEPS noch zu bestätigen.
- Fachliche Prüfung der Pferdewissen-Texte durch Reitlehrer, Hufschmied oder Tierarzt.
- Englische Fassung: geplant. Der Schalter DE | EN ist ausgeblendet, bis der Inhalt da ist.
- Ob die App später verkauft wird. Heute ist sie gratis & ohne Werbung; das ist der Stand, kein Versprechen für immer.
- Markenprüfung „PASSAGE“ & eigene Domain.

## Brand Commitments

- Name **PASSAGE a–x**, Zeichen „P a–x“ rund & rot. Es liest sich auch als „Pax“, das bleibt.
- Ton: ernst, für ernsthafte Reiter, mit Liebe zum Pferd. Nie niedlich. Klare deutsche Sätze, Verständlichkeit vor Kürze.
- Schwester von DOCH! & der dasein-App. Gemeinsame Gestaltung: `RAHMEN_DESIGN_GEMEINSAM.md` ist verbindlich & geht vor allgemeinen Design-Ratschlägen.
- © Steuart JM Harrison (steux) · Aufgabeninhalte: OEPS · Logo: Reitschule Steinbach.

## Evidence on Hand

- Aufgaben R1–R6 nach den OEPS-Blättern (PDFs im Claude-Projekt), umgesetzt in `src/app/0490_app-kern.js`.
- Lernkarten & Aushang: `pdf/`. Bilder & Nachweise: `img/`, `img/zeit/credits.json`, Abschnitt Bildnachweise in der App.
- **Nicht vorhanden, nicht erfinden:** Nutzerzahlen, Bestehensquoten, Stimmen von Schülern, eine Empfehlung des OEPS.

## Product Principles

1. **Die Aufgabe zuerst.** Von jeder Stelle ist der Weg zurück zur eigenen Aufgabe kurz. Neues muss beim Auswendiglernen helfen oder ihm Platz lassen.
2. **Zeigen, wo man reitet.** Das Viereck trägt die Aufgabe, der Text richtet sich nach dem Bild.
3. **Ernst mit Liebe.** Genauigkeit & Zuneigung zum Pferd gehören zusammen; kein Kitsch, keine Belehrung.
4. **Wissen & Wunder bleiben zusammen.** Vereinfachen heißt beruhigen, nicht wegnehmen.
5. **Lieber weglassen als falsch.** Ungeprüftes Fachwissen kommt nicht als Rat in die App.

## Accessibility & Inclusion

- Farbe nie allein: immer auch Zeichen, Wort, Linie oder Platz (Rot-Grün-Schwäche).
- Tippflächen mindestens 44 × 44 px, sichtbarer Fokus, „Weniger Bewegung“ beachten.
- Der Name eines Knopfs enthält den sichtbaren Text; eine h1 & ein main je Seite.
