/* 24.12.2026 (Steuart): Maß des Vierecks. Rand oben & unten immer 20 px, Buchstaben immer 14 px (X 12 px), egal wie groß das Viereck ist.
   Dadurch steht die Oberkante in Lernen, Spiel, Figuren & Figuren-Spiel auf derselben Linie & kein Buchstabe wird unleserlich klein. */
(function(){
 const RAND=20,SEITE=68; /* SEITE: 44 px Pfeil + 24 px Buchstabe */
 const ORT={C:[190,40,0,-10],A:[190,360,0,10],H:[110,88,-14,0],E:[110,200,-14,0],K:[110,312,-14,0],M:[270,88,14,0],B:[270,200,14,0],F:[270,312,14,0],X:[190,200,10,10]};
 function mass(svg){
  const st=svg.parentElement,w=st.clientWidth;if(!w||!svg.getClientRects().length){if(st.style.maxHeight)st.style.maxHeight='';return;}
  const max=Math.floor((w-2*SEITE)*2+2*RAND)+'px';if(st.style.maxHeight!==max)st.style.maxHeight=max;
  const h=st.clientHeight,k=(h-2*RAND)/320;if(k<=0)return;
  const r=x=>Math.round(x*100)/100,vb=[190-w/2/k,40-RAND/k,w/k,h/k].map(r).join(' ');if(svg.getAttribute('viewBox')===vb)return;
  svg.setAttribute('viewBox',vb);
  svg.querySelectorAll('text').forEach(t=>{const o=ORT[t.textContent];if(!o)return;t.setAttribute('x',r(o[0]+o[2]/k));t.setAttribute('y',r(o[1]+o[3]/k));t.setAttribute('font-size',r((t.textContent==='X'?12:14)/k));});
 }
 const beide=[document.querySelector('svg.arena'),document.getElementById('thArena')].filter(Boolean);
 const alle=()=>beide.forEach(mass);
 const ro=new ResizeObserver(alle);beide.forEach(s=>{ro.observe(s.parentElement);ro.observe(s);});
 addEventListener('resize',alle);alle();
})();
