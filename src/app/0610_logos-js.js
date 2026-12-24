
(function(){
 const L=document.getElementById('lockup');if(!L)return;
 const sv=L.querySelectorAll('.cell svg');
 const put=(sel,svg)=>{const el=document.querySelector(sel);if(el&&svg){el.textContent='';el.appendChild(svg);el.classList.add('logo');}};
 if(sv[1])sv[1].setAttribute('viewBox','105 50 420 545'); /* flache Kachel: nur das Wappen */
 put('#xyz a[href*="reitstall-steinbach"] .lkw',sv[1]);
})();
