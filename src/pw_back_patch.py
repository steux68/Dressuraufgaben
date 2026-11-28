# 28.11.2026: Pferdewissen ohne Themen-Raster in den Themen.
# In einem Thema (Viereck, Anatomie, Sehen, Körpersprache, Situationen, Gesundheit, Hilfen) fällt das Raster der
# sieben Themen-Reiter oben weg (mehr Platz). Der Knopf oben heißt dort „← Pferdewissen“ und führt immer zum
# Abschnitt [02] Pferdewissen auf der Startseite (nicht zur Titelseite); der Titel zeigt das Thema.
# Die Unterreiter (Lernen/Quiz, Ohren/Augen …, Normalwerte/Kolik …) bleiben.
# Die Seiten gangarten/skala/reitsprache/rassen: „← PFERDEWISSEN“ statt „← PASSAGE“, Ziel index.html#pferdewissen.
# Situationen: kein seitliches Scrollen in #thQuest, „Punkte“ rechts nicht mehr unter dem Scrollbalken.
# Erweitert 28.11. abends: gleicher Kapitel-Kopf auch für R1–R6 (Zurück -> [01] Dressuraufgaben), Handy-Zurück ebenso.
# Aufruf: python3 src/pw_back_patch.py NEUE_VERSION   (im Repo-Hauptordner)   danach: python3 src/version_sync.py
import sys,re
VER=sys.argv[1]
f='index.html'
s=open(f,encoding='utf-8').read()
CSS='''<style id="pwback-css">/* 28.11.: Kapitel-Kopf (Pferdewissen-Themen, R1–R6), seit 28.11. abends einzeilig: ← links in der Titelleiste in der Farbe des Abschnitts, so breit und hoch wie die Reiter */
body.pwv #theo .band{display:none!important}
#thQuest{overflow-x:hidden!important}#thQuest .score{padding-right:10px!important;box-sizing:border-box}
body.chv .titlebar.titlebar{height:auto!important;flex-wrap:nowrap!important;gap:0!important;padding:0 0 4px!important;align-items:stretch!important;justify-content:flex-start!important;position:relative!important}
body.chv .titlebar #backBtn#backBtn{position:absolute!important;left:0!important;top:0!important;z-index:5!important;width:44px!important;height:32px!important;min-height:0!important;margin:0!important;padding:0!important;background:none!important;box-shadow:none!important;border:0!important;display:flex!important;justify-content:center!important;align-items:center!important;gap:0!important;min-width:0!important;cursor:pointer}
body.chv .titlebar #backBtn#backBtn::before{content:'\\2190';font-size:20px;line-height:1;color:#1a1a1a;font-weight:400}
body.chv .titlebar #backBtn#backBtn::after{content:'';position:absolute;right:2px;top:7px;bottom:7px;border-right:1px solid rgba(0,0,0,.25)}
body.chv #backBtn svg,body.chv #backBtn span{display:none!important}
body.chv .titlebar #title#title{flex:0 0 100%!important;box-sizing:border-box!important;height:32px!important;min-height:0!important;margin:0!important;padding:0 10px 0 54px!important;display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;background:var(--chc,#e8e8e8)!important;border-left:4px solid #1a1a1a!important;font-size:14px!important;font-weight:700!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:#1a1a1a!important;line-height:1!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;text-align:left!important}
body.chw{--chc:#f2e2b0}body.cha{--chc:#cfe2f9}
</style>'''
JS='''<script id="pwback-js">/* 28.11.: Kapitel-Kopf. Zurück führt eine Ebene hinauf: Pferdewissen-Thema -> [02], R1–R6 -> [01] (nie zur Titelseite) */
(function(){const $=id=>document.getElementById(id),bb=$('backBtn'),th=$('theo');if(!bb||!th)return;
 const lab=bb.querySelector('span'),T0=lab?lab.textContent:'Start',A0=bb.getAttribute('aria-label')||'';
 const kind=()=>{try{if(view==='wissen'&&!th.hidden&&th.dataset.k==='w')return 'w';if(view==='test')return 'a';}catch(e){}return '';};
 const SEC={w:['p-w','Pferdewissen'],a:['p-a','Dressuraufgaben']};
 const topic=()=>{const b=th.querySelector('.band .sub button[aria-pressed="true"]');return b?b.textContent.trim():'Pferdewissen';};
 let busy=false;
 function upd(){if(busy)return;busy=true;try{const k=kind(),B=document.body;B.classList.toggle('chv',!!k);B.classList.toggle('pwv',k==='w');B.classList.toggle('chw',k==='w');B.classList.toggle('cha',k==='a');
  if(k){const L='\u2190\u2002'+SEC[k][1];if(lab&&lab.textContent!==L)lab.textContent=L;bb.setAttribute('aria-label','Zurück zu '+SEC[k][1]);
   if(k==='w'){const t=$('title'),n=topic();if(t&&t.textContent!==n)t.textContent=n;}}
  else{if(lab&&lab.textContent!==T0)lab.textContent=T0;bb.setAttribute('aria-label',A0);}}finally{busy=false}}
 function toSec(id){const S=$('hscroll'),P=$(id);if(!S||!P||S.closest('[hidden]'))return;S.scrollTop=P.offsetTop-parseFloat(P.style.scrollMarginTop||0);}
 window.toPWsec=()=>toSec('p-w');
 const after=id=>[380,650,1000].forEach(t=>setTimeout(()=>{try{if(view==='home')toSec(id)}catch(x){}},t));
 const orig=bb.onclick;bb.onclick=function(e){const k=kind();if(orig)orig.call(this,e);if(k)after(SEC[k][0]);};
 addEventListener('popstate',()=>setTimeout(upd,0)); /* Handy-Zurück: die Startseite stellt die alte Scrollstelle (= der Abschnitt) selbst wieder her */
 new MutationObserver(upd).observe(th,{attributes:true,subtree:true,attributeFilter:['aria-pressed','hidden','data-k']});
 new MutationObserver(upd).observe($('title'),{childList:true,characterData:true,subtree:true});
 const _s=window.show;if(_s)window.show=function(v){_s.apply(this,arguments);upd();};
 if((window.START_H||'')==='#pferdewissen'){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  try{if(view!=='home')home()}catch(e){}[0,120,500].forEach(t=>setTimeout(()=>toSec('p-w'),t));}
 upd();
})();</script>'''
for tag,blk in (('style id="pwback-css"',CSS),('script id="pwback-js"',JS)):
    nm=tag.split()[0]
    pat=r'<%s>.*?</%s>'%(re.escape(tag),nm)
    if re.search(pat,s,flags=re.S): s=re.sub(pat,lambda m:blk,s,flags=re.S)
    else: s=s.rstrip('\n')+'\n'+blk+'\n'
s=re.sub(r'(<meta name="app-version" content=")[^"]+(")',lambda m:m.group(1)+VER+m.group(2),s,count=1)
open(f,'w',encoding='utf-8').write(s)
# Unterseiten
for p in ('gangarten.html','skala.html','reitsprache.html','rassen.html'):
    t=open(p,encoding='utf-8').read();n0=t
    t=t.replace('href="index.html">← PASSAGE</a>','href="index.html#pferdewissen" onclick="location.replace(this.href);return false">← PFERDEWISSEN</a>')
    open(p,'w',encoding='utf-8').write(t);print(p,'geändert' if t!=n0 else 'unverändert')
print(f,'ok',VER)
