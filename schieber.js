/* Schieber (10.12.2026, wie DOCH!): eckige Reiterzeile, die Neon-Flaeche gleitet unter den gewaehlten Reiter;
   antippen oder mit dem Finger schieben. Darunter 8 px Abstand. */
(function(){
 const S='html body .schiebt:not(#_):not(#__):not(#___)',K=S+'>button:not(#_)';
 const css=document.createElement('style');
 css.textContent=S+'{box-sizing:border-box;height:32px!important;min-height:32px!important;flex-shrink:0;padding:4px!important;gap:0!important;margin-bottom:8px!important;background:#ebebeb!important;border:0!important;border-radius:0!important;box-shadow:none!important;align-items:stretch;overflow:visible!important;touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}'+
  S+':has(+.wpr){margin-bottom:0!important}'+S+':has(+.schiebt){margin-bottom:4px!important}'+
  S+'::before{content:""!important;display:block!important;position:absolute!important;z-index:0;top:4px!important;bottom:4px!important;left:0!important;right:auto!important;width:var(--sw,0)!important;height:auto!important;margin:0!important;transform:translateX(var(--sx,0));background:#cdff3e!important;border:0!important;border-radius:0!important;box-shadow:0 2px 6px rgba(0,0,0,.28),0 0 0 1px rgba(0,0,0,.06)!important;opacity:1!important}'+
  S+'.gleitet::before{transition:transform .25s ease,width .25s ease}'+S+'::after{display:none!important}'+
  K+'{position:relative!important;z-index:1;height:24px!important;min-height:24px!important;margin:0!important;padding-top:0!important;padding-bottom:0!important;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;overflow:visible!important}'+
  K+'::before{display:none!important}'+
  K+'::after{content:""!important;display:block!important;pointer-events:auto!important;position:absolute!important;top:-10px!important;bottom:-10px!important;left:0!important;right:0!important;width:auto!important;height:auto!important;margin:0!important;transform:none!important;background:none!important;border:0!important;box-shadow:none!important}'+
  /* Abstand unter dem Schieber insgesamt 8 px; Sehen: Bild direkt darunter statt in der Mitte */
  'html body #thHi .schiebt:not(#_):not(#__):not(#___){margin-bottom:0!important}html body #thVseg.schiebt:not(#_):not(#__):not(#___){margin-bottom:4px!important}'+
  'html body #theo #thStage:not(#_){flex:0 1 auto!important;min-height:0}html body #theo #thEye:not(#_){height:auto!important;max-height:100%}'+
  /* Gleiche Abstaende (10.12.2026, Steuart: nichts darf springen): Schieber ueberall gleich hoch, darunter 12 px sichtbare Luft */
  'html body #seg.schiebt:not(#_):not(#__):not(#___),html body #theo #thVseg.schiebt:not(#_):not(#__),html body #theo .tp>.schiebt:first-child:not(#_):not(#__),html body #theo #thVi .viTabs.schiebt:not(#_),html body #thAna>.blseg.schiebt:not(#_):not(#__){margin-top:12px!important}'+
  'html :is(body,body>main)>.tabs.schiebt:not(#_):not(#__):not(#___){margin-top:8px!important}html :is(body,body>main)>.tabs.schiebt:has(+.wpr):not(#_):not(#__):not(#___){margin-bottom:4px!important}'+
  /* Anatomie: der Satz steht unter dem Schieber, damit dieser wie ueberall oben sitzt */
  'html body #thAna>*{order:3}html body #thAna>.blseg{order:0}html body #thAna>.wpr{order:1}html body #thAna>p.intro{order:2}'+
  'html body #theo #thVi:not(#_),html body #theo #thAna:not(#_){gap:4px!important}html body #theo .band .sub.schiebt:not(#_):not(#__):not(#___){margin-bottom:0!important}html body #theo #thHi>.schiebt:first-child:not(#_):not(#__):not(#___){margin-bottom:4px!important}'+
  '@media (prefers-reduced-motion:reduce){'+S+'.gleitet::before{transition:none}}';
 document.head.appendChild(css);
 const REIHEN='#seg, .band .sub, .viTabs, .anaSeg, div.tabs, #speed, #pwR, #mzW, #bmT';
 const merk={};let zug=null,gezogen=0;
 const sicht=e=>e.getClientRects().length>0;
 const an=b=>b.getAttribute('aria-pressed')==='true'||b.getAttribute('aria-selected')==='true'||/(^| )(on|act|active)( |$)/.test(b.className);
 const kinder=r=>[].filter.call(r.children,c=>c.tagName==='BUTTON'&&sicht(c));
 const name=r=>r.id||r.className.replace(/ ?(schiebt|gleitet|lt15|kl15)/g,'')+'|'+r.textContent.trim();
 function male(){document.querySelectorAll(REIHEN).forEach(r=>{if(!sicht(r)||(zug&&zug.zieht&&zug.r===r))return;const k=kinder(r);if(k.length<2)return;const a=k.find(an);
  if(!r.classList.contains('schiebt')){if(getComputedStyle(r).position==='static')r.style.position='relative';r.classList.add('schiebt');const m=merk[name(r)];if(m){r.style.setProperty('--sx',m[0]);r.style.setProperty('--sw',m[1]);void r.offsetWidth;r.classList.add('gleitet');}}
  const x=a?a.offsetLeft+'px':'0px',w=a?a.offsetWidth+'px':'0px';
  if(r.style.getPropertyValue('--sx')!==x||r.style.getPropertyValue('--sw')!==w){r.style.setProperty('--sx',x);r.style.setProperty('--sw',w);}
  merk[name(r)]=[x,w];if(a&&!r.classList.contains('gleitet'))requestAnimationFrame(()=>r.classList.add('gleitet'));});}
 let wartet=0;const bald=()=>{if(!wartet)wartet=requestAnimationFrame(()=>{wartet=0;male();});};
 new MutationObserver(bald).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','aria-pressed','aria-selected']});
 addEventListener('resize',bald);addEventListener('hashchange',bald);if(document.fonts)document.fonts.ready.then(bald);bald();
 /* Ziehen: ab 6 px waagrecht folgt die Flaeche dem Finger, beim Loslassen gilt der Reiter unter dem Finger */
 const reihe=e=>e.target.closest&&e.target.closest('.schiebt');
 const naechst=(r,m)=>kinder(r).reduce((p,c)=>Math.abs(c.offsetLeft+c.offsetWidth/2-m)<Math.abs(p.offsetLeft+p.offsetWidth/2-m)?c:p);
 const wo=(r,e)=>e.clientX-r.getBoundingClientRect().left-r.clientLeft;
 /* auf dem Schieber nie die Seite wischen */
 addEventListener('touchstart',e=>{if(reihe(e))e.stopPropagation();},{capture:true,passive:true});
 document.addEventListener('pointerdown',e=>{const r=reihe(e);zug=null;if(!r||!e.isPrimary||e.button)return;
  const a=kinder(r).find(an),p=wo(r,e);zug={r,id:e.pointerId,x0:e.clientX,y0:e.clientY,zieht:false,d:a&&p>=a.offsetLeft&&p<a.offsetLeft+a.offsetWidth?p-a.offsetLeft-a.offsetWidth/2:0,m:0,x:0,w:a?a.offsetWidth:0};},true);
 document.addEventListener('pointermove',e=>{const z=zug;if(!z||e.pointerId!==z.id)return;const r=z.r,dx=e.clientX-z.x0,dy=e.clientY-z.y0;
  if(!z.zieht){if(Math.abs(dx)<6||Math.abs(dx)<Math.abs(dy))return;z.zieht=true;r.classList.remove('gleitet');try{r.setPointerCapture(z.id);}catch(_){}}
  const k=kinder(r),von=k[0].offsetLeft,bis=k[k.length-1].offsetLeft+k[k.length-1].offsetWidth;
  z.m=wo(r,e)-z.d;z.w=naechst(r,z.m).offsetWidth;z.x=Math.max(von,Math.min(bis-z.w,z.m-z.w/2));r.style.setProperty('--sx',z.x+'px');r.style.setProperty('--sw',z.w+'px');},true);
 const ende=ab=>e=>{const z=zug;if(!z||e.pointerId!==z.id)return;zug=null;if(!z.zieht)return;const r=z.r,ziel=naechst(r,z.m);gezogen=Date.now();
  merk[name(r)]=[z.x+'px',z.w+'px'];void r.offsetWidth;r.classList.add('gleitet');if(!ab&&!an(ziel))ziel.click();bald();};
 document.addEventListener('pointerup',ende(false),true);document.addEventListener('pointercancel',ende(true),true);
 document.addEventListener('click',e=>{if(e.isTrusted&&Date.now()-gezogen<350&&reihe(e)){e.stopPropagation();e.preventDefault();}},true);
})();
