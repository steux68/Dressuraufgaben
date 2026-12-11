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
 function run(){
  document.querySelectorAll('.qbar').forEach(bar=>{
   const box=bar.parentElement,q=[...box.querySelectorAll(FRAGE)].find(e=>da(e)&&!bar.contains(e));
   if(!q){if(bar.classList.contains('sx-weg'))bar.classList.remove('sx-weg');return;}
   if(!bar.classList.contains('sx-weg'))bar.classList.add('sx-weg');
   const num=(bar.querySelector('.qnum')||{}).textContent||'';
   nav(q,bar.querySelector('button:not(.sx-a)'),num);
   const o=box.querySelector(OPTS);if(o&&!o.classList.contains('sx-opts'))o.classList.add('sx-opts');
  });
 }
 let t=0;new MutationObserver(()=>{if(!t)t=requestAnimationFrame(()=>{t=0;run();});}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['hidden','disabled','class','style']});
 setInterval(run,400);run();
})();
