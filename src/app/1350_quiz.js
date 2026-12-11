/* 11.12.: Nummer & Weiter ganz unten, in allen Quizzen gleich */
(function(){const g=id=>document.getElementById(id);
function bar(box,btn,num){if(!box||!btn)return;const b=document.createElement('div');b.className='qbar';
 const n=num||document.createElement('span');n.classList.add('qnum');b.append(n,btn);box.appendChild(b);return n;}
const fig=bar(g('thGame'),g('thGn')),fra=bar(g('thQuest'),g('thQn'));bar(g('thVquiz'),g('thVnext'),g('thVn'));
['thGn','thQn','thVnext','gn'].forEach(id=>{const b=g(id);if(!b)return;const f=()=>{let x=b.textContent.replace(/\s*→/,'');if(x==='Nächste Frage')x='Weiter';if(x!==b.textContent)b.textContent=x};f();new MutationObserver(f).observe(b,{childList:true})});
const set=(e,t)=>{if(e&&e.textContent!==t)e.textContent=t};
function nums(){set(fig,g('thMx')?String(+g('thMx').textContent+(g('thGn').disabled?1:0)):'');set(fra,g('thQnum').textContent+' / '+g('thQtot').textContent)}
/* Zeile bis an den unteren Rand schieben */
function fit(){document.querySelectorAll('.qbar').forEach(b=>{if(!b.getClientRects().length||b.closest('#game'))return;if(b.classList.contains('sx-weg')){if(b.style.marginTop)b.style.marginTop='';return;}
 const r=b.getBoundingClientRect(),m=parseFloat(b.style.marginTop)||8,s=b.closest('#thAna,#aBody,.anaPop'),y=s?0:window.scrollY;
 const neu=Math.max(8,Math.round(m+innerHeight-16-(r.bottom+y)));if(Math.abs(neu-m)>1)b.style.marginTop=neu+'px';});}
let w=0;const run=()=>{if(w)return;w=requestAnimationFrame(()=>{w=0;nums();fit()})};
new MutationObserver(run).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden','class','disabled']});
addEventListener('resize',run);document.addEventListener('load',run,true);document.addEventListener('click',()=>{setTimeout(run,350);setTimeout(run,900)},true);run();})();
