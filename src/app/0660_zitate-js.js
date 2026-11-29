
(function(){
 const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const WIKI={'Xenophon':['img/zitate/xenophon_buste_q.jpg'],'Seneca':['img/zitate/seneca_gemaelde.jpg'],'William Shakespeare':['img/zitate/shakespeare_cobbe_q.jpg'],'Friedrich von Bodenstedt':['img/zitate/bodenstedt_kolb_q.jpg'],'Karl V. (zugeschrieben)':['img/zitate/karl_v_tizian_q.jpg']};/* 29.11.: nur eigene Bilder; Churchill (Karsh 1941) ohne Bild, in AT womöglich noch geschützt */
 let cache={};try{cache=JSON.parse(localStorage.getItem('zl_pics')||'{}')}catch(e){}
 const saveC=()=>{try{const o=JSON.parse(localStorage.getItem('zl_pics')||'{}');for(const k in cache)o[k]=cache[k];for(const k in o)if(!(k in cache))cache[k]=o[k];localStorage.setItem('zl_pics',JSON.stringify(o))}catch(e){}}; /* Audit 27.11.: drei Kopien teilen sich zl_pics – zusammenführen statt überschreiben */
 function loadPics(root){root.querySelectorAll('img[data-w]').forEach(im=>{const list=im.dataset.w.split('|'),key=list.join('|'),show=u=>{im.onload=()=>im.parentNode.classList.add('has');im.src=u;};
  if(list[0].startsWith('img/'))show(list[0]);return;/* 29.11.: kein Abruf bei Wikipedia */if(cache[key]===-1)return;if(cache[key]){show(cache[key]);return;}
  const next=(i,bad)=>{if(i>=list.length){if(!bad){cache[key]=-1;saveC();}return;}const p=list[i].indexOf(':'),lg=list[i].slice(0,p),t=list[i].slice(p+1);
   fetch('https://'+lg+'.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(t)).then(r=>r.ok?r.json():r.status===404?null:Promise.reject(r.status)).then(j=>{const u=j&&(j.thumbnail&&j.thumbnail.source||j.originalimage&&j.originalimage.source);if(u){cache[key]=u;saveC();show(u);}else next(i+1,bad);},()=>next(i+1,1));};
  next(0);});}
 const PLUS='<svg class="pl" viewBox="-12 -12 24 24" aria-hidden="true"><circle r="10.5"/><path d="M-5.5 0H5.5M0 -5.5V5.5"/></svg>';

 /* Popup im Stil der dasein-design-Popups */
 const QW='<svg class="ar" width="28" height="28" viewBox="-12 -12 24 24" aria-hidden="true"><circle class="tr" r="9.5"/><path class="rg" d="M-7.88 -5.31A9.5 9.5 0 1 1 -7.88 5.31"/><path class="dt" transform="rotate(180)" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/><text x="-9.50" y="0">W</text></svg>',QE='<svg class="ar" width="28" height="28" viewBox="-12 -12 24 24" aria-hidden="true"><circle class="tr" r="9.5"/><path class="rg" d="M7.88 5.31A9.5 9.5 0 1 1 7.88 -5.31"/><path class="dt" transform="rotate(0)" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/><text x="9.50" y="0">E</text></svg>',QX='<svg viewBox="-12 -12 24 24" aria-hidden="true"><circle class="rg" r="9.5"/><path class="xx" d="M-3.6 -3.6L3.6 3.6M3.6 -3.6L-3.6 3.6"/></svg>';
 let QP=null,qi2=0,qUpd=null,VIS=[];
 function qBuild(){QP=document.createElement('div');QP.className='tlpop qpop';QP.hidden=true;QP.setAttribute('role','dialog');QP.setAttribute('aria-modal','true');QP.setAttribute('aria-label','Zitat');
  QP.innerHTML='<div class="tlcard qv2"><div class="tltop"><span class="qvc"><button type="button" class="qva" id="qw" aria-label="Zurück">'+QW+'</button><span class="count" id="qc"></span><button type="button" class="qva" id="qe" aria-label="Weiter">'+QE+'</button></span><button type="button" class="tlx" id="qx" aria-label="Schließen">'+QX+'</button></div><div class="qvimg" id="qv" aria-hidden="true"></div><div class="qvw"><div class="tlbody" id="qb"></div><div class="qsl" id="qvsl" aria-hidden="true"><i></i></div></div></div>';
  document.body.appendChild(QP);qUpd=window.qSlider?window.qSlider($('qb'),$('qvsl')):null;
  $('qx').onclick=qClose;$('qw').onclick=()=>qGo(-1);$('qe').onclick=()=>qGo(1);QP.addEventListener('click',e=>{if(e.target===QP)qClose();});
  addEventListener('keydown',e=>{if(QP.hidden)return;if(e.key==='Escape')qClose();else if(e.key==='ArrowLeft')qGo(-1);else if(e.key==='ArrowRight')qGo(1);});
  let tx=0,ty=0;QP.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY;},{passive:true});
  QP.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6)qGo(dx<0?1:-1);},{passive:true});}
 function qPaint(){const x=VIS[qi2];if(!x)return;const w=WIKI[x.who],qv=$('qv');
  qv.classList.remove('has');qv.innerHTML='<i>'+esc(x.ini)+'</i>'+(w?'<img alt="" data-w="'+w.join('|')+'">':'');
  $('qb').innerHTML='<h4>'+esc(x.who)+'</h4><p class="qq">„'+esc(x.q)+'“</p>'+(x.o?'<p class="qo">'+esc(x.o)+'</p>':'')+(x.n?'<p class="qn">'+esc(x.n)+'</p>':'')+'<dl class="qd"><dt>Quelle</dt><dd>'+esc(x.when)+' <a class="wk" href="'+esc(x.u)+'" target="_blank" rel="noopener" aria-label="Quelle öffnen: '+esc(x.who)+'">mehr ↗</a></dd>'+(x.sec?'<dt>Thema</dt><dd>'+esc(x.sec)+'</dd>':'')+(w&&window.ZCRED[w[0]]?'<dt>Bild</dt><dd>'+window.zcred(w[0]).replace(/^Bild: /,'').replace(/<br>$/,'')+'</dd>':'')+'</dl>';
  loadPics(qv);$('qc').innerHTML='Zitate <b>'+(qi2+1)+'</b> / '+VIS.length;$('qb').scrollTop=0;if(qUpd)qUpd();}
 function openQ(i){if(!QP)qBuild();qi2=i;qPaint();QP.hidden=false;}
 function qClose(){if(QP)QP.hidden=true;}
 function qGo(d){const n=VIS.length;qi2=(qi2+n+d)%n;qPaint();}
 function build(){const src=$('thZl');if(!src||!src.children.length||$('zqsec'))return false;
  const heads=[...document.querySelectorAll('#theo2 .wsec')],zh=heads.find(h=>h.textContent.trim()==='Zitate');if(!zh)return false;
  const items=[];let sec='';[...src.children].forEach(el=>{if(el.classList.contains('wsec')){sec=el.textContent;return;}
   const q=el.querySelector('q'),b=el.querySelector('b');if(!q||!b)return;
   items.push({sec,ini:(el.querySelector('.pic')||{}).textContent||'',who:b.textContent,when:(el.querySelector('small')||{}).textContent||'',q:q.textContent,o:(el.querySelector('.o')||{}).textContent||'',n:(el.querySelector('.n')||{}).textContent||'',u:el.getAttribute('href')});});
  const secs=[...new Set(items.map(x=>x.sec))];let F='Alle',MORE=false;const CAP=1e4,PERSEC=1e4;
  const c=document.createElement('div');c.className='tc zqs';c.id='zqsec';
  function render(){VIS=[];let sec='',qi=0;const rows=[],cnt={};let total=0,shown=0;
   items.forEach(x=>{if(F!=='Alle'&&x.sec!==F)return;total++;cnt[x.sec]=(cnt[x.sec]||0)+1;if(!MORE&&(F==='Alle'?cnt[x.sec]>PERSEC:cnt[x.sec]>CAP))return;shown++;VIS.push(x);if(qi===0||x.sec!==sec){if(F==='Alle')rows.push('<h4 class="zqh">'+esc(x.sec)+'</h4>');if(x.sec!==sec){sec=x.sec;qi=0;}}
    const w=WIKI[x.who];
    rows.push('<a class="zqt'+(qi++%2?' alt':'')+'" href="'+esc(x.u)+'" target="_blank" rel="noopener"><span class="zpic" aria-hidden="true"><i>'+esc(x.ini)+'</i>'+(w?'<img alt="" loading="lazy" data-w="'+w.join('|')+'">':'')+'</span><span class="zqb"><b class="who">'+esc(x.who)+'</b><small>'+esc(x.when)+'</small><q>'+esc(x.q)+'</q>'+(x.o?'<span class="zen o">'+esc(x.o)+'</span>':'')+(x.n?'<span class="zen">'+esc(x.n)+'</span>':'')+'</span></a>');});
   c.innerHTML='<div class="wchips zch">'+['Alle'].concat(secs).map(f=>'<button type="button" data-f="'+esc(f)+'" aria-pressed="'+(F===f)+'">'+esc(f==='Wer hat das wirklich gesagt?'?'Wer sagte das?':f)+'</button>').join('')+'</div><div class="qbw"><div class="qbs" tabindex="0" role="region" aria-label="Zitate"><div class="zql">'+rows.join('')+'</div></div><div class="qsl" aria-hidden="true"><i></i></div></div>'+(total>shown||(MORE&&total>(F==='Alle'?PERSEC*secs.length:CAP))?'<button type="button" class="zmore" aria-expanded="'+MORE+'" aria-label="'+(MORE?'Weniger Zitate':'Mehr Zitate')+'"><svg class="zcx" viewBox="-12 -12 24 24" aria-hidden="true"><circle class="r1" r="8"/><circle class="r2" r="8"/><circle class="c" r="8"/><path class="v" d="M0 -4.2V4.2"/><path d="M-4.2 0H4.2"/></svg><span class="cvt"><span class="op">mehr</span><span class="cl">weniger</span></span><b>Zitate</b></button>':'')+'<p class="tline">Antippen zeigt Bild und Quelle.</p>';
   c.querySelectorAll('.zch button').forEach(b=>b.onclick=()=>{F=b.dataset.f;MORE=false;render();});
   const zm=c.querySelector('.zmore');window.zmDedup&&window.zmDedup(zm);if(zm)zm.onclick=()=>{MORE=!MORE;render();if(!MORE)c.scrollIntoView({block:'nearest'});};loadPics(c);
    {const sc=c.querySelector('.qbs'),sl=c.querySelector('.qbw>.qsl');if(sc&&sl&&window.qSlider)window.qSlider(sc,sl);}
    c.querySelectorAll('a.zqt').forEach((a,i)=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();openQ(i);}));}
  render();src.style.display='none';zh.after(c);return true;}
 if(!build()){let n=0;const iv=setInterval(()=>{if(build()||++n>40)clearInterval(iv);},250);}
})();

