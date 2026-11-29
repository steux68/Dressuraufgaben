
/* Zurück auf der langen Startseite: erst nach oben zur Titelseite, dann aus der App */
(function(){const $=id=>document.getElementById(id),SC=$('hscroll');if(!SC)return;
 let gd=0,back=false;   /* gd = Tiefe des Wächter-Eintrags (0 = keiner) */
 const free=()=>view==='home'&&$('info').hidden&&(!$('gpop')||$('gpop').hidden);
 const arm=()=>{if(back){if(SC.scrollTop<60)back=false;return}
  if(gd||!free()||SC.scrollTop<60)return;try{history.pushState({app:1,g:1},'')}catch(e){return}gd=NAVD();};
 SC.addEventListener('scroll',arm,{passive:true});SC.addEventListener('click',arm,true);SC.addEventListener('touchend',arm,{passive:true});
 addEventListener('popstate',()=>{if(!gd||NAVD()>=gd)return;gd=0;
  if(!free())return;
  if(SC.scrollTop<60){history.back();return}
  back=true;SC.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
})();
