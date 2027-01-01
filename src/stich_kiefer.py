"""Unterkiefer im Stichstil, zwei Bilder (02.01.2027). Aufruf: python3 src/stich_kiefer.py seite|oben <aus.jpg>
seite: nach dem Foto in Axe, The Horse, London 1906, Abb. 290 (gemeinfrei); Zahlen & Striche entfernt.
oben:  nach „Roman Horse Mandible (FindID 858682)“, The Portable Antiquities Scheme / Frank Basford, CC BY 2.0 (Wikimedia Commons).
       Der Fund ist beschädigt: gute Hälfte gespiegelt, fehlender Backenzahn von der anderen Seite, Schneidezähne & Gebiss ergänzt.
Massstab oben: 3,04 Einheiten = 1 mm."""
import sys,os,numpy as np,cv2
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';sys.path.insert(0,R+'src')
import stich as S
from stich_koerper import poisson
from PIL import Image
from scipy.ndimage import gaussian_filter as gf,distance_transform_edt as edt,label,binary_opening,binary_fill_holes
K=2;L=S.L;Q=R+'img/quellen/'
ss=lambda t:(lambda q:q*q*(3-2*q))(np.clip(t,0,1))
def innen(f,m,s):       # Weichzeichner nur innerhalb der Maske
  w=m.astype('f')+1e-4;return gf(f*w,s)/gf(w,s)
def knochen(B,g,m,ton=.27,flach=40,foto=.75,detail=1.6,ab=3.6,zahn=None,winkel=(.80,-.45),korn=2.2,licht=.5):
  """g = Helligkeit 0..1. Flecken (grossflächig) werden herausgerechnet, Form kommt aus dem Umriss, Zeichnung aus dem Foto."""
  X=B.X/K;Y=B.Y/K;z=gf(poisson(np.pad(m,80))[80:-80,80:-80],3*K)*.8;gy,gx=np.gradient(z*K);n=np.sqrt(gx**2+gy**2+1);lam=(-gx*L[0]-gy*L[1]+L[2])/n
  g=g.astype('f');gl=cv2.medianBlur((g*255).astype('uint8'),2*int(korn*K)+1).astype('f')/255;gl=cv2.bilateralFilter(gl,9,.08,5)      # Poren & Flecken glätten
  g0=g.copy()
  g=gl if zahn is None else gl*(1-zahn)+cv2.bilateralFilter(cv2.medianBlur((g*255).astype('uint8'),5).astype('f')/255,9,.12,4)*zahn
  tief=innen(g,m,flach*K);mitte=innen(g,m,7*K);fein=innen(g,m,.7*K)
  t=ton+(L[2]-lam)*licht+(tief-mitte)*foto*1.9+(mitte-fein)*detail
  if zahn is not None:t=t*(1-zahn)+zahn*(.10+(L[2]-lam)*.2+(mitte-fein)*2.0+(tief-mitte)*.8)
  t=np.clip(t,0,.94);t=np.where(t<.10,t*.5,t);B.ab=ab*K
  p=(winkel[0]*Y+winkel[1]*X+.35*z+12*gf(mitte,3*K))*K;ink=B.linien(p,t);ink=np.maximum(ink,B.linien((.75*Y+.75*X-.2*z)*K,np.clip((t-.62)*1.4,0,.55)))
  schm=innen(g,m,3.*K)-innen(g,m,.7*K);ph=np.clip(schm*11-.35,0,1)*(1 if zahn is None else .25+.75*zahn);ink=np.maximum(ink,ph*.92)                 # feine Kanten: Schmelzfalten, Nähte
  if zahn is not None:      # Zähne fotonah: Schmelzfalten als echte Zeichnung, nicht als Schraffur
    zm=zahn>.3;v=g0;lo,hi=np.percentile(v[zm&m],[4,93]);v=np.clip((v-lo)/(hi-lo),0,1);v=np.clip(v+.5-gf(v,14*K),0,1);v=cv2.createCLAHE(2.,(10,8)).apply((v*255).astype('uint8'))/255.
    v=cv2.bilateralFilter(v.astype('f'),7,.16,3);v=np.clip(v+1.1*(v-gf(v,2.*K)),0,1);q=np.clip(1.0-1.3*v,0,1);B.ab=2.6*K;h=B.linien((.55*Y+.8*X)*K,np.clip(q*1.05,0,.95))
    ink=ink*(1-zahn)+zahn*(.45*h+.55*q)
  d=edt(m);ink=np.maximum(ink,np.clip(1.5*K*np.clip(1.15-lam*.5,.5,1.3)-d+.5,0,1)*m);B.leg(m,ink,0)
def raus(B,f,w,h):
  v=255-(255-34)*np.clip(B.ink,0,1)*(B.da>0)*.95;Image.fromarray(np.clip(v,0,255).astype('uint8')).resize((w,h),Image.LANCZOS).convert('RGB').save(f,quality=90)
def seite(f):
  W,H=1200,780;B=S.Blatt(W,H,k=K,ab=3.6);a=cv2.imread(Q+'axe_unterkiefer_1906.jpg');m=(cv2.imread(Q+'axe_unterkiefer_maske.png',0)>128)
  if a.shape[1]!=1400:a=cv2.resize(a,(1400,848),interpolation=cv2.INTER_AREA)
  co,_=cv2.findContours(m.astype('uint8'),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);v_=np.zeros(m.shape,'uint8');cv2.drawContours(v_,[max(co,key=cv2.contourArea)],-1,1,-1)
  cv2.fillPoly(v_,[np.array([(413,487),(480,484),(490,510),(412,512)]),np.array([(715,452),(778,420),(790,425),(760,470)])],1)      # Lücken zwischen den Zahnreihen
  m=binary_opening(v_>0,iterations=4);l,n=label(m);m=l==np.argmax(np.bincount(l.ravel())[1:])+1
  st=np.zeros(m.shape,'uint8')
  for p,q,b in(((985,152),(1080,142),8),((1046,249),(1140,240),8),((352,596),(350,722),7),((924,520),(1110,674),9)):cv2.line(st,p,q,255,b)
  a=cv2.inpaint(a,st,6,cv2.INPAINT_TELEA);s=.98*K;ox,oy=-62*K,-32*K
  A=np.array([[s,0,ox],[0,s,oy]],'f');sz=(W*K,H*K)
  g=cv2.warpAffine(cv2.cvtColor(a,6).astype('f')/255,A,sz,flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE);m=cv2.warpAffine(gf(m.astype('f'),1.2),A,sz)>.5
  z=np.zeros(m.shape,'f')
  for P in([(410,478),(560,466),(700,444),(780,418),(800,440),(760,478),(680,512),(560,536),(406,546)],[(140,575),(205,544),(222,556),(212,604),(180,610),(150,598)]):cv2.fillPoly(z,[np.array([(int(x*s+ox),int(y*s+oy)) for x,y in P])],1.)
  knochen(B,g,m,zahn=gf(z,3*K),licht=.40,ton=.24,flach=70,foto=.95,detail=1.7,ab=4.2,korn=1.6);raus(B,f,W,H)
def oben(f):
  W,H=1200,700;B=S.Blatt(W,H,k=K,ab=3.6);X=B.X/K;Y=B.Y/K
  a=cv2.imread(Q+'unterkiefer_oben_pas.jpg').astype('f')/255;V=.7/.45        # Foto im Archiv = 0,7 der Zusammensetzung; Masse unten in 0,45
  q=np.array([.9994,-.0340]);u=np.array([250.,506.]);c=.84;x0=158
  s_=(X-x0)/c;t_=np.abs(Y-H/2)/c
  def hol(ob):
    sg=-1 if ob else 1;px=u[0]+s_*q[0]-sg*t_*q[1];py=u[1]+s_*q[1]+sg*t_*q[0];return cv2.remap(a,(px*V).astype('f'),(py*V).astype('f'),cv2.INTER_CUBIC,borderValue=(1,1,1))
  o,un=hol(True),hol(False);w=np.where(t_<40,ss((s_-150)/40),ss((s_-267)/9))[...,None];i=o*w+un*(1-w);m=i.min(2)<.86
  m&=~((s_<-22)&(t_>62))&(s_>-46)&(np.hypot(X-x0-34,Y-H/2)<np.where(s_<22,74,9e9))                                            # abgebrochener Zahn & Bruchkante weg
  m=binary_fill_holes(binary_opening(gf(m.astype('f'),1.3*K)>.5,iterations=3))if 0 else binary_opening(gf(m.astype('f'),1.2*K)>.5,iterations=3)
  l,n=label(m);cnt=np.bincount(l.ravel());cnt[0]=0;m=np.isin(l,np.where(cnt>9000)[0]);g=(i*np.array([.2,.5,.3],'f')).sum(2)
  vg=ss((s_-6)/26);g=g*vg+(1-vg)*np.median(g[m&(s_>20)&(s_<120)])      # Bruchstelle vorn beruhigen
  # Zahnreihe: eigene, kräftigere Zeichnung
  z=np.zeros(m.shape,'f')
  for P in([(163,64),(180,50),(215,44),(272,42),(272,104),(215,102),(185,92)],[(268,55),(350,48),(440,54),(520,64),(600,78),(690,92),(712,104),(704,120),(640,140),(560,138),(440,126),(350,120),(268,116)]):
    for sg in(1,-1):cv2.fillPoly(z,[np.array([(int((x0+c*x)*K),int((H/2+sg*c*y)*K)) for x,y in P])],1.)
  z=gf(z,2*K)
  # Schneidezähne (ergänzt): Wurzelteil im Bogen, Kaufläche mit Kunde
  cx,cy=x0+34,H/2
  def drau(al,sg,r,v):al=np.radians(al);return (cx-r*np.cos(al)-v*np.sin(al),cy+sg*(r*np.sin(al)-v*np.cos(al)))
  for al,hb in((64,23),(38.5,25),(12.8,25.5)):
    for sg in(1,-1):
      P=[drau(al,sg,r,v) for r,v in((40,-.42*hb),(80,-.74*hb),(108,-hb),(124,-.82*hb),(129,0),(124,.82*hb),(108,hb),(80,.74*hb),(40,.42*hb))]
      k=B.maske(P);d=edt(k)/K;B.ab=3.2*K;rr=np.hypot(X-cx,Y-cy);h=np.sqrt(np.clip(1-(1-np.clip(d/13,0,1))**2,0,1))*13;h=gf(h,2*K);gy,gx=np.gradient(h*K);n_=np.sqrt(gx**2+gy**2+1);lam=(-gx*L[0]-gy*L[1]+L[2])/n_
      B.leg(k,np.maximum(B.linien(rr*K,np.clip(.12+(L[2]-lam)*.75+.5*ss((72-rr)/22),0,.9)),np.clip(1.4*K-d*K+.5,0,1)),.5)
      ax,ay=drau(al,sg,113,0);ca,sa=np.cos(np.radians(al)),np.sin(np.radians(al));e1=-(X-ax)*ca+sg*(Y-ay)*sa;e2=-(X-ax)*sa-sg*(Y-ay)*ca
      e=np.hypot(e1/13.5,e2/(hb*.84));B.ab=2.8*K;k2=e<1;B.leg(k2,np.maximum(B.linien((Y+.6*X)*K,.10*np.ones(e.shape)),np.clip(1.-np.abs(e-.96)*12,0,1)*.85),0)
      e=np.hypot(e1/5.2,e2/(hb*.46));k3=e<1;B.leg(k3,np.maximum(B.linien((Y+.6*X)*K,.8*np.ones(e.shape)),(e>.72)*1.),0)
  knochen(B,g,m,zahn=z)
  for sg in(1,-1):      # Hakenzähne (nur Hengste & Wallache)
    B.roehre([(x0+44,H/2+sg*60),(x0+30,H/2+sg*68),(x0+14,H/2+sg*78),(x0+1,H/2+sg*85)],[13,12,8,2.2],ow=1.4,hell=.12,sch=.7)
  # Gebiss: Wassertrense, einfach gebrochen; Dicke 14 mm, Ring 70 mm, Ringe von oben fast auf der Kante
  gx0=262;cy=H/2
  for sg in(1,-1):
    ry=cy+sg*205;B.roehre([(gx0+14-106*np.cos(t),ry+sg*4-sg*13*np.sin(t)) for t in np.linspace(0,np.pi,24)],5.2,ow=1.5,sch=.6)
    B.roehre([(gx0+10,cy+sg*13),(gx0+4,cy+sg*34),(gx0,cy+sg*80),(gx0-1,cy+sg*130),(gx0+2,cy+sg*176),(gx0+5,cy+sg*200)],[9,13,15.5,18,21,22.5],ow=1.9,sch=1.3)
    B.roehre([(gx0+5,cy+sg*196),(gx0+6,cy+sg*216)],[24,23],ow=1.9,sch=.8)
    B.roehre([(gx0+14-106*np.cos(t),ry+sg*4+sg*13*np.sin(t)) for t in np.linspace(0,np.pi,24)],5.2,ow=1.5,sch=.8)
  B.roehre([(gx0+10+11*np.cos(t),cy-5+12*np.sin(t)) for t in np.linspace(0,2*np.pi,20,endpoint=False)],4.6,ow=1.4,zu=True,sch=.8)
  B.roehre([(gx0+12+12*np.cos(t),cy+9+10*np.sin(t)) for t in np.linspace(np.pi*.9,np.pi*2.3,14)],4.6,ow=1.4,sch=.5)
  raus(B,f,W,H)
if __name__=='__main__':globals()[sys.argv[1]](sys.argv[2])
