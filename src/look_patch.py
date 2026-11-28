# 28.11.2026: Look-Audit (AUDIT_LOOK_2026-11-28.md), Punkte 1–3:
# Schriftgrößen nur 12/14/16 (Reiter 13 -> 14, Einleitung 13,65 -> 14, Unterseiten-Reiter Browser-Standard -> 14, rote Labels 11 -> 12),
# Reihen mit 4+ Reitern 12 px (sonst abgeschnitten bei 320 px), 2–3 Reiter 14 px.
# Versal-Labels einheitlich .12em gesperrt, Nummern-Kreise R1–R6 grau wie DOCH (Neon heißt nur „aktiv“).
# Knöpfe: klein 32 px (Üben/Öffnen, Prüfung: 20 Fragen), groß 44 px.
# Aufruf: python3 src/look_patch.py NEUE_VERSION   danach: python3 src/version_sync.py
import sys,re
VER=sys.argv[1]
def put(f,blk,bid):
    s=open(f,encoding='utf-8').read();n=s
    if 'id="%s"'%bid in s: s=re.sub(r'<style id="%s">.*?</style>'%bid,lambda m:blk,s,flags=re.S)
    elif '</body>' in s: s=s.replace('</body>',blk+'\n</body>',1)
    else: s=s.replace('</head>',blk+'\n</head>',1)
    if f=='index.html': s=re.sub(r'(<meta name="app-version" content=")[^"]+(")',lambda m:m.group(1)+VER+m.group(2),s,count=1)
    open(f,'w',encoding='utf-8').write(s);print(f,'geändert' if s!=n else 'unverändert')
put('index.html','<style id="look-css">/* 28.11. Look-Audit */'
 'html body :is(.seg,#theo .sub,#thVi .viTabs,.anaSeg,.anapop .anaBar)>button,html body #mLearn#mLearn,html body #mLearn#mLearn~button{font-size:14px!important}'
 'html body :is(.seg,#theo .sub,#thVi .viTabs,.anaSeg,.anapop .anaBar):has(>button:nth-child(4))>button{font-size:12px!important;padding:0 6px!important;flex:1 1 auto!important;white-space:nowrap!important}'
 'html body p.intro{font-size:14px!important}'
 '#thQch{letter-spacing:.12em!important}'
 'html body .tile.tile.tile .code{background:#707070!important;color:#fff!important;box-shadow:none!important}'
 'html body .tile .st.st{height:32px!important;min-width:56px!important;font-size:14px!important;display:inline-flex!important;align-items:center;justify-content:center;padding:0 12px!important;box-sizing:border-box}'
 'html body #thExam#thExam{height:32px!important;font-size:14px!important;padding:0 12px!important}'
 '</style>','look-css')
SUB='<style id="look-sub-css">/* 28.11. Look-Audit: Reiter 14 px, rote Labels 12 px .12em */.tabs button{font-size:14px!important}%s</style>'
for f in ('gangarten.html','skala.html','reitsprache.html','rassen.html'):
    put(f,SUB%('' if f=='rassen.html' else '.row b{font-size:12px!important;letter-spacing:.12em!important}'),'look-sub-css')
