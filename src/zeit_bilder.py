"""PASSAGE · Zeitleiste: Bilder einmal von Wikimedia Commons laden, mit Urheber & Lizenz.

Aufruf im Repo-Ordner:  python3 src/zeit_bilder.py
Nimmt pro Eintrag in src/zeit_bilder.json das Hauptbild des ersten Wikipedia-Artikels,
das auf Commons liegt UND frei lizenziert ist (gemeinfrei, CC0, CC BY, CC BY-SA).
Ergebnis: img/zeit/<slug>.jpg (640 px breit) und img/zeit/credits.json."""
import json, os, re, html, urllib.request, urllib.parse

UA = {'User-Agent': 'PASSAGE-a-x/1.0 (https://github.com/steux68/Dressuraufgaben; steux@steux.com)'}
FREE = re.compile(r'(?i)public domain|^pd\b|cc0|cc[ -]by')

def get(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read()

def clean(h):
    h = re.sub(r'<[^>]+>', '', h or '')
    return re.sub(r'\s+', ' ', html.unescape(h)).strip()

spec = json.load(open('src/zeit_bilder.json', encoding='utf8'))
os.makedirs('img/zeit', exist_ok=True)
cp = 'img/zeit/credits.json'
credits = json.load(open(cp, encoding='utf8')) if os.path.exists(cp) else {}
log = []
for e in spec:
    if e['slug'] in credits:
        continue
    done = False
    for w in e['w']:
        lg, t = w.split(':', 1)
        try:
            j = json.loads(get(f'https://{lg}.wikipedia.org/api/rest_v1/page/summary/' + urllib.parse.quote(t, safe='')))
        except Exception as x:
            log.append(f"{e['slug']}: {w} Fehler {x}"); continue
        src = (j.get('originalimage') or j.get('thumbnail') or {}).get('source', '')
        if '/wikipedia/commons/' not in src:
            log.append(f"{e['slug']}: {w} kein Commons-Bild"); continue
        fn = urllib.parse.unquote(re.search(r'/commons/(?:thumb/)?[0-9a-f]/[0-9a-f]{2}/([^/]+)', src).group(1))
        q = json.loads(get('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo'
                           '&iiprop=url|extmetadata&iiurlwidth=640&titles=' + urllib.parse.quote('File:' + fn)))
        ii = list(q['query']['pages'].values())[0].get('imageinfo', [{}])[0]
        md = ii.get('extmetadata', {})
        lic = clean(md.get('LicenseShortName', {}).get('value', ''))
        if not FREE.search(lic):
            log.append(f"{e['slug']}: {fn} Lizenz '{lic}' nicht frei"); continue
        data = get(ii.get('thumburl') or ii['url'])
        open(f"img/zeit/{e['slug']}.jpg", 'wb').write(data)
        credits[e['slug']] = {
            't': e['t'], 'datei': fn,
            'urheber': clean(md.get('Artist', {}).get('value', ''))[:160] or 'unbekannt',
            'lizenz': lic, 'lizenz_url': md.get('LicenseUrl', {}).get('value', ''),
            'quelle': ii.get('descriptionurl', ''), 'artikel': w}
        log.append(f"{e['slug']}: OK {fn} · {lic}"); done = True; break
    if not done:
        log.append(f"{e['slug']}: KEIN BILD")
json.dump(credits, open(cp, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print('\n'.join(log))
