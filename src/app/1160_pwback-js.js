/* 28.11.: Kapitel-Kopf. Zurück führt eine Ebene hinauf: Pferdewissen-Thema -> [02], R1–R6 -> [01] (nie zur Titelseite) */
(function(){const $=id=>document.getElementById(id),bb=$('backBtn'),th=$('theo');if(!bb||!th)return;
 const lab=bb.querySelector('span'),T0=lab?lab.textContent:'Start',A0=bb.getAttribute('aria-label')||'';
 const kind=()=>{try{if(view==='wissen'&&!th.hidden&&th.dataset.k==='w')return 'w';if(view==='test')return 'a';}catch(e){}return '';};
 const SEC={w:['p-w','Pferdewissen'],a:['p-a','Dressuraufgaben']};
 const topic=()=>{const b=th.querySelector('.band .sub button[aria-pressed="true"]');return b?b.textContent.trim():'Pferdewissen';};
 let busy=false;
 function upd(){if(busy)return;busy=true;try{const k=kind(),B=document.body;B.classList.toggle('chv',!!k);B.classList.toggle('pwv',k==='w');B.classList.toggle('chw',k==='w');B.classList.toggle('cha',k==='a');
  if(k){const L='← '+SEC[k][1];if(lab&&lab.textContent!==L)lab.textContent=L;bb.setAttribute('aria-label','Zurück zu '+SEC[k][1]);
   if(k==='w'){const t=$('title'),n=topic();if(t&&t.textContent!==n)t.textContent=n;}}
  else{if(lab&&lab.textContent!==T0)lab.textContent=T0;bb.setAttribute('aria-label',A0);}}finally{busy=false}}
 function toSec(id){const S=$('hscroll'),P=$(id);if(!S||!P||S.closest('[hidden]'))return;S.scrollTop=P.offsetTop-parseFloat(P.style.scrollMarginTop||0);}
 window.toPWsec=()=>toSec('p-w');
 const after=id=>[380,650,1000].forEach(t=>setTimeout(()=>{try{if(view==='home')toSec(id)}catch(x){}},t));
 const orig=bb.onclick;bb.onclick=function(e){const k=kind();if(orig)orig.call(this,e);if(k)after(SEC[k][0]);};
 addEventListener('popstate',()=>setTimeout(upd,0)); /* Handy-Zurück: die Startseite stellt die alte Scrollstelle (= der Abschnitt) selbst wieder her */
 new MutationObserver(upd).observe(th,{attributes:true,subtree:true,attributeFilter:['aria-pressed','hidden','data-k']});
 new MutationObserver(upd).observe($('title'),{childList:true,characterData:true,subtree:true});
 const _s=window.show;if(_s)window.show=function(v){_s.apply(this,arguments);upd();};
 if((window.START_H||'')==='#pferdewissen'){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  try{if(view!=='home')home()}catch(e){}[0,120,500].forEach(t=>setTimeout(()=>toSec('p-w'),t));}
 upd();
})();