
(function(){
 const $=id=>document.getElementById(id),reduceM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const SECS=[['a','Dressuraufgaben'],['w','Pferdewissen'],['g','Geschichte'],['z','Zitate'],['m','Material & Links']];
 const HB=24,ROWS=SECS.length,HOME=$('home');
 const HBODY=document.createElement('div');HBODY.className='hbody';HBODY.id='hbody';HBODY.setAttribute('role','main');
 const SC=document.createElement('div');SC.className='hscroll';SC.id='hscroll';HBODY.appendChild(SC);
 const sbt=document.createElement('div');sbt.className='sback t';const sbb=document.createElement('div');sbb.className='sback b';HBODY.append(sbt,sbb);
 const mk=(id,cls)=>{const s=document.createElement('section');s.id=id;s.className=cls;return s;};
 const move=(from,to)=>{while(from&&from.firstChild)to.appendChild(from.firstChild);};
 /* Titelseite */
 const TP=mk('p-title','tpg');TP.appendChild($('intro'));
 /* 01 Dressuraufgaben: die bisherige Startseite als Ganzes */
 HOME.parentNode.insertBefore(HBODY,HOME);
 const PA=mk('p-a','hsec');PA.appendChild(HOME);
 /* 02 Pferdewissen: Einstiege */
 const PW=mk('p-w','hsec');
 [['thsB','Vi','Das Viereck','Buchstaben, Maße, Spiel und Geschichte der Bahn'],
  ['thsA','An','Anatomie','Haut, Muskeln & Skelett: Namen lernen, Spiel (Deutsch / English)'],
  ['thsV','Se','Sehen','Wie das Pferd sieht: Gesichtsfeld, tote Winkel, Spiel'],
  ['thsK','Kö','Körpersprache','Ohren, Augen, Maul, Schweif und Haltung: was dir das Pferd zeigt'],
  ['thsS','Si','Situationen','„Was tust du, wenn …?“ Reitbahn, Stall, Gelände, Straße'],
  ['thsSz','Si','Sitz des Reiters','Deine Körpersprache: Rücken, Hand & Bein'],
  ['thsHi','Hi','Hilfen','Zügel, Sitz und Schenkel: 21 Zeichen der Hilfentafel'],
  ['thsEq','Au','Ausrüstung','Trense, Gebisse & Sattel: Namen & Sitz']].forEach(([id,c,n,d])=>{
  const b=document.createElement('button');b.className='tile ready wrow';
  b.innerHTML='<span class="code"></span><span><div class="nm"></div><div class="ds"></div></span><span class="st ready">Öffnen</span>';
  b.querySelector('.code').textContent=c;{const KB={thsV:'img/kreis_sehen.jpg',thsA:'img/pferd_seite_skelett.jpg',thsB:'img/viereck_real.svg',thsK:'img/koerper_ohren_1.jpg',thsS:'img/situationen_icon.jpg',thsHi:'img/kreis_hilfen.svg',thsSz:'img/kreis_sitz.jpg',thsEq:'img/kreis_ausruestung.jpg',thsP:'img/kreis_pferde.jpg'}[id];const CR={thsA:'#fff url(img/pferd_seite_skelett.jpg) 0% 2%/300% no-repeat',thsB:'#fff url(img/viereck_real.svg) 22% 58%/185% no-repeat',thsK:'#fff url(img/koerper_ohren_1.jpg) 52% 16%/289% no-repeat',thsS:'#fff url(img/situationen_icon.jpg) center/cover no-repeat',thsHi:'#fff url(img/kreis_hilfen.svg) center/cover no-repeat',thsSz:'#fff url(img/kreis_sitz.jpg) center/cover no-repeat',thsEq:'#fff url(img/kreis_ausruestung.jpg) center/cover no-repeat',thsV:'#fff url(img/sehen_real.svg) 50% 50%/118% no-repeat'}[id];if(KB){const cd=b.querySelector('.code');cd.textContent='';cd.setAttribute('role','img');cd.setAttribute('aria-label',n);cd.style.setProperty('background',CR||('#fff url('+KB+') center/cover no-repeat'),'important');}}/* kreisbild */b.querySelector('.nm').textContent=n;b.querySelector('.ds').textContent=d;
  b.onclick=()=>{openWissen();setTimeout(()=>$(id).click(),0);};PW.appendChild(b);});
 /*links-testseiten*/
 [['Gg','Gangarten','Schritt, Trab, Galopp: Fußfolge als Animation von oben','gangarten.html'],['Sk','Skala der Ausbildung','Die sechs Punkte als Treppe mit Phasen und Detailkarte','skala.html'],['Re','Reitsprache','Deutsch – English: 273 Begriffe zum Suchen und Filtern','reitsprache.html'],['Ra','Rassen und Begriffe','Acht Pferderassen, Größenvergleich von 13 Rassen, dazu Hengst, Stute, Wallach, Farben & Abzeichen','rassen.html']].forEach(([c,n,d,u])=>{
  const b=document.createElement('button');b.className='tile ready wrow';
  b.innerHTML='<span class="code"></span><span><div class="nm"></div><div class="ds"></div></span><span class="st ready">Öffnen</span>';
  b.querySelector('.code').textContent=c;b.querySelector('.nm').textContent=n;b.querySelector('.ds').textContent=d;{const IMG={'gangarten.html':'img/muybridge_galopp.jpg) center 40%','skala.html':'img/zeit/s_versammlung.jpg) center 30%','reitsprache.html':'img/galerie/pferd_arabische_verse_k.jpg) center'}[u];if(IMG){const cd=b.querySelector('.code');cd.textContent='';cd.setAttribute('role','img');cd.setAttribute('aria-label',n);cd.style.setProperty('background','#fff url('+IMG+'/cover no-repeat','important');}}if(u==='rassen.html'){const cd=b.querySelector('.code');cd.textContent='';cd.setAttribute('role','img');cd.setAttribute('aria-label',n);cd.style.setProperty('background','#fff url(img/rassen/titel_klein.webp) center 30%/cover no-repeat','important');}
  b.onclick=()=>{/* 28.11.: ?v= damit Unterseiten nach einem Update nicht aus dem Browser-Speicher kommen */const v=(document.querySelector('meta[name=app-version]')||{}).content||'';location.href=u+(v?'?v='+encodeURIComponent(v):'');};PW.appendChild(b);});
 /* 01.01.2027 (Steuart): vier Gruppen zu je drei Themen; diese Reihenfolge gilt auch im Seitenmenü (Reiter: 1720_wissen-reiter) */
 window.PW_GRUPPEN=[['Pferd',['Anatomie','Gangarten','Rassen und Begriffe']],['Verstehen',['Sehen','Körpersprache','Situationen']],['Reiten',['Sitz des Reiters','Hilfen','Skala der Ausbildung']],['Rüstzeug',['Das Viereck','Ausrüstung','Reitsprache']]];
 PW_GRUPPEN.forEach(([,L],g)=>L.forEach(n=>{const e=[...PW.querySelectorAll('.tile')].find(t=>t.querySelector('.nm').textContent===n);e.dataset.g=g;PW.appendChild(e);}));
 {const ln=document.createElement('p');ln.className='tline intro';const w=document.createElement('span');w.className='inter';w.textContent='interaktiv';{const d=document.createElement('i');d.className='idot';w.prepend(d);}ln.append(w,' Tippe auf Bilder, Punkte & Spiel.');PW.insertBefore(ln,PW.querySelector('.tile'));}
 /* 03 Geschichte, 04 Zitate */
 const PG=mk('p-g','hsec');if(window.THEO_LISTS)THEO_LISTS();
 const h1=document.createElement('p');h1.className='wsec';h1.textContent='Kleine Geschichte des Pferdes';
 const pg=document.createElement('div');pg.id='theo2';pg.append(h1,$('thHl'));PG.appendChild(pg);
 const PZ=mk('p-z','hsec');const pz=document.createElement('div');pz.id='theo3';pz.append($('thZl'));PZ.appendChild(pz);
 /* 04 Galerie, 05 Materialien, 06 XYZ: ganze Abschnitte */
 
 const PM=mk('p-m','hsec');PM.appendChild($('mat'));
 PM.appendChild($('xyz'));
 const PAGES=[PA,PW,PG,PZ,PM];
 SC.appendChild(TP);
 const BARS=SECS.map(([k,n],i)=>{const r=i,b=document.createElement('div');b.className='hb '+(i&1?'hr':'hl')+(i===0?' first':'')+(r===0?' r0':'');
  b.innerHTML='<b></b><small>['+String(i+1).padStart(2,'0')+']</small>';b.firstChild.textContent=n;
  b.style.top=r*HB+'px';b.style.bottom=(ROWS-1-r)*HB+'px';b.setAttribute('role','link');b.tabIndex=0;
  SC.appendChild(b);SC.appendChild(PAGES[i]);PAGES[i].style.scrollMarginTop=(r*HB+24)+'px';
  const go=()=>tapGo(b,i);b.addEventListener('click',go);b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});return b;});
 if(window.galGrid)galGrid();if(typeof renderMat==='function')renderMat();
 const secTop=i=>Math.max(0,PAGES[i].offsetTop-(i*HB+24));
 function tapGo(el,i){el.classList.add('hit');setTimeout(()=>{SC.scrollTo({top:secTop(i),behavior:reduceM?'auto':'smooth'});setTimeout(()=>el.classList.remove('hit'),500);},reduceM?60:280);}
 const isUp=b=>{const r=b.getBoundingClientRect(),R=SC.getBoundingClientRect();return r.bottom<R.bottom-parseFloat(b.style.bottom)-3;};
 function curBar(){let c=-1;const R0=SC.getBoundingClientRect();BARS.forEach((b,k)=>{if(isUp(b))c=k;});const top0=R0.top;BARS.forEach((b,k)=>b.classList.toggle('on',k===c||(isUp(b)&&b.getBoundingClientRect().top>top0+parseFloat(b.style.top)+2)));HBODY.classList.toggle('inpg',c>=0);}
 function backs(){const R=SC.getBoundingClientRect();let tb=R.top,bt=R.bottom;
  BARS.forEach(b=>{const r=b.getBoundingClientRect(),t=parseFloat(b.style.top),bo=parseFloat(b.style.bottom);const st=r.top<=R.top+t+.5;b.classList.toggle('stt',st);if(st)tb=Math.max(tb,r.bottom);if(r.bottom>=R.bottom-bo-.5)bt=Math.min(bt,r.top);});
  sbt.style.top='0px';sbt.style.height=Math.max(0,tb-R.top)+'px';sbb.style.top=(bt-R.top)+'px';sbb.style.height=Math.max(0,R.bottom-bt)+'px';document.body.classList.toggle('tstk',tb>R.top+1);}
 function lastFit(){const H=SC.clientHeight,n=PAGES.length;if(!H)return;
  TP.style.minHeight=Math.max(260,H-ROWS*HB-15)+'px';
  PAGES.forEach((p,i)=>{const r=i>>1,next=i+1<n?((i+1)>>1):null;p.style.minHeight=(next===null?Math.max(0,H-ROWS*HB+1):0)+'px';});}
 function seams(){const rs=BARS.map(b=>b.getBoundingClientRect());BARS.forEach((b,k)=>{const a=rs[k];b.classList.toggle('nb',rs.some((o,m)=>m!==k&&o.left<a.right-2&&o.right>a.left+2&&o.top>a.bottom-6&&o.top<a.bottom+8));});}
 function upd(){curBar();backs();seams();}
 SC.addEventListener('scroll',upd,{passive:true});addEventListener('resize',()=>{lastFit();upd();});
 new ResizeObserver(()=>{lastFit();upd();}).observe(SC);
 /* rastet am Abschnittsanfang ein, wenn das Scrollen aufhoert und ein Anfang nah ist (vorwaerts bis 45 %, zurueck bis 18 % der Hoehe) */
 {let last=SC.scrollTop,dir=0,timer=0,touching=false,busy=0;
  const pts=()=>[0].concat(PAGES.map((_,i)=>Math.round(secTop(i))));
  /* 25.11: ist ein Abschnitt hoeher als der freie Platz zwischen den Leisten (z. B. Geschichte mit zwei Zeitleisten), liegt sein Ende (letzter Inhalt knapp ueber den unteren Leisten) bei ends()[i]. Zwischen Anfang und Ende wird nicht eingerastet (ausser nahe an einem der beiden Enden), und das Ende ist selbst ein Rastpunkt - sonst springt das Scrollen zurueck zum Anfang, bevor man die zweite Zeitleiste sieht. */
  const ends=()=>{const V=SC.clientHeight;return PAGES.map((pg,i)=>Math.round(pg.offsetTop+pg.offsetHeight-V+(ROWS-1-i)*HB));};
  const settle=()=>{/* 29.11.: mit Tab-Leiste kein Einrasten mehr (jede Seite scrollt frei) */if(document.body.classList.contains('tabs'))return;if(touching||HBODY.hidden||document.querySelector('.tlpop:not([hidden])'))return;const y=SC.scrollTop,V=SC.clientHeight,max=SC.scrollHeight-V;let best=null,bd=1e9;
   const S0=PAGES.map((_,i)=>Math.round(secTop(i))),E0=ends(),over=S0.map((s,i)=>E0[i]>s+6&&E0[i]<=max+2);
   const z=S0.findIndex((s,i)=>over[i]&&y>s+2&&y<E0[i]-2);
   if(z>=0){const a=y-S0[z],b=E0[z]-y;const t=a<14?S0[z]:b<40?E0[z]:null;if(t!==null){busy=Date.now()+900;SC.scrollTo({top:t,behavior:reduceM?'auto':'smooth'});}return;}
   pts().concat(E0.filter((e,i)=>over[i])).forEach(p=>{if(E0.includes(p)&&!S0.includes(p)&&!(p<y&&dir<=0))return;/* das Ende eines hohen Abschnitts ist nur Rastpunkt, wenn man von unten heraufkommt; von oben bleibt man am Anfang stehen und scrollt frei */if(p>max+2)return;const d=p-y,a=Math.abs(d);if(a<3)return;const lim=d>0?(dir>=0?.45:.18):(dir<=0?.45:.18);if(a<lim*V&&a<bd){bd=a;best=p;}});
   if(best===null)return;busy=Date.now()+900;SC.scrollTo({top:best,behavior:reduceM?'auto':'smooth'});};
  SC.addEventListener('scroll',()=>{const y=SC.scrollTop;if(y!==last){dir=y>last?1:-1;last=y;}if(Date.now()<busy)return;clearTimeout(timer);timer=setTimeout(settle,160);},{passive:true});
  SC.addEventListener('touchstart',()=>{touching=true;clearTimeout(timer);},{passive:true});
  SC.addEventListener('touchend',()=>{touching=false;clearTimeout(timer);timer=setTimeout(settle,220);},{passive:true});
  SC.addEventListener('touchcancel',()=>{touching=false;},{passive:true});window.__snapSettle=settle;}
 /* Ansichten umleiten: alles, was jetzt auf der langen Seite liegt, scrollt dorthin */
 function sync(){HBODY.hidden=!(view==='home'&&$('info').hidden);['home','mat','xyz','intro'].forEach(id=>{const e=$(id);if(e)e.hidden=false;});if(!HBODY.hidden){lastFit();upd();}}
 const _info=info;window.info=function(o){_info(o);sync();};$('infoBtn').onclick=()=>info($('info').hidden);$('infoClose').onclick=()=>info(false);
 addEventListener('popstate',()=>setTimeout(sync,0));
 const IDX={mat:4,gesch:2,zit:3,xyz:4};let saved=0;const _show=show;
 const goSec=(i,smooth)=>{sync();requestAnimationFrame(()=>{lastFit();SC.scrollTo({top:i<0?0:secTop(i),behavior:smooth&&!reduceM?'smooth':'auto'});upd();});};
 window.show=function(v){if(view==='home'&&v!=='home')saved=SC.scrollTop;
  if(v==='intro'){_show('home');goSec(-1);return;}
  if(v in IDX){_show('home');goSec(IDX[v]);return;}
  _show(v);sync();if(v==='home')requestAnimationFrame(()=>{lastFit();SC.scrollTop=saved;upd();});};
 const toHome=i=>{if(view!=='home'){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}home();}goSec(i,true);};
 window.openMat=()=>toHome(4);window.openGesch=()=>toHome(2);window.openZit=()=>toHome(3);window.openXyz=()=>toHome(4);window.openIntro=()=>toHome(-1);
 window.geschRaw=()=>{_show('home');goSec(2);};window.xyzRaw=()=>{_show('home');goSec(4);};window.introRaw=()=>{_show('home');goSec(-1);};
 $('introGo').onclick=()=>goSec(0,true);
 $('title').onclick=()=>{if(view==='home')goSec(-1,true);else home();};
 /* Start: Adresszusatz auswerten */
 const S=window.START_H||'';const m={'#material':4,'#geschichte':2,'#zitate':3,'#xyz':4,'#links':4};
 if(S in m){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}_show('home');goSec(m[S]);}
 else if(!S||S==='#start'){_show('home');goSec(-1);}
 sync();requestAnimationFrame(()=>{lastFit();upd();});
})();
