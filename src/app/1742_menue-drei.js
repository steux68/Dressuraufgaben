/* 01.01.2027 (Steuart): Übersicht mit Suche & drei Reitern wie in DOCH!. Läuft auf der Startseite & den vier Einzelseiten.
   Inhalt = die fünf Kapitel (1500). A–Z = Wortliste, Figuren, Themen & Aufgaben (1740, gebaut mit src/menue_worte.py). Fragen = Wege zur richtigen Seite, keine Prüfungsfragen;
   jede Antwort steht so auch in der App. Alle Sprünge drücken die vorhandenen Zeilen des Menüs. */
(function los(n){
 const P=document.getElementById("bmP"),WO=window.PW_WORTE,FI=window.PW_FIGUREN;
 if(!P||!WO||P.querySelectorAll(".bmg").length<5){if(n<150)setTimeout(()=>los(n+1),150);return;}
 const B=P.querySelector(".bmb"),OL=B.querySelector(".bma"),E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 const zeile=(k,t)=>[...P.querySelectorAll('li[data-k="'+k+'"] .bmt')].find(b=>b.textContent.trim().startsWith(t));
 const W2='<svg class="bmw2" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>',PF='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>';
 /* ---------- Ziele: Thema (Anfang seines Namens), "R1" … "R6", "fig:<Name>", "ziel" ---------- */
 const MERK="pa_auf",auf=z=>{const s=f=>{let n=0;(function w(){if(f()||n++>60)return;setTimeout(w,80);})();};
  if(z==="ziel")s(()=>{const b=document.querySelector("#pzC .pzgo");if(!b||!document.querySelector("#pzPop .mz3")||typeof view==="undefined"||view!=="home")return false;b.click();return true;});
  else s(()=>{if(typeof view==="undefined"||view!=="test"||!window.THEO_READY)return false;THEO.figur(z.slice(4));return true;});};
 const geh=z=>{let b;if(/^fig:|^ziel$/.test(z)){try{sessionStorage.setItem(MERK,z);}catch(e){}b=z==="ziel"?zeile("a","Kapitel"):zeile("a","R"+(figR(z.slice(4))||1)+" ");}else b=/^R\d$/.test(z)?zeile("a",z+" "):zeile("w",z);
  if(!b)return;b.click();if(typeof view!=="undefined"&&/^fig:|^ziel$/.test(z)){try{sessionStorage.removeItem(MERK);}catch(e){}setTimeout(()=>auf(z),350);}};
 const figR=n=>{const w=WO.find(x=>x[6]===n);return w&&w[5]?w[5][0]:"";};
 if(typeof view!=="undefined"){let z=null;try{z=sessionStorage.getItem(MERK);sessionStorage.removeItem(MERK);}catch(e){}if(z)setTimeout(()=>auf(z),500);}
 /* ---------- A–Z ---------- */
 const TH={Gangarten:"Gangarten","Ausrüstung":"Ausrüstung",Bahn:"Das Viereck",Farben:"Rassen",Hilfen:"Hilfen","Körper":"Anatomie",Pferd:"Rassen",Sitz:"Sitz",Skala:"Skala"};
 const TN=b=>b.replace(/^(Das Viereck)$/,"Viereck").replace(/ und /," & ");
 const svg=n=>{const f=FI[n],m=/^M\s*([\d.]+)[ ,]([\d.]+)/.exec(f[1]);return '<svg class="f" viewBox="90 12 200 376" aria-hidden="true"><rect x="110" y="40" width="160" height="320"/><text x="190" y="32">C</text><text x="190" y="384">A</text><path d="'+E(f[1])+'"/><circle cx="'+m[1]+'" cy="'+m[2]+'" r="9"/></svg>';};
 const gross=s=>s[0].toUpperCase()+s.slice(1),pkt=s=>/[.?!“]$/.test(s)?s:s+".";
 let L=WO.map(([w,e,h,a,t,r,f,v])=>{const z=f||v;let d="";
  if(z)d+=svg(z);if(a)d+='<p>'+E(a+" "+w)+'</p>';if(v)d+='<p>'+(t==="Figur"?"So heißt es in Deutschland. In Österreich: ":"In den Aufgaben: ")+'<b>'+E(v)+'</b></p>';
  if(h)d+='<p>'+E(pkt(gross(h)))+'</p>';if(z)d+='<p>'+E(FI[z][0])+'</p>';if(r)d+='<p class="g">Kommt vor in '+r.split("").map(x=>"R"+x).join(" · ")+'</p>';
  const p=z?"fig:"+z:TH[t];return {w,u:e||(v?"= "+v:""),t:t==="Aufgabe"?"Aufgaben":t,d,z:p,zn:z?"Figur ansehen":p&&TN(p==="Sitz"?"Sitz des Reiters":p==="Rassen"?"Rassen & Begriffe":p==="Skala"?"Skala der Ausbildung":p),s:[w,e,h,v].join(" ")};});
 /* Themen & Aufgaben gehören ins gleiche Alphabet; ein Tipp führt direkt hin */
 P.querySelectorAll('li[data-k=w] .bmt,li[data-k=a] .bmt').forEach(b=>{const n=b.textContent.trim();if(n==="Kapitel ansehen")return;const r=/^(R\d) · (.*)/.exec(n),w=r?r[1]:n.replace(/^Das /,"");
  const da=L.findIndex(x=>x.w.toLowerCase()===w.toLowerCase());if(da>=0)L.splice(da,1);L.push({w:r?w:w.replace(" und "," & "),u:r?r[2]:"",t:r?"Aufgabe":"Thema",z:r?w:n,hin:1,s:n});});
 const um=s=>s.toLowerCase().replace(/[^a-z0-9äöüß ]+/g," ").replace(/\s+/g," ").trim(),norm=s=>s.toLowerCase().replace(/ä/g,"a").replace(/ö/g,"o").replace(/ü/g,"u").replace(/ß/g,"ss").replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();
 L.forEach(x=>{x.n=norm(x.w);x.q=norm(x.s);x.o=um(x.s);x.b=x.n[0].toUpperCase();});L.sort((a,b)=>a.n<b.n?-1:a.n>b.n?1:0);
 /* ---------- Fragen: [Frage, Antwort, Ziel, Name des Knopfs] ---------- */
 const F=[["In der Bahn",[
   ["Wer hat Vorrang auf dem Hufschlag?","Die linke Hand. Wer auf der rechten Hand reitet, weicht nach innen aus. Man reitet links an links vorbei.","Situationen"],
   ["Wohin im Schritt, wenn andere traben?","Weg vom Hufschlag, nach innen. So müssen die Schnelleren nicht überholen.","Situationen"],
   ["Was rufe ich an der Tür?","„Tür frei?“ Erst wenn jemand „Ist frei!“ antwortet, öffnest du.","Situationen"],
   ["Wie groß ist das Viereck?","20 × 40 m. Du reitest bei A hinein & siehst auf C.","Das Viereck"],
   ["Wie merke ich mir die Buchstaben?","A K E H C M B F, im Uhrzeigersinn. Beim Viereck stehen Merksprüche dazu.","Das Viereck"]]],
  ["Meine Aufgabe",[
   ["Welche Aufgabe reite ich?","R1 oder R2: Reiterpass. R3: Reiternadel. R4: Dressurnadel. R5: Reitabzeichen & Lizenz R1. R6: Lizenz RD1.","ziel","Mein Ziel"],
   ["Worauf schauen die Richter?","Auf Sitz, Hilfengebung & die Ausführung der Hufschlagfiguren. So steht es auf dem Aufgabenblatt.","Sitz"],
   ["Große Tour oder Zirkel?","Dasselbe: ein Kreis mit 20 m. In Österreich heißt er Große Tour, in Deutschland Zirkel.","fig:Große Tour","Figur ansehen"],
   ["Wie lerne ich die Aufgabe auswendig?","Erst ansehen, dann Selbsttest, dann Spiel. „Mein Ziel“ führt dich hindurch.","ziel","Mein Ziel"]]],
  ["Auf dem Pferd",[
   ["Wie viele Takte hat welche Gangart?","Schritt: Viertakt. Trab: Zweitakt. Galopp: Dreitakt.","Gangarten"],
   ["Wohin schaue ich beim Reiten?","Über die Pferdeohren voraus, nicht auf den Hals.","Sitz"],
   ["Womit gebe ich Hilfen?","Mit Zügel, Sitz & Schenkel.","Hilfen"]]],
  ["Das Pferd verstehen",[
   ["Wo sieht mich das Pferd nicht?","Direkt hinter sich & direkt vor der Stirn.","Sehen"],
   ["Wie gehe ich auf ein Pferd zu?","Von vorne seitlich. Sprich es dabei an.","Körpersprache"],
   ["Von welcher Seite führe ich?","Üblich ist links, auch beim Aufsteigen.","Situationen"],
   ["Brauner oder Fuchs?","Der Braune hat schwarze Mähne, schwarzen Schweif & schwarze Beine. Der Fuchs hat kein schwarzes Haar.","Rassen"],
   ["Mein Pferd ist anders als sonst?","Gleich dem Reitlehrer oder Stallbesitzer sagen. Du musst nicht wissen, was ihm fehlt.","Situationen"]]]];
 const FL=F.flatMap(([g,l])=>l.map(([w,a,z,zn])=>({w,u:"",t:"",d:'<p>'+E(a)+'</p>',z,zn:zn||TN(zeile("w",z).textContent.trim()),s:w+" "+a+" "+g,fr:1})));FL.forEach(x=>{x.n=norm(x.w);x.q=norm(x.s);x.o=um(x.s);});
 /* ---------- Aufbau ---------- */
 const O=document.createElement("div");O.className="bmo";O.append(B.querySelector(".bmw"));
 O.insertAdjacentHTML("beforeend",'<div class="bms"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/></svg><input type="search" id="bmI" aria-label="Wort, Thema oder Frage suchen" placeholder="Wort, Thema oder Frage" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"><button type="button" id="bmC" aria-label="Suche leeren" hidden>×</button></div><div id="bmT" role="group" aria-label="Übersicht">'+["Inhalt","A–Z","Fragen"].map((t,i)=>'<button type="button" aria-pressed="'+!i+'">'+t+'</button>').join("")+'</div>');
 B.before(O);const X=document.createElement("div");X.hidden=true;B.append(X);
 const A=document.createElement("div");A.id="bmL";A.hidden=true;A.setAttribute("aria-hidden","true");P.append(A);
 const T=[...O.querySelectorAll("#bmT button")],I=O.querySelector("input"),C=O.querySelector("#bmC");let tab=0,zeig=[];
 const html=(x,i)=>'<div class="bme"><button type="button" class="bmz" data-e="'+i+'"'+(x.hin?'':' aria-expanded="false"')+'><span><b>'+E(x.w)+'</b>'+(x.u?'<small>'+E(x.u)+'</small>':'')+'</span>'+(x.t?'<small>'+E(x.t)+'</small>':'')+(x.hin?'':W2)+'</button></div>';
 const kopf=t=>'<h3 class="bmh">'+E(t)+'</h3>';
 function male(){const q=norm(I.value),roh=um(I.value);C.hidden=!I.value;P.classList.toggle("such",!!q);T.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===tab)));
  OL.hidden=!!q||tab!==0;X.hidden=!OL.hidden;const az=!q&&tab===1;B.classList.toggle("az",az);A.hidden=!az;B.scrollTop=0;if(!OL.hidden)return;let h="";zeig=[];
  const dazu=l=>l.map(x=>html(x,zeig.push(x)-1)).join("");
  if(q){const R=(x)=>{const w=q.split(" ");if(!w.every(t=>x.q.includes(t))||(/[äöüß]/.test(roh)&&!roh.split(" ").every(t=>x.o.includes(t))))return 0;return x.n===q?6:x.n.startsWith(q)?5:(" "+x.n).includes(" "+q)?4:x.n.includes(q)?3:(" "+x.q).includes(" "+q)?2:1;};
   const S=l=>l.map(x=>[R(x),x]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]),s=S(L),f=S(FL),t=s.filter(x=>x.hin),w=s.filter(x=>!x.hin).slice(0,40);
   h=(t.length?kopf("Seiten")+dazu(t):"")+(w.length&&R(w[0])>2?kopf("Wörter")+dazu(w)+(f.length?kopf("Fragen")+dazu(f):""):(f.length?kopf("Fragen")+dazu(f):"")+(w.length?kopf("Wörter")+dazu(w):""))||'<p class="bmd">Dazu steht hier nichts. Versuch ein anderes Wort, auch auf Englisch.</p>';}
  else if(tab===1){let b="";h=L.map(x=>{const k=x.b!==b?'<h3 class="bmh" data-b="'+(b=x.b)+'">'+b+'</h3>':"";return k+html(x,zeig.push(x)-1);}).join("");}
  else{let i=0;h=F.map(([g,l])=>kopf(g)+dazu(l.map(()=>FL[i++]))).join("");}
  X.innerHTML=h;if(az){A.innerHTML=[...X.querySelectorAll(".bmh")].map(e=>'<i data-b="'+e.dataset.b+'"><span>'+e.dataset.b+'</span></i>').join("");A.style.top=(O.offsetTop+O.offsetHeight)+"px";lese();}}
 T.forEach((b,i)=>b.onclick=()=>{tab=i;I.value="";male();});
 I.addEventListener("input",male);I.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();I.blur();}});C.onclick=()=>{I.value="";male();I.focus();};
 /* ---------- Aufklappen: nur eines offen ---------- */
 X.addEventListener("click",e=>{const g=e.target.closest(".bmn");if(g)return geh(g.dataset.g);const b=e.target.closest(".bmz");if(!b)return;const x=zeig[+b.dataset.e],v=b.parentNode;if(x.hin)return geh(x.z);
  const offen=v.classList.contains("auf"),y=b.getBoundingClientRect().top;X.querySelectorAll(".bme.auf").forEach(o=>{o.classList.remove("auf");o.querySelector(".bmz").setAttribute("aria-expanded","false");[...o.children].slice(1).forEach(c=>c.remove());});
  if(!offen){v.classList.add("auf");b.setAttribute("aria-expanded","true");v.insertAdjacentHTML("beforeend",(x.d?'<div class="bmd">'+x.d+'</div>':'')+(x.z?'<button type="button" class="bmn" data-g="'+E(x.z)+'"><span>'+E(x.zn)+'</span>'+PF+'</button>':''));}
  /* die angetippte Zeile bleibt unter dem Finger, die Karte ganz im Bild */
  B.scrollTop+=b.getBoundingClientRect().top-y;const u=v.getBoundingClientRect().bottom-B.getBoundingClientRect().bottom+12;if(!offen&&u>0)B.scrollTop+=Math.min(u,b.getBoundingClientRect().top-B.getBoundingClientRect().top-4);});
 /* ---------- Alphabet ---------- */
 function lese(){if(A.hidden)return;const y=B.getBoundingClientRect().top+B.clientHeight/3;let k=null;X.querySelectorAll(".bmh").forEach(e=>{if(!k||e.getBoundingClientRect().top<y)k=e;});if(B.scrollTop<8)k=X.querySelector(".bmh");
  const o=A.querySelector(".on"),n=A.querySelector('[data-b="'+(k?k.dataset.b:"")+'"]');if(o!==n){if(o)o.classList.remove("on");if(n)n.classList.add("on");}}
 let r=0;B.addEventListener("scroll",()=>{if(!r)r=requestAnimationFrame(()=>{r=0;lese();});},{passive:true});
 let faehrt=false;const fahr=e=>{const b=A.getBoundingClientRect(),K=A.children,i=Math.max(0,Math.min(K.length-1,Math.floor((e.clientY-b.top)/b.height*K.length))),h=X.querySelector('.bmh[data-b="'+K[i].dataset.b+'"]');B.scrollTop+=h.getBoundingClientRect().top-B.getBoundingClientRect().top;
   /* die letzten Buchstaben stehen nie ganz oben; unter dem Finger gilt trotzdem der gewählte */requestAnimationFrame(()=>requestAnimationFrame(()=>{A.querySelectorAll(".on").forEach(x=>x.classList.remove("on"));K[i].classList.add("on");}));};
 A.addEventListener("pointerdown",e=>{e.stopPropagation();faehrt=true;try{A.setPointerCapture(e.pointerId);}catch(x){}fahr(e);});A.addEventListener("pointermove",e=>{if(faehrt){e.stopPropagation();fahr(e);}});["pointerup","pointercancel"].forEach(t=>A.addEventListener(t,()=>{faehrt=false;}));
 /* Schieben auf den Reitern schiebt nicht das Menü weg */
 O.querySelector("#bmT").addEventListener("pointerdown",e=>e.stopPropagation());
 male();
})(0);
