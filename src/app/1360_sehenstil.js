/* 11.12. Pfeile wie „Sehen“: eigene Pfeile ohne Text lösen die vorhandenen Knöpfe aus. */
(function(){
 const svg=r=>'<svg viewBox="-12 -12 24 24" aria-hidden="true"><path'+(r?' transform="rotate(180)"':'')+' d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/></svg>';
 const da=e=>!!e&&e.getClientRects().length>0;
 const usable=b=>!!b&&!b.hidden&&!b.disabled&&getComputedStyle(b).display!=='none'&&getComputedStyle(b).visibility!=='hidden';
 const FRAGE='.qrow,#thQq,.bqq,.hiQq,.nm',OPTS='.opts,.bqo,.hiQo,.anaOpts';
 function nav(el,next,num){
  let l=el.querySelector(':scope>.sx-l'),r=el.querySelector(':scope>.sx-r'),n=el.querySelector(':scope>.sx-n');
  if(!l){l=document.createElement('button');l.type='button';l.className='sx-a sx-l';l.innerHTML=svg(true);l.setAttribute('aria-label','Zurück');l.disabled=true;el.appendChild(l);}
  if(!r){r=document.createElement('button');r.type='button';r.className='sx-a sx-r';r.innerHTML=svg(false);r.setAttribute('aria-label','Weiter');el.appendChild(r);}
  if(!n){n=document.createElement('span');n.className='sx-n';el.appendChild(n);}
  if(!el.classList.contains('sx-q'))el.classList.add('sx-q');
  const off=!usable(next);if(r.disabled!==off)r.disabled=off;
  r.onclick=e=>{e.stopPropagation();if(usable(next))next.click();setTimeout(run,60);};
  if(n.dataset.n!==num)n.dataset.n=num;
 }
 /* Feste Plätze: Pfeile immer auf Höhe 239; was vorher über der Frage stand (Zeichnung, Stand, Wahl), rückt darunter */
 const FEST=190,KOPF='.head,.seg,.band,#lg,#stage,#thVseg,.anaSeg,#anaSeg,.anaBar,.tltop,.siko'; /* 24.12.: #lg & #stage (Viereck R1–R6) bleiben immer oben */
 function ordne(qs){
  const nach=new Set(),spalte=new Set();
  qs.forEach(q=>{for(let e=q;e&&e.parentElement&&!e.classList.contains('app')&&e.parentElement!==document.body;e=e.parentElement){
    const p=e.parentElement;if(e.classList.contains('anaPop')||e.id==='aPop')break;
    let davor=false;for(let s=e.previousElementSibling;s;s=s.previousElementSibling){if(s.matches(KOPF)||(s.id==='thStage'&&q.closest('#thGame'))||/^(I|SCRIPT|STYLE)$/.test(s.tagName)||s.classList.contains('rule')||s.classList.contains('tk'))continue;nach.add(s);davor=true;}
    if(davor&&!/flex|grid/.test(getComputedStyle(p).display))spalte.add(p);}});
  document.querySelectorAll('.sx-nach').forEach(e=>{if(!nach.has(e))e.classList.remove('sx-nach');});
  document.querySelectorAll('.sx-spalte').forEach(e=>{if(![...e.children].some(c=>nach.has(c)))e.classList.remove('sx-spalte');});
  nach.forEach(e=>e.classList.contains('sx-nach')||e.classList.add('sx-nach'));spalte.forEach(e=>e.classList.add('sx-spalte'));
 }
 function pin(q){
  const key=q.textContent+'|'+innerWidth;
  if(q.dataset.sxk!==key){q.dataset.sxk=key;q.classList.remove('sx-klein');
   ['display:flow-root','height:auto','min-height:0','max-height:none'].forEach(x=>{const [a,b]=x.split(':');q.style.setProperty(a,b,'important');});
   const hoch=q.offsetHeight-16>96;['display','height','min-height','max-height'].forEach(a=>q.style.removeProperty(a));if(hoch)q.classList.add('sx-klein');}
  let sc=window.scrollY;for(let p=q.parentElement;p&&p!==document.body&&p!==document.documentElement;p=p.parentElement)sc+=p.scrollTop||0;
  const m=parseFloat(getComputedStyle(q).marginTop)||0,top=q.getBoundingClientRect().top+sc-window.scrollY;
  const neu=Math.max(0,Math.round((FEST-(top-m))*2)/2);
  if(Math.abs(neu-m)>.6)q.style.setProperty('margin-top',neu+'px','important');
 }
 /* Bild, von dem die Frage lebt: direkt unter die Frage (zurück an den alten Platz, wenn das Quiz zu ist) */
 let heim=null;
 function bild(){
  const s=document.getElementById('thStage');if(!s)return;
  const q=[...document.querySelectorAll('#thVquiz .sx-q')].find(e=>e.parentElement.getClientRects().length&&e.offsetParent);
  if(q){if(q.nextElementSibling!==s){if(!heim){heim=document.createComment('thStage');s.before(heim);}q.after(s);}s.classList.add('sx-bild');}
  else if(heim){heim.after(s);heim.remove();heim=null;s.classList.remove('sx-bild');}
 }
 function run(){
  const qs=[];
  document.querySelectorAll('.qbar').forEach(bar=>{
   const box=bar.parentElement,q=[...box.querySelectorAll(FRAGE)].find(e=>da(e)&&!bar.contains(e));
   if(!q){if(bar.classList.contains('sx-weg'))bar.classList.remove('sx-weg');return;}
   if(!bar.classList.contains('sx-weg'))bar.classList.add('sx-weg');
   const num=(bar.querySelector('.qnum')||{}).textContent||'';
   nav(q,bar.querySelector('button:not(.sx-a)'),num);qs.push(q);
   const o=box.querySelector(OPTS);if(o&&!o.classList.contains('sx-opts'))o.classList.add('sx-opts');
  });
  bild();ordne(qs);qs.forEach(pin);
 }
 let t=0;new MutationObserver(()=>{if(!t)t=requestAnimationFrame(()=>{t=0;run();});}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden','disabled','class','style']});
 setInterval(run,400);run();
})();
