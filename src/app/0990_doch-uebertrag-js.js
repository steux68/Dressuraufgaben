(function(){var q=document.getElementById("qz");if(!q)return;
function sync(){q.setAttribute("aria-pressed",/an$/.test(q.textContent.trim())?"true":"false");}
sync();new MutationObserver(sync).observe(q,{childList:true,characterData:true,subtree:true});})();