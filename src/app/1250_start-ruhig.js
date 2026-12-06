/* siehe 1240_start-ruhig.css */
(function(){var b=document.body,n=0;function go(){var I=document.getElementById('intro');if((I&&I.offsetHeight>200)||++n>30){b.classList.add('rdy');return;}setTimeout(go,50);}go();})();
