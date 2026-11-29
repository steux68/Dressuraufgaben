
(function(){const T=document.querySelector('.titlebar');if(!T)return;const set=()=>document.documentElement.style.setProperty('--head',Math.round(T.getBoundingClientRect().bottom)+'px');
 document.querySelectorAll('.hb').forEach((b,i)=>b.setAttribute('data-pc',i%6));set();addEventListener('resize',set);addEventListener('load',set);setTimeout(set,400);if(window.ResizeObserver)new ResizeObserver(set).observe(T);})();
