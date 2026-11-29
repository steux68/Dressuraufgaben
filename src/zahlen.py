"""PASSAGE · Audit P20 (29.11.2026): Zahlen auf den Kacheln aus den Daten zählen.

Reitsprache: Anzahl der Einträge in `const D=[…]` aus reitsprache.html
-> Kacheltext "Deutsch – English: N Begriffe" im Quellteil src/app/*_startseite.js, danach wird index.html neu gebaut.
Nach jeder Änderung an der Wortliste laufen lassen:  python3 src/zahlen.py
"""
import re, subprocess

s = open('reitsprache.html', encoding='utf8').read()
i = s.index('const D=[') + len('const D=')
d, j = 0, i
while True:
    c = s[j]
    if c == '[': d += 1
    elif c == ']':
        d -= 1
        if d == 0: break
    elif c in '\'"':          # Zeichenketten überspringen (Klammern darin zählen nicht)
        q = c; j += 1
        while s[j] != q:
            j += 2 if s[j] == '\\' else 1
    j += 1
n = int(subprocess.check_output(['node', '-e', 'console.log((' + s[i:j + 1] + ').length)'], text=True))

import glob
p = glob.glob('src/app/*_startseite.js')[0]
h = open(p, encoding='utf8', newline='').read()
h2, k = re.subn(r'Deutsch – English: \d+ Begriffe', f'Deutsch – English: {n} Begriffe', h)
assert k == 1, k
open(p, 'w', encoding='utf8', newline='').write(h2)
print('Reitsprache:', n, 'Begriffe')
subprocess.run(['python3', 'src/bauen.py'], check=True)
