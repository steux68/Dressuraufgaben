#!/usr/bin/env python3
"""Reitsprache: src/reitsprache.txt (Wortliste) nach reitsprache.html schreiben. Danach: python3 src/zahlen.py"""
import json,re
D=[]
for n,l in enumerate(open('src/reitsprache.txt',encoding='utf8'),1):
    l=l.rstrip('\n')
    if not l or l[0]=='#': continue
    f=l.split('|'); assert len(f)==6,(n,l)
    t,w,e,h,q,r=f
    m=re.match(r'(der|die|das) (?!Zügel (?:auf|aus)|Bahn ver)([A-ZÄÖÜ].*|(?:starke|versammelte|freie|kurze|lange|große|halbe|offene|einfache|fliegende|ganze|leichte|weiße) .*)$',w)
    D.append([t,m[2] if m else w,e,h,m[1] if m else '',q,r.replace(' ','')])
p='reitsprache.html';s=open(p,encoding='utf8').read()
s,k=re.subn(r'const D=\[.*?\];\n',lambda _:'const D='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n',s,count=1,flags=re.S)
assert k==1; open(p,'w',encoding='utf8').write(s); print(len(D),'Begriffe')
