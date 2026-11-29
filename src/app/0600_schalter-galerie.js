
/* Schalter lernen / staunen: Galerie ist eine eigene Ansicht, nicht mehr Teil der langen Seite */
(function(){
 const $=id=>document.getElementById(id);
 function bv(){const v=view;document.body.classList.toggle('bv',v==='home'||v==='gal'||v==='intro');
  const on=v==='gal';$('wsw').setAttribute('aria-pressed',on?'true':'false');}
 const _s=window.show;window.show=function(v){_s(v);bv();};
 const _i=window.info;window.info=function(o){_i(o);bv();};
 $('wsw').onclick=()=>{if(view==='gal')$('backBtn').click();else window.openGal();};
 const brand=()=>{if($('title').onclick)$('title').onclick();};
 $('brand').onclick=brand;$('brand').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();brand();}};
 /* Nach dem ersten Layout (Kopfzeile aendert die Hoehe) erneut an den Abschnitt andocken, wenn per Adresse angesprungen wurde */
 const ANCH={'#material':4,'#geschichte':2,'#zitate':3,'#xyz':4,'#links':4},ST=(window.START_H||'');
 if(ST in ANCH){const snap=()=>{if(view!=='home')return;const S=$('hscroll'),P=S&&S.querySelectorAll('section.hsec')[ANCH[ST]];if(P)S.scrollTop=P.offsetTop-parseFloat(P.style.scrollMarginTop||0);};
  setTimeout(snap,120);setTimeout(snap,500);}
 bv();
})();
