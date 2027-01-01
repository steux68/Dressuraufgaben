# PASSAGE · So ist der Code aufgebaut (seit 29.11.2026)

## Startseite (index.html)
`index.html` wird **gebaut**, nicht direkt bearbeitet.

- Die Quellen liegen in `src/app/`: je ein CSS-, JS- oder HTML-Teil, nummeriert in der Reihenfolge, in der sie in der Seite stehen.
- `src/app/teile.json` legt diese Reihenfolge fest. Ganz kurze HTML-Stücke stehen direkt darin.
- Die Version steht nur in `version.txt`. Beim Bauen wird `{{VERSION}}` ersetzt (Meta-Tag & `common.js?v=`).

### Eine Änderung machen
1. Den passenden Teil in `src/app/` ändern. Findest du den Teil nicht, hilft eine Suche nach einer Klasse oder ID aus der Seite, zum Beispiel `grep -l "tlar" src/app/*`.
2. Bei einer neuen Fassung `version.txt` hochzählen.
3. `python3 src/bauen.py`: schreibt `index.html`.
4. `python3 tests/rundgang.py`: Rundgang durch alle 54 Ansichten.
5. `index.html` mit committen. Bei jedem Push prüft GitHub (`.github/workflows/test.yml`), ob `index.html` zum Quellstand passt und der Rundgang fehlerfrei ist.

## Unterseiten
`gangarten.html`, `skala.html`, `rassen.html`, `reitsprache.html` und `theorie.html` werden noch direkt bearbeitet.
`rassen.html` hat ein eigenes Bauskript (`rassen_build.py`).
`reitsprache.html`: Die Wörter stehen in `src/reitsprache.txt`. Nach einer Änderung `python3 src/reitsprache_liste.py`, dann `python3 src/zahlen.py`.

## Weitere Werkzeuge in src/
| Datei | Wofür |
|---|---|
| `offline_liste.py` | Offline-Liste in `sw.js` neu erzeugen. Nach neuen Bildern oder Seiten laufen lassen. |
| `zahlen.py` | Begriffe-Zahl der Reitsprache-Kachel aus der Wortliste zählen, dann bauen. |
| `zeit_bilder.py` + `.json` | Bilder von Wikimedia Commons mit Urheber & Lizenz laden. Läuft als GitHub Action und schreibt auf den Branch `zeit-bilder`. |
| `lernkarten.py` | Lernkarten-PDFs R1–R6 |
| `mk_icon.py`, `icon_doch.py`, `mk_tafeln.py`, `muy_anim.py`, `rasse_cut.py`, `pferd_oben_cut.py` | Bilder & Icons vorbereiten |

Die alten Patch-Skripte (über 200, bis 29.11.2026) sind gelöscht. Sie stecken in der Git-Geschichte, falls man nachsehen will, wie etwas entstanden ist.

## Dittrichs Pferd (30.12.2026)
Ein Pferd in gleicher Zeichnung von der Seite, von hinten, von oben & der Kopf von vorn: `img/pferd_seite_*`, `pferd_hinten_*`, `pferd_oben_*`, `pferd_kopf_*` (Haut, Muskeln, Skelett). Quelle: Ellenberger, Baum & Dittrich, Bd. 1, 3. Aufl., https://archive.org/details/lo10386503_to0325_880_0000000 (Public Domain Mark). Die drei Seitenansichten liegen deckungsgleich. In `0690_ana-js.js` gehören Bilder mit gleichem `v` zusammen (Ebenen); `hid:true` heißt: keine eigene Kachel. Punkte nach den Buchstaben im Buch gesetzt.

## Reiter in „Sitz des Reiters“ (01.01.2027)
`img/sitz_reiter.webp` (Rücken & Hand) & `img/sitz_bein.webp` (Bein, mit blassem verwahrendem Schenkel) baut `src/stich_reiter.py` mit den Werkzeugen aus `src/stich.py`. Vorlage: Foto von WDM – World Dressage Masters, CC BY 2.0, Ausschnitt in `img/quellen/reiter_wdm_ausschnitt.jpg`; Haltung & Kleidung geändert, Gesicht neutral. Pferd: Dittrich, Tafel 1. Die Punkte in `1610_ausruestung-sitz.js` gehören zu den Koordinaten des Skripts. Alter Stand: Branch `vor-reiter-foto`.

## Trense & Sattel auf Dittrichs Pferd (01.01.2027)
`img/trense_pferd.webp` & `img/sattel_pferd.webp` baut `src/stich_pferd.py` (nutzt `src/stich.py` & das Pferd aus `src/stich_reiter.py`). Die Punkte in `1610_ausruestung-sitz.js` gehören zu den Koordinaten des Skripts. Alter Stand mit dem Pferd von Goubaux: Branch `vor-pferd-dittrich`.
