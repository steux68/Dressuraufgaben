/* Von Hand aktualisieren: Zwischenspeicher und Service Worker leeren, dann mit neuer Adresse neu laden (Punkte liegen in localStorage und bleiben) */
document.getElementById("homebtn").onclick=function(){location.replace(location.pathname);};document.getElementById("updbtn").onclick=function(){var tb=this;tb.style.opacity=".5";var go=function(){location.replace(location.pathname+"?v="+Date.now());};
 Promise.all([("caches" in window)?caches.keys().then(function(k){return Promise.all(k.map(function(x){return caches.delete(x);}));}):0,
  (navigator.serviceWorker&&navigator.serviceWorker.getRegistrations)?navigator.serviceWorker.getRegistrations().then(function(r){return Promise.all(r.map(function(x){return x.unregister();}));}):0]).then(go,go);};
