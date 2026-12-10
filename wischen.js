/* Pfeile & Wischen (10.12.2026): wie bei DOCH. Abschnitte mit Reitern bekommen runde Pfeile & Wischen;
   Abschnitte, die schon Pfeile haben, bekommen das Wischen auf der ganzen Seite. */
(function(){
 const css=document.createElement('style');
 css.textContent='.wpr{display:flex;align-items:center;justify-content:space-between;min-height:44px;flex:none;padding:0 12px}.wpr[hidden]{display:none}.wpr i{font-style:normal;font-size:12px;color:#6e6e6a}'+
  '.wpr button{position:relative;display:flex;align-items:center;justify-content:center;width:26px;height:26px;padding:0;border:0;border-radius:50%!important;background:rgba(255,255,255,.6)!important;box-shadow:0 0 0 1px rgba(0,0,0,.1)!important;cursor:pointer}'+
  '.wpr button::after{content:"";position:absolute;inset:-9px}.wpr svg{width:22px;height:22px;fill:#3a3c37}';
 document.head.appendChild(css);
 const REIHEN='#thVi .viTabs, #thBody .anaSeg.blseg, #thAna .anaSeg.blseg, div.tabs, #chips';
 const sicht=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden';
 const knoepfe=r=>[].filter.call(r.querySelectorAll('button'),sicht);
 const aktiv=bs=>Math.max(0,bs.findIndex(b=>/(^| )on( |$)/.test(b.className)||b.getAttribute('aria-pressed')==='true'||b.getAttribute('aria-selected')==='true'));
 const pfeil=d=>'<button type="button" data-w="'+d+'" aria-label="'+(d<0?'Zurück':'Weiter')+'"><svg viewBox="-12 -12 24 24" aria-hidden="true"><path'+(d<0?' transform="rotate(180)"':'')+' d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/></svg></button>';
 function schritt(r,d){const bs=knoepfe(r);if(bs.length<2)return;bs[(aktiv(bs)+d+bs.length)%bs.length].click();male();}
 function male(){document.querySelectorAll(REIHEN).forEach(r=>{
   let p=r._wpr;if(!p||!p.isConnected){p=document.createElement('div');p.className='wpr';p.innerHTML=pfeil(-1)+'<i aria-live="polite"></i>'+pfeil(1);
    p.onclick=e=>{const b=e.target.closest('[data-w]');if(b)schritt(r,+b.dataset.w);};r.after(p);r._wpr=p;}
   const bs=knoepfe(r),aus=!sicht(r)||bs.length<2;if(p.hidden!==aus)p.hidden=aus;
   const t=aus?'':(aktiv(bs)+1)+' / '+bs.length,i=p.querySelector('i');if(i.textContent!==t)i.textContent=t;});
  document.querySelectorAll('.wpr').forEach(p=>{if(!p.previousElementSibling||p.previousElementSibling._wpr!==p)p.remove();});}
 let w=0;const bald=()=>{if(!w)w=requestAnimationFrame(()=>{w=0;male();});};
 new MutationObserver(bald).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','style']});
 addEventListener('hashchange',bald);male();
 /* wischen: waagrecht, mehr als 60 px */
 const NEIN='input,select,textarea,canvas,[role=dialog],.tlpop,nav,#card';
 let x0=null,y0=0,t0=0;
 const quer=e=>{for(;e&&e!==document.body;e=e.parentElement){if(e.scrollWidth>e.clientWidth+4&&/auto|scroll/.test(getComputedStyle(e).overflowX))return true;}return false;};
 document.addEventListener('touchstart',e=>{x0=null;const t=e.target;if(e.touches.length!==1||!t.closest||t.closest(NEIN)||quer(t))return;x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now();},{passive:true});
 document.addEventListener('touchcancel',()=>{x0=null;},{passive:true});
 document.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;
  if(Date.now()-t0>800||Math.abs(dx)<60||Math.abs(dx)<Math.abs(dy)*1.5)return;
  const d=dx<0?1:-1,$=id=>document.getElementById(id);
  for(const [l,r] of [['thVa','thVe'],['thFa','thFe']]){if(sicht($(l))){const b=$(d<0?l:r);b.dispatchEvent(new MouseEvent('click',{bubbles:true}));return;}}
  const reihe=[].find.call(document.querySelectorAll(REIHEN),sicht);if(reihe){schritt(reihe,d);return;}
  if($('stairs')&&sicht($('next')))$(d<0?'prev':'next').click();},{passive:true});
})();
