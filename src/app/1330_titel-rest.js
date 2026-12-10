/* 10.12.2026 (Steuart): die letzte Zeile der Titelseite („Dressuraufgaben R1–R6 · Pferdewissen · Geschichte“) schaute halb unter dem Kopf hervor.
   Ist von der Titelseite nur noch ein schmaler Streifen zu sehen, wird diese Zeile ausgeblendet. */
(function(){function go(){var SC=document.getElementById('hscroll'),T=document.getElementById('p-title'),L=T&&T.querySelector('.isub');if(!SC||!T||!L)return;
var f=function(){var s=SC.getBoundingClientRect(),r=T.getBoundingClientRect(),v=Math.min(r.bottom,s.bottom)-Math.max(r.top,s.top);L.style.visibility=v<80?'hidden':'';};
SC.addEventListener('scroll',function(){requestAnimationFrame(f)},{passive:true});addEventListener('resize',f);f();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();
