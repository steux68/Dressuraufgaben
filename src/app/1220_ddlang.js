(function(){var h=document.querySelector('header.head');if(!h)return;
var d=document.createElement('div');d.id='ddlang';d.setAttribute('role','group');d.setAttribute('aria-label','Sprache · language');
d.innerHTML='<button type="button" data-l="de" class="on" aria-label="DE – Deutsch">DE</button><i></i><button type="button" data-l="en" aria-label="EN – English">EN</button>';
h.appendChild(d);var t;
d.addEventListener('click',function(e){var b=e.target.closest('button[data-l="en"]');if(!b)return;e.stopPropagation();
if(!t){t=document.createElement('div');t.className='enT';t.setAttribute('role','status');t.textContent='English version coming soon';document.body.appendChild(t);}
var r=b.getBoundingClientRect();t.style.top=(r.bottom+6)+'px';t.style.right=Math.max(8,innerWidth-r.right-4)+'px';t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(function(){t.classList.remove('on')},2200);});})();
