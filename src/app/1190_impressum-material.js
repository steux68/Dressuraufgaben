/* 12.12.2026 Steuart: Impressum ist kein Kapitel mehr, sondern ein Knopf auf der Titelseite ([Impressum]), der ein Fenster mit Standardkopf öffnet
   (Logo, Neu laden / Start, Info & Anleitung, Hinweise, Impressum, Datenschutz, Bildnachweise, Version). Inhalt = die Info-Seite (ein Text, eine Quelle). */
(function(){
 var $=function(i){return document.getElementById(i)};
 function bau(){
  var pn=$('info'),src=pn&&pn.querySelector('div.small');
  if(!src||$('impPop'))return;
  var m=document.createElement('div');m.id='impM';m.className='impM';
  var cl=src.cloneNode(true);
  [cl].concat([].slice.call(cl.querySelectorAll('[id]'))).forEach(function(e){e.removeAttribute('id')});
  /* gleiche Reihenfolge wie in den anderen Apps: Logo, Neu laden / Start, Info & Anleitung, Hinweise, Impressum, Datenschutz, Bildnachweise, Version */
  for(var ch=[].slice.call(pn.children),ci=0;ci<ch.length&&ch[ci]!==src;ci++){
   var x=ch[ci];
   if(x.matches('.ucr,.utl,h2.ih')||(x.tagName==='DIV'&&!x.id)){
    var xc=x.cloneNode(true);[xc].concat([].slice.call(xc.querySelectorAll('[id]'))).forEach(function(e){e.removeAttribute('id')});
    if(x.matches('.utl')){[].slice.call(xc.querySelectorAll('button')).forEach(function(bt,bi){var o=x.querySelectorAll('button')[bi];bt.onclick=function(){if(o)o.click()}})}
    m.appendChild(xc);
   }
  }
  while(cl.firstChild)m.appendChild(cl.firstChild);
  /* 7.12. Bildnachweise (Porträts der Zitate, Bilder der Zeitleiste) gesammelt am Ende, zugeklappt */
  try{
   var bh=[].slice.call(m.querySelectorAll('h3.ih')).filter(function(x){return x.textContent==='Bildnachweise'})[0];
   if(bh){
    var host=bh.parentNode;
    if(window.zcred){
     var seen={};
     var esc=function(t){return String(t).replace(/[&<>"]/g,function(x){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]})};
     var zeile=function(name,pfad){if(!pfad||seen[pfad]||!window.ZCRED||!window.ZCRED[pfad])return '';seen[pfad]=1;return esc(name)+': '+window.zcred(pfad).replace(/^Bild: /,'').replace(/<br>$/,'')};
     var block=function(titel,zl){var z=zl.filter(Boolean);if(!z.length)return;var p=document.createElement('p');p.className='small';p.innerHTML='<b>'+titel+'</b><br>'+z.join('<br>');host.appendChild(p)};
     if(window.ZP_)block('Zitate: Porträts',Object.keys(window.ZP_).map(function(w){return zeile(w,window.ZP_[w])}));
     var ev=[];[typeof ZL_A!=='undefined'?ZL_A:[],typeof ZL_B!=='undefined'?ZL_B:[]].forEach(function(L){L.forEach(function(e){if(e&&e.w&&e.w[0])ev.push(zeile(e.t,e.w[0]))})});
     block('Zeitleiste',ev);
    }
    var dt=document.createElement('details');dt.className='bnd';var sm=document.createElement('summary');sm.className='ih';sm.textContent='Bildnachweise';dt.appendChild(sm);
    var nx=bh.nextSibling;while(nx){var n2=nx.nextSibling;dt.appendChild(nx);nx=n2}
    host.replaceChild(dt,bh);
   }
  }catch(err){}
  var vm=document.querySelector('meta[name="app-version"]');
  if(vm){var vp=document.createElement('p');vp.className='small';vp.textContent='Version '+vm.content;m.appendChild(vp)}
  var c=document.createElement('p');c.className='impC';
  var im=document.querySelector('footer.copy .cimg img');
  c.innerHTML=(im?'<span class="impK"><img alt="steux" src="'+im.getAttribute('src')+'"></span>':'')+'<span>© Steuart JM HARRISON</span>';
  var pop=document.createElement('div');pop.id='impPop';pop.hidden=true;pop.setAttribute('role','dialog');pop.setAttribute('aria-label','Impressum');
  pop.innerHTML='<div class="ipw"><div class="iph"><button type="button" id="impX" aria-label="Schließen">×</button><b>Impressum</b></div><div class="ipb"></div></div>';
  var body=pop.querySelector('.ipb');body.appendChild(m);body.appendChild(c);
  document.body.appendChild(pop);
  $('impX').onclick=function(){if(history.state&&history.state.imp)history.back();else zu();};
 }
 function auf(){bau();var p=$('impPop');if(!p||!p.hidden)return;try{history.pushState({app:1,imp:1},'')}catch(e){}p.hidden=false;var b=p.querySelector('.ipb');if(b)b.scrollTop=0;$('impX').focus();}
 function zu(){var p=$('impPop');if(p)p.hidden=true;}
 /* der [Impressum]-Knopf der Titelseite öffnet das Fenster (der Hinweis „INFO“ im Tipp öffnet weiter die Info-Seite) */
 document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('#infoLink');if(!t)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();auf();},true);
 addEventListener('popstate',function(e){var p=$('impPop');if(p&&!p.hidden){zu();e.stopImmediatePropagation();}},true);
 addEventListener('keydown',function(e){var p=$('impPop');if(p&&!p.hidden&&e.key==='Escape')$('impX').click();});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bau);else bau();
 setTimeout(bau,800);
})();
