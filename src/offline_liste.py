"""PASSAGE · Offline-Liste für sw.js erzeugen (Audit P3).

Sammelt alles, was die App im Stall ohne Netz braucht:
  - die Seiten (Start, 4 Unterseiten, Theorie), common.js, Manifest, Icons
  - alle Bilder, die eine Seite wirklich verwendet, außer den großen Galerie-Originalen
    (img/galerie/*.jpg ohne _k) und den Archiv-Originalen in img/quellen/
  - alle PDFs
Schreibt die Liste zwischen /*LISTE*/ … /*ENDE*/ in sw.js.
Aufruf im Repo-Ordner:  python3 src/offline_liste.py
"""
import json, os, re

SEITEN = ['index.html', 'gangarten.html', 'rassen.html', 'reitsprache.html', 'skala.html', 'theorie.html']
SHELL = ['./', 'common.js', 'wischen.js', 'schieber.js', 'einzelseite.js', 'einzelseite.css', 'manifest.webmanifest', 'favicon.ico', 'icon-192.png', 'icon-512.png',
         'apple-touch-icon.png'] + SEITEN

text = ''.join(open(f, encoding='utf8').read() for f in SEITEN + ['common.js', 'wischen.js', 'schieber.js'])
rest = []
for root, _, files in os.walk('img'):
    if 'quellen' in root or '_kandidaten' in root:
        continue
    for f in sorted(files):
        p = os.path.join(root, f).replace(os.sep, '/')
        if f not in text:
            continue                                   # nicht verwendet
        k = re.sub(r'\.(\w+)$', r'_k.\1', f)
        if root == 'img/galerie' and '_k.' not in f and k in text and f'w:["img/galerie/{f}' not in text:
            continue                                   # großes Original mit Vorschaubild (außer Zeitleiste), wird beim Ansehen gemerkt
        if f.endswith('.json'):
            continue
        rest.append(p)
rest += ['pdf/' + f for f in sorted(os.listdir('pdf')) if f.endswith('.pdf')]
rest = sorted(set(rest))

mb = sum(os.path.getsize(p) for p in rest + [s for s in SHELL if os.path.isfile(s)]) / 1e6
sw = open('sw.js', encoding='utf8').read()
neu = '/*LISTE*/const SHELL=' + json.dumps(SHELL) + ';\nconst REST=' + json.dumps(rest, ensure_ascii=False) + ';/*ENDE*/'
sw = re.sub(r'/\*LISTE\*/.*?/\*ENDE\*/', lambda m: neu, sw, flags=re.S)
open('sw.js', 'w', encoding='utf8').write(sw)
print(f'{len(SHELL)} Seiten/Dateien + {len(rest)} Bilder & PDFs, zusammen {mb:.1f} MB')
