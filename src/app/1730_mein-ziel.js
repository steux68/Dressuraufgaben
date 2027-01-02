/* 01.01.2027 (Steuart): „Mein Ziel“. Aufgabe R1–R6 wählen, dann ein Weg mit Schritten: Kurz · Gründlich · Alles. „Weiter“ führt zum nächsten offenen Schritt,
   Zurück aus einem Schritt führt wieder hierher. Gemerkt wird nur auf dem Gerät: pa_ziel = {t:"R1", w:"p", ok:{…}}.
   ✓ bei Themen = geöffnet (der Kreis ändert es von Hand); Ansehen & Selbsttest = bis zur letzten Lektion; Spiel = alles richtig. */
(function los(n){
 const $=id=>document.getElementById(id),pop=$("pzPop"),KN=document.querySelector("#pzC .pzgo"),NAV=document.querySelector("nav.tabA"),G=window.PW_GRUPPEN;
 if(!pop||!KN||!NAV||!G||typeof TESTS==="undefined"||!window.THEO_READY){if((n||0)<100)setTimeout(()=>los((n||0)+1),150);return;}
 const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])),TE=TESTS.filter(t=>t.steps);
 const les=()=>{try{const z=JSON.parse(localStorage.getItem("pa_ziel"))||{};return {t:TE.some(t=>t.id===z.t)?z.t:null,w:"kpa".includes(z.w||"-")?z.w:"p",ok:z.ok||{}};}catch(e){return {t:null,w:"p",ok:{}};}};
 const Z=les(),sichern=()=>{try{localStorage.setItem("pa_ziel",JSON.stringify(Z));}catch(e){}};
 const test=()=>TE.find(t=>t.id===Z.t),kachel=t=>[...document.querySelectorAll("#p-w .tile.wrow")].find(e=>e.querySelector(".nm").textContent===t);
 let von=false;
 /* ---------- Schritte: [Schlüssel, Name, Zeile darunter, hingehen] ---------- */
 const SUB={"Anatomie":"Haut, Muskeln & Skelett","Gangarten":"Schritt, Trab & Galopp","Rassen & Begriffe":"Acht Rassen, Farben & Abzeichen","Sehen":"Wie das Pferd sieht","Körpersprache":"Ohren, Augen, Maul & Schweif","Situationen":"Was tust du, wenn …?","Sitz des Reiters":"Rücken, Hand & Bein","Hilfen":"Zügel, Sitz & Schenkel","Skala der Ausbildung":"Die sechs Punkte","Das Viereck":"Buchstaben & Maße","Ausrüstung":"Trense, Gebisse & Sattel","Reitsprache":"Deutsch & English"};
 /* Der gemerkte Schlüssel bleibt beim alten Namen („Rassen und Begriffe“), sonst ginge der Haken verloren */
 const th=t=>["w:"+t.replace(" & "," und "),t,SUB[t],()=>{const k=kachel(t);if(!/^(Gangarten|Rassen|Skala|Reitsprache)/.test(t))return k.click();try{sessionStorage.setItem("pa_zielvon","1");}catch(e){}k.click();}];
 const auf=f=>()=>{openTest(Z.t);if(f)setTimeout(f,0);};
 const A=()=>{const t=test(),n=t.steps.length,b=+ls("best_"+t.id)||0;return {
  fig:["fig","Figuren","Tour, Wechseln & Wendung",auf(()=>{$("mTheo").click();$("thsF").click();})],
  an:[t.id+":an","Aufgabe ansehen",n+" Lektionen im Viereck",auf()],
  se:[t.id+":se","Selbsttest","Weißt du, was kommt?",auf(()=>{if(!quiz)$("qz").click();})],
  sp:[t.id+":sp","Spiel",b?"Bestes: "+b+" von "+n:"Die richtige Lektion finden",auf(()=>$("mGame").click())],
  fr:["fr","Fragen","Eigene Übungsfragen, nicht vom OEPS",auf(()=>{$("mTheo").click();$("thsQ").click();})]};};
 const tab=k=>()=>{von=false;NAV.querySelector('[data-k="'+k+'"]').click();};
 function weg(){const a=A();
  if(Z.w==="k")return [["",[a.an,a.se,a.sp]]];
  if(Z.w==="p")return [["",[th("Das Viereck"),a.fig,th("Sitz des Reiters"),th("Hilfen"),a.an,a.se,a.sp,a.fr]]];
  return [...G.map(([n,L])=>[n,L.map(th)]),["Aufgabe "+Z.t,[a.fig,a.an,a.se,a.sp,a.fr]],["Dazu",[["g","Geschichte","Reitkunst, Dressur & das Pferd",tab("g")],["z","Zitate","Alte Meister, Dichter & Denker",tab("z")]]]];}
 const voll=k=>{const m=/^(R\d):sp$/.exec(k),t=m&&TE.find(x=>x.id===m[1]);return !!t&&(+ls("best_"+t.id)||0)>=t.steps.length;};
 const fertig=k=>k in Z.ok?!!Z.ok[k]:voll(k);
 const reihe=()=>weg().flatMap(g=>g[1]),naechster=()=>reihe().find(s=>!fertig(s[0]));
 const geh=s=>{if(!/:(an|se|sp)$/.test(s[0])){Z.ok[s[0]]=1;sichern();}zu(()=>{von=true;s[3]();banner();});};
 /* ---------- Seite ---------- */
 pop.setAttribute("aria-label","Mein Ziel");
 pop.innerHTML='<div class="pzph"><button type="button" id="pzX" aria-label="Zurück">←</button><span>Mein Ziel</span></div><div class="pzpb"></div><div class="mz3"></div>';
 const B=pop.querySelector(".pzpb"),F=pop.querySelector(".mz3"),sync=()=>{if(window.AppBack)AppBack.sync();};
 const PF='<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z" fill="#1a1a1a"/></svg>';
 /* Schließen nimmt einen Schritt aus dem Browser-Verlauf zurück, das dauert einen Moment; erst danach weitergehen, sonst hebt das eine das andere auf */
 function zu(f){if(pop.hidden)return;let da=false;const w=()=>{if(da)return;da=true;removeEventListener("popstate",p);f();},p=()=>setTimeout(w,0);
  if(f){addEventListener("popstate",p);setTimeout(w,250);}pop.hidden=true;sync();}
 function oeffne(){male();pop.hidden=false;B.scrollTop=0;const j=Z.w==="a"&&B.querySelector(".jetzt");if(j&&j.offsetTop>B.clientHeight*.6)B.scrollTop=j.offsetTop-B.clientHeight/2;setTimeout(sync,60);}
 function male(){
  const t=test();let h='<div class="mz1"><span class="mzn" aria-hidden="true">01</span><h2>Aufgabe</h2><div class="mzR" role="group" aria-label="Aufgabe wählen">'+
   TE.map(x=>'<button type="button" data-t="'+x.id+'" aria-pressed="'+(x.id===Z.t)+'" aria-label="'+x.id+' '+E(x.name)+'">'+x.id+'</button>').join("")+'</div></div>';
  if(!t){h+='<div class="mz2 leer"><span class="mzn" aria-hidden="true">02</span><h2>Weg</h2><span class="mzg">Welche Aufgabe willst du reiten?</span></div><ol class="wahl">'+
    TE.map(x=>'<li><button type="button" class="mzs" data-t="'+x.id+'" style="padding-left:8px"><span><b>'+x.id+' · '+E(x.name)+'</b>'+x.steps.length+' Lektionen</span>'+PF+'</button></li>').join("")+'</ol>';
   F.className="mz3 leer";F.innerHTML='<span class="mzn" aria-hidden="true">03</span><div><h2>Los</h2></div><button type="button" class="mzgo" disabled>Weiter →</button>';
  }else{const R=reihe(),J=naechster(),d=R.filter(s=>fertig(s[0])).length;let i=0;
   h+='<div class="mz2"><span class="mzn" aria-hidden="true">02</span><h2>Weg</h2><span class="mzg">'+E(t.name)+' · '+d+' von '+R.length+'</span></div><div id="mzW" role="group" aria-label="Wie viel?">'+
    [["k","Kurz"],["p","Gründlich"],["a","Alles"]].map(([k,n])=>'<button type="button" data-w="'+k+'" aria-pressed="'+(k===Z.w)+'">'+n+'</button>').join("")+'</div>';
   weg().forEach(([n,L])=>{h+=(n?'<h3>'+E(n)+'</h3>':'')+'<ol>'+L.map(s=>{const o=fertig(s[0]);i++;
    return '<li class="'+(o?"ok":"")+(s===L.find(x=>J&&x[0]===J[0])?" jetzt":"")+'"><button type="button" class="mzk" data-k="'+E(s[0])+'" aria-pressed="'+o+'" aria-label="'+E(s[1])+' erledigt"><span aria-hidden="true">'+(o?"✓":i)+'</span></button><button type="button" class="mzs" data-i="'+(i-1)+'"><span><b>'+E(s[1])+'</b>'+E(s[2])+'</span></button></li>';}).join("")+'</ol>';});
   h+='<p class="mzh">Kreis antippen = erledigt. Der Stand bleibt auf diesem Gerät.</p>';
   F.className="mz3";F.innerHTML='<span class="mzn" aria-hidden="true">03</span><div><h2>'+(J?"Los":"Geschafft")+'</h2><span class="mzg">'+E(J?(d?"weiter: ":"zuerst: ")+J[1]:"Alles auf diesem Weg erledigt")+'</span></div><button type="button" class="mzgo">'+(J?(d?"Weiter":"Start"):"Spielen")+' →</button>';
   F.querySelector(".mzgo").onclick=()=>geh(J||A().sp);}
  B.innerHTML=h;banner();}
 B.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset,y=B.scrollTop;
  if(d.i)return geh(reihe()[+d.i]);
  if(d.t)Z.t=d.t;else if(d.w)Z.w=d.w;else if(d.k){Z.ok[d.k]=fertig(d.k)?0:1;}else return;
  sichern();male();B.scrollTop=d.k?y:0;
  const f=d.k?B.querySelector('[data-k="'+d.k+'"]'):d.w?B.querySelector('[data-w="'+d.w+'"]'):B.querySelector('.mzR [data-t="'+d.t+'"]');if(f)f.focus({preventScroll:true});});
 $("pzX").onclick=()=>zu();
 /* ---------- Banner: gleiche Größe, der Text sagt, wo man steht ---------- */
 function banner(){const t=test(),J=t&&naechster(),q=s=>KN.querySelector(".pzt "+s),a=t?t.id+" · "+t.name.split(" · ")[0]:"Hier anfangen",c=t?(J?"Weiter: "+J[1]:"Geschafft!"):"Dein Weg durch die Aufgabe";
  q("small").textContent=a;q("b").textContent="Mein Ziel";q("i").textContent=c;KN.setAttribute("aria-label",a+" Mein Ziel "+c);}
 KN.onclick=oeffne;banner();
 /* ---------- Fortschritt & Rückkehr ---------- */
 const _d=window.draw;window.draw=function(){_d.apply(this,arguments);if(view==="test"&&ende&&!game&&T){const k=T.id+(quiz?":se":":an");if(!Z.ok[k]){Z.ok[k]=1;sichern();banner();}}};
 const _s=window.show;window.show=function(v){_s.apply(this,arguments);if(v!=="home")return;banner();if(von){von=false;oeffne();}};
 $("bmP").addEventListener("click",e=>{if(e.target.closest(".bmt,.bmw"))von=false;},true);
 let m=null;try{m=sessionStorage.getItem("pa_zielvon");sessionStorage.removeItem("pa_zielvon");}catch(e){}
 if(m&&(window.START_H||"")==="#pferdewissen")oeffne();
})(0);
