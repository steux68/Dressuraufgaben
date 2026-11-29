(function(){
var cl=document.getElementById('cl'),tx=document.getElementById('tx');if(!cl||!tx||!('speechSynthesis' in window)){if(cl)cl.hidden=true;return;}
var M=0,LAB=['Ansage: aus','Ansage: an','Ansage: Auto'],tm=0,last='';
function voice(){var vs=speechSynthesis.getVoices();return vs.find(function(v){return /^de-AT/i.test(v.lang)})||vs.find(function(v){return /^de/i.test(v.lang)});}
function stop(){clearTimeout(tm);try{speechSynthesis.cancel()}catch(e){}}
function active(){var l=document.getElementById('learn');return M>0&&l&&!l.classList.contains('off')&&!l.closest('[hidden]')&&document.getElementById('qz').textContent.indexOf('an')<0;}
function say(){if(!active())return;var t=(tx.textContent||'').trim();if(!t)return;stop();
 var lt=(document.getElementById('lt').textContent||'').trim();if(/^[A-Z]$/.test(lt))t='bei '+lt+': '+t;var u=new SpeechSynthesisUtterance(t),v=voice();if(v){u.voice=v;u.lang=v.lang}else u.lang='de-DE';u.rate=.95;
 u.onend=function(){if(M===2&&active()){tm=setTimeout(function(){if(!active())return;var c=document.getElementById('ct').textContent.split('/');if(parseInt(c[0],10)<parseInt(c[1],10))document.getElementById('nx').click();else{M=1;cl.textContent=LAB[1];}},3500);}};
 speechSynthesis.speak(u);}
cl.onclick=function(){M=(M+1)%3;cl.textContent=LAB[M];cl.setAttribute('aria-pressed',M>0);stop();if(M>0)say();};
new MutationObserver(function(){var t=(tx.textContent||'').trim();if(t===last)return;last=t;say();}).observe(tx,{childList:true,characterData:true,subtree:true});
document.addEventListener('visibilitychange',function(){if(document.hidden)stop();});
['pv','nx','al','qz'].forEach(function(id){var b=document.getElementById(id);if(b)b.addEventListener('click',function(){clearTimeout(tm);},true);});
document.getElementById('nx').addEventListener('click',function(){clearTimeout(tm);},true);
})();