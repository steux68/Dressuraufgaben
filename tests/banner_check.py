#!/usr/bin/env python3
"""BANNER FEST: „Was PASSAGE bietet“ & „Mein Ziel“ (DOCH!) sind immer gleich groß. Gleiche Datei in beiden Apps.
Misst im Browser nach und bricht ab, wenn etwas abweicht. Läuft mit rundgang.py bei jedem Push.
Die Maße ändern nur, wenn Steuart es ausdrücklich sagt: dann in banner-fest.css, hier & in der anderen App."""
import os, re, sys, glob, threading, functools, http.server
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOLL = {'Linie bis Linie': 97.5, 'Inhalt hoch': 60, 'Symbol links': 16, 'Symbol breit': 44, 'Symbol hoch': 46,
        'Text links': 72, 'Pfeilkreis': 26, 'Titelschrift': 22}
DOCH = os.path.exists(os.path.join(ROOT, 'src/app/2510_banner-fest.css'))
ID, K = ('szC', 'szgo szbaum szt szpf'.split()) if DOCH else ('pzC', 'pzgo pzbaum pzt pzpf'.split())
fehler = []

# 1. Nur eine Datei darf das Banner gestalten (Tastatur-Fokus ausgenommen)
for f in sorted(glob.glob(ROOT + '/src/app/*.css')):
    if f.endswith('banner-fest.css'):
        continue
    css = re.sub(r'/\*.*?\*/', '', open(f, encoding='utf8').read(), flags=re.S)
    for sel in (x.rsplit('}', 1)[-1] for x in css.split('{')[:-1]):  # ohne Regex: bei eingebauten Schriften dauerte das Minuten
        for teil in sel.split(','):
            if '#' + ID in teil and 'focus-visible' not in teil:
                fehler.append('%s gestaltet das Banner (%s): gehört in banner-fest.css' % (os.path.basename(f), teil.strip()[:60]))

JS = """([id,k,doch])=>{const c=document.getElementById(id);if(!c)return null;const r=e=>e.getBoundingClientRect(),q=x=>c.querySelector('.'+x);
const n=c.nextElementSibling,L=x=>r(c).left;let oben,unten;
if(doch){const a=getComputedStyle(c,'::after'),t=r(c).top+parseFloat(a.top);oben=t-1.5;unten=t+parseFloat(a.height);}/* seit 01.01.2027 die sichtbare Karte (96 px + 1,5), vorher zwei unsichtbare Linien an derselben Stelle */
else{oben=r(document.getElementById('p-title')).bottom-1.5;unten=r(c).top+parseFloat(getComputedStyle(c,'::after').top);}
return {'Linie bis Linie':unten-oben,'Inhalt hoch':r(q(k[0])).height,'Symbol links':r(q(k[1])).left,'Symbol breit':r(q(k[1])).width,'Symbol hoch':r(q(k[1])).height,
'Text links':r(q(k[2])).left,'Pfeilkreis':r(q(k[3])).width,'Titelschrift':parseFloat(getComputedStyle(c.querySelector('b')).fontSize)}}"""


class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch()
    for breit in (360, 412):
        for ziel in ((False, True) if DOCH else (False,)):
            c = b.new_context(viewport={'width': breit, 'height': 733}, service_workers='block', reduced_motion='reduce')
            c.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort())
            if ziel:
                c.add_init_script("localStorage.setItem('deutsch.v1',JSON.stringify({ziel:[{l:'A1',t:null},{l:'B1',t:null}]}))")
            g = c.new_page()
            g.goto('http://127.0.0.1:%d/index.html?v=1' % srv.server_port)
            g.wait_for_selector('#' + ID + ' .' + K[2] + ' b', state='attached', timeout=20000)
            g.wait_for_timeout(4000)
            ist = g.evaluate(JS, [ID, K, DOCH])
            for name, soll in SOLL.items():
                if ist[name] is None or not abs(ist[name] - soll) <= 0.75:
                    fehler.append('%d px breit%s: %s ist %.1f statt %s' % (breit, ', mit Ziel' if ziel else '', name, ist[name] if ist[name] is not None else float('nan'), soll))
            c.close()
    b.close()
if fehler:
    print('BANNER VERÄNDERT (Regel „Banner FEST“ in RAHMEN_DESIGN_GEMEINSAM.md):')
    for f in fehler:
        print('  ' + f)
    sys.exit(1)
print('Banner fest: alle Maße stimmen')
