#!/usr/bin/env python3
"""PASSAGE · index.html aus den Quellteilen in src/app/ bauen (Audit P5, 29.11.2026).

So wird gearbeitet:
  1. Den passenden Teil in src/app/ ändern (CSS, JS oder HTML; Reihenfolge steht in teile.json).
  2. Bei einer neuen Fassung die Version in version.txt hochzählen.
  3. python3 src/bauen.py        -> schreibt index.html (Version aus version.txt)
  4. python3 tests/rundgang.py   -> Rundgang durch alle Ansichten (läuft auch automatisch bei jedem Push)
index.html nie direkt ändern: sie wird beim nächsten Bauen überschrieben.
Mit --pruefen wird nur verglichen, ob index.html zum Quellstand passt (für den automatischen Test).
"""
import json, os, sys

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
app = os.path.join(root, 'src', 'app')
version = open(os.path.join(root, 'version.txt'), encoding='utf8').read().strip()

teile = json.load(open(os.path.join(app, 'teile.json'), encoding='utf8'))
out, spaet, im_body = [], [], False   # Styles hinter <body> kommen in den Kopf: sonst greifen sie erst nach dem ersten Zeichnen und die Seite springt (Layout-Verschiebung, UX-Pickle-Audit 6.12.2026)
for t in teile:
    text = t['text'] if 'text' in t else open(os.path.join(app, t['datei']), encoding='utf8', newline='').read()
    if t['art'] == 'html':
        out.append(text)
        if '<body' in text: im_body = True
    elif t['art'] == 'style' and im_body:
        spaet.append(t['tag'] + text + '</style>')
    else:
        out.append(t['tag'] + text + '</%s>' % t['art'])
html = ''.join(out)
if spaet: html = html.replace('</head>', ''.join(spaet) + '</head>', 1)
html = html.replace('{{VERSION}}', version)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from filigran import filigran
html = filigran(html)
ziel = os.path.join(root, 'index.html')

if '--pruefen' in sys.argv:
    alt = open(ziel, encoding='utf8', newline='').read()
    if alt != html:
        print('index.html passt NICHT zum Quellstand in src/app/. Bitte python3 src/bauen.py ausführen und index.html mit committen.')
        sys.exit(1)
    print('index.html passt zum Quellstand (Version %s)' % version)
    sys.exit(0)

open(ziel, 'w', encoding='utf8', newline='').write(html)
print('index.html gebaut: %d Teile, %d KB, Version %s' % (len(teile), len(html.encode('utf8')) // 1024, version))
