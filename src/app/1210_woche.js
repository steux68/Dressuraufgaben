/* 30.11. Wochenkarte: zählt richtige & falsche Antworten (Spiel & Theorie) pro Tag, nur auf diesem Handy (pass_woche).
   Unter Material & Links: Karte der Woche, als Bild teilen (Screenshot-Ersatz). Ohne Namen, ohne Server. */
(function(){
 var LS='pass_woche',TG=['Mo','Di','Mi','Do','Fr','Sa','So'];
 function rd(){try{return JSON.parse(localStorage.getItem(LS)||'{}')||{}}catch(e){return {}}}
 function wr(o){try{localStorage.setItem(LS,JSON.stringify(o))}catch(e){}}
 function ymd(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
 function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
 function add(ok){var o=rd(),k=ymd(new Date()),a=o[k]||[0,0];a[1]++;if(ok)a[0]++;o[k]=a;
  var ks=Object.keys(o).sort();while(ks.length>70)delete o[ks.shift()];wr(o);card()}
 /* Antworten erkennen: Klick auf eine Antwort-Taste (.opt); war schon beantwortet, zählt nichts */
 document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('.opt');if(!b||!b.parentElement)return;
  if(b.parentElement.querySelector('.ok,.bad'))return;
  setTimeout(function(){if(b.classList.contains('bad'))add(false);else if(b.classList.contains('ok'))add(true)},0);
 },true);
 function monday(){var d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d}
 function kw(m){var t=new Date(m.getTime());t.setDate(t.getDate()+3);var y=new Date(t.getFullYear(),0,4);return 1+Math.round(((t-y)/864e5-3+((y.getDay()+6)%7))/7)}
 function data(){
  var o=rd(),m=monday(),days=[],ok=0,tot=0,n=0;
  for(var i=0;i<7;i++){var d=new Date(m.getTime());d.setDate(m.getDate()+i);var a=o[ymd(d)]||[0,0];days.push(a[1]>0);ok+=a[0];tot+=a[1];if(a[1]>0)n++}
  var s=0,d2=new Date();d2.setHours(12,0,0,0);if(!(o[ymd(d2)]||[0,0])[1])d2.setDate(d2.getDate()-1);
  while((o[ymd(d2)]||[0,0])[1]>0){s++;d2.setDate(d2.getDate()-1)}
  var MO=['Jan','Feb','März','Apr','Mai','Juni','Juli','Aug','Sep','Okt','Nov','Dez'];
  return {ok:ok,tot:tot,days:days,n:n,serie:s,kw:kw(m),von:m.getDate()+'. '+MO[m.getMonth()]};
 }
 var host;
 function card(){
  var g=document.getElementById('xyz');if(!g)return;
  if(!host||!host.isConnected){host=el('div','wkL');var h=document.getElementById('impH');h?g.insertBefore(host,h):g.appendChild(host)}
  var D=data();host.textContent='';
  var hd=el('div','lkhead');hd.appendChild(el('h3','','Meine Woche'));hd.appendChild(el('p','','Zählt nur auf diesem Handy. Spiel & Theorie. Teile die Karte mit deiner Stall-Gruppe.'));host.appendChild(hd);
  var c=el('div','wkc');
  var t=el('div','wkt');t.appendChild(el('span','wkb','PASSAGE a–x'));t.appendChild(el('span','','Woche '+D.kw+' · ab '+D.von));c.appendChild(t);
  c.appendChild(el('div','wkn',D.tot?D.ok+' von '+D.tot:'0 von 0'));
  c.appendChild(el('div','wks',D.tot?'richtig in dieser Woche':'Noch nichts geübt. Spiele eine Runde bei einer Aufgabe.'));
  var r=el('div','wkd');TG.forEach(function(x,i){var s=el('span',D.days[i]?'on':'',x);r.appendChild(s)});c.appendChild(r);
  c.appendChild(el('div','wkf',D.n+(D.n===1?' Tag':' Tage')+' geübt · Serie '+D.serie));
  host.appendChild(c);
  var b=el('button','wkx','Als Bild teilen');b.type='button';b.disabled=!D.tot;b.onclick=function(){bild(D)};host.appendChild(b);
 }
 function bild(D){
  var W=900,H=1000,cv=document.createElement('canvas');cv.width=W;cv.height=H;var x=cv.getContext('2d'),F='Carlito,Calibri,-apple-system,sans-serif';
  x.fillStyle='#fff';x.fillRect(0,0,W,H);x.strokeStyle='#222';x.lineWidth=4;x.strokeRect(30,30,W-60,H-60);
  x.textBaseline='alphabetic';x.fillStyle='#e30613';x.font='700 44px '+F;x.fillText('PASSAGE a–x',80,120);
  x.fillStyle='#555';x.font='34px '+F;x.textAlign='right';x.fillText('Woche '+D.kw+' · ab '+D.von,W-80,120);x.textAlign='left';
  x.fillStyle='#222';x.font='700 190px '+F;x.fillText(D.ok+' von '+D.tot,80,420);
  x.fillStyle='#555';x.font='46px '+F;x.fillText('richtig in dieser Woche',80,500);
  for(var i=0;i<7;i++){var cx=125+i*108,cy=650;x.beginPath();x.arc(cx,cy,44,0,7);if(D.days[i]){x.fillStyle='#cdf93b';x.fill();x.lineWidth=4;x.strokeStyle='#222'}else{x.lineWidth=3;x.strokeStyle='#b8b8b8'}x.stroke();x.fillStyle=D.days[i]?'#222':'#777';x.font='34px '+F;x.textAlign='center';x.fillText(TG[i],cx,cy+12)}
  x.textAlign='left';x.fillStyle='#222';x.font='44px '+F;x.fillText(D.n+(D.n===1?' Tag':' Tage')+' geübt · Serie '+D.serie,80,820);
  x.fillStyle='#e30613';x.fillRect(80,880,60,6);x.fillStyle='#777';x.font='30px '+F;x.fillText('Dressuraufgaben lernen, R1–R6',80,935);
  cv.toBlob(function(bl){if(!bl)return;var f=new File([bl],'passage-woche-'+D.kw+'.png',{type:'image/png'});
   if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f]}).catch(function(){})}
   else{var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=f.name;document.body.appendChild(a);a.click();a.remove()}},'image/png');
 }
 function start(){card()}
 document.addEventListener('click',function(){setTimeout(function(){if(!host||!host.isConnected)card()},250)},true);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
 setTimeout(start,900);
})();
