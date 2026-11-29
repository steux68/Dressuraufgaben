
(function(){
 const L=document.getElementById('lockup');if(!L)return;
 const sv=L.querySelectorAll('.cell svg');
 const put=(sel,svg)=>{const el=document.querySelector(sel);if(el&&svg){el.textContent='';el.appendChild(svg);el.classList.add('logo');}};
 put('#xyz a[href*="oeps.at"] .lkw',sv[0]);
 put('#xyz a[href*="reitstall-steinbach"] .lkw',sv[1]);
})();
