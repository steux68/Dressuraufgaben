# 28.11.2026: Pferdewissen ohne Themen-Raster in den Themen.
# In einem Thema (Viereck, Anatomie, Sehen, Körpersprache, Situationen, Gesundheit, Hilfen) fällt das Raster der
# sieben Themen-Reiter oben weg (mehr Platz). Der Knopf oben heißt dort „← Pferdewissen“ und führt immer zum
# Abschnitt [02] Pferdewissen auf der Startseite (nicht zur Titelseite); der Titel zeigt das Thema.
# Die Unterreiter (Lernen/Quiz, Ohren/Augen …, Normalwerte/Kolik …) bleiben.
# Die Seiten gangarten/skala/reitsprache/rassen: „← PFERDEWISSEN“ statt „← PASSAGE“, Ziel index.html#pferdewissen.
# Situationen: kein seitliches Scrollen in #thQuest, „Punkte“ rechts nicht mehr unter dem Scrollbalken.
# Aufruf: python3 src/pw_back_patch.py NEUE_VERSION   (im Repo-Hauptordner)   danach: python3 src/version_sync.py
import sys,re
VER=sys.argv[1]
f='index.html'
s=open(f,encoding='utf-8').read()
CSS='''<style id="pwback-css">/* 28.11.: Pferdewissen-Themen ohne Themen-Raster, Zurück zu Pferdewissen */
body.pwv #theo .band{display:none!important}
#thQuest{overflow-x:hidden!important}#thQuest .score{padding-right:10px!important;box-sizing:border-box}
body.pwv #backBtn{background:none!important;box-shadow:none!important;padding-left:0!important;padding-right:6px!important;min-width:0!important;gap:0!important}
body.pwv #backBtn svg{display:none!important}
body.pwv #backBtn span{font-size:14px!important;font-weight:700!important;letter-spacing:.06em!important;text-transform:uppercase!important;color:#1a1a1a!important;white-space:nowrap}
</style>'''
JS='''<script id="pwback-js">/* 28.11.: Pferdewissen-Themen ohne Themen-Raster; „← Pferdewissen“ führt zum Abschnitt [02] */
(function(){const $=id=>document.getElementById(id),bb=$('backBtn'),th=$('theo');if(!bb||!th)return;
 const lab=bb.querySelector('span'),T0=lab?lab.textContent:'Start',A0=bb.getAttribute('aria-label')||'';
 const isPW=()=>{try{return view==='wissen'&&!th.hidden&&th.dataset.k==='w'}catch(e){return false}};
 const topic=()=>{const b=th.querySelector('.band .sub button[aria-pressed="true"]');return b?b.textContent.trim():'Pferdewissen';};
 let busy=false;
 function upd(){if(busy)return;busy=true;try{const on=isPW();document.body.classList.toggle('pwv',on);
  if(on){if(lab)lab.textContent='\\u2190 Pferdewissen';bb.setAttribute('aria-label','Zurück zu Pferdewissen');const t=$('title'),n=topic();if(t&&t.textContent!==n)t.textContent=n;}
  else{if(lab&&lab.textContent!==T0)lab.textContent=T0;bb.setAttribute('aria-label',A0);}}finally{busy=false}}
 /* Startseite: zum Abschnitt Pferdewissen [02] */
 function toPW(){const S=$('hscroll'),P=$('p-w');if(!S||!P||S.closest('[hidden]'))return;S.scrollTop=P.offsetTop-parseFloat(P.style.scrollMarginTop||0);}
 window.toPWsec=toPW;
 const orig=bb.onclick;bb.onclick=function(e){const pw=isPW();if(orig)orig.call(this,e);if(pw){[380,650,1000].forEach(t=>setTimeout(()=>{try{if(view==='home')toPW()}catch(x){}},t));}};
 new MutationObserver(upd).observe(th,{attributes:true,subtree:true,attributeFilter:['aria-pressed','hidden','data-k']});
 new MutationObserver(upd).observe($('title'),{childList:true,characterData:true,subtree:true});
 addEventListener('popstate',()=>setTimeout(upd,0));
 const _s=window.show;if(_s)window.show=function(v){_s.apply(this,arguments);upd();};
 /* Adresse index.html#pferdewissen (von Gangarten, Skala …) */
 if((window.START_H||'')==='#pferdewissen'){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  try{if(view!=='home')home()}catch(e){}[0,120,500].forEach(t=>setTimeout(toPW,t));}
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
