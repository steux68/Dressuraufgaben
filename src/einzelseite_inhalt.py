"""Liest den Inhalt des Seitenmenüs aus der laufenden App und schreibt src/einzelseite_inhalt.json (für die vier Einzelseiten).
Aufruf nach jeder Änderung am Menü:  python3 src/einzelseite_inhalt.py && python3 src/einzelseite_bauen.py"""
import json, os, subprocess, sys, time
from playwright.sync_api import sync_playwright
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = """()=>{const o=h=>h.replace(/ class="lt15"/g,'');return {logo:o(document.querySelector('#bmP .bmlogo').innerHTML),k:[...document.querySelectorAll('#bmP .bma>li')].map(l=>[l.dataset.k,l.querySelector('.bmv b').textContent,o(l.querySelector('.bmic').innerHTML),[...l.querySelectorAll('.bmt')].map(b=>b.textContent),l.querySelector('.bmg').innerHTML.replace(/ class="(lt|kl)15"/g,'')])}}"""
if __name__ == '__main__':
    srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8769', '-d', root], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    try:
        with sync_playwright() as p:
            g = p.chromium.launch().new_page(viewport={'width': 384, 'height': 783}); g.goto('http://localhost:8769/index.html')
            g.wait_for_function("!!window.bmAuf&&!!document.querySelector('#bmP li[data-k=m] .bmg')", timeout=15000)
            open(os.path.join(root, 'src/einzelseite_inhalt.json'), 'w', encoding='utf8').write(json.dumps(g.evaluate(JS), ensure_ascii=False, indent=1) + '\n')
    finally: srv.terminate()
    print('einzelseite_inhalt.json geschrieben')
