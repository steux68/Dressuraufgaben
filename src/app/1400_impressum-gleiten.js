/* 13.12. Impressum-Leiste: Lage auf dem Startbildschirm merken (erst wenn sie zur Ruhe gekommen ist), damit sie beim Weiterblättern von genau dort nach rechts hinausgleitet */
(function(){function merk(){var f=document.querySelector('footer.copy:not(.inpop)');if(!f||!f.classList.contains('cv'))return;
 if(f.getAnimations&&f.getAnimations().length)return;
 var c=getComputedStyle(f);if(c.translate!=='none'&&c.translate!=='0px')return;if(+c.opacity<.99)return;
 f.style.setProperty('--cvt',c.transform);f.style.setProperty('--cvb',c.bottom);f.style.setProperty('--cvr',c.right);f.style.setProperty('--cvw',c.width);}
 setInterval(merk,250);
 addEventListener('resize',function(){var f=document.querySelector('footer.copy:not(.inpop)');if(f)f.style.removeProperty('--cvb')});
})();
