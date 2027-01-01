/* Situationen (23.12.2026): Schieber Spiel / 20 Fragen & gepunkteter Kasten (Kapitel, Punkte) stehen oben wie auf den anderen Übungsseiten.
   Die alten Knöpfe bleiben als Motor erhalten, nur ihr Platz ist neu. */
(function(){
 const g=id=>document.getElementById(id),box=g('thQuest'),wahl=g('thChap'),alt=box.querySelector(':scope>.score');if(!box||!wahl||!alt)return;
 const seg=document.createElement('div');seg.className='anaSeg siseg';
 const spiel=document.createElement('button'),pruef=document.createElement('button');
 spiel.type=pruef.type='button';spiel.textContent='Spiel';pruef.textContent='20 Fragen';seg.append(spiel,pruef);
 const kopf=document.createElement('div');kopf.className='siko';
 const alle=document.createElement('span');alle.className='sialle';alle.textContent='Alle Kapitel';alle.hidden=true;
 const pkt=document.createElement('span');pkt.className='sipkt';pkt.append('Punkte ');const zahl=document.createElement('strong');pkt.append(zahl);
 kopf.append(wahl,alle,pkt);box.prepend(seg,kopf);alt.hidden=true;g('thExam').hidden=true;
 /* 01.01.2027 (Steuart): steht immer da, damit niemand diese Fragen für die des OEPS hält */
 const note=document.createElement('p');note.className='sinote';note.textContent='Eigene Übungsfragen, nicht vom OEPS. In der Prüfung können andere Fragen kommen.';box.append(note);
 let an=false;
 /* keine Nullen, solange nichts geübt ist */
 const punkte=()=>{const m=g('thQmx').textContent,t=!+m?'–':g('thQsc').textContent+' / '+m;if(zahl.textContent!==t)zahl.textContent=t;};
 window.sitStand=(p,r=0,n=0)=>{an=p;spiel.setAttribute('aria-pressed',!p);pruef.setAttribute('aria-pressed',p);wahl.hidden=p;g('thQch').hidden=p;alle.hidden=!p;
  if(!p){g('thQsc').textContent=r;g('thQmx').textContent=n;}punkte();};
 spiel.onclick=()=>{if(an)sitSpiel();};
 pruef.onclick=()=>{if(!an)g('thExam').click();};
 new MutationObserver(punkte).observe(alt,{subtree:true,childList:true,characterData:true});
 sitStand(false);
})();
