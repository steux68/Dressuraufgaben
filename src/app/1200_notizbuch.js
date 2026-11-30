/* 30.11. Reiter-Notizbuch: pro Aufgabe (R1–R6) eine Notiz & ein Merker. Bleibt nur auf diesem Handy (localStorage pass_nb).
   Übersicht aller Notizen unter Material & Links. */
(function(){
 var LS='pass_nb',MK=['noch üben','sicher','Prüfung'];
 function rd(){try{return JSON.parse(localStorage.getItem(LS)||'{}')||{}}catch(e){return {}}}
 function wr(o){try{localStorage.setItem(LS,JSON.stringify(o))}catch(e){}}
 function rid(){var m=/^#(r[1-6])$/.exec(location.hash);return m?m[1]:null}
 function ymd(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
 function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
 var box,ta,sum,mb=[],cur=null;
 function build(){
  var pn=document.getElementById('panels');if(!pn||document.getElementById('nbk'))return;
  box=el('section','nbk');box.id='nbk';box.setAttribute('aria-label','Meine Notiz');
  var d=el('details');sum=el('summary','',''); d.appendChild(sum);
  ta=el('textarea');ta.rows=4;ta.maxLength=600;ta.placeholder='Was will ich bei dieser Aufgabe nicht vergessen?';ta.setAttribute('aria-label','Meine Notiz');
  d.appendChild(ta);
  var row=el('div','nbm');
  MK.forEach(function(t,i){var b=el('button','',t);b.type='button';b.onclick=function(){var o=rd(),n=o[cur]||{t:''};n.m=(n.m===i?-1:i);n.d=ymd();o[cur]=n;wr(o);paint();list()};mb.push(b);row.appendChild(b)});
  d.appendChild(row);d.appendChild(el('p','nbd','Bleibt auf diesem Handy.'));
  box.appendChild(d);pn.parentNode.insertBefore(box,pn.nextSibling);
  ta.addEventListener('input',function(){var o=rd(),n=o[cur]||{m:-1};n.t=ta.value;n.d=ymd();if(!n.t&&(n.m==null||n.m<0))delete o[cur];else o[cur]=n;wr(o);paint(true);list()});
 }
 function paint(keepText){
  if(!box)return;var r=rid();
  box.hidden=!r;if(!r)return;
  if(r!==cur){cur=r;keepText=false}
  var n=rd()[cur]||{t:'',m:-1};
  if(!keepText)ta.value=n.t||'';
  sum.textContent='Meine Notiz · Aufgabe '+cur.toUpperCase()+((n.t||n.m>=0)?' ·':'');
  mb.forEach(function(b,i){b.classList.toggle('on',n.m===i);b.setAttribute('aria-pressed',n.m===i?'true':'false')});
 }
 var lst;
 function list(){
  var host=document.getElementById('xyz');if(!host)return;
  if(!lst){lst=el('div','nbL');var h=document.getElementById('impH');h?host.insertBefore(lst,h):host.appendChild(lst)}
  lst.textContent='';
  var hd=el('div','lkhead');hd.appendChild(el('h3','','Meine Notizen'));
  var o=rd(),ks=Object.keys(o).sort();
  hd.appendChild(el('p','',ks.length?'Pro Aufgabe eine Notiz. Antippen öffnet die Aufgabe.':'Noch keine Notizen. Du schreibst sie unter der Aufgabe, bei Lernen, Spiel & Theorie.'));
  lst.appendChild(hd);
  if(!ks.length)return;
  var u=el('ul','nbu');
  ks.forEach(function(k){var n=o[k],li=el('li'),a=el('a','',null);a.href='#'+k;a.appendChild(el('b','','Aufgabe '+k.toUpperCase()));
   if(n.m>=0)a.appendChild(el('i','',MK[n.m]));
   a.appendChild(el('span','',n.t||'(nur Merker)'));
   a.addEventListener('click',function(){setTimeout(function(){location.hash==='#'+k||(location.hash='#'+k);paint()},0)});
   li.appendChild(a);u.appendChild(li)});
  lst.appendChild(u);
 }
 function start(){build();paint();list()}
 window.addEventListener('hashchange',function(){paint()});
 document.addEventListener('click',function(){setTimeout(function(){build();paint();if(!lst||!lst.isConnected){lst=null;list()}},250)},true);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
 setTimeout(start,900);
})();
