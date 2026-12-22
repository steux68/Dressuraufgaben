/* 22.12.2026: gehört zu 1490_kapitel-stand.css. Braucht window.KAP aus 1180_tableiste.js & die Umriss-Titel aus 1461_kapitel-umriss.js. */
(function(){
 const SC=document.getElementById('hscroll'),nav=document.querySelector('nav.tabA');if(!SC||!nav||!window.KAP)return;
 const K=[...nav.querySelectorAll('button')],TI=[...SC.querySelectorAll(':scope>section>h2.secH')],H=TI;
 const mq=matchMedia('(prefers-reduced-motion: reduce)');
 /* 1) Reiter füllen */
 let raf=0;
 function stand(){raf=0;document.body.classList.toggle('kaph',KAP.heim());const k=KAP.tab(),S=KAP.starts(),i=S.findIndex(s=>s[0]===k);
  if(i>=0){const a=S[i][2],e=i<S.length-1?S[i+1][1]:SC.scrollHeight-SC.clientHeight;
   const p=e>a?Math.max(0,Math.min(1,(SC.scrollTop-a)/(e-a))):1;K[i].style.setProperty('--p',(p*100).toFixed(1));}}
 const req=()=>{if(!raf)raf=requestAnimationFrame(stand);};
 /* 2) Grau im Titel */
 function grau(h){const u=h.querySelector(':scope>svg.umr');if(!u)return null;let g=h.querySelector(':scope>svg.umf');
  if(!g){g=u.cloneNode(true);g.setAttribute('class','umf');h.insertBefore(g,u);}
  const a=u.querySelector('text'),b=g.querySelector('text');if(b.getAttribute('x')!==a.getAttribute('x'))b.setAttribute('x',a.getAttribute('x'));if(b.textContent!==a.textContent)b.textContent=a.textContent;return g;}
 TI.forEach(h=>{grau(h);new MutationObserver(()=>grau(h)).observe(h,{childList:true,subtree:true,attributes:true,attributeFilter:['x']});});
 /* Bewegung ganz klein (Steuart 22.12., 18 h): das Grau sinkt einmal TIEF px & kommt zurück, wenn der Titel vorbeikommt oder der Sprung vom Reiter ankommt */
 const scharf=new Set(),TIEF=5,ZEIT=420;let sprung=0,wart=0;
 const oben=()=>SC.getBoundingClientRect().top,hoch=()=>nav.getBoundingClientRect().top-oben(),
  /* Höhe, auf der es passiert; das letzte Kapitel kommt nie so weit hinauf & bewegt sich deshalb tiefer */
  halt=h=>{const e=h.getBoundingClientRect().top-(SC.scrollHeight-SC.clientHeight-SC.scrollTop);return Math.round(Math.min(oben()+hoch()-60,Math.max(oben()+hoch()*.41,e+hoch()*.2)));};
 const aus=()=>nav.hidden||!KAP.heim();
 function stups(h){const g=h&&grau(h);if(!g||!g.animate||mq.matches||aus())return;
  g.animate([{transform:'translateY(0)',easing:'ease-out'},{transform:'translateY('+TIEF+'px)',offset:.35,easing:'ease-in-out'},{transform:'translateY(0)'}],{duration:ZEIT});}
 function schau(){if(mq.matches||aus())return;
  H.forEach(h=>{const y=h.getBoundingClientRect().top,P=halt(h);
   if(y>P+4)scharf.add(h);
   else if(scharf.has(h)){scharf.delete(h);if(!sprung&&!KAP.springt()&&y>P-hoch()*.33)stups(h);}});}
 nav.addEventListener('click',e=>{if(!e.target.closest('button')||mq.matches)return;const h=KAP.titel();if(!h||aus())return;
  const s=sprung=Date.now();clearInterval(wart);let still=0,y0=-1;
  wart=setInterval(()=>{const y=SC.scrollTop;still=y===y0?still+1:0;y0=y;const t=Date.now()-s;
   if((t>250&&still>1&&KAP.da())||t>1500){clearInterval(wart);sprung=0;stups(h);}},50);});
 SC.addEventListener('scroll',()=>{req();schau();},{passive:true});
 new MutationObserver(req).observe(nav,{attributes:true,subtree:true,attributeFilter:['aria-current','hidden']});
 addEventListener('resize',req);
 if(window.ResizeObserver){const ro=new ResizeObserver(req);SC.querySelectorAll(':scope>section').forEach(s=>ro.observe(s));}
 req();schau();
})();
