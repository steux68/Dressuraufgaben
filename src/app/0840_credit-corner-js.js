(function(){var $=function(i){return document.getElementById(i)},f=document.querySelector('footer.copy'),h=$('hscroll'),t=$('p-title');
if(!f||!h||!t)return;
function upd(){var r=t.getBoundingClientRect(),on=r.bottom>innerHeight*.6&&r.top<innerHeight*.4,
 end=h.scrollTop+h.clientHeight>=h.scrollHeight-6&&h.scrollHeight>h.clientHeight+40,ab=document.querySelector('#intro .iabc');
 if(ab){var tp=ab.getBoundingClientRect().top;if(tp>0)f.style.setProperty('--cb',Math.max(60,innerHeight-tp+10)+'px');}
 f.classList.toggle('cv',on);f.classList.toggle('ch',!on&&end&&!document.body.classList.contains('tabs'));/* Tab-Leiste: Copyright steht am Ende von Material */}
upd();h.addEventListener('scroll',upd,{passive:true});document.addEventListener('scroll',upd,true);addEventListener('resize',upd);
[300,1200,2500].forEach(function(ms){setTimeout(upd,ms)});
var br=$('brand'),n=0,t0=0;
if(br)br.addEventListener('click',function(){var now=Date.now();n=(now-t0<900)?n+1:1;t0=now;if(n>=3){n=0;var d=$('pwhat');if(d)d.hidden=false;}},true);
var g=$('xyz');if(g&&!$('pwhatG')){var bt=document.createElement('button');bt.type='button';bt.id='pwhatG';bt.className='tile pwtile';bt.innerHTML='<span class="code"><svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#e30613"/><text x="11" y="33" font-size="30" font-weight="700" fill="#fff" font-family="Lato,sans-serif">P</text><text x="21" y="38" font-size="9.5" font-weight="700" fill="#fff" font-family="Lato,sans-serif">a–x</text></svg></span><span><div class="nm">Was heißt PASSAGE?</div><div class="ds">Der Name, die Lektion und wie sie entstand</div></span><span class="st soon">↗</span>';
 bt.onclick=function(){var d=$('pwhat');if(d)d.hidden=false;};g.appendChild(bt);}
})();