"""PASSAGE · Rundgang durch alle Ansichten (Audit P5, 29.11.2026).

Öffnet die App wie ein Handy (390 × 844, Touch), geht durch R1–R6 (Lernen, Spiel, Theorie mit allen Unterreitern),
alle Pferdewissen-Themen und alle Unterseiten. Schlägt fehl bei
  - JavaScript-Fehlern
  - sichtbaren Wörtern, die nicht in die App gehören (Entwurf, Demo, ungeprüfte Quellen …).
Aufruf im Repo-Ordner:  python3 tests/rundgang.py
Braucht:  pip install playwright && python3 -m playwright install chromium
"""
import os,sys,re,subprocess,time,json
from playwright.sync_api import sync_playwright
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
bad=re.compile(r'(?i)\bdemo\b|entwurf|pferdekrankheit|Wikipedia / Wikimedia|noch zu prüfen|noch zu klären|coming soon')
CHROME='/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') and not os.environ.get('CI') else None
srv=subprocess.Popen([sys.executable,'-m','http.server','8765','-d',root],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
errs=[];hits=[];seen=0
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=CHROME,args=['--no-sandbox'])
  c=b.new_context(viewport={'width':390,'height':844},has_touch=True,reduced_motion='reduce')
  c.route(re.compile(r'^https?://(?!localhost)'),lambda r:r.abort())
  pg=c.new_page()
  pg.on('pageerror',lambda e:errs.append(('pageerror',str(e))))
  pg.on('console',lambda m:m.type=='error' and 'net::' not in m.text and 'Failed to load' not in m.text and errs.append(('console',m.text)))
  def chk(lbl):
   global seen
   t=pg.evaluate('document.body.innerText');seen+=1
   for m in bad.finditer(t): hits.append((lbl,t[max(0,m.start()-50):m.end()+30].replace('\n',' ')))
  pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(800);chk('start')
  for n in range(1,7):
   pg.goto(f'http://localhost:8765/index.html#r{n}');pg.wait_for_timeout(400)
   for bid in ['mLearn','mGame','mTheo']:
    el=pg.query_selector('#'+bid)
    if el and el.is_visible(): el.click();pg.wait_for_timeout(300);chk(f'r{n}/{bid}')
    if bid=='mTheo' and el and el.is_visible():
     for sb in pg.query_selector_all('#theo .sub button'):
      if sb.is_visible(): sb.click();pg.wait_for_timeout(200);chk(f'r{n}/theo/'+(sb.inner_text()))
  # Viereck (24.12.2026): in Lernen, Spiel, Figuren & Figuren-Spiel immer oben & überall genau gleich groß, auch beim Blättern (RAHMEN 12)
  VE="""()=>{const e=[...document.querySelectorAll('#stage .arena rect,#thArena rect')].find(x=>x.getClientRects().length),r=e&&e.getBoundingClientRect();return r?[Math.round(r.top),Math.round(r.height)]:null}"""
  for n in (1,5):
   pg.goto(f'http://localhost:8765/index.html#r{n}');pg.reload();pg.wait_for_timeout(900);V={}
   def mess(k,klick,mal,warte=60):
    for z in range(mal+1):
     V.setdefault(k,set()).add(tuple(pg.evaluate(VE) or ()))
     if z<mal: pg.evaluate(f"document.querySelector('{klick}').click()");pg.wait_for_timeout(warte)
   for bid,k,klick,mal in [('mLearn','Lernen','#nx',26),('mGame','Spiel','#opts .opt',1),('mLearn','Lernen','#nx',3),('mTheo','Figuren','#thNx',11),('thsG','Figuren-Spiel','#thOpts .opt',1)]:
    pg.click('#'+bid);pg.wait_for_timeout(700);mess(k,klick,mal)
   alle=set().union(*V.values())
   if len(alle)!=1 or min(alle)==() or min(alle)[0]>160: errs.append(('Viereck nicht überall gleich groß & oben',f'r{n} {V}'))
  pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(500)
  ids=pg.evaluate("[...document.querySelectorAll('button[id^=ths]')].map(b=>b.id)")
  for i in ids:
   pg.evaluate("typeof openWissen==='function'&&openWissen()");pg.wait_for_timeout(150)
   pg.evaluate(f"document.getElementById('{i}').click()");pg.wait_for_timeout(350);chk('wissen/'+i)
  # Selbsttest «aus dem Kopf» (29.12.2026): vor dem Aufdecken weder Text noch Weg, danach beides; Zeichnen deckt auf
  WEG="[document.querySelectorAll('#paths path[marker-end]').length,document.getElementById('tx').textContent!==S[i][1]]"
  for n in range(1,7):
   pg.goto(f'http://localhost:8765/index.html#r{n}');pg.reload();pg.wait_for_timeout(700);pg.evaluate('openTest(T.id)');pg.wait_for_timeout(200);pg.click('#qz')
   for k in range(pg.evaluate('S.length')):
    if pg.evaluate(WEG)!=[0,True]: errs.append(('Selbsttest verrät die Lösung',f'r{n} Lektion {k+1}'))
    pg.click('#tx')
    if pg.evaluate(WEG)!=[1 if pg.evaluate('!!S[i][3]') else 0,False]: errs.append(('Selbsttest deckt nicht auf',f'r{n} Lektion {k+1} {pg.evaluate(WEG)} {pg.evaluate("[ct.textContent,shown,ende,quiz]")}'))
    pg.evaluate("document.getElementById('nx').click()")
  # Bildquellen in Wunder (29.12.2026): kein Bild ohne Nachweis
  offen=pg.evaluate("GAL.filter(x=>/noch zu (klären|prüfen)/.test(x.l)).map(x=>x.f)")
  if offen: errs.append(('Bildquelle offen',str(offen)[:200]))
  # Lernweg (29.12.2026): Text passt auf jeder Karte, Schlusskarte, Stelle gemerkt, Fehler üben, plausible Antworten, Viereck bleibt gleich
  for n in range(1,7):
   pg.goto(f'http://localhost:8765/index.html#r{n}');pg.reload();pg.wait_for_timeout(700);pg.evaluate("openTest(T.id)");pg.wait_for_timeout(200);V0=pg.evaluate(VE)
   eng=pg.evaluate("(()=>{const r=[],c=document.querySelector('#learn .card');for(let k=0;k<S.length;k++){if(c.scrollHeight>c.clientHeight+1)r.push(k+1);nx.click()}return r})()")
   if eng: errs.append(('Text passt nicht in die Karte',f'r{n} {eng}'))
   if not pg.evaluate("ende&&!wg.hidden"): errs.append(('Schlusskarte fehlt',f'r{n}'))
   pg.wait_for_timeout(100)
   if pg.evaluate(VE)!=V0: errs.append(('Viereck springt auf der Schlusskarte',f'r{n}'))
   pg.evaluate("nx.click();nx.click();nx.click()");pg.reload();pg.wait_for_timeout(700)
   if pg.evaluate('i')!=2: errs.append(('Stelle nicht gemerkt',f"r{n} {pg.evaluate('i')}"))
   if pg.evaluate("S.some((s,k)=>{for(let z=0;z<20;z++){const f=falsche(k);if(f.length!==2||f.some(x=>x[1]===s[1])||f[0][1]===f[1][1])return true}return false})"): errs.append(('Falsche Antworten doppelt oder richtig',f'r{n}'))
   pg.click('#mGame');pg.evaluate("S.forEach((s,k)=>{[...document.querySelectorAll('#opts .opt')].find(o=>(k===1||k===4)?!o.dataset.right:o.dataset.right).click();gn.click()})");pg.wait_for_timeout(600)
   if pg.evaluate("[miss.length,document.querySelectorAll('#opts .fl .opt').length]")!=[2,2]: errs.append(('Fehlerliste stimmt nicht',f'r{n}'))
   if pg.evaluate(VE)!=V0: errs.append(('Viereck springt beim Ergebnis',f'r{n} {V0} {pg.evaluate(VE)}'))
   pg.evaluate("fu.click()")
   if pg.evaluate("[rd.length,gk]")!=[2,1]: errs.append(('Fehler üben startet nicht',f'r{n}'))
  # Seitenmenü: öffnen, aufklappen, von einer Aufgabe zur anderen springen, Zurück schließt nur das Menü
  pg.goto('http://localhost:8765/index.html#r1');pg.wait_for_timeout(300);pg.reload()
  pg.wait_for_function("window.bmAuf&&!document.getElementById('bmG').classList.contains('weg')",timeout=8000)
  menue=lambda ok,l:ok or errs.append(('Seitenmenü',l))
  pg.click('#bmG');pg.wait_for_timeout(500);chk('seitenmenue');menue(pg.evaluate("bmAuf()"),'geht nicht auf')
  pg.evaluate("document.querySelectorAll('#bmP .bmt')[3].click()");pg.wait_for_timeout(2500);menue(pg.evaluate("location.hash")=='#r3','springt nicht zu R3')
  pg.click('#bmG');pg.wait_for_timeout(500);pg.go_back();pg.wait_for_timeout(700)
  menue(pg.evaluate("!bmAuf()&&location.hash==='#r3'"),'Zurück schließt nicht nur das Menü')
  for f in ['gangarten','rassen','skala','reitsprache','theorie']:
   pg.goto(f'http://localhost:8765/{f}.html');pg.wait_for_timeout(500);chk(f)
  # Einzelseiten: gleiches Seitenmenü wie auf der Startseite, Sprung in die App
  sys.path.insert(0,os.path.join(root,'src'));from einzelseite_inhalt import JS
  pg.goto('http://localhost:8765/index.html');pg.wait_for_function("!!window.bmAuf&&document.querySelectorAll('#bmP .bmg').length===5");nur=lambda d:[[k,n,L,g] for k,n,_,L,g in d['k']]
  soll=nur(pg.evaluate(JS))
  # Reiter im Pferdewissen: vier, je drei Themen, Karte immer gleich hoch
  pg.evaluate("document.querySelector('nav.tabA [data-k=w]').click()");pg.wait_for_timeout(800)
  r=pg.evaluate("""[...document.querySelectorAll('#pwR button')].map(b=>{b.click();return [[...document.querySelectorAll('#p-w .tile.wrow')].filter(e=>e.offsetHeight).length,document.getElementById('p-w').offsetHeight]})""")
  menue(len(r)==4 and all(x[0]==3 for x in r) and len({x[1] for x in r})==1,f'Reiter im Pferdewissen: {r}')
  for f in ['gangarten','rassen','skala','reitsprache']:
   pg.goto(f'http://localhost:8765/{f}.html');pg.wait_for_function("!!window.bmAuf&&document.querySelectorAll('#bmP .bmg').length===5")
   menue(nur(pg.evaluate(JS))==soll,f+': Menü anders als auf der Startseite (src/einzelseite_inhalt.py & einzelseite_bauen.py ausführen)')
   menue(pg.evaluate("document.querySelectorAll('#bmG').length")==1,f+': nicht genau eine Lasche')
  pg.click('#bmG');pg.wait_for_timeout(400);pg.evaluate("document.querySelectorAll('#bmP .bmt')[2].click()");pg.wait_for_timeout(3000)
  menue(pg.evaluate("location.hash")=='#r2','Sprung von der Einzelseite zu R2 geht nicht')
  menue(subprocess.call([sys.executable,os.path.join(root,'src','einzelseite_bauen.py'),'--pruefen'])==0,'einzelseite.js/.css nicht neu gebaut')
  # Übersicht mit drei Reitern (01.01.2027): A–Z, Karte mit Sprung zur Figur, Fragen haben alle ein Ziel, Suche; Startseite & Einzelseite
  menue(subprocess.call([sys.executable,os.path.join(root,'src','menue_worte.py'),'--pruefen'])==0,'Wörter im Menü nicht neu gebaut')
  for f in ['index','gangarten']:
   pg.goto(f'http://localhost:8765/{f}.html');pg.wait_for_function("document.querySelectorAll('#bmT button').length===3",timeout=15000);pg.evaluate("bmG.click()");pg.wait_for_timeout(500)
   z=pg.evaluate("""()=>{const T=[...document.querySelectorAll('#bmT button')],n=q=>document.querySelectorAll('#bmP '+q).length;T[1].click();const a=n('.bmz'),b=n('.bmh')===document.querySelectorAll('#bmL i').length;T[2].click();
    let ohne=0;document.querySelectorAll('#bmP .bmz').forEach(x=>{x.click();if(!document.querySelector('#bmP .bme.auf .bmn'))ohne++;});const q=n('.bmz'),I=document.getElementById('bmI');I.value='canter';I.dispatchEvent(new Event('input'));const s=n('.bmz');I.value='';I.dispatchEvent(new Event('input'));T[1].click();return [a>280,b,q>=17,ohne,s>5]}""")
   menue(z==[True,True,True,0,True],f'Übersicht {f}: {z}')
   pg.evaluate("[...document.querySelectorAll('#bmP .bmz')].find(x=>x.textContent.startsWith('Tourenwechsel')).click()");pg.click('#bmP .bme.auf .bmn')
   try:pg.wait_for_function("typeof view!=='undefined'&&view==='test'&&document.getElementById('theo').innerText.toUpperCase().includes('TOURENWECHSEL')",timeout=9000)
   except Exception:menue(False,f'Übersicht {f}: Sprung zur Figur geht nicht')
  # Kein Prüfungsversprechen (01.01.2027): Hinweis unter den Fragen & in der Info, Ergebnis ohne „bestanden“
  pg.goto('http://localhost:8765/index.html');pg.wait_for_function("window.THEO_READY&&document.querySelector('.sinote')",timeout=15000);pg.evaluate("openTest('R4');document.getElementById('mTheo').click();document.getElementById('thsQ').click()");pg.wait_for_timeout(500)
  menue(pg.evaluate("(e=>e.getClientRects().length>0&&/nicht vom OEPS/.test(e.textContent))(document.querySelector('.sinote'))"),'Hinweis unter den Fragen fehlt')
  pg.evaluate("document.querySelectorAll('.siseg button')[1].click();for(let i=0;i<20;i++)document.querySelector('#thQopts .opt').click()");pg.wait_for_timeout(300)
  menue(pg.evaluate("(t=>/von 20 richtig/.test(t)&&!/estanden/.test(t))(document.querySelector('#thQuest .sperg').textContent)"),'20 Fragen: Ergebnis sagt bestanden oder fehlt')
  menue(pg.evaluate("/Alle Fragen zur Theorie sind eigene Übungsfragen/.test(document.getElementById('info').textContent)"),'Hinweis in der Info fehlt')
  # Mein Ziel (01.01.2027): Aufgabe wählen, drei Wege, Schritt öffnen, zurück auf die Seite, Stand gemerkt
  pg.goto('http://localhost:8765/index.html');pg.evaluate("localStorage.removeItem('pa_ziel')");pg.reload();pg.wait_for_function("document.querySelector('#pzPop .mz3')&&document.querySelector('#pwR')",timeout=15000)
  pg.evaluate("document.querySelector('nav.tabA [data-k=a]').click()");pg.wait_for_timeout(900);pg.click('.pzgo');pg.wait_for_timeout(400);pg.click('#pzPop .mzs[data-t=R1]');chk('mein-ziel')
  n={w:(pg.click(f'#mzW [data-w={w}]'),pg.evaluate("document.querySelectorAll('#pzPop .mzk').length"))[1] for w in 'kap'};menue(n=={'k':3,'a':19,'p':8},f'Mein Ziel: Schritte {n}')
  pg.click('#pzPop .mzgo');pg.wait_for_timeout(1200);menue(pg.evaluate("view==='wissen'&&pzPop.hidden"),'Mein Ziel: Weiter öffnet das Viereck nicht')
  pg.evaluate("document.getElementById('backBtn').click()");pg.wait_for_timeout(1200);menue(pg.evaluate("!pzPop.hidden&&document.querySelectorAll('#pzPop li.ok').length===1"),'Mein Ziel: Zurück führt nicht auf die Seite oder ohne Haken')
  pg.go_back();pg.wait_for_timeout(700);menue(pg.evaluate("pzPop.hidden&&view==='home'"),'Mein Ziel: Zurück-Taste schließt nicht')
  b.close()
finally: srv.terminate()
print('views checked:',seen,'| ths buttons:',ids)
print('JS errors:',len(errs));[print(' ',e) for e in errs[:10]]
print('hits:',len(hits));[print(' ',h) for h in hits[:40]]
banner=subprocess.call([sys.executable,os.path.join(root,'tests','banner_check.py')])
sys.exit(1 if errs or hits or banner else 0)
