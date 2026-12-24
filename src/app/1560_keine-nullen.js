/* 24.12.2026: keine Nullen, solange nichts geübt ist (Rahmen § 12). Zählt nur die Anzeige um; Punkte & Speicher bleiben gleich. */
(function(){
 document.querySelectorAll(".score").forEach(function(s){
  var z=s.querySelectorAll("strong,#mx,#thMx");if(!z.length)return;
  function f(){var leer=[].every.call(z,function(e){return !+e.textContent;});if(s.classList.contains("null")!==leer)s.classList.toggle("null",leer);}
  new MutationObserver(f).observe(s,{subtree:true,childList:true,characterData:true});f();
 });
})();
