/* 01.01.2027: Reiter im Kapitel Pferdewissen. Antippen, schieben (schieber.js) oder über die Karte wischen.
   Wer aus einem Thema zurückkommt, steht wieder auf dem Reiter dieses Themas. */
(function(){
 const S=document.getElementById("p-w"),G=window.PW_GRUPPEN;if(!S||!G)return;
 const T=[...S.querySelectorAll(".tile.wrow")],nm=e=>e.querySelector(".nm").textContent,M="pw_reiter";
 T.forEach((e,i)=>e.classList.toggle("wmitte",i%3===1));
 const R=document.createElement("div");R.id="pwR";R.setAttribute("role","group");R.setAttribute("aria-label","Themen im Pferdewissen");let k=0;
 const w=i=>{k=i;T.forEach(e=>e.classList.toggle("waus",+e.dataset.g!==i));[...R.children].forEach((b,a)=>b.setAttribute("aria-pressed",String(a===i)));try{sessionStorage.setItem(M,i);}catch(e){}};
 G.forEach((g,i)=>{const b=document.createElement("button");b.type="button";b.textContent=g[0];b.onclick=()=>w(i);R.append(b);});
 S.querySelector(".tline.intro").after(R);
 /* Start: erster Reiter. Zurück von einer Einzelseite: deren Reiter */
 const von=/\/(gangarten|rassen|skala|reitsprache)\.html/.exec(document.referrer||"");let m=0;
 if((window.START_H||"")==="#pferdewissen"){try{m=+sessionStorage.getItem(M)||0;}catch(e){}if(von)m={gangarten:0,rassen:0,skala:2,reitsprache:3}[von[1]];}
 w(G[m]?m:0);
 T.forEach(e=>e.addEventListener("click",()=>w(+e.dataset.g)));
 /* Thema in der App gewechselt oder direkt geöffnet: der Titel sagt, welches es ist */
 const t=document.getElementById("title");
 if(t)new MutationObserver(()=>{if(typeof view==="undefined"||view!=="wissen")return;const n=t.textContent.trim().toLowerCase(),e=n&&T.find(e=>{const q=nm(e).toLowerCase();return q===n||q.endsWith(" "+n);});if(e)w(+e.dataset.g);}).observe(t,{childList:true,characterData:true,subtree:true});
 let x=0,y=0;
 S.addEventListener("touchstart",e=>{x=e.touches[0].clientX;y=e.touches[0].clientY;},{passive:true});
 S.addEventListener("touchend",e=>{const c=e.changedTouches[0],a=c.clientX-x,b=c.clientY-y;if(Math.abs(a)>60&&Math.abs(a)>1.5*Math.abs(b)){const i=k+(a<0?1:-1);if(G[i])w(i);}},{passive:true});
})();
