(function(){
var raf=0;function set(){raf=0;var t=document.querySelector('.titlebar');if(!t)return;
 var m=t.getBoundingClientRect().bottom;t.querySelectorAll('*').forEach(function(e){if(e.offsetParent!==null){var b=e.getBoundingClientRect().bottom;if(b>m&&b<200)m=b;}});
 var v=Math.ceil(m)+2;if(v<50)v=50;document.documentElement.style.setProperty('--hdr',v+'px');}
function q(){if(!raf)raf=requestAnimationFrame(set);}
new MutationObserver(q).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden','style']});
addEventListener('resize',q);addEventListener('load',q);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(q);setInterval(q,700);q();
})();