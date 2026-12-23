/* Seitenmenü: was in PASSAGE im Menü steht. Alle Ziele benutzen die vorhandenen Knöpfe der Startseite; die Namen kommen aus der Seite. */
(function los(){
const $=id=>document.getElementById(id),SC=$("hscroll"),NAV=document.querySelector("nav.tabA");
if(!window.seitenMenue||typeof openTest!=="function"||typeof TESTS==="undefined"||!SC||!NAV||!document.querySelector("#p-w .tile.wrow")||!document.querySelector("#thZl .wsec")){setTimeout(los,200);return;}
const txt=e=>e?e.textContent.replace(/\s+/g," ").trim():"";
const tab=k=>()=>NAV.querySelector('button[data-k="'+k+'"]').click();
const roll=f=>()=>{const h=()=>{const e=f();if(e)SC.scrollTo({top:e.getBoundingClientRect().top-SC.getBoundingClientRect().top+SC.scrollTop-8});};h();setTimeout(h,400);};
const alle=q=>[...document.querySelectorAll(q)];
/* Aufgaben aus den Daten der App: bei direktem Link (#r1) gibt es die Kacheln der Startseite noch nicht */
const R=TESTS.filter(t=>t.steps),W=()=>alle("#p-w .tile.wrow"),wn=e=>txt(e.querySelector(".nm"));
const titel=q=>alle(q).map((e,i)=>[txt(e).replace(/^Zeitleiste: /,""),roll(()=>{const z=alle(q)[i],m=document.querySelector("#theo3 .pzmehr");if(!z.getClientRects().length&&m&&m.getAttribute("aria-expanded")!=="true")m.click();return z.getClientRects().length?z:null;})]);
const infoAuf=()=>!!$("info")&&!$("info").hidden,innen=()=>view!=="home"||infoAuf();
seitenMenue({name:"PASSAGE",merk:"pass_menue_ort",start:()=>SC.scrollTo({top:0}),
 logo(){const L=document.querySelector("#brand svg"),n=L.cloneNode(true),o=[L,...L.querySelectorAll("*")],m=[n,...n.querySelectorAll("*")];
  o.forEach((e,i)=>{const c=getComputedStyle(e);m[i].removeAttribute("id");m[i].removeAttribute("class");if(i)["fill","stroke","stroke-width","font-family","font-weight","font-size","letter-spacing","paint-order","opacity"].forEach(k=>m[i].style.setProperty(k,c.getPropertyValue(k),"important"));});return n.outerHTML;},
 kapitel:()=>[
  ["a","Dressuraufgaben",[["Kapitel ansehen",tab("a")],...R.map(t=>[t.id+" · "+t.name,()=>openTest(t.id)])]],
  ["w","Pferdewissen",[["Kapitel ansehen",tab("w")],...W().map((e,i)=>[wn(e),()=>W()[i].click()])]],
  ["g","Geschichte",titel("#theo2>.wsec")],
  ["z","Zitate",titel("#thZl>.wsec")],
  ["m","Material & Links",[["Kapitel ansehen",tab("m")],...titel("#p-m .lkhead h3")]]],
 innen,
 /* Unterseite verlassen (Aufgabe, Wissen, Info, Wunder), dann weiter */
 raus(f){let n=0,t=0;(function w(){if(!innen())return void setTimeout(f,60);if(t++%25===0){if(n++>4)return void f();infoAuf()?info(false):home();}setTimeout(w,40);})();},
 hier(){if(view==="test"){const h=location.hash.slice(1).toUpperCase(),i=R.findIndex(t=>t.id===h);return ["a",i<0?-1:i+1];}
  if(view==="wissen"){const h=txt($("title")).toLowerCase(),i=W().findIndex(e=>{const n=wn(e).toLowerCase();return n===h||n.endsWith(" "+h);});return ["w",i<0?-1:i+1];}
  if(innen())return [null];const c=NAV.querySelector("[aria-current]");return c?[c.dataset.k,0]:[null];},
 titel:()=>!innen()&&SC.scrollTop<SC.clientHeight*.6,
 popup:()=>["zapop","zbpop","pwhat","impPop","pzPop","egg"].some(i=>{const e=$(i);return !!e&&e.getClientRects().length>0;})});
/* Sprung von einer Einzelseite: index.html#m-<Kapitel>-<Zeile> */
const m=/^#m-([a-z])-(\d+)$/.exec(window.START_H||"");
if(m){try{history.replaceState(null,"",location.pathname+location.search);}catch(e){}
 const b=document.querySelectorAll('#bmP li[data-k="'+m[1]+'"] .bmt')[+m[2]];let n=0;if(b)(function w(){document.querySelector("#theo3 .pzmehr")||n++>25?setTimeout(()=>b.click(),100):setTimeout(w,120);})();}
})();
