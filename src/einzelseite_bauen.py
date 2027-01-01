"""Baut einzelseite.js & einzelseite.css (gemeinsam für gangarten, skala, reitsprache, rassen) aus den Teilen des Seitenmenüs.
Mit --pruefen wird nur verglichen."""
import json, os, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L = lambda p: open(os.path.join(root, 'src', p), encoding='utf8').read()
kopf = '/* GEBAUT mit src/einzelseite_bauen.py – nicht von Hand ändern */\n'
D = json.dumps(json.loads(L('einzelseite_inhalt.json')), ensure_ascii=False, separators=(',', ':'))
js = kopf + L('app/1500_seitenmenue.js') + '\n(function(){const D=' + D + ';\n' + L('einzelseite_menue.js') + '})();\n' + L('app/1590_menue-knopf.js') + '\n' + L('app/1740_menue-worte.js') + L('app/1742_menue-drei.js')
css = kopf + L('app/1500_seitenmenue.css') + '\n' + '\n'.join(z for z in L('app/1510_ein-kopf.css').split('\n') if z.startswith('#bmP')) + '\n' + '\n'.join(z for f in ('app/1710_titel-linie.css', 'app/1720_wissen-reiter.css') for z in L(f).split('\n') if '#bmP' in z) + '\n' + L('einzelseite.css') + '\n' + L('app/1590_menue-knopf.css') + '\n' + L('app/1741_menue-drei.css')
schlecht = 0
for n, t in (('einzelseite.js', js), ('einzelseite.css', css)):
    p = os.path.join(root, n)
    if '--pruefen' in sys.argv:
        if not os.path.exists(p) or open(p, encoding='utf8').read() != t: schlecht = 1; print(n, 'passt NICHT, bitte python3 src/einzelseite_bauen.py ausführen')
    else: open(p, 'w', encoding='utf8').write(t); print(n, len(t) // 1024, 'KB')
sys.exit(schlecht)
