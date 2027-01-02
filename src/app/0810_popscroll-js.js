(function(){
var ARW='<svg viewBox="-12 -12 24 24" aria-hidden="true"><circle class="rg" r="9.5"/><path class="dt" transform="rotate(90)" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/></svg>';
var raf=0;function upd(){raf=0;document.querySelectorAll('.tlpop:not([hidden])').forEach(function(p){
 var b=p.querySelector('.tlbody'),c=p.querySelector('.tlcard');if(!b||!c)return;
 var s=c.querySelector(':scope>.tlsc');
 if(!s){s=document.createElement('button');s.type='button';s.className='tlsc';s.setAttribute('aria-label','Nach unten scrollen');s.innerHTML=ARW+'<span>nach unten</span>';
  s.addEventListener('click',function(){var bb=c.querySelector('.tlbody');bb.scrollBy({top:Math.max(120,bb.clientHeight*.8),behavior:'smooth'});});
  b.addEventListener('scroll',q,{passive:true});c.appendChild(s);}
 var h=!(b.scrollHeight-b.scrollTop-b.clientHeight>8);if(s.hidden!==h)s.hidden=h;});}
function q(){if(!raf)raf=requestAnimationFrame(upd);}
new MutationObserver(q).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','class']});
addEventListener('resize',q);document.addEventListener('load',q,true);setInterval(q,700);q();
})();