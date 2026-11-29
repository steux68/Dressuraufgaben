"""PASSAGE · Audit P7 (29.11.2026): Tipp-Flächen mindestens 44 px, Aussehen bleibt gleich.

- .hitx (die vorhandene 44-px-Hilfe) liegt jetzt über den Nachbarn (z-index:1),
  sonst schluckt das Element darunter oder daneben den Tipp.
- "Quelle ↗": unsichtbar größere Fläche.
- Antwortknöpfe, Eingabefelder: mindestens 44 px hoch.
- Viereck-Buchstaben: unsichtbarer Kreis von etwa 44 px hinter jedem Buchstaben.
- Unterseiten (Gangarten): Play/Schritt-Kreis hatte die Fläche, aber ohne position:relative.
Aufruf im Repo-Ordner: python3 src/tap44_patch.py
"""
import re

CSS = ('<style id="tap44">/* 29.11. Audit P7: Tipp-Flächen ≥ 44 px, Aussehen gleich */'
       '.hitx{z-index:1}'
       'a.go{position:relative}a.go::after{content:"";position:absolute;inset:-12px -6px}'
       'html .hitx::after{height:44px!important}html .opt{min-height:44px!important}'
       'html .viIn,html #q{min-height:44px!important;box-sizing:border-box}'
       '.vl .vhit{fill:transparent!important;stroke:none!important;pointer-events:all}'
       '.rnd{position:relative}.rnd::before{content:"";position:absolute;inset:-8px}'
       '</style>')

def patch(path, js=False):
    s = open(path, encoding='utf8').read()
    if 'id="tap44"' in s:
        print(path, 'schon gepatcht'); return
    assert s.count('</head>') == 1
    s = s.replace('</head>', CSS + '</head>')
    if js:
        a = "g.innerHTML='<circle cx=\"'+l[1]+'\" cy=\"'+l[2]+'\" r=\"'+(l[0]==='X'?7.6:5.8)+'\"/>"
        assert s.count(a) == 1, 'Viereck-Code nicht gefunden'
        s = s.replace(a, "g.innerHTML='<circle class=\"vhit\" cx=\"'+l[1]+'\" cy=\"'+l[2]+'\" r=\"24\"/><circle cx=\"'+l[1]+'\" cy=\"'+l[2]+'\" r=\"'+(l[0]==='X'?7.6:5.8)+'\"/>")
    open(path, 'w', encoding='utf8').write(s)
    print(path, 'ok')

patch('index.html', js=True)
for f in ['gangarten.html', 'rassen.html', 'reitsprache.html', 'skala.html']:
    patch(f)
