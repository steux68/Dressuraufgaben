"""PASSAGE · Größenvergleich: Seitenfotos einmal von Wikimedia Commons laden, mit Urheber & Lizenz.

Läuft als GitHub Action (.github/workflows/zeit-bilder.yml), Ergebnis auf Branch zeit-bilder.
Zwei Schritte, gesteuert über src/groesse_bilder.json:
  1. Einträge ohne "datei": alle frei lizenzierten Commons-Bilder der Wikipedia-Artikel
     als Kandidaten sammeln -> img/groesse/_kandidaten/<slug>__<n>.jpg (330 px) + kandidaten.json
  2. Einträge mit "datei": genau diese Commons-Datei laden -> img/groesse/<slug>.jpg (1400 px)
     und Urheber, Lizenz, Link in img/groesse/credits.json schreiben.
Frei heißt: gemeinfrei, CC0, CC BY, CC BY-SA."""
import json, os, re, html, time, urllib.request, urllib.parse

UA = {'User-Agent': 'PASSAGE-a-x/1.0 (https://github.com/steux68/Dressuraufgaben; steux@steux.com)'}
FREE = re.compile(r'(?i)public domain|^pd\b|cc0|cc[ -]by')
SKIP = re.compile(r'(?i)\.(svg|gif|webm|ogv|ogg|oga|mp3|wav|pdf|djvu)$|logo|flag|icon|wappen|coat_of_arms|commons-|wiki|symbol|edit-|question_book|ambox|disambig|padlock|portal|loudspeaker')

def get(u):
    for k in range(4):
        try:
            return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read()
        except Exception as x:
            if '429' in str(x) or 'timed out' in str(x):
                time.sleep(5 * (k + 1)); continue
            raise
    raise RuntimeError('zu viele Versuche: ' + u)

def js(u): return json.loads(get(u))
def clean(h):
    h = re.sub(r'<[^>]+>', '', h or '')
    return re.sub(r'\s+', ' ', html.unescape(h)).strip()

def info(fn, width):
    q = js('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo'
           f'&iiprop=url|extmetadata|size&iiurlwidth={width}&titles=' + urllib.parse.quote('File:' + fn))
    p = list(q['query']['pages'].values())[0]
    if 'imageinfo' not in p: return None
    ii = p['imageinfo'][0]; md = ii.get('extmetadata', {})
    return {'datei': fn, 'thumb': ii.get('thumburl') or ii['url'], 'w': ii.get('width'), 'h': ii.get('height'),
            'urheber': clean(md.get('Artist', {}).get('value', ''))[:160] or 'unbekannt',
            'lizenz': clean(md.get('LicenseShortName', {}).get('value', '')),
            'lizenz_url': md.get('LicenseUrl', {}).get('value', ''), 'quelle': ii.get('descriptionurl', ''),
            'beschreibung': clean(md.get('ImageDescription', {}).get('value', ''))[:160]}

spec = json.load(open('src/groesse_bilder.json', encoding='utf8'))
os.makedirs('img/groesse/_kandidaten', exist_ok=True)
cp, kp = 'img/groesse/credits.json', 'img/groesse/_kandidaten/kandidaten.json'
credits = json.load(open(cp, encoding='utf8')) if os.path.exists(cp) else {}
kand = {}
log = []
for e in spec:
    s = e['slug']
    if e.get('datei'):
        if s in credits and credits[s]['datei'] == e['datei']: continue
        i = info(e['datei'], 1400)
        if not i or not FREE.search(i['lizenz']):
            log.append(f"{s}: {e['datei']} nicht gefunden oder nicht frei ({i and i['lizenz']})"); continue
        open(f'img/groesse/{s}.jpg', 'wb').write(get(i['thumb']))
        i.pop('thumb'); i['t'] = e['t']; credits[s] = i
        log.append(f"{s}: geladen {e['datei']} · {i['lizenz']}")
        continue
    seen, n = set(), 0
    for w in e['w']:
        lg, t = w.split(':', 1)
        try:
            q = js(f'https://{lg}.wikipedia.org/w/api.php?action=query&format=json&prop=images|pageimages&piprop=name'
                   '&imlimit=40&redirects=1&titles=' + urllib.parse.quote(t))
        except Exception as x:
            log.append(f'{s}: {w} Fehler {x}'); continue
        for p in q['query']['pages'].values():
            names = ([p['pageimage']] if p.get('pageimage') else []) + [i['title'].split(':', 1)[1].replace(' ', '_') for i in p.get('images', [])]
            for fn in names:
                if fn in seen or SKIP.search(fn) or n >= 6: continue
                seen.add(fn)
                try: i = info(fn, 330)
                except Exception as x: log.append(f'{s}: {fn} Fehler {x}'); continue
                if not i or not FREE.search(i['lizenz']): continue
                n += 1
                open(f'img/groesse/_kandidaten/{s}__{n}.jpg', 'wb').write(get(i['thumb']))
                i.pop('thumb'); i['n'] = n; i['artikel'] = w
                kand.setdefault(s, []).append(i)
    for sq in e.get('suche', []):
        try:
            q = js('https://commons.wikimedia.org/w/api.php?action=query&format=json&list=search&srnamespace=6&srlimit=20&srsearch=' + urllib.parse.quote(sq))
        except Exception as x:
            log.append(f'{s}: Suche {sq} Fehler {x}'); continue
        if 'query' not in q:
            log.append(f'{s}: Suche {sq} ohne Ergebnis {str(q)[:200]}'); time.sleep(3); continue
        for r in q['query']['search']:
            fn = r['title'].split(':', 1)[1].replace(' ', '_')
            if fn in seen or SKIP.search(fn) or n >= 32: continue
            seen.add(fn)
            try: i = info(fn, 330)
            except Exception as x: log.append(f'{s}: {fn} Fehler {x}'); continue
            if not i or not FREE.search(i['lizenz']): continue
            n += 1
            open(f'img/groesse/_kandidaten/{s}__{n}.jpg', 'wb').write(get(i['thumb']))
            i.pop('thumb'); i['n'] = n; i['artikel'] = 'suche:' + sq
            kand.setdefault(s, []).append(i)
    log.append(f'{s}: {n} Kandidaten')
json.dump(credits, open(cp, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
json.dump(kand, open(kp, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
open('img/groesse/_kandidaten/log.txt', 'w', encoding='utf8').write('\n'.join(log) + '\n')
print('\n'.join(log))
