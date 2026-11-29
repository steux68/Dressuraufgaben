
(function(){
 const $=id=>document.getElementById(id),B=[...$('dnav').querySelectorAll('button')];
 const im=$('introImg');if(im){const no=()=>im.parentNode.classList.add('noimg');im.onerror=no;if(im.complete&&!im.naturalWidth)no();}
 window.introRaw=function(){show('intro');};
 window.openIntro=function(){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}introRaw();};
 window.geschRaw=function(){show('gesch');$('note').hidden=true;THEO.history();};
 window.openGesch=function(){if(view!=='gesch'){try{history.pushState({app:1},'',location.pathname+location.search+'#geschichte')}catch(e){}}geschRaw();};
 window.navMark=function(){const inf=!$('info').hidden;const k=inf?'i':view==='wissen'?'w':view==='gesch'?'g':view==='gal'?'b':view==='xyz'?'x':view==='mat'?'m':view==='intro'?'s':'a';B.forEach(b=>b.classList.toggle('on',b.dataset.k===k));};
 B.forEach(b=>b.onclick=()=>{
  b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),260);
  const k=b.dataset.k,inf=!$('info').hidden;
  if(k==='i'){info(!inf);navMark();return;}
  const go=()=>{
   if(k==='a'){if(view!=='home'){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}home();}}
   else if(k==='w')openWissen();else if(k==='g')openGesch();else if(k==='m')openMat();else if(k==='s')openIntro();else if(k==='b')openGal();else if(k==='x')openXyz();
   setTimeout(navMark,80);};
  if(inf){info(false);setTimeout(go,120);}else go();
 });
 $('introGo').onclick=()=>home();
 if(window.START_H==='#geschichte'){try{history.replaceState({app:1},'',location.pathname+location.search+'#geschichte')}catch(e){}geschRaw();}
 else if(!window.START_H||window.START_H==='#start')introRaw();
 navMark();
})();
