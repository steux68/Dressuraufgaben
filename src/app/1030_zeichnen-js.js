
/* Aufgabe zeichnen: Der Weg des Schritts wird mit dem Finger ins Viereck gezeichnet, danach vergleicht die App ihn mit dem richtigen Weg. */
(function(){
 if(typeof draw!=='function'||typeof P==='undefined')return;
 const svg=document.querySelector('svg.arena'),btn=document.getElementById('dz');if(!svg||!btn)return;
 const NSV='http://www.w3.org/2000/svg',_draw=draw;let dz=false,dzFor=null,dzS=null,tot=0,okn=0,pts=[],drawing=false;
 const U=document.createElementNS(NSV,'g');U.id='udraw';svg.appendChild(U);
 const line=document.createElementNS(NSV,'path');line.setAttribute('fill','none');line.setAttribute('stroke','#1a5fd0');line.setAttribute('stroke-width','3');line.setAttribute('stroke-linecap','round');line.setAttribute('stroke-linejoin','round');line.setAttribute('opacity','.85');U.appendChild(line);
 function lineSet(){line.setAttribute('d',pts.length?'M'+pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' L'):'');}
 function startOf(d){const m=d.match(/^M\s*(-?[\d.]+)[ ,]\s*(-?[\d.]+)/);return m?[+m[1],+m[2]]:null;}
 function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1]);}
 function resample(a,n){let L=0;const c=[0];for(let k=1;k<a.length;k++){L+=dist(a[k-1],a[k]);c.push(L);}if(!L)return{p:a.slice(),L:0};const o=[];let j=1;for(let k=0;k<=n;k++){const t=L*k/n;while(j<a.length-1&&c[j]<t)j++;const s=c[j]-c[j-1]||1,f=Math.max(0,Math.min(1,(t-c[j-1])/s));o.push([a[j-1][0]+(a[j][0]-a[j-1][0])*f,a[j-1][1]+(a[j][1]-a[j-1][1])*f]);}return{p:o,L:L};}
 function judge(d){const q=document.createElementNS(NSV,'path');q.setAttribute('d',d);const L=q.getTotalLength();if(!L)return null;
  const off=[];for(let k=0;k<=40;k++){const p=q.getPointAtLength(L*k/40);off.push([p.x,p.y]);}
  const u=resample(pts,40),near=(p,arr)=>Math.min.apply(null,arr.map(r=>dist(p,r))),avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
  const m=(avg(off.map(p=>near(p,u.p)))+avg(u.p.map(p=>near(p,off))))/2;
  const rev=dist(u.p[0],off[0])>30&&dist(u.p[0],off[40])<35;
  return{m:m,short:u.L<L*.5,rev:rev};}
 function setGt(t){const g=document.getElementById('gt');if(g)g.textContent=t;}
 function tally(){return tot?' · '+okn+' von '+tot+' richtig':'';}
 /* 29.12.2026: im Selbsttest darf man denselben Weg aus dem Kopf zeichnen; danach stehen Text & Weg da */
 const LN=document.getElementById('learn'),da=()=>!LN.classList.contains('off'),kopf=()=>quiz&&!shown&&!all&&da();let kI=-1;
 function flaeche(){const an=dz&&da()||kopf();svg.style.touchAction=an?'none':'';svg.style.cursor=an?'crosshair':'';svg.classList.toggle('noswipe',an);}
 new MutationObserver(flaeche).observe(LN,{attributes:true,attributeFilter:['class']});/* im Spiel & in der Theorie nicht zeichnen */
 draw=function(){_draw();flaeche();if(!dz){if(kopf()||kI!==i||!quiz||all){pts=[];lineSet();}kI=i;if(dzS!==S){dzS=S;tot=0;okn=0;}return;}if(dzS!==S){dzS=S;dzFor=null;tot=0;okn=0;}
  const s=S[i],cur=P.querySelector('path[marker-end]');
  if(dzFor!==i){if(cur)cur.remove();pts=[];lineSet();const st=s[3]&&startOf(s[3]);
   if(st){const e=document.createElementNS(NSV,'circle');e.setAttribute('cx',st[0]);e.setAttribute('cy',st[1]);e.setAttribute('r',4.5);e.style.fill='var(--fg)';P.appendChild(e);}
   setGt(s[3]?'Zeichne den Weg mit dem Finger, beginne beim Punkt.'+tally():'Halten – hier gibt es nichts zu zeichnen. Weiter →');}
 };
 function mode(on){dz=on;btn.textContent='Zeichnen: '+(on?'an':'aus');
  if(on){quiz=false;all=false;shown=false;const q=document.getElementById('qz');if(q)q.textContent='Selbsttest: aus';tot=0;okn=0;}
  dzFor=null;pts=[];lineSet();draw();}
 btn.onclick=()=>mode(!dz);
 const qz=document.getElementById('qz');if(qz)qz.addEventListener('click',()=>{if(quiz){tot=0;okn=0;}if(dz&&quiz)mode(false);});
 const al=document.getElementById('al');if(al)al.addEventListener('click',()=>{if(dz)mode(false);});
 function xy(e){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(svg.getScreenCTM().inverse());return[q.x,q.y];}
 svg.addEventListener('pointerdown',e=>{if(!S[i]||!(kopf()||dz&&da()&&S[i][3]))return;e.preventDefault();if(dz&&dzFor===i){dzFor=null;draw();}drawing=true;pts=[xy(e)];lineSet();try{svg.setPointerCapture(e.pointerId);}catch(_){}});
 /* der Browser soll aus dem Zeichnen kein Wischen machen, sonst schluckt er den nächsten Tipp */
 svg.addEventListener('touchstart',e=>{if(e.touches.length===1&&svg.style.touchAction==='none')e.preventDefault();},{passive:false});
 svg.addEventListener('pointermove',e=>{if(!drawing)return;const p=xy(e),l=pts[pts.length-1];if(dist(p,l)>1.5){pts.push(p);lineSet();}});
 function end(){if(!drawing)return;drawing=false;const s=S[i],K=!dz&&kopf();
  if(K&&pts.length<3){shown=true;draw();return;}/* nur getippt: Lösung zeigen */
  if(K&&!s[3]){shown=true;_draw();flaeche();setGt('Hier wird gehalten, ohne Weg.');return;}
  if(pts.length<3){pts=[];lineSet();return;}
  const r=judge(s[3]);if(!r){return;}
  if(!K)dzFor=i;tot++;let t;
  if(r.short){t='Zu kurz – der richtige Weg ist länger.';}
  else if(r.rev){t='Die Richtung stimmt nicht – der Weg läuft andersherum.';}
  else if(r.m<=12){okn++;t='Gut getroffen.';}
  else if(r.m<=22){t='Fast – schau, wo der Weg genau läuft.';}
  else{t='Nicht ganz – so läuft der Weg.';}
  if(K)shown=true;_draw();flaeche();setGt(K?document.getElementById('gt').textContent+' · '+t.replace(/\.$/,'')+tally():t+tally());}
 svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
})();
