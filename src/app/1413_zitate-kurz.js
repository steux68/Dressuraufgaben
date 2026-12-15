/* 1413 Zitate kurz (15.12.2026): erst 5 Zitate, dann „Mehr Zitate“ (offen „Weniger Zitate“).
   Zwischentitel ohne sichtbares Zitat werden mit ausgeblendet. */
(function(){
"use strict";
const N=5;
function los(){
 const L=document.getElementById("thZl");if(!L){setTimeout(los,300);return;}
 let auf=false;
 const b=document.createElement("button");b.type="button";b.className="pzmehr";
 b.innerHTML='<svg class="zcx" viewBox="-12 -12 24 24" aria-hidden="true"><circle class="r1" r="8"/><circle class="r2" r="8"/><circle class="c" r="8"/><path d="M-3.8 -1.6L0 2.4L3.8 -1.6"/></svg><span><span class="cvt">mehr</span> <b>Zitate</b></span><small></small>';
 function cap(){
  const K=[...L.children].filter(e=>e!==b);const Z=K.filter(e=>e.classList.contains("zq"));
  Z.forEach((e,i)=>e.style.display=(!auf&&i>=N)?"none":"");
  /* Zwischentitel: nur zeigen, wenn bis zum nächsten Titel ein Zitat sichtbar ist */
  K.forEach((e,i)=>{if(!e.classList.contains("wsec"))return;let sicht=false;
   for(let j=i+1;j<K.length&&!K[j].classList.contains("wsec");j++)if(K[j].classList.contains("zq")&&K[j].style.display!=="none"){sicht=true;break;}
   e.style.display=sicht?"":"none";});
  const rest=Math.max(0,Z.length-N);
  if(!b.isConnected)L.appendChild(b);
  b.hidden=rest<=0;b.setAttribute("aria-expanded",String(auf));
  b.querySelector(".cvt").textContent=auf?"weniger":"mehr";
  b.querySelector("small").textContent=auf?"":"noch "+rest;
  b.setAttribute("aria-label",(auf?"Weniger":"Mehr")+" Zitate");}
 b.addEventListener("click",()=>{auf=!auf;cap();
  if(!auf){const h=document.querySelector('h2.secH[data-k="z"]');if(h)h.scrollIntoView({block:"start"});}});
 cap();
}
if(document.readyState==="loading")addEventListener("DOMContentLoaded",()=>setTimeout(los,600));else setTimeout(los,600);
})();
