/* 29.11. Steuart: Impressum als eigenes Kapitel am Ende von Material & Links, darunter das Copyright (statt unten auf jeder Seite) */
(function(){
 function bau(){
  var g=document.getElementById('xyz'),pn=document.getElementById('info');
  if(!g||!pn||document.getElementById('impM'))return;
  var h=document.createElement('h2');h.className='secH';h.id='impH';h.textContent='Impressum';/* gleicher Seitentitel wie MATERIAL & LINKS */
  /* 30.11. EIN Impressum: Inhalt = das Info-Fenster (update, home, Anleitung, Hinweise, Bildnachweise, Impressum, Version) */
  var m=document.createElement('div');m.id='impM';m.className='impM';
  /* 30.11. Steuart: über dem Impressum derselbe Block wie oben im Info-Fenster (Logo, update, home) */
  var top=document.createElement('div');top.className='impTop';
  [].slice.call(pn.children).forEach(function(k){
   if(k.id==='critBox'||k.id==='infoClose'||k.id==='verline')return;
   var oben=k.classList.contains('ucr')||k.classList.contains('utl')||(k.previousElementSibling&&k.previousElementSibling.classList.contains('utl')&&k.classList.contains('small'));
   var cl=k.cloneNode(true);
   [cl].concat([].slice.call(cl.querySelectorAll('[id]'))).forEach(function(e){if(e.id){var o=e.id;e.removeAttribute('id');if(o==='updbtn'||o==='homebtn')e.setAttribute('data-orig',o)}});
   (oben?top:m).appendChild(cl)});
  /* 7.12. Steuart: Bildnachweise (Porträts der Zitate, Bilder der Zeitleiste) nicht mehr auf den Seiten & in den Pop-ups, sondern gesammelt am Ende, nach Datenschutz */
  try{
   var bh=[].slice.call(m.querySelectorAll('h3.ih')).filter(function(x){return x.textContent==='Bildnachweise'})[0];
   if(bh&&window.zcred){
    var host=bh.parentNode,seen={};
    var esc=function(t){return String(t).replace(/[&<>"]/g,function(x){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]})};
    var zeile=function(name,pfad){if(!pfad||seen[pfad]||!window.ZCRED||!window.ZCRED[pfad])return '';seen[pfad]=1;return esc(name)+': '+window.zcred(pfad).replace(/^Bild: /,'').replace(/<br>$/,'')};
    var block=function(titel,zl){var z=zl.filter(Boolean);if(!z.length)return;var p=document.createElement('p');p.className='small';p.innerHTML='<b>'+titel+'</b><br>'+z.join('<br>');host.appendChild(p)};
    if(window.ZP_)block('Zitate: Porträts',Object.keys(window.ZP_).map(function(w){return zeile(w,window.ZP_[w])}));
    var ev=[];[typeof ZL_A!=='undefined'?ZL_A:[],typeof ZL_B!=='undefined'?ZL_B:[]].forEach(function(L){L.forEach(function(e){if(e&&e.w&&e.w[0])ev.push(zeile(e.t,e.w[0]))})});
    block('Zeitleiste',ev);
    /* 7.12. zugeklappt: Überschrift + alles danach in <details> */
    var dt=document.createElement('details');dt.className='bnd';var sm=document.createElement('summary');sm.className='ih';sm.textContent='Bildnachweise';dt.appendChild(sm);
    var nx=bh.nextSibling;while(nx){var n2=nx.nextSibling;dt.appendChild(nx);nx=n2}
    host.replaceChild(dt,bh);
   }
  }catch(err){}
  top.addEventListener('click',function(e){var b=e.target.closest('[data-orig]');if(b){var o=document.getElementById(b.getAttribute('data-orig'));if(o)o.click()}});
  m.addEventListener('click',function(e){var b=e.target.closest('[data-orig]');if(b){var o=document.getElementById(b.getAttribute('data-orig'));if(o)o.click()}});
  var vm=document.querySelector('meta[name="app-version"]');
  if(vm){var vp=document.createElement('p');vp.className='small';vp.textContent='Version '+vm.content;m.appendChild(vp)}
  var c=document.createElement('p');c.className='impC';
  var im=document.querySelector('footer.copy .cimg img');
  c.innerHTML=(im?'<span class="impK"><img alt="steux" src="'+im.getAttribute('src')+'"></span>':'')+'<span>© Steuart JM HARRISON</span>';
  /* eigener letzter Abschnitt nach Material & Links (steht nicht in der Leiste; dort bleibt Material markiert) */
  var pm=document.getElementById('p-m'),pi=document.createElement('section');pi.className='hsec';pi.id='p-i';pi.setAttribute('aria-label','Impressum');
  pi.appendChild(top);pi.appendChild(h);pi.appendChild(m);pi.appendChild(c);
  if(pm&&pm.parentNode)pm.parentNode.insertBefore(pi,pm.nextSibling);else g.appendChild(pi);
 }
 /* der blaue [Impressum]-Knopf & „INFO“ im Tipp springen ans Ende von Material, zu diesem Impressum */
 document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('#infoLink,#tipInfo');if(!t)return;
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  if(typeof home==='function'&&typeof view!=='undefined'&&view!=='home')home();
  setTimeout(function(){var i=document.getElementById('p-i'),S=document.getElementById('hscroll');if(i&&S)S.scrollTo({top:Math.max(0,i.getBoundingClientRect().top-S.getBoundingClientRect().top+S.scrollTop),behavior:'smooth'})},typeof view!=='undefined'&&view!=='home'?150:0)},true);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bau);else bau();
 setTimeout(bau,800);
})();
