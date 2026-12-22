/* 22.12.2026: gehört zu 1490_kapitel-stand.css. Braucht window.KAP aus 1180_tableiste.js & die Umriss-Titel aus 1461_kapitel-umriss.js. */
(function(){
 const SC=document.getElementById('hscroll'),nav=document.querySelector('nav.tabA');if(!SC||!nav||!window.KAP)return;
 const K=[...nav.querySelectorAll('button')],TI=[...SC.querySelectorAll(':scope>section>h2.secH')],H=TI;
 const mq=matchMedia('(prefers-reduced-motion: reduce)'),WEIT=.33;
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
 const F=document.createElement('div');F.className='kapF';F.hidden=true;F.setAttribute('aria-hidden','true');document.body.appendChild(F);
 const scharf=new Set();let los=null,sprung=0,ruhe=0,finger=false,wart=0;
 const oben=()=>SC.getBoundingClientRect().top,hoch=()=>nav.getBoundingClientRect().top-oben(),
  /* Höhe, auf der das Grau stehen bleibt; das letzte Kapitel kommt nie so weit hinauf & löst sich deshalb tiefer */
  halt=h=>{const e=h.getBoundingClientRect().top-(SC.scrollHeight-SC.clientHeight-SC.scrollTop);return Math.round(Math.min(oben()+hoch()-60,Math.max(oben()+hoch()*(WEIT+.08),e+hoch()*.2)));};
 const aus=()=>nav.hidden||!KAP.heim();
 function loese(h){if(los)zurueck();const g=grau(h);if(!g)return;const r=g.getBoundingClientRect(),c=getComputedStyle(h);
  F.style.cssText='left:'+r.left+'px;top:'+halt(h)+'px;width:'+r.width+'px;height:'+r.height+'px;font:'+c.font;
  F.replaceChildren(g.cloneNode(true));F.firstChild.removeAttribute('class');
  const q=getComputedStyle(g.querySelector('text')),z=F.querySelector('text').style;z.font=q.font;z.letterSpacing=q.letterSpacing;z.fontKerning=q.fontKerning;z.fontStretch=q.fontStretch;F.hidden=false;h.classList.add('kapw');los=h;}
 function zurueck(){const h=los;if(!h)return;los=null;sprung=0;const g=grau(h),d=F.getBoundingClientRect().top-h.getBoundingClientRect().top;
  F.hidden=true;h.classList.remove('kapw');if(!g||!g.animate||aus()||d<2||d>innerHeight*1.5)return;
  h.classList.add('kapl');const t=y=>'translateY('+y+'px)';
  const a=g.animate([{transform:t(d),easing:'cubic-bezier(.5,0,.5,1)'},{transform:t(-11),offset:.55,easing:'ease-in-out'},{transform:t(5),offset:.78,easing:'ease-in-out'},{transform:t(0)}],{duration:560});
  a.onfinish=a.oncancel=()=>h.classList.remove('kapl');}
 function schau(){if(mq.matches)return;if(aus()){if(los)zurueck();return;}if(sprung)return;
  const W=hoch()*WEIT,ziel=KAP.springt()?KAP.titel():null;
  H.forEach(h=>{const y=h.getBoundingClientRect().top,P=halt(h);
   if(y>P+4)scharf.add(h);
   else if(scharf.has(h)){scharf.delete(h);if(y>P-W&&(!KAP.springt()||h===ziel))loese(h);}
   if(los===h&&(P-y>=W||y>P+4))zurueck();});}
 function fertig(){if(los&&!sprung&&!finger)zurueck();}
 /* Reiter angetippt: das Grau steht schon in der Mitte & fällt in seine Hülle, sobald die Seite angekommen ist */
 nav.addEventListener('click',e=>{if(!e.target.closest('button')||mq.matches)return;const h=KAP.titel();if(!h||aus())return;
  scharf.clear();if(los)zurueck();loese(h);if(!los)return;const s=sprung=Date.now();clearInterval(wart);let still=0,y0=-1;
  wart=setInterval(()=>{if(sprung!==s){clearInterval(wart);return;}const y=SC.scrollTop;still=y===y0?still+1:0;y0=y;const t=Date.now()-s;
   if((t>250&&still>1&&KAP.da())||t>1500){clearInterval(wart);zurueck();}},50);});
 SC.addEventListener('scroll',()=>{req();schau();clearTimeout(ruhe);ruhe=setTimeout(fertig,130);},{passive:true});
 SC.addEventListener('touchstart',()=>{finger=true;if(sprung)zurueck();},{passive:true});
 ['touchend','touchcancel'].forEach(t=>SC.addEventListener(t,()=>{finger=false;fertig();},{passive:true}));
 new MutationObserver(()=>{if(aus()&&los)zurueck();req();}).observe(nav,{attributes:true,subtree:true,attributeFilter:['aria-current','hidden']});
 addEventListener('resize',()=>{if(los)zurueck();req();});
 if(window.ResizeObserver){const ro=new ResizeObserver(req);SC.querySelectorAll(':scope>section').forEach(s=>ro.observe(s));}
 req();schau();
})();
