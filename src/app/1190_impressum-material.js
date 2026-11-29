/* 29.11. Steuart: Impressum als eigenes Kapitel am Ende von Material & Links, darunter das Copyright (statt unten auf jeder Seite) */
(function(){
 function bau(){
  var g=document.getElementById('xyz'),src=[].filter.call(document.querySelectorAll('#info div.small'),function(d){return /Impressum/.test(d.textContent)})[0];
  if(!g||!src||document.getElementById('impM'))return;
  var h=document.createElement('div');h.className='lkhead';h.id='impH';h.innerHTML='<h3>Impressum</h3>';
  var m=src.cloneNode(true);m.id='impM';m.className='impM';
  m.querySelectorAll('[id]').forEach(function(e){e.removeAttribute('id');});
  var c=document.createElement('p');c.className='impC';
  var im=document.querySelector('footer.copy .cimg img');
  c.innerHTML=(im?'<span class="impK"><img alt="steux" src="'+im.getAttribute('src')+'"></span>':'')+'<span>© Steuart JM HARRISON</span>';
  g.appendChild(h);g.appendChild(m);g.appendChild(c);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bau);else bau();
 setTimeout(bau,800);
})();
