"""PASSAGE · Größenvergleich als dritter Reiter in rassen.html (30.11.2026).

13 Rassen als freigestellte Fotos (img/groesse/*.webp, 3 px = 1 cm Stockmaß, Hufe auf der Linie).
Angetippt: Foto vorn. Größere bleiben als grauer Umriss dahinter (je größer, desto dunkler),
kleinere nur als feine gepunktete Linie. Rote Linie = Stockmaß der gewählten Rasse.
Fotos: Wikimedia Commons (über .github/workflows/groesse-bilder.yml geladen), Daten in src/groesse_daten.json.
Aufruf im Repo-Ordner:  python3 -I src/groesse_patch.py   (mehrfach ausführbar)
"""
import json, re

T = json.load(open('src/groesse_daten.json', encoding='utf8'))
h = open('rassen.html', encoding='utf8').read()

# alte Fassung entfernen (idempotent)
h = re.sub(r'<style id="groesse-css">.*?</style>', '', h, flags=re.S)
h = re.sub(r'<div id="g" hidden>.*?<!--/g-->', '', h, flags=re.S)
h = re.sub(r'<script id="groesse-js">.*?</script>', '', h, flags=re.S)

CSS = '''<style id="groesse-css">/* 30.11. Größenvergleich */
.tabs{grid-template-columns:1fr 1fr 1fr!important}
#g .intro{margin:6px 0 10px}
#g .st{position:relative;width:100%;aspect-ratio:350/255;overflow:hidden;border-bottom:2px solid var(--ink)}
#g .st img{position:absolute;bottom:0;left:50%;transform:translateX(-50%);height:auto;z-index:40}
#g .st img.a{animation:gvup .6s ease-out}
@keyframes gvup{from{transform:translate(-50%,4%);opacity:0}to{transform:translate(-50%,0);opacity:1}}
#g .ln{position:absolute;left:0;right:0;height:0;border-top:1px dotted #bbb;font-size:12px;color:#777;text-align:right;z-index:50}
#g .ln span{position:relative;top:-16px;background:#fff;padding-left:4px}
#g svg.sil{position:absolute;left:0;top:0;width:100%;height:100%;z-index:10;overflow:visible}
#g svg.sil path{stroke:#4a4a4a;stroke-width:1.2;stroke-dasharray:1.5 3;stroke-linecap:round;vector-effect:non-scaling-stroke}
#g svg.fr{z-index:45}
#g svg.fr path{fill:none!important;stroke:rgba(110,110,110,.5);stroke-width:1;stroke-dasharray:1 3}
#g .wm{position:absolute;right:0;height:0;width:22%;border-top:2px solid var(--red);z-index:60;font-size:12px;color:var(--red);text-align:right}
#g .wm span{position:relative;top:-17px;background:#fff;padding-left:4px;font-weight:700}
#g .cap{min-height:44px;font-size:16px;margin:8px 0 6px;line-height:1.3}
#g .cap small{display:block;font-size:14px;color:#555}
#g .gl button{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;border:0;border-radius:0;background:#ebebeb;color:#222;margin:0 0 2px;padding:0 12px;font:400 16px Carlito,sans-serif;text-align:left;cursor:pointer}
#g .gl button.on{background:var(--lime);font-weight:700;box-shadow:inset 0 -2px 0 var(--ink)}
#g .gl button.was{background:#dadada}
#g .gl svg{flex:0 0 24px;width:24px;height:16px;outline:.5px solid #ccc}
#g .gl small{margin-left:auto;font-size:12px;color:#555;white-space:nowrap}
#g .alle{width:100%;min-height:44px;border:0;border-radius:0;background:#ebebeb;font:400 14px Carlito,sans-serif;margin-top:6px;cursor:pointer}
#g .cr{font-size:11px;color:#777;margin-top:16px;line-height:1.4}#g .cr ul{padding-left:14px;margin:4px 0}#g .cr a{color:#777}
</style>'''

DIV = ('<div id="g" hidden><p class="intro">Tippe eine Rasse an. Sie stellt sich vor die anderen. '
       'Größere bleiben als grauer Umriss dahinter: je größer, desto dunkler. Kleinere zeigen sich als feine gepunktete Linie. '
       'Rot: Stockmaß der gewählten Rasse.</p>'
       '<div class="st" id="gst" role="img" aria-label="Pferderassen im echten Größenverhältnis"></div>'
       '<div class="cap" id="gcap" aria-live="polite"></div><div class="gl" id="gls"></div>'
       '<button class="alle" id="galle">Alle als Umriss zeigen</button>'
       '<div class="cr"><b>Fotos:</b> Wikimedia Commons, freigestellt, teils gespiegelt.<ul>' + T['cred'] + '</ul>'
       'Stockmaß: typischer Wert der Rasse, einzelne Pferde weichen ab.</div></div><!--/g-->')

JS = '''<script id="groesse-js">(function(){
var D=%s,PATHS=%s,F=%s,WCM=350,HCM=255,NS='http://www.w3.org/2000/svg';
var st=document.getElementById('gst'),ls=document.getElementById('gls'),cap=document.getElementById('gcap'),seen=[],act=-1,IM=[],built=false,SV,SF,WM;
function build(){if(built)return;built=true;
 [100,150,200].forEach(function(c){var l=document.createElement('div');l.className='ln';l.style.bottom=(c/HCM*100)+'%%';l.innerHTML='<span>'+c+' cm</span>';st.appendChild(l)});
 SV=document.createElementNS(NS,'svg');SV.setAttribute('class','sil');SV.setAttribute('viewBox','0 0 '+WCM+' '+HCM);SV.setAttribute('aria-hidden','true');st.appendChild(SV);
 SF=SV.cloneNode(false);SF.setAttribute('class','sil fr');st.appendChild(SF);
 WM=document.createElement('div');WM.className='wm';WM.hidden=true;st.appendChild(WM);
 D.forEach(function(d,i){var im=new Image();im.decoding='async';im.src=d.f;im.alt=d.n;im.style.width=(d.w/WCM*100)+'%%';im.style.bottom=(-d.k/HCM*100)+'%%';im.hidden=true;st.appendChild(im);IM.push(im);
  var b=document.createElement('button');b.innerHTML='<svg viewBox="0 0 24 16" role="img" aria-label="'+d.l+'">'+(F[d.fl]||'<rect width="24" height="16" fill="#f2f2f2"/>')+'</svg><span>'+d.n+'</span><small>'+d.t+'</small>';
  b.onclick=function(){if(seen.indexOf(i)<0)seen.push(i);act=i;draw(true)};ls.appendChild(b)});
 document.getElementById('galle').onclick=function(){seen=D.map(function(_,i){return i});act=-1;draw()};
 seen=[0,D.length-1];act=0;draw(false)}
function draw(anim){
 var g=seen.filter(function(i){return i!==act}).sort(function(a,b){return D[b].cm-D[a].cm}),ac=act>=0?D[act].cm:-1,n=g.length;
 IM.forEach(function(im,i){im.hidden=i!==act;im.className=''});
 SV.textContent='';SF.textContent='';
 g.forEach(function(i,k){var d=D[i],p=document.createElementNS(NS,'path'),v=n>1?Math.round(150+k*72/(n-1)):190;
  p.setAttribute('d',PATHS[d.s]);p.setAttribute('fill','rgb('+v+','+v+','+v+')');
  p.setAttribute('transform','translate('+(WCM/2-d.w/2)+','+(HCM+d.k-d.h)+')');(d.cm<ac?SF:SV).appendChild(p)});
 [].forEach.call(st.querySelectorAll('.ln'),function(l){l.firstChild.style.visibility=act>=0&&Math.abs(parseInt(l.textContent)-D[act].cm)<14?'hidden':''});
 if(act>=0){var im=IM[act];void im.offsetWidth;if(anim)im.className='a';WM.hidden=false;WM.style.bottom=(D[act].cm/HCM*100)+'%%';WM.innerHTML='<span>'+D[act].cm+' cm</span>'}else WM.hidden=true;
 cap.innerHTML=act>=0?'<b>'+D[act].n+'</b> · '+D[act].l+'<small>Stockmaß '+D[act].t+'</small>':'';
 [].forEach.call(ls.children,function(b,i){b.className=i===act?'on':(seen.indexOf(i)>=0?'was':'');b.setAttribute('aria-pressed',i===act)});}
document.addEventListener('click',function(e){var t=e.target.closest('.tabs button');if(!t)return;
 document.getElementById('g').hidden=t.dataset.t!=='g';if(t.dataset.t==='g')build()});
})();</script>''' % (json.dumps(T['D'], ensure_ascii=False), json.dumps(T['P']), T['F'])

# Reiter: Rassen | Größe | Begriffe
if 'data-t="g"' not in h:
    h = h.replace('<button data-t="b" role="tab">Begriffe</button>',
                  '<button data-t="g" role="tab">Größe</button><button data-t="b" role="tab">Begriffe</button>', 1)
h = h.replace('<div id="b" hidden>', DIV + '<div id="b" hidden>', 1)
h = h.replace('</head>', CSS + '</head>', 1)
h = h.replace('</body>', JS + '</body>', 1)
open('rassen.html', 'w', encoding='utf8').write(h)
print('rassen.html', len(h))
