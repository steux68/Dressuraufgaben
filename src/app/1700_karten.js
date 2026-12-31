/* 31.12.2026 Karten: merkt am body, ob die Startseite offen ist (grauer Grund, weiße Karten; Stil in 1700_karten.css) */
(function(){const m=()=>document.body.classList.toggle("kheim",view==="home");
 const _s=window.show;window.show=function(){_s.apply(this,arguments);m();};m();dispatchEvent(new Event("resize"));
})();
