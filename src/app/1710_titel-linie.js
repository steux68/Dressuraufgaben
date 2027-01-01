/* 31.12.2026: „Was PASSAGE bietet“ öffnet die Übersicht (eine Übersicht, zwei Türen); im Menü steht unter jedem Kapitel, was darin steckt */
(function los(n){
 const P=document.getElementById("bmP"),G=document.getElementById("bmG"),b=document.querySelector("#pzC .pzgo");
 if(!P||!G||!b){if((n||0)<100)setTimeout(()=>los((n||0)+1),150);return;}
 /* von der Karte aus: alle Kapitel zugeklappt, damit man das Ganze sieht */
 b.onclick=()=>{G.click();const o=P.querySelector('.bmv[aria-expanded=true]');if(o)o.click();};
 P.querySelectorAll("li[data-k]").forEach(li=>{const v=li.querySelector(".bmv");if(v.querySelector(".bmg"))return;
  const L=[...li.querySelectorAll(".bmt")].map(x=>x.textContent.trim()).filter(t=>t!=="Kapitel ansehen");
  const s=document.createElement("span");s.className="bmg";s.textContent=li.dataset.k==="a"?"R1 – R6 · Reiterpass, Reiternadel, Dressurnadel, Lizenz":L.join(" · ").replace(/ und /g," & ");
  if(li.dataset.k==="w"&&window.PW_GRUPPEN){const kurz=x=>x.replace(/^Das | des Reiters| der Ausbildung| und Begriffe/g,"");s.textContent="";
   PW_GRUPPEN.forEach(([g,T])=>{const z=document.createElement("i"),f=document.createElement("b");f.textContent=g+": ";z.append(f,T.map(kurz).join(" · "));s.append(z);});}
  const t=v.querySelector("b"),w=document.createElement("span");w.className="bmtx";t.before(w);w.append(t,s);});
})(0);
