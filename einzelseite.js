/* GEBAUT mit src/einzelseite_bauen.py – nicht von Hand ändern */
/* Seitenmenü „Übersicht“ (23.12.2026, Steuart), gleich in PASSAGE & dasein-App; Vorbild DOCH! 2560/2561.
   Lasche antippen = Menü gleitet von ihrer Seite herein; lange drücken = verschieben, wird gemerkt.
   Kein Wischen am Rand (Zurück-Geste & Kurzwahl-Programme). Was im Menü steht, sagt die App: seitenMenue({…}), siehe nächster Teil. */
window.seitenMenue=function(A){
"use strict";
const NAV=document.querySelector("nav.tabA");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const PF='<svg class="bmw2" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>';
const Z=[];
let h='<i class="bmr l"></i><i class="bmr r"></i><i class="bmq"></i><div class="bmk"><button type="button" id="bmX" aria-label="Schließen">×</button><span>Übersicht</span></div><div class="bmb"><button type="button" class="bmw" aria-label="'+esc(A.name)+' zur Titelseite" data-z="'+(Z.push(A.start)-1)+'"><span class="bmlogo">'+A.logo()+'</span><small>zur Titelseite</small></button><ol class="bma">';
A.kapitel().forEach(([k,n,L])=>{const ic=A.zeichen?{outerHTML:A.zeichen(k)}:NAV.querySelector('button[data-k="'+k+'"] svg').cloneNode(true);if(!A.zeichen)ic.removeAttribute("class");
 h+='<li data-k="'+k+'"><button type="button" class="bmv" aria-expanded="false"><span class="bmic">'+ic.outerHTML+'</span><b>'+esc(n)+'</b>'+PF+'</button><div class="bmi" hidden>'+
  L.map(([t,f])=>'<button type="button" class="bmt" data-z="'+(Z.push(f)-1)+'">'+esc(t)+'</button>').join("")+'</div></li>';});
h+='</ol></div>';
const S=document.createElement("div"),P=document.createElement("div"),G=document.createElement("button");
S.id="bmS";P.id="bmP";P.setAttribute("role","dialog");P.setAttribute("aria-modal","true");P.setAttribute("aria-label","Übersicht");P.innerHTML=h;
G.id="bmG";G.type="button";G.className="weg";G.setAttribute("aria-label","Übersicht öffnen (lange drücken: verschieben)");
/* Streifen 7 px: vom Bildschirmrand genau bis zur gestrichelten Rahmenlinie */
G.innerHTML='<svg viewBox="0 0 30 72" aria-hidden="true"><path class="d" d="M7 .5L16 36L7 71.5"/><path class="s" d="M0 0H7V72H0Z"/></svg>';
document.body.append(G,S,P);
const B=P.querySelector(".bmb"),ruhig=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
/* ---------- Aufklappen: immer nur ein Kapitel ---------- */
const nur=b=>P.querySelectorAll(".bmv").forEach(x=>{x.setAttribute("aria-expanded",String(x===b));x.nextElementSibling.hidden=x!==b;});
const klapp=b=>{const an=b.getAttribute("aria-expanded")!=="true";nur(an?b:null);if(!an)return;const o=B.getBoundingClientRect(),l=b.closest("li").getBoundingClientRect();
 if(l.top<o.top||l.bottom>o.bottom)B.scrollTo({top:B.scrollTop+l.top-o.top-4,behavior:ruhig()?"auto":"smooth"});};
/* ---------- Wo bin ich? A.hier() gibt [Kapitel, Zeile] ---------- */
function hier(){const [k,i]=A.hier();P.querySelectorAll(".bmt.on").forEach(x=>{x.classList.remove("on");x.removeAttribute("aria-current");});B.scrollTop=0;
 const li=k&&P.querySelector('li[data-k="'+k+'"]');nur(li?li.querySelector(".bmv"):null);if(!li)return;
 const e=li.querySelectorAll(".bmt")[i];if(!e)return;e.classList.add("on");e.setAttribute("aria-current","page");
 const o=B.getBoundingClientRect(),r=e.getBoundingClientRect();if(r.bottom>o.bottom)B.scrollTop=li.getBoundingClientRect().top-o.top-4;}
/* ---------- Auf & zu ---------- */
let auf=false,ort={s:"l",y:.6};const W=()=>P.offsetWidth,V=()=>ort.s==="l"?-1:1;
try{const o=JSON.parse(localStorage.getItem(A.merk));if(o&&(o.s==="l"||o.s==="r")&&o.y>=0&&o.y<=1)ort=o;}catch(e){}
const merken=()=>{try{localStorage.setItem(A.merk,JSON.stringify(ort));}catch(e){}};
const OBEN=68,UNTEN=()=>innerHeight-84-72;
const lage=(x,sanft)=>{P.classList.toggle("sanft",!!sanft);S.classList.toggle("sanft",!!sanft);P.style.transform="translateX("+V()*x+"px)";S.style.opacity=String(Math.max(0,1-x/W()));};
function platz(){const l=ort.s==="l",w=document.documentElement.clientWidth;G.classList.toggle("li",l);P.classList.toggle("li",l);G.style.left=l?"0px":(w-44)+"px";G.style.top=Math.round(Math.min(UNTEN(),Math.max(OBEN,ort.y*innerHeight)))+"px";if(!auf)lage(W()*1.05,false);}
const still=an=>{[...document.body.children].forEach(e=>{if(e!==P&&e!==S&&e!==G&&!/^(SCRIPT|STYLE)$/.test(e.tagName))e.inert=an;});};
function oeffne(){if(!auf)hier();auf=true;P.classList.add("an");S.classList.add("an");P.offsetWidth;lage(0,true);G.classList.add("weg");still(true);P.querySelector("#bmX").focus({preventScroll:true});if(window.AppBack)AppBack.sync();}
function schliesse(){auf=false;lage(W()*1.05,true);P.classList.remove("an");S.classList.remove("an");still(false);if(P.contains(document.activeElement))document.activeElement.blur();griff();if(window.AppBack)AppBack.sync();}
window.bmAuf=()=>auf;window.bmZu=schliesse;
/* Erst wenn der Verlaufs-Eintrag des Menüs weg ist, weitergehen (sonst löscht history.go den neuen Schritt) */
const tiefe=()=>{try{return (history.state&&history.state.cj)||0;}catch(e){return 0;}};
function dann(f,n0){const t0=Date.now();(function w(){if(tiefe()<n0||Date.now()-t0>900)setTimeout(f,40);else setTimeout(w,30);})();}
S.addEventListener("click",schliesse);
addEventListener("keydown",e=>{if(auf&&e.key==="Escape"){e.stopPropagation();e.preventDefault();schliesse();}},true);
P.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b.id==="bmX")return schliesse();
 if(b.classList.contains("bmv"))return klapp(b);
 if(b.dataset.z===undefined)return;
 const n=tiefe(),da=b.classList.contains("on")&&A.innen();schliesse();if(da)return;
 const f=Z[+b.dataset.z];n?dann(()=>A.raus(f),n):setTimeout(()=>A.raus(f),40);});
/* Wischen im Menü darf die Seite darunter nicht umblättern */
[P,S,G].forEach(e=>["touchstart","touchmove","touchend"].forEach(t=>e.addEventListener(t,x=>x.stopPropagation(),{passive:true})));
/* ---------- Menü zurückschieben ---------- */
let kl=0,kl2=0;
[P,S].forEach(el=>{let x0=null,y0,t0,an=false;
 el.addEventListener("pointerdown",e=>{if(e.button)return;x0=e.clientX;y0=e.clientY;t0=Date.now();an=false;});
 el.addEventListener("pointermove",e=>{if(x0===null)return;const dx=e.clientX-x0,dy=e.clientY-y0;
  if(!an){if(Math.abs(dx)<8||Math.abs(dx)<1.5*Math.abs(dy))return;an=true;try{el.setPointerCapture(e.pointerId);}catch(x){}}
  lage(Math.max(0,V()*dx),false);});
 const fertig=(e,ab)=>{if(x0===null)return;const dx=ab?0:V()*(e.clientX-x0),v=dx/Math.max(1,Date.now()-t0);x0=null;if(an){kl=Date.now();dx>70||v>.4?schliesse():oeffne();}};
 el.addEventListener("pointerup",e=>fertig(e));el.addEventListener("pointercancel",e=>fertig(e,true));
 el.addEventListener("click",e=>{if(Date.now()-kl<350){e.stopImmediatePropagation();e.preventDefault();}},true);});
/* ---------- Lasche: lange drücken (0,45 s) hebt sie an, dann folgt sie dem Finger; beim Loslassen an den näheren Rand ---------- */
{let x0=null,y0=0,t=0,los=false;
 const ende=()=>{clearTimeout(t);x0=null;if(!los)return;los=false;kl2=Date.now();const b=G.getBoundingClientRect();ort={s:b.left+22<innerWidth/2?"l":"r",y:Math.min(1,Math.max(0,b.top/innerHeight))};G.classList.remove("hoch");platz();merken();griff();};
 G.addEventListener("pointerdown",e=>{if(e.button)return;x0=e.clientX;y0=e.clientY;los=false;try{G.setPointerCapture(e.pointerId);}catch(x){}
  t=setTimeout(()=>{los=true;G.classList.add("hoch");try{navigator.vibrate&&navigator.vibrate(15);}catch(x){}},450);});
 G.addEventListener("pointermove",e=>{if(x0===null)return;if(!los){if(Math.hypot(e.clientX-x0,e.clientY-y0)>10)clearTimeout(t);return;}
  G.style.left=Math.min(innerWidth-44,Math.max(0,e.clientX-22))+"px";G.style.top=Math.min(UNTEN(),Math.max(OBEN,e.clientY-36))+"px";});
 G.addEventListener("pointerup",ende);G.addEventListener("pointercancel",ende);
 G.addEventListener("contextmenu",e=>e.preventDefault());
 G.addEventListener("keydown",e=>{const d={ArrowUp:-.05,ArrowDown:.05}[e.key];if(d)ort.y=Math.min(1,Math.max(0,ort.y+d));else if(e.key==="ArrowLeft")ort.s="l";else if(e.key==="ArrowRight")ort.s="r";else return;e.preventDefault();platz();merken();});}
G.addEventListener("click",()=>{if(Date.now()-kl2>350)oeffne();});
/* ---------- Lasche immer da, nur nicht unter Pop-ups; rechts auch nicht auf der Titelseite (Impressum) ---------- */
function griff(){G.classList.toggle("titel",!!A.titel());G.classList.toggle("weg",auf||A.popup()||(ort.s==="r"&&A.titel()));}
platz();addEventListener("resize",platz);griff();setInterval(griff,300);
};

(function(){const D={"logo":"<svg viewBox=\"0 0 205 52\" aria-hidden=\"true\" class=\"kl15\"><circle cx=\"24\" cy=\"25.5\" r=\"24\" fill=\"#e30613\" style=\"fill: rgb(227, 6, 19) !important; stroke: none !important; stroke-width: 1px !important; font-family: Carlito, Calibri, &quot;Segoe UI&quot;, system-ui, sans-serif !important; font-weight: 400 !important; font-size: 16px !important; letter-spacing: normal !important; paint-order: normal !important; opacity: 1 !important;\"></circle><text x=\"10.5\" y=\"35.5\" font-size=\"33\" style=\"fill: rgb(255, 255, 255) !important; stroke: none !important; stroke-width: 1px !important; font-family: Carlito, Calibri, &quot;Segoe UI&quot;, system-ui, sans-serif !important; font-weight: 700 !important; font-size: 33px !important; letter-spacing: normal !important; paint-order: normal !important; opacity: 1 !important;\">P</text><text x=\"18\" y=\"40.4\" font-size=\"13.4\" style=\"fill: rgb(255, 255, 255) !important; stroke: rgb(255, 255, 255) !important; stroke-width: 0.5px !important; font-family: Carlito, Calibri, &quot;Segoe UI&quot;, system-ui, sans-serif !important; font-weight: 700 !important; font-size: 13.4px !important; letter-spacing: 0.7px !important; paint-order: normal !important; opacity: 1 !important;\" class=\"kl15\">a–x</text><text x=\"54\" y=\"35\" font-size=\"39\" style=\"fill: rgb(255, 255, 255) !important; stroke: rgb(227, 6, 19) !important; stroke-width: 0.6px !important; font-family: Carlito, Calibri, &quot;Segoe UI&quot;, system-ui, sans-serif !important; font-weight: 700 !important; font-size: 39px !important; letter-spacing: 0.2px !important; paint-order: normal !important; opacity: 1 !important;\">PASSAGE</text><text x=\"200.8\" y=\"50\" font-size=\"15.5\" text-anchor=\"end\" style=\"fill: rgb(227, 6, 19) !important; stroke: rgb(227, 6, 19) !important; stroke-width: 0.5px !important; font-family: Carlito, Calibri, &quot;Segoe UI&quot;, system-ui, sans-serif !important; font-weight: 700 !important; font-size: 15.5px !important; letter-spacing: 0.7px !important; paint-order: normal !important; opacity: 1 !important;\">a–x</text></svg>","k":[["a","Dressuraufgaben","<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"1\"></rect><path d=\"M7 12h10\" stroke-dasharray=\"1.5 2\"></path></svg>",["Kapitel ansehen","R1 · Reiterpass","R2 · Reiterpass","R3 · Reiternadel","R4 · Dressurnadel","R5 · Lizenz R1 · Reitabzeichen","R6 · Lizenzprüfung RD1"],"R1 – R6 · Reiterpass, Reiternadel, Dressurnadel, Lizenz"],["w","Pferdewissen","<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 5.5c3-1.5 5.5-1.5 8 0v14c-2.5-1.5-5-1.5-8 0zM12 5.5c2.5-1.5 5-1.5 8 0v14c-3-1.5-5.5-1.5-8 0\"></path></svg>",["Kapitel ansehen","Anatomie","Gangarten","Rassen und Begriffe","Sehen","Körpersprache","Situationen","Sitz des Reiters","Hilfen","Skala der Ausbildung","Das Viereck","Ausrüstung","Reitsprache"],"<i><b>Pferd: </b>Anatomie · Gangarten · Rassen</i><i><b>Verstehen: </b>Sehen · Körpersprache · Situationen</i><i><b>Reiten: </b>Sitz · Hilfen · Skala</i><i><b>Rüstzeug: </b>Viereck · Ausrüstung · Reitsprache</i>"],["g","Geschichte","<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 12h18M6 7v3M12 14v3M18 7v3\"></path><circle cx=\"6\" cy=\"12\" r=\"1.8\"></circle><circle cx=\"12\" cy=\"12\" r=\"1.8\"></circle><circle cx=\"18\" cy=\"12\" r=\"1.8\"></circle></svg>",["Reitkunst und Dressur","Das Pferd"],"Reitkunst &amp; Dressur · Das Pferd"],["z","Zitate","<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 18v-5c0-4 2-6.5 6-7l.6 1.8c-2.2.6-3.3 2-3.3 3.7H10V18zm10 0v-5c0-4 2-6.5 6-7l.6 1.8c-2.2.6-3.3 2-3.3 3.7H20V18z\"></path></svg>",["Alte Meister","Dichter & Denker","Wer hat das wirklich gesagt?"],"Alte Meister · Dichter &amp; Denker · Wer hat das wirklich gesagt?"],["m","Material & Links","<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3v11M7.5 9.5 12 14l4.5-4.5M4 16v4h16v-4\"></path></svg>",["Kapitel ansehen","Reiten & Prüfungen","Pferde in Österreich","Bilder & Quellen"],"Reiten &amp; Prüfungen · Pferde in Österreich · Bilder &amp; Quellen"]]};
/* Seitenmenü auf den Einzelseiten: gleicher Inhalt wie auf der Startseite (einzelseite_inhalt.json, erzeugt mit src/einzelseite_inhalt.py).
   Ziele in der App laufen über index.html#m-<Kapitel>-<Zeile>; die vier Einzelseiten werden direkt geöffnet. */
(function(){
const S={"Gangarten":"gangarten","Skala der Ausbildung":"skala","Reitsprache":"reitsprache","Rassen und Begriffe":"rassen"},ich=location.pathname.split("/").pop().replace(/\.html$/,"");
const W=D.k.find(k=>k[0]==="w")[3],geh=u=>()=>location.replace(u);
["l","r"].forEach(s=>{const i=document.createElement("i");i.className="esr "+s;i.setAttribute("aria-hidden","true");document.body.append(i);});
const st=document.getElementById("step");if(st)st.innerHTML='<svg viewBox="-6 -6 12 12" aria-hidden="true"><path d="M4 0L-3 -3.4L-1.4 0L-3 3.4Z" fill="#3a3c37"/></svg>';
/* Zurück am Handy schließt zuerst das Menü */
let an=false;
window.AppBack={sync(){const a=bmAuf();if(a&&!an){an=true;history.pushState({cj:1},"");}else if(!a&&an){an=false;history.back();}}};
addEventListener("popstate",()=>{if(an){an=false;if(bmAuf())bmZu();}});
seitenMenue({name:"PASSAGE",merk:"pass_menue_ort",start:geh("index.html"),logo:()=>D.logo,zeichen:k=>D.k.find(x=>x[0]===k)[2],
 kapitel:()=>D.k.map(([k,n,,L])=>[k,n,L.map((t,i)=>[t,geh(k==="w"&&S[t]?S[t]+".html":"index.html#m-"+k+"-"+i)])]),
 innen:()=>true,raus:f=>f(),hier:()=>["w",W.findIndex(t=>S[t]===ich)],titel:()=>false,popup:()=>false});
/* 01.01.2027: graue Zeile unter jedem Kapitel wie auf der Startseite */
D.k.forEach(([k,,,,g])=>{const v=document.querySelector('#bmP li[data-k="'+k+'"] .bmv'),b=v.querySelector("b"),w=document.createElement("span"),s=document.createElement("span");w.className="bmtx";s.className="bmg";s.innerHTML=g;b.before(w);w.append(b,s);});
})();
})();
/* 26.12.2026 (Steuart): Der Menü-Knopf weicht Knöpfen & Text aus; Ziehen nach innen öffnet. Auch auf der Titelseite (seit 27.12.), dort am festen Platz der früheren Lasche.
   27.12.: ruhiger. Er bewegt sich erst, wenn das Scrollen steht, möglichst oben; sitzt er oben frei, bleibt er. */
(function start(k){
 const G=document.getElementById('bmG');if(!G){if((k||0)<100)setTimeout(()=>start((k||0)+1),100);return;}
 /* eigener Pfeil: die alte Lasche bleibt unberührt und ist auf der Titelseite weiter zu sehen */
 const NS='http://www.w3.org/2000/svg',k2=document.createElementNS(NS,'svg'),p=document.createElementNS(NS,'path');
 k2.setAttribute('class','kn');k2.setAttribute('viewBox','0 0 44 44');k2.setAttribute('aria-hidden','true');p.setAttribute('d','M26 13L17 22L26 31');k2.appendChild(p);G.appendChild(k2);
 const TIPP='button,a,input,select,textarea,label,summary,[role=button],[role=tab],[data-t],[onclick]';
 function last(x,y){let n=0;const seen=new Set();
  for(const [dx,dy] of [[22,22],[6,22],[38,22],[22,6],[22,38],[9,9],[35,9],[9,35],[35,35]]){
   const e=document.elementsFromPoint(x+dx,y+dy).find(e=>e!==G&&!G.contains(e));if(!e||seen.has(e))continue;seen.add(e);
   if(e.closest(TIPP)||getComputedStyle(e).cursor==='pointer'){n+=100;continue;}
   for(const t of e.childNodes){if(t.nodeType!==3||!t.textContent.trim())continue;const r=document.createRange();r.selectNodeContents(t);
    if([...r.getClientRects()].some(c=>c.right>x&&c.left<x+44&&c.bottom>y&&c.top<y+44)){n+=1;break;}}}
  return n;}
 let wunsch=null,finger=false,uhr=0,neu=true,zuletzt=0;
 const RUHE=700,MERK='menue_knopf_y';
 try{const v=+localStorage.getItem(MERK);if(v>0)wunsch=v;}catch(e){}
 let war=false,heim=(parseFloat(G.style.top)||innerHeight*.45)+14;
 function platz(){if(finger||G.classList.contains('weg'))return;
  if(G.classList.contains('titel')){war=false;const li=G.classList.contains('li'),re=!li;if(G.classList.contains('rechts')!==re)G.classList.toggle('rechts');
   G.style.left=(li?4:document.documentElement.clientWidth-48)+'px';G.style.top=(wunsch===null?heim:wunsch)+'px';if(G.classList.contains('voll'))G.classList.remove('voll');return;}
  if(!war){war=true;neu=true;}
  const li=G.classList.contains('li'),W=document.documentElement.clientWidth,xs=li?[4,W-48]:[W-48,4],oben=68,unten=innerHeight-84-48;
  const w=Math.min(unten,Math.max(oben,wunsch===null?oben:wunsch));let best=null;
  /* stehen bleiben, wenn der Platz frei ist: nach dem Scrollen nur im oberen Drittel (oder am selbst gewählten Platz), sonst immer */
  const jx=parseFloat(G.style.left),jy=parseFloat(G.style.top),steht=xs.includes(jx)&&jy>=oben&&jy<=unten;
  const oft=neu;neu=false;
  if(steht&&last(jx,jy)<1&&(!oft||(wunsch===null?jy<=innerHeight/3:Math.abs(jy-w)<13))){if(G.classList.contains('voll'))G.classList.remove('voll');return;}
  /* erst der eigene Rand; nur wenn dort alles belegt ist, der andere */
  for(let s=0;s<2&&!(best&&best.n<1);s++){const x=xs[s];for(let a=0;a<=unten-oben;a+=12){for(const y of a?[w+a,w-a]:[w]){if(y<oben||y>unten)continue;const n=last(x,y)+a/10000+s/2;if(!best||n<best.n)best={n,x,y};}if(best&&best.n<1+s/2)break;}}
  const re=best.x>W/2;if(G.classList.contains('rechts')!==re)G.classList.toggle('rechts');G.style.left=best.x+'px';G.style.top=Math.round(best.y)+'px';if(G.classList.contains('voll')!==(best.n>=1))G.classList.toggle('voll');}
 /* erst schauen, wenn seit dem letzten Scrollen Ruhe ist & kein Finger auf der Seite liegt */
 let tipp=0;
 const lauf=()=>{uhr=0;const t=RUHE-(Date.now()-zuletzt);if(tipp>0||t>0){uhr=setTimeout(lauf,Math.max(t,200));return;}platz();};
 const bald=()=>{if(!uhr)uhr=setTimeout(lauf,250);};
 addEventListener('scroll',e=>{const t=e.target;if(t===document||t.clientHeight>innerHeight*.5){zuletzt=Date.now();neu=true;}bald();},{capture:true,passive:true});
 addEventListener('touchstart',e=>{if(!G.contains(e.target))tipp=e.touches.length;},{capture:true,passive:true});
 ['touchend','touchcancel'].forEach(n=>addEventListener(n,e=>{tipp=e.touches.length;bald();},{capture:true,passive:true}));
 addEventListener('resize',()=>{heim=(parseFloat(G.style.top)||innerHeight*.45)+14;neu=true;bald();});
 addEventListener('click',e=>{if(!G.contains(e.target))neu=true;bald();},true);
 new MutationObserver(bald).observe(document.querySelector('.app')||document.body,{childList:true,subtree:true});
 new MutationObserver(bald).observe(G,{attributes:true,attributeFilter:['class']});
 const selbst=()=>{if(G.classList.contains('titel'))G.style.left=(G.classList.contains('li')?4:document.documentElement.clientWidth-48)+'px';wunsch=parseFloat(G.style.top);try{localStorage.setItem(MERK,wunsch);}catch(e){}neu=false;bald();};
 let x0=null,y0=0,t0=0;
 G.addEventListener('pointerdown',e=>{finger=true;x0=e.clientX;y0=e.clientY;t0=Date.now();});
 G.addEventListener('pointermove',e=>{if(x0===null||G.classList.contains('hoch'))return;const dx=(e.clientX-x0)*(G.getBoundingClientRect().left<innerWidth/2?1:-1);if(dx>28&&Math.abs(e.clientY-y0)<40&&Date.now()-t0<400){x0=null;finger=false;G.click();}});
 const los=()=>{if(G.classList.contains('hoch'))setTimeout(selbst,60);finger=false;x0=null;bald();};
 G.addEventListener('keydown',e=>{if(/^Arrow/.test(e.key))setTimeout(selbst,0);});
 G.addEventListener('pointerup',los,true);G.addEventListener('pointercancel',los);
 bald();
})();
