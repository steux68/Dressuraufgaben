# 28.11.2026: Kapitel-Kopf auch auf den Pferdewissen-Unterseiten (Gangarten, Skala, Reitsprache, Rassen):
# kleiner grauer Link „← PFERDEWISSEN“, darunter Titelleiste Sand #f2e2b0 mit schwarzem Strich, so breit und hoch (32 px) wie die Reiter.
# Außerdem richtiger <title> für reitsprache.html und „PASSAGE Test“ -> „PASSAGE“ in den Seitentiteln.
# Seit 28.11. abends einzeilig: das ← wandert per Skript links in die Titelleiste (h1), mit feinem Trennstrich.
# Seitenrand 18 px wie in der App (vorher 12 px, Leiste war dadurch breiter).
# Aufruf: python3 src/kapitel_sub_patch.py   (im Repo-Hauptordner)
import re
CSS='''<style id="kapitel-sub-css">/* 28.11.: Kapitel-Kopf wie in der App */
html body{padding-left:18px!important;padding-right:18px!important}
body h1:first-of-type{position:relative!important;padding-left:54px!important}
h1 a.zurueck{position:absolute!important;left:0;top:0;width:44px;height:32px;display:flex!important;align-items:center;justify-content:center;margin:0!important;padding:0!important;font-size:0!important;color:#1a1a1a!important;text-decoration:none!important}
h1 a.zurueck::before{content:'\\2190';font:400 20px/1 Carlito,Calibri,sans-serif;letter-spacing:0}
h1 a.zurueck::after{content:'';position:absolute;right:2px;top:7px;bottom:7px;border-right:1px solid rgba(0,0,0,.25)}
body h1:first-of-type{box-sizing:border-box!important;height:32px!important;min-height:0!important;margin:0 0 4px!important;padding:0 10px 0 54px!important;display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;background:#f2e2b0!important;border-left:4px solid #1a1a1a!important;font:700 14px Carlito,Calibri,sans-serif!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:#1a1a1a!important;line-height:1!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
</style>
<script id="kapitel-sub-js">document.addEventListener('DOMContentLoaded',function(){var a=document.querySelector('a.zurueck'),h=document.querySelector('h1');if(a&&h&&a.parentNode!==h){a.setAttribute('aria-label','Zurück zu Pferdewissen');h.insertBefore(a,h.firstChild);}});</script>'''
TITLES={'reitsprache.html':'Reitsprache Deutsch – English – PASSAGE'}
for p in ('gangarten.html','skala.html','reitsprache.html','rassen.html'):
    s=open(p,encoding='utf-8').read();n=s
    s=re.sub(r'\n?<script id="kapitel-sub-js">.*?</script>','',s,flags=re.S)
    if 'id="kapitel-sub-css"' in s: s=re.sub(r'<style id="kapitel-sub-css">.*?</style>',lambda m:CSS,s,flags=re.S)
    else: s=s.replace('</head>',CSS+'\n</head>',1)
    if p in TITLES: s=re.sub(r'<title>[^<]*</title>','<title>%s</title>'%TITLES[p],s,count=1)
    s=re.sub(r'(<title>[^<]*?) – PASSAGE Test(</title>)',r'\1 – PASSAGE\2',s,count=1)
    s=s.replace('← ','← ').replace('>← PFERDEWISSEN<','>← Pferdewissen<')
    open(p,'w',encoding='utf-8').write(s);print(p,'geändert' if s!=n else 'unverändert')
# Hilfetext in index.html: alter Hinweis „‹ Aufgaben“ -> „← Dressuraufgaben“
f='index.html';t=open(f,encoding='utf-8').read();t2=t.replace('mit „‹ Aufgaben“ geht es zurück.','mit „← Dressuraufgaben“ geht es zurück.')
if t2!=t:open(f,'w',encoding='utf-8').write(t2);print(f,'Hilfetext geändert')
