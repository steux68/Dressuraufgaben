/* 29.11. Audit P4 / Richtung A: Tab-Leiste unten (Aufgaben · Wissen · Geschichte · Zitate · Galerie).
   Jeder Tab zeigt seine eigene Seite. Aufgaben = Titelbild + R1–R6 + Material & Links.
   Zurück: aus einem Wissen-Thema auf den Tab Wissen, aus R1–R6 auf Aufgaben; von einem anderen Tab zuerst auf Aufgaben. */
(function(){
 const $=id=>document.getElementById(id),SC=$('hscroll');if(!SC||typeof show!=='function')return;
 const ICON={
  a:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="1"/><path d="M7 12h10" stroke-dasharray="1.5 2"/></svg>',
  w:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5c3-1.5 5.5-1.5 8 0v14c-2.5-1.5-5-1.5-8 0zM12 5.5c2.5-1.5 5-1.5 8 0v14c-3-1.5-5.5-1.5-8 0"/></svg>',
  g:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18M6 7v3M12 14v3M18 7v3"/><circle cx="6" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="18" cy="12" r="1.8"/></svg>',
  z:'<svg viewBox="0 0 24 24" aria-hidden="true"><path class="f" d="M4 18v-5c0-4 2-6.5 6-7l.6 1.8c-2.2.6-3.3 2-3.3 3.7H10V18zm10 0v-5c0-4 2-6.5 6-7l.6 1.8c-2.2.6-3.3 2-3.3 3.7H20V18z"/></svg>',
  b:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="1"/><path d="M3 16l5-5 4 4 3-3 6 6"/><circle cx="16" cy="9" r="1.6"/></svg>'};
 const TABS=[['a','Aufgaben'],['w','Wissen'],['g','Geschichte'],['z','Zitate'],['b','Galerie']];
 /* Seitentitel (24 px) */
 [['p-a','Dressuraufgaben'],['p-m','Material & Links'],['p-w','Pferdewissen'],['p-g','Geschichte'],['p-z','Zitate']].forEach(([id,t])=>{
  const s=$(id);if(!s||s.querySelector(':scope>.secH'))return;const h=document.createElement('h2');h.className='secH';h.textContent=t;s.prepend(h);});
 /* Weiterlernen: zuletzt geöffnete Aufgabe */
 const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
 function weiter(){const pa=$('p-a');if(!pa)return;let w=pa.querySelector('.weiter');const id=get('pa_last');
  const t=id&&window.TESTS&&TESTS.find(x=>x.id===id);
  if(!t){if(w)w.remove();return;}
  if(!w){w=document.createElement('div');w.className='weiter';w.setAttribute('role','button');w.tabIndex=0;
   const h=pa.querySelector(':scope>.secH');if(h)h.after(w);else pa.prepend(w);
   const go=()=>openTest(w.dataset.id);w.onclick=go;w.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}};}
  w.dataset.id=t.id;w.innerHTML='<span><small>Weiterlernen</small><b></b></span><span class="go">Weiter →</span>';
  w.querySelector('b').textContent=t.id+' · '+(t.short||t.name||'');}
 if(typeof openTest==='function'){const _o=openTest;openTest=function(id){set('pa_last',String(id).toUpperCase());return _o.apply(this,arguments);};}
 /* Leiste */
 const nav=document.createElement('nav');nav.className='tabA';nav.setAttribute('aria-label','Bereiche');
 TABS.forEach(([k,n])=>{const b=document.createElement('button');b.type='button';b.dataset.k=k;b.innerHTML=ICON[k]+'<span>'+n+'</span>';nav.appendChild(b);});
 document.body.appendChild(nav);document.body.classList.add('tabs');
 let tab='a',tg=0,pend=null,skip=false;
 function mark(){nav.querySelectorAll('button').forEach(b=>{const on=(view==='gal'?'b':tab)===b.dataset.k;if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
  nav.hidden=!(view==='home'||view==='gal');}
 function setTab(k,keep){if(k===tab){mark();return;}
  if(k!=='a'&&tab==='a'&&!tg){try{history.pushState({app:1,tab:1},'')}catch(e){}tg=NAVD();}
  if(k==='a'&&tg&&NAVD()>=tg&&!keep){skip=true;tg=0;history.back();}
  tab=k;SC.dataset.tab=k;if(!keep)SC.scrollTop=0;if(k==='a')weiter();mark();}
 window.passageTab=k=>setTab(k);
 nav.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;
  if(k==='b'){if(view!=='gal')window.openGal&&openGal();mark();return;}
  if(view==='gal'){pend=k;$('backBtn').click();return;}
  if(view!=='home'){home();}
  if(k===tab){SC.scrollTo({top:0,behavior:'smooth'});return;}
  setTab(k);});
 addEventListener('popstate',()=>{
  if(skip){skip=false;return;}
  if(tg&&NAVD()<tg){tg=0;if(view==='home'&&tab!=='a'){tab='a';SC.dataset.tab='a';SC.scrollTop=0;weiter();}}
  setTimeout(()=>{if(pend&&view==='home'){const k=pend;pend=null;setTab(k);}mark();},0);});
 /* Rückkehr aus Unteransichten: passenden Tab zeigen */
 const _s=window.show;window.show=function(v){const was=view;_s.apply(this,arguments);
  if(v==='home'){if(was==='wissen')setTab('w',true);else if(was==='test'||was==='mat')setTab('a',true);if(tab==='a')weiter();}
  mark();};
 /* Start per Adresse */
 const H=(window.START_H||'');
 const START={'#pferdewissen':'w','#geschichte':'g','#zitate':'z'}[H];
 SC.dataset.tab='a';weiter();
 if(START){tab='a';setTimeout(()=>{if(view==='home')setTab(START);},0);}
 if(H==='#material'||H==='#links')setTimeout(()=>{const m=$('p-m');if(m)SC.scrollTop=m.offsetTop;},600);
 mark();
})();
