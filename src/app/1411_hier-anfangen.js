/* 1411 «Hier anfangen · Was PASSAGE bietet» (15.12.2026), gleich gebaut wie in DOCH! (2411).
   1  Eingang oben im Kapitel Dressuraufgaben (vor „Jede Aufgabe …“).
   2  Öffnet eine Seite «Hier anfangen» mit dem Wissensbaum: 5 Kapitel als Äste, die Felder führen an die echte Stelle
      (dafür werden nur die vorhandenen Knöpfe der Startseite gedrückt; nichts doppelt).
   Symbol: geflügelter Pferdekopf (Vecteezy, Nachweis unter Bildnachweise). */
(function(){
"use strict";
const $=id=>document.getElementById(id);
/* Symbol: geflügelter Pferdekopf, nach „Winged Horse Logo Vectors by Vecteezy“ (Vecteezy Free License mit Namensnennung,
   Nachweis unter Bildnachweise). Aus der EPS nachgezeichnet, eine Farbe über CSS (#6e6e6a). */
const BAUM="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1700 1508\" aria-hidden=\"true\"> <g transform=\"translate(0.000000,1508.000000) scale(0.100000,-0.100000)\" fill=\"currentColor\" stroke=\"none\"> <path d=\"M7085 15074 c-522 -24 -1258 -153 -1805 -319 -1245 -376 -2460 -1169 -3384 -2210 -866 -975 -1493 -2233 -1754 -3520 -246 -1209 -174 -2573 197 -3735 366 -1148 987 -2181 1820 -3024 1215 -1231 2688 -1982 4316 -2200 617 -83 1377 -85 1955 -5 938 129 1857 443 2665 911 1959 1135 3338 3084 3709 5243 17 96 31 152 40 157 124 70 469 373 685 602 503 536 885 1338 1056 2216 14 74 28 145 31 158 2 12 0 22 -4 22 -11 0 -28 -41 -77 -180 -244 -693 -749 -1359 -1359 -1793 -246 -175 -583 -359 -896 -490 -524 -219 -1065 -358 -2075 -532 -1035 -179 -1357 -255 -1860 -442 -322 -119 -880 -391 -954 -464 -14 -14 -84 -65 -156 -114 -109 -74 -284 -203 -345 -253 -19 -15 -5 -10 135 48 124 52 442 160 470 160 12 0 82 16 156 35 456 118 852 161 1769 190 1245 40 1862 181 2546 581 l49 29 -49 -70 c-449 -639 -1104 -1050 -2071 -1300 -382 -98 -519 -121 -1160 -195 -1030 -119 -1408 -196 -1960 -400 -621 -229 -1090 -545 -1479 -996 -596 -691 -828 -1587 -678 -2621 10 -68 15 -119 12 -115 -4 4 -30 59 -58 122 -475 1075 -414 2466 167 3822 676 1577 1841 2872 3396 3775 648 375 1264 652 2383 1067 948 352 1378 536 1818 776 209 114 471 275 504 310 14 15 79 65 145 113 770 552 1344 1295 1721 2230 60 150 56 151 -29 6 -486 -827 -1172 -1452 -2067 -1882 -219 -105 -288 -136 -323 -141 l-32 -5 -120 242 c-1131 2281 -3284 3838 -5720 4137 -377 47 -963 70 -1330 54z m-2105 -1825 c92 -79 202 -170 385 -320 330 -270 491 -467 594 -726 66 -166 100 -381 88 -560 -3 -46 -2 -83 3 -83 15 0 68 152 91 261 18 90 20 125 16 257 l-6 152 30 0 c16 0 107 -12 202 -26 553 -82 1113 -259 1553 -489 675 -354 1218 -814 1854 -1570 74 -88 209 -235 300 -326 383 -384 640 -526 1134 -624 27 -6 20 -10 -70 -49 -788 -339 -1651 -855 -2314 -1385 -1281 -1024 -2256 -2424 -2702 -3881 -247 -810 -330 -1569 -248 -2292 27 -240 92 -609 120 -684 l11 -28 -21 19 c-27 24 -159 211 -231 325 -311 498 -512 1068 -559 1591 -12 139 -12 561 0 674 53 474 224 987 526 1580 423 832 499 998 600 1315 174 548 148 1063 -70 1382 -23 35 -24 39 -8 47 27 15 197 190 257 266 192 240 325 546 371 854 8 52 16 96 18 98 8 8 77 -109 138 -232 225 -449 328 -956 315 -1545 -7 -280 -2 -280 53 -9 92 450 94 899 4 1314 -104 485 -383 1026 -740 1435 -146 168 -286 303 -298 289 -2 -2 19 -56 46 -119 191 -440 245 -869 158 -1245 -122 -524 -484 -941 -950 -1093 -431 -141 -850 -96 -1372 146 -49 22 -88 36 -88 30 0 -17 125 -148 215 -224 119 -100 370 -244 424 -244 30 0 -7 -29 -206 -161 -832 -551 -953 -649 -1028 -826 -45 -108 -60 -165 -80 -302 -19 -133 -57 -214 -134 -292 -130 -129 -321 -201 -536 -202 -95 0 -265 19 -265 29 0 2 29 41 64 86 35 46 121 179 191 297 159 265 211 341 319 460 115 127 115 139 0 68 -179 -111 -294 -217 -407 -376 -201 -283 -332 -427 -422 -461 -150 -56 -393 35 -593 224 -70 65 -92 123 -112 291 -15 124 -30 172 -120 385 -148 351 -148 356 25 585 90 119 445 676 1183 1860 382 611 381 610 421 976 28 253 37 275 165 409 188 197 950 975 1056 1078 135 132 309 265 441 338 57 32 106 59 108 61 3 2 -8 38 -23 81 -112 307 -172 796 -151 1214 l7 147 97 -93 c53 -51 130 -122 171 -157z m-819 -525 c42 -32 134 -98 206 -146 l130 -87 35 -140 36 -141 -43 -24 c-68 -40 -194 -137 -300 -230 -54 -47 -101 -86 -104 -86 -9 0 -101 126 -144 197 -150 248 -237 596 -237 946 l0 119 173 -175 c94 -96 206 -201 248 -233z m3900 80 c287 -43 616 -133 1045 -285 881 -312 1474 -332 1827 -63 l48 37 -32 -54 c-182 -309 -452 -488 -740 -489 -94 0 -200 18 -479 80 -301 67 -325 71 -533 76 -216 7 -342 -4 -492 -39 l-90 -21 70 -8 c172 -20 371 -51 380 -58 6 -5 35 -13 65 -19 258 -48 556 -133 1012 -287 665 -225 881 -281 1218 -313 431 -42 784 15 1168 190 100 46 97 36 -25 -81 -230 -222 -493 -388 -743 -469 -77 -25 -304 -51 -491 -55 -190 -5 -199 -4 -439 35 -135 22 -307 46 -384 54 -154 17 -385 20 -370 6 5 -5 88 -30 184 -56 186 -50 563 -180 584 -201 7 -7 70 -42 140 -79 70 -36 254 -141 409 -232 451 -265 566 -321 785 -382 294 -83 560 -77 869 19 81 25 78 25 54 -5 -52 -68 -268 -228 -432 -322 -682 -392 -1453 -373 -2084 50 -222 149 -335 257 -630 602 -465 542 -684 756 -1100 1076 -751 577 -1499 886 -2494 1029 -73 10 -135 21 -137 23 -15 14 340 119 586 173 446 99 892 123 1251 68z\"/> <path d=\"M4905 12880 c23 -451 88 -684 252 -905 78 -105 270 -272 289 -252 3 3 8 59 11 124 12 257 -54 462 -237 738 -65 98 -216 294 -289 375 l-32 35 6 -115z\"/> <path d=\"M4925 10379 c-72 -22 -155 -30 -395 -39 -357 -13 -475 -45 -609 -166 -89 -81 -112 -131 -162 -351 l-20 -91 -286 -409 c-157 -224 -383 -550 -501 -723 -459 -672 -452 -658 -120 -253 204 248 680 815 970 1154 l116 137 144 -2 c206 -1 285 25 403 135 88 83 202 272 174 289 -14 9 -184 35 -333 51 -91 10 -106 14 -92 24 24 18 125 41 236 55 299 36 380 62 490 159 45 40 41 47 -15 30z\"/> <path d=\"M1892 7249 c24 -47 32 -80 36 -135 5 -87 -4 -115 -82 -245 -79 -130 -83 -172 -25 -246 140 -176 367 -64 397 196 26 221 -119 433 -332 487 l-25 6 31 -63z\"/> <path d=\"M16890 12658 c0 -534 -107 -1130 -281 -1562 -230 -571 -516 -1009 -927 -1423 -702 -706 -1600 -1202 -3132 -1730 -1192 -410 -1809 -673 -2415 -1028 -863 -505 -1573 -1165 -2088 -1940 -85 -129 -85 -130 14 -15 737 860 1646 1502 2763 1949 572 229 908 331 1860 566 686 169 1194 319 1589 471 557 214 920 397 1136 571 46 37 98 76 115 85 106 55 645 658 814 910 509 759 733 1731 642 2788 -21 246 -66 579 -81 595 -5 5 -9 -86 -9 -237z\"/> </g> </svg>";
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const txt=e=>e?e.textContent.replace(/\s+/g," ").trim():"";
const ZIEL=[];

/* Äste aus dem, was auf der Startseite steht (Zahlen stimmen so immer) */
function AESTE(){
 const A=[...document.querySelectorAll("#home .tile[data-ak]")];
 const W=[...document.querySelectorAll("#p-w .tile.wrow")];
 const G=[...document.querySelectorAll("#theo2 .tlcd")];
 const Z=[...document.querySelectorAll("#theo3 .zq")];
 const wahl=(L,woerter)=>woerter.map(w=>L.find(e=>txt(e).includes(w))).filter(Boolean);
 const gb=wahl(G,["Xenophon","Steigbügel","Spanische Hofreitschule","Lipica","La Guérinière","olympisch","Eohippus","Przewalski"]);
 return [
 {k:"a",n:"01",t:"Dressuraufgaben",m:A.length+" Aufgaben · lernen oder als Spiel üben",go:{tab:"a"},b:A.map(e=>{const c=txt(e.querySelector(".code")),nm=txt(e.querySelector(".nm"));
   return [c+" "+nm,nm+": "+txt(e.querySelector(".ds"))+". Lektion für Lektion lernen, dann als Spiel üben.","Aufgabe "+c,{tab:"a",sel:"#home .tile[data-ak]",txt:c,klick:1}];})},
 {k:"w",n:"02",t:"Pferdewissen",m:W.length+" Themen · interaktiv",go:{tab:"w"},b:W.map(e=>{const nm=txt(e.querySelector(".nm"));
   return [nm,txt(e.querySelector(".ds")),"Pferdewissen",{tab:"w",sel:"#p-w .tile.wrow",txt:nm,klick:1}];})},
 {k:"g",n:"03",t:"Geschichte",m:G.length+" Stationen · vom Urpferd bis heute",go:{tab:"g"},b:[
   ["Zeitleiste","Die Geschichte von Pferd und Reitkunst, Bild für Bild.","Zeitleiste",{tab:"g"}],
   ...gb.map(e=>{const d=txt(e.querySelector("b,strong,.tt"))||txt(e);const k=d.split(":")[0].trim();
     return [k.length>26?k.slice(0,24)+"…":k,txt(e),"Zeitleiste",{tab:"g",sel:"#theo2 .tlcd",txt:d,klick:1}];})]},
 {k:"z",n:"04",t:"Zitate",m:Z.length+" Stimmen über Pferd & Reiten",go:{tab:"z"},b:Z.map(e=>{const nm=txt(e.querySelector("b,strong,.nm"))||txt(e).split(" ").slice(0,2).join(" ");
   return [nm,"Was "+nm+" über Pferde gesagt hat – mit Quelle.","Zitat",{tab:"z",sel:"#theo3 .zq",txt:nm}];}).filter((x,i,L)=>!/^Unbekannt/.test(x[0])&&L.findIndex(y=>y[0]===x[0])===i).slice(0,8)},
 {k:"m",n:"05",t:"Material & Links",m:"Zum Ausdrucken & Weiterlesen",go:{tab:"m"},b:[
   ["Aushang mit QR-Code","A4 für die Stalltafel: so kommen alle zur App.","Material",{tab:"m",sel:"#mat .tile",txt:"QR"}],
   ["OEPS-Aufgabenblätter","Die offiziellen Aufgabenblätter, immer aktuell.","Link",{tab:"m",sel:"#mat .tile",txt:"OEPS"}],
   ["Links","Reitschule, FN, FEI, Hofreitschule, Lipica & mehr.","Links",{tab:"m",sel:"#p-m .lk"}],
   ["Was heißt PASSAGE?","Der Name, die Linie von A nach X – und „Pax“.","Erklärung",{tab:"m",sel:"#pwhatG",klick:1}]]}];
}
function symbol(k){const b=[...document.querySelectorAll('nav.tabA button[data-k="'+k+'"] svg')][0];if(!b)return "";const s=b.cloneNode(true);s.removeAttribute("class");s.setAttribute("aria-hidden","true");return s.outerHTML;}
function baum(){ZIEL.length=0;const AE=AESTE();
 let h='<p class="pzi">Alles, was PASSAGE bietet. <b>Tippe ein Feld</b>: du siehst kurz, was es ist.</p><div class="pztr"><div class="pzroot"><span class="pzbaum">'+BAUM+'</span><b>PASSAGE</b><span><i>Wissen von A bis X</i><small>'+AE.length+' Kapitel</small></span></div><ol class="pzast">';
 AE.forEach(a=>{const ai=ZIEL.push(Object.assign({t:a.t,s:a.m,m:"Kapitel",p:"var(--pzp-"+a.k+")"},a.go))-1;
  h+='<li style="--c:var(--pzb-'+a.k+');--p:var(--pzp-'+a.k+')"><b class="pzpin" aria-hidden="true">'+a.n+'</b><div class="pzbox"><button type="button" class="pzkn" data-i="'+ai+'"><span class="pzic">'+symbol(a.k)+'</span><span class="pzkt"><b>'+esc(a.t)+'</b><small>'+esc(a.m)+'</small></span></button><div class="pzbl">';
  a.b.forEach(x=>{const i=ZIEL.push(Object.assign({t:x[0],s:x[1],m:x[2],p:"var(--pzp-"+a.k+")"},x[3]))-1;h+='<button type="button" class="pzbt" data-i="'+i+'">'+esc(x[0])+'</button>';});
  h+='</div></div></li>';});
 return h+'</ol></div>';}
function stamm(pop){const ol=pop.querySelector(".pzast");if(!ol||!ol.getClientRects().length)return;const L=ol.querySelectorAll(":scope>li");const last=L[L.length-1];if(!last)return;
 const pin=last.querySelector(".pzpin");const O=ol.getBoundingClientRect(),P=pin.getBoundingClientRect();
 ol.style.setProperty("--tb",Math.max(0,Math.round(O.bottom-(P.top+P.height/2)))+"px");}
function karte(pop,kn){const i=+kn.dataset.i,z=ZIEL[i],K=pop.querySelector(".pzkarte");
 pop.querySelectorAll(".pzbt.on,.pzkn.on,li.on").forEach(x=>x.classList.remove("on"));kn.classList.add("on");if(kn.classList.contains("pzkn"))kn.closest("li").classList.add("on");
 K.dataset.i=i;K.querySelector(".pzkh").style.background=z.p;K.querySelector(".pzkh span").textContent=z.t;K.setAttribute("aria-label",z.t);
 K.querySelector(".pzks").textContent=z.s;K.querySelector(".pzkm").textContent=z.m;K.hidden=false;K.dataset.y=pop.querySelector(".pzpb").scrollTop;}
function kartezu(pop){const K=pop.querySelector(".pzkarte");if(K)K.hidden=true;pop.querySelectorAll(".pzbt.on,.pzkn.on,li.on").forEach(x=>x.classList.remove("on"));}
/* Hingehen: Kapitel über die untere Leiste, dann das Feld drücken oder hinscrollen */
function geh(z){if(!z)return;
 const t=[...document.querySelectorAll('nav.tabA button[data-k="'+z.tab+'"]')].find(b=>b.getClientRects().length)||document.querySelector('nav.tabA button[data-k="'+z.tab+'"]');
 if(t)t.click();
 if(!z.sel)return;
 setTimeout(()=>{const e=[...document.querySelectorAll(z.sel)].find(x=>!z.txt||txt(x).toUpperCase().includes(z.txt.toUpperCase()));if(!e)return;
  if(!e.getClientRects().length){const m=document.querySelector("#theo3 .pzmehr");if(m&&m.getAttribute("aria-expanded")!=="true")m.click();}
  if(z.klick){e.click();return;}
  e.scrollIntoView({block:"center",behavior:"smooth"});},700);}

function seite(){
 const pop=document.createElement("div");pop.id="pzPop";pop.hidden=true;pop.setAttribute("role","dialog");pop.setAttribute("aria-modal","true");pop.setAttribute("aria-label","Hier anfangen");
 pop.innerHTML='<div class="pzph"><button type="button" id="pzX" aria-label="Zurück">←</button><span>Hier anfangen</span></div><div class="pzpb"></div>'+
 '<div class="pzkarte" hidden role="dialog"><div class="pzkh"><button type="button" aria-label="Schließen">×</button><span></span></div><div class="pzkb"><p class="pzks"></p><p class="pzkm"></p><button type="button" class="pzauf">Öffnen →</button></div></div>';
 document.body.appendChild(pop);
 const zu=()=>{pop.hidden=true;kartezu(pop);};
 $("pzX").onclick=zu;
 pop.addEventListener("click",e=>{const kn=e.target.closest(".pzkn,.pzbt");if(kn)karte(pop,kn);});
 const K=pop.querySelector(".pzkarte");K.querySelector(".pzkh button").onclick=()=>kartezu(pop);
 pop.querySelector(".pzpb").addEventListener("scroll",e=>{if(!K.hidden&&Math.abs(e.target.scrollTop-(+K.dataset.y||0))>12)kartezu(pop);},{passive:true});
 addEventListener("resize",()=>{if(!pop.hidden)stamm(pop);});
 K.querySelector(".pzauf").onclick=()=>{const i=K.dataset.i;zu();geh(ZIEL[i]);};
 addEventListener("keydown",e=>{if(e.key==="Escape"&&!pop.hidden)zu();});
 return pop;
}
/* Farben nicht neu festlegen, sondern übernehmen: Bandfarben der Kapiteltitel (--b), blass gemischt für das Titelband; Gelb vom X */
function farben(pop){
 ["a","w","g","z","m"].forEach(k=>{const h=document.querySelector('h2.secH[data-k="'+k+'"]');const v=(h&&getComputedStyle(h).getPropertyValue("--b").trim())||"#b8b8b8";
  pop.style.setProperty("--pzb-"+k,v);pop.style.setProperty("--pzp-"+k,"color-mix(in srgb,"+v+" 45%,#fff)");});
 const x=[...document.querySelectorAll("#intro circle, #intro [class*=x]")].map(e=>getComputedStyle(e).fill||getComputedStyle(e).backgroundColor).find(c=>/rgb\(2[45]\d, 2[01]\d, 0\)/.test(c));
 if(x)pop.style.setProperty("--gelb",x);
}
function eingang(pop){
 const H=$("home");if(!H||$("pzC"))return;
 const w=document.createElement("div");w.id="pzC";
 w.innerHTML='<button type="button" class="pzgo" aria-label="Hier anfangen: Was PASSAGE bietet – Wissen von A bis X"><span class="pzbaum">'+BAUM+'</span><span class="pzt"><small>Hier anfangen</small><b>Was PASSAGE bietet</b><i>Wissen von A bis X</i></span>'+
  '<span class="pzpf" aria-hidden="true"><svg viewBox="-12 -12 24 24"><path d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"></path></svg></span></button>';
 /* 15.12.: Banner über dem Kapiteltitel „Dressuraufgaben“ (Titel gehört zum Kapitel, der Banner ist „schau hier zuerst“) */
 const PA=$("p-a"),T=PA&&PA.querySelector(":scope>.secH");
 if(T)T.before(w);else H.prepend(w);
 /* Weiterlernen (1180, schmale Neon-Zeile) gehört zum Kapitel: gleich unter dem Titel */
 const wl=document.querySelector("#p-a .weiter");if(wl&&T)T.after(wl);
 w.querySelector("button").onclick=()=>{farben(pop);const B=pop.querySelector(".pzpb");B.innerHTML=baum();kartezu(pop);pop.hidden=false;B.scrollTop=0;requestAnimationFrame(()=>stamm(pop));};
}
function los(){
 if(!$("home")||!$("p-w")||!document.querySelector("nav.tabA")){setTimeout(los,200);return;}
 eingang(seite());
}
if(document.readyState==="loading")addEventListener("DOMContentLoaded",()=>setTimeout(los,300));else setTimeout(los,300);
})();
