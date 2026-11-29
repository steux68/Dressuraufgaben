
/* Zeitleiste "Pferd und Reitkunst": Einträge. y = Jahr (negativ = v. Chr.), e = Ende (Balken), d = Datumstext, lab = Kurzdatum auf der Leiste,
   t = Titel, ini = Kürzel, w = Wikipedia-Artikel für das Bild (Sprache:Titel, erster Treffer mit Bild gilt), x = Text, l = Wikipedia-Artikel für "mehr", h = Zeitgeschehen (dunkles Feld). */
const ZL_A=[
 {y:-1350,d:"um 1350 v. Chr.",lab:"1350 v.",t:"Kikkulis Tontafeln",ini:"Ki",w:["img/zeit/a_kikkulis_tontafeln.jpg"],x:"Der Pferdetrainer Kikkuli schreibt für den hethitischen König auf Tontafeln, wie man Streitwagenpferde in 184 Tagen trainiert. Es ist der älteste bekannte Text über Pferdetraining.",l:["https://de.wikipedia.org/wiki/Kikkuli","Wikipedia"]},
 {y:-350,d:"um 350 v. Chr.",lab:"350 v.",t:"Xenophon: Über die Reitkunst",ini:"Xe",w:["img/zitate/xenophon_buste_q.jpg","de:Xenophon","en:Xenophon"],x:"Der Athener Xenophon schreibt das älteste erhaltene Buch über Reitkunst. Er fordert, Pferde ohne Härte und Zorn auszubilden: Wer ein Pferd im Zorn behandelt, erreicht wenig.",l:["https://de.wikipedia.org/wiki/Xenophon","Wikipedia"]},
 {y:300,d:"ab 4. Jh.",lab:"4. Jh.",t:"Der Steigbügel",ini:"St",w:["img/zeit/a_der_steigbugel.jpg"],x:"Der Steigbügel kommt aus Ostasien (frühe Belege aus China im 4. Jahrhundert) und erreicht Europa erst im frühen Mittelalter. Er gibt dem Reiter einen sichereren Sitz.",l:["https://de.wikipedia.org/wiki/Steigbügel","Wikipedia"]},
 {y:1100,d:"Hochmittelalter",lab:"12. Jh.",t:"Ritter & Schlachtross",ini:"Ri",w:["img/zeit/a_ritter_schlachtross.jpg"],x:"Ritter reiten schwere, kräftige Pferde, die Schlachtrösser (Destrier). Reitkunst bedeutet vor allem Kampf: Wendigkeit und Gehorsam entscheiden über Leben und Tod.",l:["https://de.wikipedia.org/wiki/Schlachtross","Wikipedia"]},
 {y:1550,d:"1550",lab:"1550",t:"Grisone: Reitlehrbuch aus Neapel",ini:"Gr",w:["img/zeit/a_grisone_reitlehrbuch_aus_nea.jpg"],x:"Federico Grisone leitet in Neapel eine Reitschule und veröffentlicht 1550 das erste Reitlehrbuch der Neuzeit. Seine Methoden sind hart, mit scharfen Gebissen. Später wenden sich Reitmeister davon ab.",l:["https://de.wikipedia.org/wiki/Federico_Grisone","Wikipedia"]},
 {y:1565,d:"1565",lab:"1565",t:"Spanische Hofreitschule Wien",ini:"SH",w:["img/zeit/a_spanische_hofreitschule_wien.jpg"],x:"1565 wird in Wien erstmals eine Reitschule mit spanischen Pferden erwähnt (nach Angabe der Schule). 1735 weiht Kaiser Karl VI. die Winterreitschule ein. Die klassische Reitkunst der Schule ist seit 2015 immaterielles Kulturerbe der UNESCO.",l:["https://de.wikipedia.org/wiki/Spanische_Hofreitschule","Wikipedia"]},
 {y:1580,d:"1580",lab:"1580",t:"Gestüt Lipica",ini:"Li",w:["img/zeit/a_gestut_lipica.jpg"],x:"Erzherzog Karl II. gründet im Karst bei Triest das Gestüt Lipica. Aus ihm entsteht die Rasse der Lipizzaner, die bis heute in Wien zu sehen ist.",l:["https://de.wikipedia.org/wiki/Lipizzaner","Wikipedia"]},
 {y:1620,d:"um 1620",lab:"1620",t:"Pluvinel: Geduld",ini:"Pl",w:["img/zeit/a_pluvinel_geduld.jpg"],x:"Antoine de Pluvinel, Reitlehrer des französischen Königs Ludwig XIII., bildet Pferde mit Geduld und Lob aus und arbeitet mit den Pilaren. Seine Bücher erscheinen kurz nach seinem Tod 1620.",l:["https://de.wikipedia.org/wiki/Antoine_de_Pluvinel","Wikipedia"]},
 {y:1700,d:"um 1700",lab:"1700",t:"Das Englische Vollblut entsteht",ini:"Vb",w:["img/zeit/a_das_englische_vollblut_entst.jpg"],x:"Um 1700 kommen drei orientalische Hengste nach England: Byerley Turk, Darley Arabian und Godolphin Arabian. Alle heutigen Vollblüter gehen in männlicher Linie auf sie zurück.",l:["https://de.wikipedia.org/wiki/Englisches_Vollblut","Wikipedia"]},
 {y:1733,d:"1733",lab:"1733",t:"La Guérinière: Schulen",ini:"LG",w:["img/zeit/a_la_gu_rini_re_schulen.jpg"],x:"François Robichon de La Guérinière beschreibt 1733 die Schule der Reitkunst, die bis heute die Grundlage der klassischen Dressur ist. Ihm wird die Erfindung des Schulterherein zugeschrieben. Seine Lehre prägt auch die Spanische Hofreitschule.",l:["https://de.wikipedia.org/wiki/François_Robichon_de_La_Guérinière","Wikipedia"]},
 {y:1912,d:"1912",lab:"1912",t:"Dressur wird olympisch",ini:"Ol",w:["img/zeit/a_dressur_wird_olympisch.jpg"],x:"Bei den Olympischen Spielen in Stockholm gibt es erstmals Dressurreiten. Starten dürfen nur Offiziere, Frauen erst ab 1952.",l:["https://de.wikipedia.org/wiki/Olympische_Sommerspiele_1912","Wikipedia"]},
 {y:1921,d:"1921",lab:"1921",t:"Die FEI wird gegründet",ini:"FEI",w:["img/zeit/a_die_fei_wird_gegrundet.jpg"],x:"Die Fédération Équestre Internationale (FEI) wird 1921 gegründet. Sie legt bis heute die internationalen Regeln für Dressur, Springen und Vielseitigkeit fest.",l:["https://de.wikipedia.org/wiki/Fédération_Equestre_Internationale","Wikipedia"]},
 {y:1952,d:"1952",lab:"1952",t:"Lis Hartel: Olympia-Silber",ini:"LH",w:["img/zeit/a_lis_hartel_olympia_silber.jpg"],x:"Die Dänin Lis Hartel, nach einer Kinderlähmung unterhalb der Knie gelähmt, gewinnt in Helsinki Silber im Dressurreiten. Sie wird zum Vorbild für den Reitsport von Menschen mit Behinderung.",l:["https://de.wikipedia.org/wiki/Lis_Hartel","Wikipedia"]},
 {y:2015,d:"2015",lab:"2015",t:"UNESCO-Kulturerbe",ini:"UN",w:["img/zeit/a_unesco_kulturerbe.jpg"],x:"Die klassische Reitkunst der Spanischen Hofreitschule wird 2015 immaterielles Kulturerbe der Menschheit der UNESCO.",l:["https://ich.unesco.org/en/RL/01106","UNESCO"]}
];

const ZL_B=[
 {y:-56000000,d:"vor 56 Mio. Jahren",lab:"56 Mio.",t:"Das Urpferd Eohippus",ini:"Eo",w:["img/zeit/b_das_urpferd_eohippus.jpg"],x:"Das Urpferd (Eohippus) lebt im Wald: etwa 45 cm hoch, mit vier Zehen vorne und drei hinten.",l:["https://en.wikipedia.org/wiki/Evolution_of_the_horse","Wikipedia (en)"]},
 {y:-4000000,d:"vor 4 Mio. Jahren",lab:"4 Mio.",t:"Die Gattung Equus",ini:"Eq",w:["img/zeit/b_die_gattung_equus.jpg"],x:"In Nordamerika entsteht die Gattung Equus, mit nur noch einer Zehe: dem Huf. Von dort wandern Pferde nach Asien und Europa.",l:["https://en.wikipedia.org/wiki/Evolution_of_the_horse","Wikipedia (en)"]},
 {y:-10000,d:"vor 10 000 Jahren",lab:"10 000",t:"Pferde sterben in Amerika aus",ini:"Am",w:["img/zeit/b_pferde_sterben_in_amerika_au.jpg"],x:"In Amerika sterben die Pferde aus. In Asien und Europa überleben sie.",l:["https://www.britannica.com/animal/horse/Evolution-of-the-horse","Britannica"]},
 {y:-9000,d:"heute",lab:"Przew.",t:"Das Przewalski-Pferd",ini:"Pz",w:["img/zeit/b_das_przewalski_pferd.jpg"],x:"Das Przewalski-Pferd galt als letztes echtes Wildpferd. Eine Erbgut-Studie von 2018 deutet an, dass es von frühen Hauspferden abstammt, das ist aber umstritten. 1969 zuletzt in freier Natur gesehen, seit 1992 in der Mongolei wieder ausgewildert.",l:["https://de.wikipedia.org/wiki/Przewalski-Pferd","Wikipedia"]},
 {y:-3500,d:"um 3500 v. Chr.",lab:"3500 v.",t:"Pferde bei den Botai",ini:"Bo",w:["img/zeit/b_pferde_bei_den_botai.jpg"],x:"In Botai (Kasachstan) halten Menschen schon Pferde. Unsere heutigen Pferde stammen aber nicht von ihnen ab.",l:["https://en.wikipedia.org/wiki/Botai_culture","Wikipedia (en)"]},
 {y:-2200,d:"um 2200 v. Chr.",lab:"2200 v.",t:"Das Hauspferd breitet sich aus",ini:"Hp",w:["img/zeit/b_das_hauspferd_breitet_sich_a.jpg"],x:"Die Vorfahren aller heutigen Hauspferde leben in der Steppe an Wolga und Don. In rund 500 Jahren verbreiten sie sich über ganz Asien und Europa, mit Reitern und Streitwagen (Studie in „Nature“, 2021).",l:["https://www.sci.news/paleontology/horse-domestication-western-eurasian-steppes-10191.html","sci.news"]},
 {y:-330,d:"Antike",lab:"Antike",t:"Alexander & Bukephalos",ini:"Bk",w:["img/zeit/b_alexander_bukephalos.jpg"],x:"Der junge Alexander der Große zähmt das wilde Pferd Bukephalos: Er merkt, dass es vor seinem eigenen Schatten scheut, und dreht es zur Sonne. So erzählt es Plutarch.",l:["https://www.livius.org/sources/content/plutarch/plutarchs-alexander/alexander-and-bucephalus/","Livius"]},
 {y:1493,d:"ab 1493",lab:"1493",t:"Pferde kehren nach Amerika zurück",ini:"Mu",w:["img/zeit/b_pferde_kehren_nach_amerika_z.jpg"],x:"Die Spanier bringen Pferde nach Amerika zurück, wo sie seit Jahrtausenden ausgestorben waren.",l:["https://www.britannica.com/animal/horse/Evolution-of-the-horse","Britannica"]},
 {y:1748,d:"1748",lab:"1748",t:"Meyers Pferdeskelett",ini:"JM",w:["img/galerie/meyer_skelett_kol.jpg","de:Johann_Daniel_Meyer"],x:"Der Nürnberger Maler und Kupferstecher Johann Daniel Meyer (1713–1752) beginnt sein Tierbuch „Angenehmer und nützlicher Zeit-Vertreib“ (bis 1756). Er zeichnet auch Skelette, darunter ein Pferdeskelett mit einem Menschenskelett als Reiter (zu sehen in der Galerie).",l:["https://commons.wikimedia.org/wiki/File:Meyer_Zeit-Vertreib_1_Tafel_025.jpg","Wikimedia Commons"]},
 {y:1766,d:"1766",lab:"1766",t:"Stubbs: Anatomie",ini:"Sb",w:["img/zeit/b_stubbs_anatomie.jpg"],x:"Der Maler George Stubbs seziert über ein Jahr lang Pferde und veröffentlicht 1766 „The Anatomy of the Horse“ mit 18 Kupferstichen. Das Buch gilt bis heute als Meisterwerk der Tieranatomie.",l:["https://de.wikipedia.org/wiki/George_Stubbs","Wikipedia"]},
 {y:1832,d:"1832",lab:"1832",t:"Pferdeeisenbahn Budweis–Linz",ini:"PE",w:["img/zeit/b_pferdeeisenbahn_budweis_linz.jpg"],x:"Die Pferdeeisenbahn Budweis–Linz fährt: Pferde ziehen die Waggons auf Schienen. Sie gilt als erste öffentliche Eisenbahn auf dem europäischen Festland.",l:["https://de.wikipedia.org/wiki/Pferdeeisenbahn_Budweis–Linz–Gmunden","Wikipedia"]},
 {y:1878,d:"1878",lab:"1878",t:"Muybridge: Pferd in Bewegung",ini:"Mu",w:["img/galerie/muybridge_bogen.jpg"],x:"Eadweard Muybridge fotografiert ein galoppierendes Pferd in schneller Folge. Die Bilder zeigen: Für einen Moment sind alle vier Hufe in der Luft.",l:["https://de.wikipedia.org/wiki/Eadweard_Muybridge","Wikipedia"]},
 {y:1914,e:1918,d:"1914–1918",lab:"1914",t:"Erster Weltkrieg",h:1,ini:"WK",w:[],x:"Millionen Pferde dienen im Krieg, viele sterben. Danach ersetzen Traktoren und Lastwagen das Arbeitspferd, die Kavallerie verschwindet.",l:["https://de.wikipedia.org/wiki/Erster_Weltkrieg","Wikipedia"]},
 {y:1950,d:"20. Jahrhundert",lab:"20. Jh.",t:"Vom Arbeitspferd zum Partner",ini:"Ar",w:["img/zeit/b_vom_arbeitspferd_zum_partner.jpg"],x:"Traktor und Auto ersetzen das Arbeitspferd. Das Pferd wird zum Partner in Sport und Freizeit.",l:["https://de.wikipedia.org/wiki/Hauspferd","Wikipedia"]},
 {y:2017,d:"weltweit",lab:"58 Mio.",t:"58 Millionen Pferde",ini:"58",w:["img/zeit/b_58_millionen_pferde.jpg"],x:"Rund 58 Millionen Pferde gibt es weltweit (UN-Statistik FAOSTAT, Stand um 2017).",l:["https://www.americanfarriers.com/articles/9324-counting-to-60-million-horses","American Farriers"]},
 {y:2020,d:"Österreich",lab:"AT",t:"150.000 Pferde in Österreich",ini:"AT",w:["img/zeit/pferde_collage.jpg","de:Noriker"],x:"Etwa 150.000 Pferde gibt es in Österreich. Rund um das Pferd gibt es etwa 35.400 Vollzeit-Arbeitsplätze (Landwirtschaftsministerium, 2026).",l:["https://www.bmluk.gv.at/themen/landwirtschaft/landwirtschaft-in-oesterreich/tierische-produktion/pferde/tier_prod_pferde.html","BMLUK"]},
 {y:2025,d:"heute",lab:"heute",t:"Pferde in der Therapie",ini:"Th",w:["img/zeit/therapie_star.jpg","de:Hippotherapie"],x:"Pferde helfen auch in der Therapie, etwa beim therapeutischen Reiten und in der Hippotherapie.",l:["https://de.wikipedia.org/wiki/Hippotherapie","Wikipedia"]}
];

(function(ZL,ERAS,HEAD,MODE,PRE){ const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const reduceM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const eraOf=y=>ERAS.find(e=>y>=e[0]&&y<e[1])||ERAS[4],tlCol=e=>e.h?"#3a3c37":eraOf(e.y)[4];
 const WK=t=>"https://de.wikipedia.org/wiki/"+encodeURIComponent(t.replace(/ /g,"_"));
 const TXW=62,th=64,cw=th+6+TXW,xo=th+6,H=2*(24+2*th+6+7),S=Math.max(46,Math.ceil((th/2+6+TXW+4)/2)),X0=Math.ceil(th/2)+10;
 const G={H,th,cw,x:xo,S,X0,W:Math.ceil(X0+(ZL.length-1)*S+cw-th/2+14)};
 const tlX=y=>{const P=ZL.map((e,i)=>[e.y,X0+i*S]);if(y<=P[0][0])return Math.max(2,P[0][1]-(P[0][0]-y)*.2);for(let i=1;i<P.length;i++)if(y<=P[i][0]){const a=P[i-1],b=P[i];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]);}const L=P[P.length-1];return Math.min(G.W-2,L[1]+(y-L[0])*3);};
 /* Bilder: Wikipedia-Zusammenfassung (erster Treffer mit Bild), Ergebnis wird gemerkt */
 let cache={};try{cache=JSON.parse(localStorage.getItem('zl_pics')||'{}')}catch(e){}
 const saveC=()=>{try{const o=JSON.parse(localStorage.getItem('zl_pics')||'{}');for(const k in cache)o[k]=cache[k];for(const k in o)if(!(k in cache))cache[k]=o[k];localStorage.setItem('zl_pics',JSON.stringify(o))}catch(e){}}; /* Audit 27.11.: drei Kopien teilen sich zl_pics – zusammenführen statt überschreiben */
 function loadPics(root){root.querySelectorAll('img[data-w]').forEach(im=>{const list=im.dataset.w.split('|'),key=list.join('|'),show=u=>{im.onload=()=>im.parentNode.classList.add('has');im.src=u;};
  if(list[0].startsWith('img/'))show(list[0]);return;/* 29.11.: nur eigene Bilder, kein Abruf bei Wikipedia (Audit P2/P9) */if(cache[key]===-1)return;if(cache[key]){show(cache[key]);return;}
  const next=(i,bad)=>{if(i>=list.length){if(!bad){cache[key]=-1;saveC();}return;}const p=list[i].indexOf(':'),lg=list[i].slice(0,p),t=list[i].slice(p+1);
   fetch('https://'+lg+'.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(t)).then(r=>r.ok?r.json():r.status===404?null:Promise.reject(r.status)).then(j=>{const u=j&&(j.thumbnail&&j.thumbnail.source||j.originalimage&&j.originalimage.source);if(u){cache[key]=u;saveC();show(u);}else next(i+1,bad);},()=>next(i+1,1));};
  next(0);});}
 const ARW=k=>'<svg class="ar" width="34" height="34" viewBox="-12 -12 24 24" aria-hidden="true"><path class="rg" d="'+(k<0?'M-7.88 -5.31A9.5 9.5 0 1 1 -7.88 5.31':'M7.88 5.31A9.5 9.5 0 1 1 7.88 -5.31')+'"/><path class="dt" transform="rotate('+(k<0?180:0)+')" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/><text x="'+(k<0?-9.5:9.5)+'" y="0">'+(k<0?'W':'E')+'</text></svg>';
 const lab=e=>e.lab||String(e.y);
 const thumb=e=>'<i>'+esc(e.ini)+'</i>'+(e.w?'<img alt="" loading="lazy" data-w="'+e.w.join('|')+'">':'');
 function html(){let sp='';const lanes={a:[],b:[]};
  ZL.forEach((e,i)=>{if(!e.e)return;const s=i%2?'b':'a',x1=tlX(e.y),x2=tlX(e.e),L=lanes[s];let k=0;while(L[k]!=null&&L[k]>x1-2&&k<2)k++;L[k]=x2;sp+='<i class="tlsp '+s+'" style="left:'+x1+'px;width:'+Math.max(6,x2-x1)+'px;--k:'+k+';background:'+tlCol(e)+'" title="'+esc(e.d)+'"></i>';});
  return '<div class="tlw"><div class="tl" id="za" style="height:'+G.H+'px;--th:'+th+'px;--cw:'+cw+'px;--tw:'+TXW+'px;--x:'+xo+'px;--d:0px;--g:0px"><div class="tlc" style="width:'+G.W+'px">'+
   ERAS.map(r=>{const a=Math.max(0,tlX(r[0])),b=tlX(r[1]);return '<i class="tlwash" style="left:'+a+'px;width:'+(b-a)+'px;background:'+r[3]+'"></i><i class="tlera" style="left:'+a+'px;width:'+(b-a)+'px;background:'+r[3]+';color:'+r[4]+'">'+r[2]+'</i>';}).join('')+sp+
   ZL.map((e,i)=>{const ln=['a1','b1','a2','b2'][i%4],x=X0+i*S;return '<span class="tltk'+(e.h?' h':'')+'" data-i="'+i+'" style="left:'+x+'px;--ec:'+tlCol(e)+'">'+esc(lab(e))+'</span><i class="tlln '+ln+'" style="left:'+x+'px;background:'+tlCol(e)+'"></i>'+
    '<button type="button" class="tlcd '+ln+(e.h?' h':'')+'" data-i="'+i+'" style="left:'+(x-th/2)+'px" aria-label="'+esc(e.d)+': '+esc(e.t)+(e.h?' (Zeitgeschehen)':'')+'"><span class="tlth">'+thumb(e)+'</span><span class="tltx"><small>'+esc(e.d)+'</small><b>'+esc(e.t)+'</b>'+(e.h?'<em>Zeitgeschehen</em>':'')+'</span></button>';}).join('')+
   '</div></div><button type="button" class="tlar pw" aria-label="zurück">'+ARW(-1)+'</button><button type="button" class="tlar pe" aria-label="weiter">'+ARW(1)+'</button></div>'+
   '<div class="tls tlsm" id="zasm" aria-label="Zeitleiste – Jahre">'+ZL.map((e,i)=>'<button type="button" data-i="'+i+'" class="'+(e.h?'h':'')+'" style="--ec:'+tlCol(e)+'" aria-label="'+esc(e.d)+': '+esc(e.t)+'">'+esc(lab(e))+'</button>').join('')+'</div>';}
 const TLO={i:0,open:false};
 function open(i){const n=ZL.length;i=(i+n)%n;TLO.i=i;const e=ZL[i],r=eraOf(e.y);TLO.open=true;$('zapop').hidden=false;
  $('zak').innerHTML='Geschichte <b>'+String(i+1).padStart(2,'0')+'</b> / '+n;
  $('zab').innerHTML='<div class="gfig tlfig'+(e.h?' h':'')+'"><i>'+esc(e.ini)+'</i><img alt="'+esc(e.t)+'" data-w="'+e.w.join('|')+'"><button type="button" class="tlar pw" aria-label="früher">'+ARW(-1)+'</button><button type="button" class="tlar pe" aria-label="später">'+ARW(1)+'</button></div>'+
   '<p class="gs">'+esc(e.d)+' · '+(e.h?'Zeitgeschehen':r[2])+'</p><h4>'+esc(e.t)+'</h4><p>'+esc(e.x)+'</p><p class="tline">'+window.zcred(e.w[0])+'Quelle: '+esc(e.l[1])+' · <a class="wk" href="'+esc(e.l[0])+'" target="_blank" rel="noopener" title="'+esc(e.l[1])+'" aria-label="Mehr bei '+esc(e.l[1])+'">mehr ↗</a></p>';
  $('zab').scrollTop=0;$('zab').querySelector('.pw').onclick=()=>open(TLO.i-1);$('zab').querySelector('.pe').onclick=()=>open(TLO.i+1);
  loadPics($('zab'));$('zab').querySelectorAll('.gfig img[data-w]').forEach(im=>{const u=cache[im.dataset.w];if(u&&/\/\d+px-/.test(u)){im.onerror=()=>{im.onerror=null;im.src=u;};im.src=u.replace(/\/\d+px-/,'/800px-');}});
  $('zas').querySelectorAll('button').forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-current',k===i?'true':'false');});
  const on=$('zas').children[i];if(on){const Z=$('zas');Z.scrollTo({left:on.offsetLeft-Z.clientWidth/2+on.offsetWidth/2,behavior:reduceM?'auto':'smooth'});}
  const T=$('za');if(T)T.scrollLeft=X0+i*S-T.clientWidth/2;}
 const close=()=>{TLO.open=false;$('zapop').hidden=true;};
 function mkPop(){const p=document.createElement('div');p.className='tlpop';p.id='zapop';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-modal','true');p.setAttribute('aria-labelledby','zak');
  p.innerHTML='<div class="tlcard"><div class="tltop"><span class="tlk" id="zak"></span><button type="button" class="tlx" id="zax" aria-label="Schließen"><svg viewBox="-12 -12 24 24" aria-hidden="true"><circle class="rg" r="9.5"/><path class="xx" d="M-3.6 -3.6L3.6 3.6M3.6 -3.6L-3.6 3.6"/></svg></button></div><div class="tlbody" id="zab"></div><div class="tls" id="zas" aria-label="Zeitleiste">'+ZL.map((e,i)=>'<button type="button" data-i="'+i+'" class="'+(e.h?'h':'')+'" style="--ec:'+tlCol(e)+'" aria-label="'+esc(e.d)+': '+esc(e.t)+'">'+esc(lab(e))+'</button>').join('')+'</div></div>';
  document.body.appendChild(p);p.addEventListener('click',e=>{if(e.target===p)close();});$('zax').onclick=close;
  $('zas').querySelectorAll('button').forEach(b=>b.onclick=()=>open(+b.dataset.i));
  document.addEventListener('keydown',e=>{if(!TLO.open)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')open(TLO.i+1);if(e.key==='ArrowLeft')open(TLO.i-1);});
  let x0=null,y0=0;const tb=$('zab');tb.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY;},{passive:true});
  tb.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)open(TLO.i+(dx<0?1:-1));},{passive:true});}
 function bind(P){P.querySelectorAll('.tlcd').forEach(b=>b.onclick=()=>open(+b.dataset.i));loadPics(P);
  const T=$('za'),M=$('zasm');let who=null,t0=0;const now=()=>performance.now(),frac=e=>e.scrollLeft/Math.max(1,e.scrollWidth-e.clientWidth);
  const cur=()=>Math.max(0,Math.min(ZL.length-1,Math.round((T.scrollLeft+T.clientWidth/2-X0)/S)));let last=-1;
  const mark=()=>{const i=cur();if(i===last)return;last=i;M.querySelectorAll('button').forEach((b,k)=>b.classList.toggle('on',k===i));T.querySelectorAll('.tltk').forEach((b,k)=>b.classList.toggle('on',k===i));};
  const pw=P.querySelector('.tlw>.pw'),pe=P.querySelector('.tlw>.pe'),ends=()=>{pw.toggleAttribute('data-off',T.scrollLeft<4);pe.toggleAttribute('data-off',T.scrollLeft>T.scrollWidth-T.clientWidth-4);};
  pw.onclick=()=>T.scrollBy({left:-T.clientWidth*.6,behavior:reduceM?'auto':'smooth'});pe.onclick=()=>T.scrollBy({left:T.clientWidth*.6,behavior:reduceM?'auto':'smooth'});T.addEventListener('scroll',ends,{passive:true});ends();
  T.addEventListener('scroll',()=>{mark();if(who==='M'&&now()-t0<150)return;who='T';t0=now();M.scrollLeft=frac(T)*(M.scrollWidth-M.clientWidth);},{passive:true});
  M.addEventListener('scroll',()=>{if(who==='T'&&now()-t0<150)return;who='M';t0=now();T.scrollLeft=frac(M)*(T.scrollWidth-T.clientWidth);},{passive:true});
  M.querySelectorAll('button').forEach(b=>b.onclick=()=>{who='T';t0=now()+400;const i=+b.dataset.i;T.scrollTo({left:X0+i*S-T.clientWidth/2,behavior:reduceM?'auto':'smooth'});setTimeout(()=>{M.scrollTo({left:b.offsetLeft-M.clientWidth/2+b.offsetWidth/2,behavior:reduceM?'auto':'smooth'});},50);});
  mark();}
 function insert(){const box=$('theo2');if(!box||$('zasec'))return false;
  const c=document.createElement('div');c.className='tc tlsec';c.id='zasec';c.innerHTML=html();
  if(MODE==='A'){const h=document.createElement('p');h.className='wsec';h.textContent=HEAD;box.prepend(h,c);}
  else{const w=[...box.querySelectorAll('.wsec')].find(x=>/Kleine Geschichte/.test(x.textContent));if(!w)return false;w.textContent=HEAD;w.after(c);const l=$('thHl');if(l)l.style.display='none';}
  mkPop();bind(c);return true;}
 if(!insert()){let n=0;const iv=setInterval(()=>{if(insert()||++n>40)clearInterval(iv);},250);}
})(ZL_A,[[-4000, -500, "Vorzeit", "#ececea", "#6b6b66"], [-500, 500, "Antike", "#e3efb4", "#6f8a1a"], [500, 1500, "Mittelalter", "#f5efcf", "#9a7d0a"], [1500, 1800, "Barock", "#f4dcd8", "#a3241c"], [1800, 2100, "Neuzeit", "#d3def0", "#1d4f9e"]],"Zeitleiste: Reitkunst und Dressur","A","za");
(function(ZL,ERAS,HEAD,MODE,PRE){ const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const reduceM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const eraOf=y=>ERAS.find(e=>y>=e[0]&&y<e[1])||ERAS[4],tlCol=e=>e.h?"#3a3c37":eraOf(e.y)[4];
 const WK=t=>"https://de.wikipedia.org/wiki/"+encodeURIComponent(t.replace(/ /g,"_"));
 const TXW=62,th=64,cw=th+6+TXW,xo=th+6,H=2*(24+2*th+6+7),S=Math.max(46,Math.ceil((th/2+6+TXW+4)/2)),X0=Math.ceil(th/2)+10;
 const G={H,th,cw,x:xo,S,X0,W:Math.ceil(X0+(ZL.length-1)*S+cw-th/2+14)};
 const tlX=y=>{const P=ZL.map((e,i)=>[e.y,X0+i*S]);if(y<=P[0][0])return Math.max(2,P[0][1]-(P[0][0]-y)*.2);for(let i=1;i<P.length;i++)if(y<=P[i][0]){const a=P[i-1],b=P[i];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]);}const L=P[P.length-1];return Math.min(G.W-2,L[1]+(y-L[0])*3);};
 /* Bilder: Wikipedia-Zusammenfassung (erster Treffer mit Bild), Ergebnis wird gemerkt */
 let cache={};try{cache=JSON.parse(localStorage.getItem('zl_pics')||'{}')}catch(e){}
 const saveC=()=>{try{const o=JSON.parse(localStorage.getItem('zl_pics')||'{}');for(const k in cache)o[k]=cache[k];for(const k in o)if(!(k in cache))cache[k]=o[k];localStorage.setItem('zl_pics',JSON.stringify(o))}catch(e){}}; /* Audit 27.11.: drei Kopien teilen sich zl_pics – zusammenführen statt überschreiben */
 function loadPics(root){root.querySelectorAll('img[data-w]').forEach(im=>{const list=im.dataset.w.split('|'),key=list.join('|'),show=u=>{im.onload=()=>im.parentNode.classList.add('has');im.src=u;};
  if(list[0].startsWith('img/'))show(list[0]);return;/* 29.11.: nur eigene Bilder, kein Abruf bei Wikipedia (Audit P2/P9) */if(cache[key]===-1)return;if(cache[key]){show(cache[key]);return;}
  const next=(i,bad)=>{if(i>=list.length){if(!bad){cache[key]=-1;saveC();}return;}const p=list[i].indexOf(':'),lg=list[i].slice(0,p),t=list[i].slice(p+1);
   fetch('https://'+lg+'.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(t)).then(r=>r.ok?r.json():r.status===404?null:Promise.reject(r.status)).then(j=>{const u=j&&(j.thumbnail&&j.thumbnail.source||j.originalimage&&j.originalimage.source);if(u){cache[key]=u;saveC();show(u);}else next(i+1,bad);},()=>next(i+1,1));};
  next(0);});}
 const ARW=k=>'<svg class="ar" width="34" height="34" viewBox="-12 -12 24 24" aria-hidden="true"><path class="rg" d="'+(k<0?'M-7.88 -5.31A9.5 9.5 0 1 1 -7.88 5.31':'M7.88 5.31A9.5 9.5 0 1 1 7.88 -5.31')+'"/><path class="dt" transform="rotate('+(k<0?180:0)+')" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/><text x="'+(k<0?-9.5:9.5)+'" y="0">'+(k<0?'W':'E')+'</text></svg>';
 const lab=e=>e.lab||String(e.y);
 const thumb=e=>'<i>'+esc(e.ini)+'</i>'+(e.w?'<img alt="" loading="lazy" data-w="'+e.w.join('|')+'">':'');
 function html(){let sp='';const lanes={a:[],b:[]};
  ZL.forEach((e,i)=>{if(!e.e)return;const s=i%2?'b':'a',x1=tlX(e.y),x2=tlX(e.e),L=lanes[s];let k=0;while(L[k]!=null&&L[k]>x1-2&&k<2)k++;L[k]=x2;sp+='<i class="tlsp '+s+'" style="left:'+x1+'px;width:'+Math.max(6,x2-x1)+'px;--k:'+k+';background:'+tlCol(e)+'" title="'+esc(e.d)+'"></i>';});
  return '<div class="tlw"><div class="tl" id="zb" style="height:'+G.H+'px;--th:'+th+'px;--cw:'+cw+'px;--tw:'+TXW+'px;--x:'+xo+'px;--d:0px;--g:0px"><div class="tlc" style="width:'+G.W+'px">'+
   ERAS.map(r=>{const a=Math.max(0,tlX(r[0])),b=tlX(r[1]);return '<i class="tlwash" style="left:'+a+'px;width:'+(b-a)+'px;background:'+r[3]+'"></i><i class="tlera" style="left:'+a+'px;width:'+(b-a)+'px;background:'+r[3]+';color:'+r[4]+'">'+r[2]+'</i>';}).join('')+sp+
   ZL.map((e,i)=>{const ln=['a1','b1','a2','b2'][i%4],x=X0+i*S;return '<span class="tltk'+(e.h?' h':'')+'" data-i="'+i+'" style="left:'+x+'px;--ec:'+tlCol(e)+'">'+esc(lab(e))+'</span><i class="tlln '+ln+'" style="left:'+x+'px;background:'+tlCol(e)+'"></i>'+
    '<button type="button" class="tlcd '+ln+(e.h?' h':'')+'" data-i="'+i+'" style="left:'+(x-th/2)+'px" aria-label="'+esc(e.d)+': '+esc(e.t)+(e.h?' (Zeitgeschehen)':'')+'"><span class="tlth">'+thumb(e)+'</span><span class="tltx"><small>'+esc(e.d)+'</small><b>'+esc(e.t)+'</b>'+(e.h?'<em>Zeitgeschehen</em>':'')+'</span></button>';}).join('')+
   '</div></div><button type="button" class="tlar pw" aria-label="zurück">'+ARW(-1)+'</button><button type="button" class="tlar pe" aria-label="weiter">'+ARW(1)+'</button></div>'+
   '<div class="tls tlsm" id="zbsm" aria-label="Zeitleiste – Jahre">'+ZL.map((e,i)=>'<button type="button" data-i="'+i+'" class="'+(e.h?'h':'')+'" style="--ec:'+tlCol(e)+'" aria-label="'+esc(e.d)+': '+esc(e.t)+'">'+esc(lab(e))+'</button>').join('')+'</div>';}
 const TLO={i:0,open:false};
 function open(i){const n=ZL.length;i=(i+n)%n;TLO.i=i;const e=ZL[i],r=eraOf(e.y);TLO.open=true;$('zbpop').hidden=false;
  $('zbk').innerHTML='Geschichte <b>'+String(i+1).padStart(2,'0')+'</b> / '+n;
  $('zbb').innerHTML='<div class="gfig tlfig'+(e.h?' h':'')+'"><i>'+esc(e.ini)+'</i><img alt="'+esc(e.t)+'" data-w="'+e.w.join('|')+'"><button type="button" class="tlar pw" aria-label="früher">'+ARW(-1)+'</button><button type="button" class="tlar pe" aria-label="später">'+ARW(1)+'</button></div>'+
   '<p class="gs">'+esc(e.d)+' · '+(e.h?'Zeitgeschehen':r[2])+'</p><h4>'+esc(e.t)+'</h4><p>'+esc(e.x)+'</p><p class="tline">'+window.zcred(e.w[0])+'Quelle: '+esc(e.l[1])+' · <a class="wk" href="'+esc(e.l[0])+'" target="_blank" rel="noopener" title="'+esc(e.l[1])+'" aria-label="Mehr bei '+esc(e.l[1])+'">mehr ↗</a></p>';
  $('zbb').scrollTop=0;$('zbb').querySelector('.pw').onclick=()=>open(TLO.i-1);$('zbb').querySelector('.pe').onclick=()=>open(TLO.i+1);
  loadPics($('zbb'));$('zbb').querySelectorAll('.gfig img[data-w]').forEach(im=>{const u=cache[im.dataset.w];if(u&&/\/\d+px-/.test(u)){im.onerror=()=>{im.onerror=null;im.src=u;};im.src=u.replace(/\/\d+px-/,'/800px-');}});
  $('zbs').querySelectorAll('button').forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-current',k===i?'true':'false');});
  const on=$('zbs').children[i];if(on){const Z=$('zbs');Z.scrollTo({left:on.offsetLeft-Z.clientWidth/2+on.offsetWidth/2,behavior:reduceM?'auto':'smooth'});}
  const T=$('zb');if(T)T.scrollLeft=X0+i*S-T.clientWidth/2;}
 const close=()=>{TLO.open=false;$('zbpop').hidden=true;};
 function mkPop(){const p=document.createElement('div');p.className='tlpop';p.id='zbpop';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-modal','true');p.setAttribute('aria-labelledby','zbk');
  p.innerHTML='<div class="tlcard"><div class="tltop"><span class="tlk" id="zbk"></span><button type="button" class="tlx" id="zbx" aria-label="Schließen"><svg viewBox="-12 -12 24 24" aria-hidden="true"><circle class="rg" r="9.5"/><path class="xx" d="M-3.6 -3.6L3.6 3.6M3.6 -3.6L-3.6 3.6"/></svg></button></div><div class="tlbody" id="zbb"></div><div class="tls" id="zbs" aria-label="Zeitleiste">'+ZL.map((e,i)=>'<button type="button" data-i="'+i+'" class="'+(e.h?'h':'')+'" style="--ec:'+tlCol(e)+'" aria-label="'+esc(e.d)+': '+esc(e.t)+'">'+esc(lab(e))+'</button>').join('')+'</div></div>';
  document.body.appendChild(p);p.addEventListener('click',e=>{if(e.target===p)close();});$('zbx').onclick=close;
  $('zbs').querySelectorAll('button').forEach(b=>b.onclick=()=>open(+b.dataset.i));
  document.addEventListener('keydown',e=>{if(!TLO.open)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')open(TLO.i+1);if(e.key==='ArrowLeft')open(TLO.i-1);});
  let x0=null,y0=0;const tb=$('zbb');tb.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY;},{passive:true});
  tb.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)open(TLO.i+(dx<0?1:-1));},{passive:true});}
 function bind(P){P.querySelectorAll('.tlcd').forEach(b=>b.onclick=()=>open(+b.dataset.i));loadPics(P);
  const T=$('zb'),M=$('zbsm');let who=null,t0=0;const now=()=>performance.now(),frac=e=>e.scrollLeft/Math.max(1,e.scrollWidth-e.clientWidth);
  const cur=()=>Math.max(0,Math.min(ZL.length-1,Math.round((T.scrollLeft+T.clientWidth/2-X0)/S)));let last=-1;
  const mark=()=>{const i=cur();if(i===last)return;last=i;M.querySelectorAll('button').forEach((b,k)=>b.classList.toggle('on',k===i));T.querySelectorAll('.tltk').forEach((b,k)=>b.classList.toggle('on',k===i));};
  const pw=P.querySelector('.tlw>.pw'),pe=P.querySelector('.tlw>.pe'),ends=()=>{pw.toggleAttribute('data-off',T.scrollLeft<4);pe.toggleAttribute('data-off',T.scrollLeft>T.scrollWidth-T.clientWidth-4);};
  pw.onclick=()=>T.scrollBy({left:-T.clientWidth*.6,behavior:reduceM?'auto':'smooth'});pe.onclick=()=>T.scrollBy({left:T.clientWidth*.6,behavior:reduceM?'auto':'smooth'});T.addEventListener('scroll',ends,{passive:true});ends();
  T.addEventListener('scroll',()=>{mark();if(who==='M'&&now()-t0<150)return;who='T';t0=now();M.scrollLeft=frac(T)*(M.scrollWidth-M.clientWidth);},{passive:true});
  M.addEventListener('scroll',()=>{if(who==='T'&&now()-t0<150)return;who='M';t0=now();T.scrollLeft=frac(M)*(T.scrollWidth-T.clientWidth);},{passive:true});
  M.querySelectorAll('button').forEach(b=>b.onclick=()=>{who='T';t0=now()+400;const i=+b.dataset.i;T.scrollTo({left:X0+i*S-T.clientWidth/2,behavior:reduceM?'auto':'smooth'});setTimeout(()=>{M.scrollTo({left:b.offsetLeft-M.clientWidth/2+b.offsetWidth/2,behavior:reduceM?'auto':'smooth'});},50);});
  mark();}
 function insert(){const box=$('theo2');if(!box||$('zbsec'))return false;
  const c=document.createElement('div');c.className='tc tlsec';c.id='zbsec';c.innerHTML=html();
  if(MODE==='A'){const h=document.createElement('p');h.className='wsec';h.textContent=HEAD;box.prepend(h,c);}
  else{const w=[...box.querySelectorAll('.wsec')].find(x=>/Kleine Geschichte/.test(x.textContent));if(!w)return false;w.textContent=HEAD;w.after(c);const l=$('thHl');if(l)l.style.display='none';}
  mkPop();bind(c);return true;}
 if(!insert()){let n=0;const iv=setInterval(()=>{if(insert()||++n>40)clearInterval(iv);},250);}
})(ZL_B,[[-1000000000, -9500, "Urzeit", "#ececea", "#6b6b66"], [-9500, -500, "Vorzeit", "#e3efb4", "#6f8a1a"], [-500, 500, "Antike", "#f5efcf", "#9a7d0a"], [500, 1800, "Neuzeit", "#f4dcd8", "#a3241c"], [1800, 2100, "Heute", "#d3def0", "#1d4f9e"]],"Zeitleiste: Das Pferd","B","zb");
