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
