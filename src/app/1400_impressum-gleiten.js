/* 13.12. Impressum-Leiste: Lage auf dem Startbildschirm merken, damit sie beim Weiterblättern von genau dort nach rechts hinausgleitet */
(function(){function merk(){var f=document.querySelector('footer.copy:not(.inpop)');if(!f||!f.classList.contains('cv')||f.style.getPropertyValue('--cvb'))return;var c=getComputedStyle(f);
 if(c.translate!=='none'&&c.translate!=='0px')return;
 f.style.setProperty('--cvt',c.transform);f.style.setProperty('--cvb',c.bottom);f.style.setProperty('--cvr',c.right);f.style.setProperty('--cvw',c.width);}
 setTimeout(merk,400);setTimeout(merk,1200);addEventListener('resize',function(){var f=document.querySelector('footer.copy:not(.inpop)');if(f)f.style.removeProperty('--cvb');setTimeout(merk,300)});
})();
