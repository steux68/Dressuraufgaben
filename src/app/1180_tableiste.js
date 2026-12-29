/* 29.11. Audit P4 / Richtung A: Tab-Leiste unten (Aufgaben · Wissen · Geschichte · Zitate · Material).
   Seit 29.11. abends: alle Seiten untereinander, man scrollt durch; ein Tab springt zu seiner Seite & beim Scrollen zeigt die Leiste, wo man ist. Aufgaben = Titelbild + R1–R6. Galerie bleibt am Schalter oben (#wsw).
   Farben wie die früheren Abschnitts-Balken.
   Zurück: aus einem Wissen-Thema auf den Tab Wissen, aus R1–R6 auf Aufgaben; von einem anderen Tab zuerst auf Aufgaben. */
(function(){
 const $=id=>document.getElementById(id),SC=$('hscroll');if(!SC||typeof show!=='function')return;
 const ICON={
  a:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="1"/><path d="M7 12h10" stroke-dasharray="1.5 2"/></svg>',
  w:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5c3-1.5 5.5-1.5 8 0v14c-2.5-1.5-5-1.5-8 0zM12 5.5c2.5-1.5 5-1.5 8 0v14c-3-1.5-5.5-1.5-8 0"/></svg>',
  g:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18M6 7v3M12 14v3M18 7v3"/><circle cx="6" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="18" cy="12" r="1.8"/></svg>',
  z:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18v-5c0-4 2-6.5 6-7l.6 1.8c-2.2.6-3.3 2-3.3 3.7H10V18zm10 0v-5c0-4 2-6.5 6-7l.6 1.8c-2.2.6-3.3 2-3.3 3.7H20V18z"/></svg>',
  m:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11M7.5 9.5 12 14l4.5-4.5M4 16v4h16v-4"/></svg>'};
 const TABS=[['a','Aufgaben'],['w','Wissen'],['g','Geschichte'],['z','Zitate'],['m','Material']];
 /* Seitentitel (24 px) */
 [['p-a','Dressuraufgaben'],['p-m','Material & Links'],['p-w','Pferdewissen'],['p-g','Geschichte'],['p-z','Zitate']].forEach(([id,t])=>{
  const s=$(id);if(!s||s.querySelector(':scope>.secH'))return;const h=document.createElement('h2');h.className='secH';h.textContent=t;s.prepend(h);});
 /* Weiterlernen: zuletzt geöffnete Aufgabe */
 const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
 /* 20.12.: zwei halbe Knöpfe wie „Weiter geht’s“ & „Nochmal“ in DOCH!: links lernen, rechts spielen; vor der ersten Aufgabe „Lernen“ mit R1. 29.12.: links steht die Lektion, bei der man war */
 function weiter(){const pa=$('p-a');if(!pa)return;let w=pa.querySelector('.weiter');const id=get('pa_last');
  const L=typeof TESTS!=='undefined'?TESTS:window.TESTS;if(!L)return;const alt=id&&L.find(x=>String(x.id).toUpperCase()===id),t=alt||L[0];
  if(!w){w=document.createElement('div');w.className='weiter';
   w.innerHTML=['wl','ws'].map(k=>'<button type="button" class="'+k+'"><small></small><b></b><span class="go" aria-hidden="true"></span></button>').join('');
   const h=pa.querySelector(':scope>.secH');if(h)h.after(w);else pa.prepend(w);
   w.querySelector('.wl').onclick=()=>openTest(w.dataset.id,true);
   w.querySelector('.ws').onclick=()=>{openTest(w.dataset.id);$('mGame').click();};}
  w.dataset.id=t.id;w.querySelector('.wl small').textContent=alt?'Weiterlernen':'Lernen';w.querySelector('.ws small').textContent='Spielen';
  const pos=+get('pos_'+t.id)||0;w.querySelectorAll('b').forEach((b,k)=>{b.textContent=t.id+' · '+(!k&&alt&&pos?'Lektion '+(pos+1):t.short||t.name||'');});}
 if(typeof openTest==='function'){const _o=openTest;openTest=function(id){set('pa_last',String(id).toUpperCase());return _o.apply(this,arguments);};}
 /* Leiste */
 const nav=document.createElement('nav');nav.className='tabA';nav.setAttribute('aria-label','Bereiche');
 TABS.forEach(([k,n])=>{const b=document.createElement('button');b.type='button';b.dataset.k=k;b.innerHTML=ICON[k]+'<span>'+n+'</span>';nav.appendChild(b);});
 document.body.appendChild(nav);document.body.classList.add('tabs');
 let tab='a',tg=0,pend=null,skip=false,frei=true;/* frei: beim Start ist noch kein Tab gewählt, also keine Markierung */
 function mark(){nav.querySelectorAll('button').forEach(b=>{const on=!frei&&tab===b.dataset.k;if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
  nav.hidden=!(view==='home'||view==='gal');}
 const SEC={a:'p-a',w:'p-w',g:'p-g',z:'p-z',m:'p-m'},ORD=['a','w','g','z','m'];let lock=0;
 const topOf=el=>el.getBoundingClientRect().top-SC.getBoundingClientRect().top+SC.scrollTop;
 /* Platz unter der letzten Seite, damit auch „Material“ ganz oben anstehen kann */
 function sp(){const pm=$('p-m');if(!pm)return;const old=parseFloat(SC.style.getPropertyValue('--sp'))||0;SC.style.setProperty('--sp',Math.max(0,Math.ceil(SC.clientHeight-(SC.scrollHeight-old-topOf(pm))))+'px');}
 function setTab(k,keep){if(k!=='a')frei=false;
  if(k!=='a'&&tab==='a'&&!tg&&!keep){try{history.pushState({app:1,tab:1},'')}catch(e){}tg=NAVD();}
  tab=k;SC.dataset.tab=k;if(k==='a')weiter();mark();}
 function jump(k,sm){const el=$(SEC[k]);if(!el)return;sp();lock=Date.now()+1200;SC.scrollTo({top:Math.max(0,topOf(el)),behavior:sm?'smooth':'auto'});
  const fix=()=>{if(Date.now()<lock+200&&Math.abs(el.getBoundingClientRect().top-SC.getBoundingClientRect().top)>3)SC.scrollTo({top:Math.max(0,topOf(el))});};setTimeout(fix,650);setTimeout(fix,1100);}
 window.passageTab=k=>{setTab(k);jump(k,false);};
 nav.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;frei=false;const k=b.dataset.k;
  if(view==='gal'){pend=k;$('backBtn').click();return;}
  if(view!=='home'){home();}
  setTab(k);setTimeout(()=>jump(k,true),view==='home'?0:120);});
 /* beim Scrollen: Leiste zeigt die Seite, in der man gerade ist */
 /* 22.12.: Anfang jedes Kapitels als Scroll-Stelle [Name, ab hier aktiv, ab hier füllt sich der Reiter]; das letzte beginnt spätestens 160 px vor dem Seitenende */
 function kapStarts(){const max=SC.scrollHeight-SC.clientHeight;return ORD.map((x,i)=>{const e=$(SEC[x]);if(!e||!e.offsetHeight)return[x,Infinity,Infinity];
  let o=topOf(e),y=o-90;if(i===ORD.length-1){y=Math.min(y,max-160);o=Math.min(o,max-160);}return[x,y,o];});}
 const kapTitel=()=>{const s=$(SEC[tab]);return s?s.querySelector(':scope>h2.secH'):null;};
 window.KAP={starts:kapStarts,tab:()=>frei||view!=='home'?null:tab,titel:kapTitel,springt:()=>Date.now()<lock,heim:()=>view==='home',
  da:()=>{const e=$(SEC[tab]);return !e||Math.abs(e.getBoundingClientRect().top-SC.getBoundingClientRect().top)<6||SC.scrollTop>=SC.scrollHeight-SC.clientHeight-2;}};
 let spyR=0;function spy(){spyR=0;if(Date.now()<lock||view!=='home')return;const y=SC.scrollTop,alt=ORD.indexOf(tab);let k='a';
  /* zurück erst 40 px hinter der Grenze: kein Flackern */
  kapStarts().forEach(([x,a],i)=>{if(y>=a-(i<=alt?40:0))k=x;});
  if(SC.scrollTop>SC.clientHeight*.5)frei=false;if(k!==tab){tab=k;SC.dataset.tab=k;}mark();}
 SC.addEventListener('scroll',()=>{if(!spyR)spyR=requestAnimationFrame(spy);},{passive:true});
 addEventListener('popstate',()=>{
  if(skip){skip=false;return;}
  if(tg&&NAVD()<tg){tg=0;if(view==='home'&&tab!=='a'){lock=Date.now()+900;SC.scrollTo({top:0,behavior:'smooth'});tab='a';SC.dataset.tab='a';weiter();}}
  setTimeout(()=>{if(pend&&view==='home'){const k=pend;pend=null;setTab(k);jump(k,false);}mark();},0);});
 /* Rückkehr aus Unteransichten: passenden Tab zeigen */
 const _s=window.show;window.show=function(v){const was=view;_s.apply(this,arguments);
  if(v==='home'){if(was==='wissen')setTab('w',true);else if(was==='test')setTab('a',true);else if(was==='mat')setTab('m',true);if(tab==='a')weiter();}
  mark();};
 /* Start per Adresse */
 const H=(window.START_H||'');
 const START={'#pferdewissen':'w','#geschichte':'g','#zitate':'z','#material':'m','#links':'m'}[H];
 SC.dataset.tab='a';weiter();
 if(START){tab='a';setTimeout(()=>{if(view==='home'){setTab(START,true);jump(START,false);}},0);}
 /* Titelseite = ganzer Bildschirm über der Leiste */
 function tph(){const pt=$('p-title');if(!pt||nav.hidden)return;const y=pt.getBoundingClientRect().top+SC.scrollTop-SC.getBoundingClientRect().top+SC.getBoundingClientRect().top;
  SC.style.setProperty('--tph',Math.max(0,nav.getBoundingClientRect().top-(pt.getBoundingClientRect().top+SC.scrollTop)+24)+'px');}
 if(window.visualViewport)visualViewport.addEventListener('resize',tph);
 setTimeout(tph,300);
 tph();addEventListener('resize',tph);addEventListener('resize',sp);setTimeout(sp,600);
 /* Scroll-Anzeige auf der rechten Linie */
 const ind=document.createElement('i');ind.className='scrR';ind.setAttribute('aria-hidden','true');document.body.appendChild(ind);
 const RR=document.querySelector('.rule.r');let raf=0;
 function upd(){raf=0;const sc=view==='gal'?$('gal'):(view==='home'?SC:null);
  if(!sc){ind.classList.remove('on');return;}
  const r=sc.getBoundingClientRect(),top=Math.max(r.top,0)+8,bot=Math.min(r.bottom,innerHeight)-(nav.hidden?0:nav.offsetHeight)-8,H=bot-top,
   t=sc.scrollHeight,h=sc.clientHeight;
  if(H<40||t<=h*1.5){ind.classList.remove('on');return;}
  const th=Math.max(14,Math.min(40,H*h/t)),x=RR?RR.getBoundingClientRect().left-1:innerWidth-9;
  ind.style.height=th+'px';ind.style.left=x+'px';ind.style.top=(top+(sc.scrollTop/(t-h))*(H-th))+'px';ind.classList.add('on');}
 const req=()=>{if(!raf)raf=requestAnimationFrame(upd);};
 document.addEventListener('scroll',req,{capture:true,passive:true});addEventListener('resize',req);
 window.passageScrR=req;setInterval(req,1000);
 nav.addEventListener('click',()=>setTimeout(req,50));
 mark();
})();
