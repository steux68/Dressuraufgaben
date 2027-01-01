/* 31.12.2026 Karten: merkt am body, ob die Startseite offen ist (weiße Karten mit Schatten; Stil in 1700_karten.css) */
(function(){const m=()=>{document.body.classList.toggle("kheim",view==="home");document.body.classList.toggle("kart",view==="home"||view==="gal");};/* kart: auch im Wunder */
 const _s=window.show;window.show=function(){_s.apply(this,arguments);m();};m();dispatchEvent(new Event("resize"));
})();
/* Kante über der unteren Leiste (01.01.2027): liegt dort gerade die Lücke zwischen zwei Karten, verschwindet sie; --kl & --kr sind die Kartenränder, von der Leiste aus gemessen */
(function(){const n=document.querySelector("nav.tabA"),r=e=>e.getBoundingClientRect();if(!n)return;let w=0;
 /* Wunder: eine Karte hinter allem. Sie beginnt 12 px unter dem Kopf & endet am Seitenende genau an der Kante; gemessen vom Bilderfeld aus */
 const wunder=(S,g,y)=>{const o=r(g).top-r(S).top+S.scrollTop,e=S.scrollHeight-(r(S).bottom-y);g.style.setProperty("--wo",o-12+"px");g.style.setProperty("--wu",e-o-g.offsetHeight+"px");};
 const karten=()=>{const S=document.getElementById("gal"),g=S&&S.querySelector(".wmos");if(!document.body.classList.contains("kheim")){if(!g||!S.offsetHeight)return [];const b=r(g);wunder(S,g,r(n).top-4);return [[-1e6,1e6,b.left-9,b.right+9]];}
  const K=[],t=r(document.getElementById("p-title")),a=r(document.getElementById("p-a"));K.push([t.top+12,t.bottom-12,t.left,t.right],[a.top,a.top+96],[a.top+108,a.bottom]);
  document.querySelectorAll("#hscroll>section.hsec:not(#p-a)").forEach(s=>{const b=r(s);if(b.height)K.push([b.top,b.bottom]);});return K;};
 const pruef=()=>{w=0;if(n.hidden||!(document.body.classList.contains("kart")))return;const N=r(n),K=karten(),y=N.top-4;if(!N.height||!K.length)return;
  n.style.setProperty("--kl",K[0][2]-N.left+"px");n.style.setProperty("--kr",N.right-K[0][3]+"px");n.classList.toggle("luecke",!K.some(k=>y>k[0]&&y<=k[1]+1));};
 const bald=()=>{if(!w)w=requestAnimationFrame(pruef);};
 document.getElementById("hscroll").addEventListener("scroll",bald,{passive:true});addEventListener("resize",bald);new MutationObserver(bald).observe(n,{attributes:true,attributeFilter:["hidden"]});new MutationObserver(bald).observe(document.body,{attributes:true,attributeFilter:["class"]});
 {const g=document.getElementById("gal");if(g&&window.ResizeObserver){const ro=new ResizeObserver(bald),los=()=>{const m=g.querySelector(".wmos");if(m)ro.observe(m);};los();new MutationObserver(()=>{los();bald();}).observe(g,{childList:true});}}
 [0,400,1500].forEach(t=>setTimeout(bald,t));
})();
