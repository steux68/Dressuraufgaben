# 28.11.2026: Kapitel-Kopf auch auf den Pferdewissen-Unterseiten (Gangarten, Skala, Reitsprache, Rassen):
# kleiner grauer Link „← PFERDEWISSEN“, darunter Titelleiste Sand #f2e2b0 mit schwarzem Strich, so breit und hoch (32 px) wie die Reiter.
# Außerdem richtiger <title> für reitsprache.html und „PASSAGE Test“ -> „PASSAGE“ in den Seitentiteln.
# Aufruf: python3 src/kapitel_sub_patch.py   (im Repo-Hauptordner)
import re
CSS='''<style id="kapitel-sub-css">/* 28.11.: Kapitel-Kopf wie in der App */
a.zurueck{display:flex!important;align-items:center;height:28px;margin:0!important;padding:0!important;font:700 12px Carlito,Calibri,sans-serif!important;letter-spacing:.12em!important;text-transform:uppercase;color:#777!important;text-decoration:none!important}
body h1:first-of-type{box-sizing:border-box!important;height:32px!important;min-height:0!important;margin:0 0 4px!important;padding:0 10px!important;display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;background:#f2e2b0!important;border-left:4px solid #1a1a1a!important;font:700 14px Carlito,Calibri,sans-serif!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:#1a1a1a!important;line-height:1!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
</style>'''
TITLES={'reitsprache.html':'Reitsprache Deutsch – English – PASSAGE'}
for p in ('gangarten.html','skala.html','reitsprache.html','rassen.html'):
    s=open(p,encoding='utf-8').read();n=s
    if 'id="kapitel-sub-css"' in s: s=re.sub(r'<style id="kapitel-sub-css">.*?</style>',lambda m:CSS,s,flags=re.S)
    else: s=s.replace('</head>',CSS+'\n</head>',1)
    if p in TITLES: s=re.sub(r'<title>[^<]*</title>','<title>%s</title>'%TITLES[p],s,count=1)
    s=re.sub(r'(<title>[^<]*?) – PASSAGE Test(</title>)',r'\1 – PASSAGE\2',s,count=1)
    s=s.replace('← ','← ').replace('>← PFERDEWISSEN<','>← Pferdewissen<')
    open(p,'w',encoding='utf-8').write(s);print(p,'geändert' if s!=n else 'unverändert')
# Hilfetext in index.html: alter Hinweis „‹ Aufgaben“ -> „← Dressuraufgaben“
f='index.html';t=open(f,encoding='utf-8').read();t2=t.replace('mit „‹ Aufgaben“ geht es zurück.','mit „← Dressuraufgaben“ geht es zurück.')
if t2!=t:open(f,'w',encoding='utf-8').write(t2);print(f,'Hilfetext geändert')
