/* Audit 27.11., Punkte 7 & 8 (common.js): Zurück schließt zuerst ein offenes Pop-up; Wischen auf der Lernkarte */
(function(){if(!window.AppBack||!window.AppSwipe)return;const $=id=>document.getElementById(id),P=AppCommon.press;
 const OWN={gpop:1,gfs:1,bmP:1};   /* Galerie & Vollbild führen ihren Verlauf selbst; Seitenmenü hat seine eigene Ebene (1119) */
 const dlg=()=>{const a=[].filter.call(document.querySelectorAll('.tlpop:not([hidden]),[role=dialog]:not([hidden])'),e=>!OWN[e.id]&&e.getClientRects().length>0);return a.length?a[a.length-1]:null;};
 AppBack.add({open:()=>!!dlg(),close:()=>{const p=dlg();if(!p)return;const x=p.querySelector('.tlx,[aria-label="Schließen"],[aria-label="schließen"]');if(x)x.click();else p.hidden=true;}}).init();
 /* Lernkarte R1–R6: waagrecht wischen = W/E-Pfeil; nicht beim Zeichnen, nicht im Spiel/Theorie */
 const dz=$('dz'),ln=$('learn');
 AppSwipe(document.querySelector('.app'),{when:()=>view==='test'&&!!ln&&!ln.classList.contains('off')&&!(dz&&dz.dataset.on==='1')&&!dlg()&&$('info').hidden,
  prev:()=>P('pv'),next:()=>P('nx'),ignore:'.titlebar,#seg,.seg,.btns,.tipbar'});
})();