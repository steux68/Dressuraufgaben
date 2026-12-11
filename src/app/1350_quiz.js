/* 11.12.: "Nächste Frage" steht oben bei der Frage */
(function(){const n=document.getElementById('thQn'),t=document.querySelector('#thQuest .card .top');
if(n&&t){t.appendChild(n);n.textContent='Weiter'}
['thGn','thVnext','gn'].forEach(id=>{const b=document.getElementById(id);if(!b)return;const f=()=>{const x=b.textContent.replace(/\s*→/,'');if(x!==b.textContent)b.textContent=x};f();new MutationObserver(f).observe(b,{childList:true})});})();
