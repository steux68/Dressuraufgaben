#!/usr/bin/env python3
"""Seitenmenü, Reiter A–Z: Wörter aus src/reitsprache.txt & Figuren aus 0490_app-kern.js nach src/app/1740_menue-worte.js schreiben.
Nach jeder Änderung an der Wortliste oder den Figuren:  python3 src/menue_worte.py && python3 src/bauen.py && python3 src/einzelseite_bauen.py
Zeile: [Wort, English, Hinweis, Artikel, Thema, Aufgaben, Figur, Verweis]. Mit --pruefen wird nur verglichen."""
import json, os, re, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L = lambda p: open(os.path.join(root, 'src', p), encoding='utf8').read()
D = {}
for l in L('reitsprache.txt').split('\n'):
    if not l or l[0] == '#': continue
    t, w, e, h, q, r = l.split('|')
    m = re.match(r'(der|die|das) (?!Zügel (?:auf|aus)|Bahn ver)([A-ZÄÖÜ].*|(?:starke|versammelte|freie|kurze|lange|große|halbe|offene|einfache|fliegende|ganze|leichte|weiße) .*)$', w)
    w2 = m[2] if m else w
    D.setdefault(w2.lower(), [w2, e, h, m[1] if m else '', t, r.replace(' ', ''), '', ''])
FIG = {}
K = L('app/0490_app-kern.js'); K = K[K.index('const F=['):]; K = K[:K.index('\n];')]
for n, g, r, d, p in re.findall(r"\{n:'([^']*)',g:'([^']*)',r:\[([^\]]*)\],d:'([^']*)',p:'([^']*)'", K):
    k = n.lower(); FIG[n] = [d, p]
    if k in D: D[k][6] = n; D[k][4] = 'Figur'; D[k][5] = D[k][5] or r.replace(',', '')
    else: D[k] = [n, '', '', '', 'Figur', r.replace(',', ''), n, '']
    # Begriff der FN (Deutschland) verweist auf den österreichischen; Arbeitsnotizen stehen dort auch, sie bleiben draußen
    if g and 'prüfen' not in g:
        if g.lower() in D: D[g.lower()][7] = n
        else: D[g.lower()] = [g, '', '', '', 'Figur', '', '', n]
raus = '/* GEBAUT mit src/menue_worte.py – nicht von Hand ändern */\nwindow.PW_WORTE=' + json.dumps(list(D.values()), ensure_ascii=False, separators=(',', ':')) + ';\nwindow.PW_FIGUREN=' + json.dumps(FIG, ensure_ascii=False, separators=(',', ':')) + ';\n'
p = os.path.join(root, 'src/app/1740_menue-worte.js')
if '--pruefen' in sys.argv:
    ok = os.path.exists(p) and open(p, encoding='utf8').read() == raus
    print('Wörter im Menü: ' + ('passen' if ok else 'passen NICHT, bitte python3 src/menue_worte.py')); sys.exit(0 if ok else 1)
open(p, 'w', encoding='utf8').write(raus); print(len(D), 'Wörter im Menü,', len(raus) // 1024, 'KB')
