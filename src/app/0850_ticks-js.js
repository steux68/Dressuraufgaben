(function(){var q=function(s){return document.querySelector(s)};
function vis(e){return e&&e.offsetParent!==null&&e.getBoundingClientRect().height>0;}
function place(){var t=q('.tk.t'),b=q('.tk.b'),m=q('.tk.m');if(!t||!b)return;
 if(!m){m=document.createElement('i');m.className='tk m';(t.parentNode).appendChild(m);}
 var m2=q('.tk.m2');if(!m2){m2=document.createElement('i');m2.className='tk m m2';(t.parentNode).appendChild(m2);}
 var off=function(e){return getComputedStyle(e).position==='fixed'?0:(e.offsetParent?e.offsetParent.getBoundingClientRect().top:0);};
 var tbs=[].filter.call(document.querySelectorAll('.titlebar'),vis),hl;
 if(tbs.length)hl=tbs[0].getBoundingClientRect().bottom;else{var hd=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--head'));hl=isNaN(hd)?null:hd;}
 var bars=[].filter.call(document.querySelectorAll('.hb,.pbar'),vis),last=bars[bars.length-1],hs=document.getElementById('hscroll');
 function set(e,top,h){if(top===null){e.style.removeProperty('top');e.style.removeProperty('height');e.style.removeProperty('bottom');return;}e.style.setProperty('top',Math.round(top-off(e))+'px','important');e.style.setProperty('bottom','auto','important');e.style.setProperty('height',h+'px','important');e.style.setProperty('display','block','important');}
 if(hl!==null)set(t,hl-(tbs.length?2:0),11);
 set(m,innerHeight/2-5.5,11);
 var bl=null;bars.forEach(function(x){var l=x.getBoundingClientRect().left;if(bl===null||l<bl)bl=l;});if(bl!==null)document.documentElement.style.setProperty('--tw',Math.max(4,Math.round(bl-8))+'px');if(last){var rh=Math.round(last.getBoundingClientRect().height),bt=hs&&vis(hs)&&!last.classList.contains('pbar')?hs.getBoundingClientRect().bottom:innerHeight-(parseFloat(getComputedStyle(last).bottom)||0);set(b,bt-11,11);}else set(b,null);
 /* Tab-Leiste: unteres Strich-Paar direkt über der Leiste (Spiegel des oberen), mittleres genau dazwischen */
 var tb=q('.tabA');if(document.body.classList.contains('tabs')&&tb&&!tb.hidden&&tb.getBoundingClientRect().height>0){var fb=tb.querySelector('button'),bt2=Math.round(fb?fb.getBoundingClientRect().top:tb.getBoundingClientRect().top),tt=parseFloat(t.style.top);set(b,bt2-11,11);if(!isNaN(tt)){set(m,Math.round(tt+(bt2-11-tt)/3),11);set(m2,Math.round(tt+2*(bt2-11-tt)/3),11);if(hs&&vis(hs))hs.style.setProperty('--endpb',Math.max(0,Math.round(hs.getBoundingClientRect().bottom-(bt2-11)))+'px');}}}
place();addEventListener('resize',place);setInterval(place,600);
})();