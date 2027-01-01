"""Stich-Zeichnungen der Ausrüstung: jede Form = Röhre oder Fläche, ein Licht von links oben, Schraffur wie im Kupferstich."""
import numpy as np
from scipy.spatial import cKDTree
from scipy.interpolate import splprep,splev,PchipInterpolator as PC
from scipy.ndimage import distance_transform_edt as edt,gaussian_filter as gf
from PIL import Image,ImageDraw
L=np.array([-.42,-.66,.62]);L/=np.linalg.norm(L)
class Blatt:
  def __init__(s,w,h,k=2,ab=7.5):
    s.k=k;s.W=int(w*k);s.H=int(h*k);s.ab=ab*k
    s.ink=np.zeros((s.H,s.W));s.da=np.zeros((s.H,s.W))
    s.Y,s.X=np.mgrid[0:s.H,0:s.W].astype(float)
  def leg(s,m,ink,sch=1.,boden=0):  # deckend auflegen, vorher Schlagschatten nach rechts unten
    if sch:
      k=s.k;a=(m if boden else m).astype(float);ys,xs=np.where(m)
      if len(ys):
        g=int(16*k);y0,y1,x0,x1=max(ys.min()-g,0),min(ys.max()+g,s.H),max(xs.min()-g,0),min(xs.max()+g,s.W);w=(slice(y0,y1),slice(x0,x1))
        z=gf(np.roll(a[w],(int(5*k*sch),int(3.5*k*sch)),(0,1)),3*k*sch);l=s.linien((s.Y-.8*s.X)[w]*.78,np.clip(z*.95-.12,0,.8))
        s.ink[w]=np.maximum(s.ink[w],l*(s.da[w]>.5))
        if boden:
          n=(s.da[w]<=.5)&~m[w];s.ink[w]=np.where(n,1,s.ink[w]);s.da[w]=np.where(n,np.maximum(l*boden,0),s.da[w])
    s.ink=np.where(m,ink,s.ink);s.da=np.where(m,1,s.da)
  def linien(s,ph,ton):  # ph in Pixeln quer zur Linie, ton 0..1 -> Strichbreite
    t=np.abs((ph/s.ab)%1-.5)*2;
    a=np.clip((ton-t)*s.ab/2/1.2+.5,0,1)*(ton>.06)
    t2=np.abs(((ph+s.ab/2)/s.ab)%1-.5)*2;z=np.clip((ton-.42)*.42,0,.2)      # feine Zwischenlinie im Halbton
    return np.maximum(a,np.clip((z-t2)*s.ab/2/1.2+.5,0,1)*(z>.02)*.9)
  def roehre(s,P,r,ow=2.6,hell=.0,zu=False,glatt=True,stumpf=False,flach=None,sch=1.,boden=0):
    P=np.array(P,float)*s.k;r=np.array(r,float)*s.k if np.ndim(r) else np.full(len(P),r*s.k)
    if glatt and len(P)>2:
      if zu:P=np.vstack([P,P[:1]]);r=np.append(r,r[0])
      tck,u=splprep(P.T,s=0,per=zu,k=min(3,len(P)-1));t=np.linspace(0,1,3000);C=np.array(splev(t,tck)).T;R=PC(u,r)(t)
    else:
      d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];t=np.linspace(0,d[-1],2500);C=np.c_[np.interp(t,d,P[:,0]),np.interp(t,d,P[:,1])];R=np.interp(t,d,r)
    T=np.gradient(C,axis=0);T/=np.linalg.norm(T,axis=1)[:,None]+1e-9
    x0,y0=np.maximum((C-R.max()-3).min(0).astype(int),0);x1,y1=(C+R.max()+3).max(0).astype(int)+1;x1=min(x1,s.W);y1=min(y1,s.H)
    X=s.X[y0:y1,x0:x1];Y=s.Y[y0:y1,x0:x1];Q=np.c_[X.ravel(),Y.ravel()]
    d,i=cKDTree(C).query(Q);D=Q-C[i];rr=R[i];q=D[:,0]*-T[i,1]+D[:,1]*T[i,0];v=q/rr
    nx,ny=(D/rr[:,None]).T;nz=np.sqrt(np.clip(1-nx**2-ny**2,0,1));lam=nx*L[0]+ny*L[1]+nz*L[2]
    ton=np.clip(.92-lam*1.0,0,.93)-hell;ton=np.where(lam>.9,0,ton);ton+=.35*np.exp(-((lam+.25)/.12)**2)*0
    ton=np.where(lam<-.30,ton*.72,ton)     # Reflexlicht an der Schattenkante
    if flach is not None:ton=np.clip(flach+.30*np.clip(np.abs(v)-.62,0,1)/.38+.16*v*np.sign(-T[i,1]+T[i,0]*1e-3+1e-9)*0,0,.9)
    m=d<rr
    if stumpf:m&=~(((i==0)|(i==len(C)-1))&(np.abs((D*T[i]).sum(1))>1.5))
    ink=s.linien(q+.5*s.ab,ton);ow=ow*s.k*(np.clip(.95-lam,.45,1.5) if flach is None else 1);ink=np.maximum(ink,np.clip((d-(rr-ow))+.5,0,1))
    M=np.zeros(s.ink.shape,bool);I=np.zeros(s.ink.shape);M[y0:y1,x0:x1]=m.reshape(X.shape);I[y0:y1,x0:x1]=ink.reshape(X.shape);s.leg(M,I,sch,boden);s.C=C/s.k;s.T=T;s.R=R/s.k
  def maske(s,P,eckig=False):
    P=np.array(P,float)*s.k;tck,_=splprep(np.vstack([P,P[:1]]).T,s=0,per=True);c=P if eckig else np.array(splev(np.linspace(0,1,1500),tck)).T
    im=Image.new('1',(s.W,s.H));ImageDraw.Draw(im).polygon([tuple(a) for a in c],fill=1);return np.asarray(im).copy()
  def flaeche(s,m,ton,ph,kreuz=None,ow=3,rund=26,sch=1.,boden=0):
    d=edt(m);R=rund*s.k;h=np.sqrt(np.clip(1-(1-np.clip(d/R,0,1))**2,0,1))*R;h=gf(h,2*s.k);gy,gx=np.gradient(h);n=np.sqrt(gx**2+gy**2+1)
    lam=(-gx*L[0]-gy*L[1]+L[2])/n;t=np.clip(ton+(L[2]-lam)*.75,0,.95)
    ink=s.linien(ph,t)
    if kreuz is not None:ink=np.maximum(ink,s.linien(kreuz,np.clip((t-.62)*1.5,0,.6)))
    ink=np.maximum(ink,np.clip(ow*s.k-d+.5,0,1)*(d>0));s.leg(m,ink,sch,boden);return d
  def strich(s,P,w,weiss=False,punkt=None,glatt=True,nur=None):
    P=np.array(P,float)*s.k
    if glatt and len(P)>2:tck,_=splprep(P.T,s=0,k=min(3,len(P)-1));C=np.array(splev(np.linspace(0,1,3000),tck)).T
    else:t=np.linspace(0,1,2000)[:,None];C=P[0]*(1-t)+P[-1]*t
    if punkt:
      l=np.r_[0,np.cumsum(np.hypot(*np.diff(C,axis=0).T))];C=C[(l%(punkt[0]*s.k))<punkt[1]*s.k]
    w*=s.k;d=cKDTree(C).query(np.c_[s.X.ravel(),s.Y.ravel()],distance_upper_bound=w+2)[0].reshape(s.X.shape);a=np.clip(w/2-d+.5,0,1)
    if nur is not None:a=a*nur
    s.ink=s.ink*(1-a) if weiss else np.maximum(s.ink,a);
    if not weiss:s.da=np.maximum(s.da,a>0)
  def riemen(s,P,b,ton=.42,naht=True,glatt=True,boden=0,sch=1.):  # flacher Lederriemen mit zwei Nähten
    s.roehre(P,b/2,ow=1.5,flach=ton,stumpf=True,glatt=glatt,boden=boden,sch=sch);C,T,R=s.C,s.T,s.R
    if naht:
      N=np.c_[-T[:,1],T[:,0]]
      for q in(-1,1):s.strich(C[25:-25:30]+N[25:-25:30]*(R[25:-25:30]*.62*q)[:,None],1.5,weiss=True);s.strich(C[25:-25:30]+N[25:-25:30]*(R[25:-25:30]*.62*q)[:,None],1.,punkt=(5,3))
    return C,T
  def schnalle(s,x,y,w,a,b=1.):  # Schnalle quer über dem Riemen, a = Richtung des Riemens in Grad
    a=np.radians(a);u=np.array([np.cos(a),np.sin(a)]);n=np.array([-u[1],u[0]]);o=np.array([x,y]);h=w*.42*b;w=w*.66
    s.roehre([o-u*h-n*w,o+u*h-n*w,o+u*h+n*w,o-u*h+n*w,o-u*h-n*w],2.6*b,ow=1.1,glatt=False);s.roehre([o-u*h,o+u*h],1.7*b,ow=1.,glatt=False)
    q=o+u*h*2.4;s.roehre([q-n*w*.95,q+n*w*.95],3.4*b,ow=1.1,flach=.3,glatt=False)
  def bild(s,f,breite):
    a=np.zeros((s.H,s.W,4),'uint8');v=255-s.ink*(255-26);a[...,:3]=v[...,None];a[...,3]=s.da*255
    im=Image.fromarray(a).convert('RGBa').resize((breite,round(breite*s.H/s.W)),3).convert('RGBA');im.save(f,quality=88,method=6);return im
def sp(P,c):return [(2*c-x,y) for x,y in P]

cy,c=340,675
beide=(lambda P:P,lambda P:sp(P,c))
def kreis(x,y,R,a=0,b=2*np.pi,n=30,ry=None,zu=True):return [(x+R*np.cos(t),y+(ry or R)*np.sin(t)) for t in np.linspace(a,b,n,endpoint=not zu)]
def arme(B,x0,r0,dick=1.):
  """zwei Arme & Gelenk in der Mitte"""
  def arm(S,e):B.roehre(S([(x0,cy),(x0+48,cy),(x0+110,cy),(560,cy),(e,cy)]),[r0,28*dick,25*dick,21*dick,17*dick])
  arm(beide[1],622)
  B.roehre(kreis(c+18,cy,31),11,zu=True);arm(beide[0],677)
  B.roehre(kreis(c+18,cy,31,np.pi*1.06,np.pi*1.64,14,zu=False),11)
  B.strich([(598,cy-5),(632,cy-5)],1.4)
def wassertrense(f,b=1400):
  B=Blatt(1350,680,ab=5)
  for S in beide:B.roehre(S(kreis(142,cy,104)),11.5,zu=True)
  arme(B,246,33)
  for S in beide:
    B.roehre(S([(236,cy),(262,cy),(292,cy)]),[35,35,31],sch=0);B.strich(S([(292,cy-29),(297,cy),(292,cy+29)]),1.8)
    B.roehre(S(kreis(142,cy,104,-.16,.16,12,zu=False)),11.5,sch=.6);B.roehre(S([(262,cy),(292,cy)]),[30,30],stumpf=True,sch=0)
  return B.bild(f,b)
def olivenkopf(f,b=1400):
  B=Blatt(1350,680,ab=5)
  for S in beide:
    B.roehre(S([(358,cy-112),(318,cy-148),(262,cy-168),(196,cy-150),(130,cy-90),(100,cy),(130,cy+90),(196,cy+150),(262,cy+168),(318,cy+148),(358,cy+112)]),[30,28,21,15,13,13,13,15,21,28,30])
  arme(B,372,30)
  for S in beide:
    B.roehre(S([(352,cy-104),(352,cy+104)]),34,stumpf=True)
    B.roehre(S([(364,cy),(385,cy),(410,cy),(450,cy)]),[48,36,30,26.6],stumpf=True,sch=0)
    for y in(-104,104):B.strich(S([(319,cy+y),(385,cy+y)]),3.2,glatt=False);B.strich(S([(320,cy+y*.93),(384,cy+y*.93)]),1.2,glatt=False)
  return B.bild(f,b)
def dtrense(f,b=1400):
  B=Blatt(1350,680,ab=5)
  for S in beide:B.roehre(S([(330,cy-158),(270,cy-166),(190,cy-146),(124,cy-84),(104,cy),(124,cy+84),(190,cy+146),(270,cy+166),(330,cy+158)]),[15,13,12,12,12,12,12,13,15])
  arme(B,352,28)
  for S in beide:
    B.roehre(S([(336,cy-172),(336,cy+172)]),17)
    B.roehre(S([(336,cy-72),(336,cy+72)]),25,stumpf=True)
    B.roehre(S([(350,cy),(372,cy),(400,cy),(445,cy)]),[42,34,29,26.6],stumpf=True,sch=0)
    for y in(-72,72):B.strich(S([(311,cy+y),(361,cy+y)]),3,glatt=False)
  return B.bild(f,b)
def knebeltrense(f,b=1400):
  B=Blatt(1350,680,ab=5)
  for S in beide:B.roehre(S(kreis(216,cy,88)),12,zu=True)
  arme(B,330,28)
  for S in beide:
    B.roehre(S([(322,cy-262),(314,cy-170),(312,cy),(314,cy+170),(322,cy+262)]),[10,13,19,13,10])
    for q in(-1,1):B.roehre(S([(323,cy+q*272),(323,cy+q*273)]),16,glatt=False)
    B.roehre(S([(311,cy),(312,cy)]),36,glatt=False)
    B.roehre(S([(332,cy),(356,cy),(390,cy),(440,cy)]),[35,31,28.5,26.6],stumpf=True,sch=0)
  return B.bild(f,b)
def ungebrochen(f,b=1400):
  B=Blatt(1350,680,ab=5)
  for S in beide:B.roehre(S(kreis(150,cy,104)),11.5,zu=True)
  x=np.linspace(244,1106,30);y=cy-34*np.cos((x-c)/431*np.pi/2)**1.5
  B.roehre(np.c_[x,y],34+6*np.abs((x-c)/431)**3,hell=-.24)
  for S in beide:
    B.strich(S([(298,cy-44),(306,cy-10),(302,cy+26)]),1.8)
    B.roehre(S(kreis(150,cy,104,-.14,.14,12,zu=False)),11.5,sch=.6);B.roehre(S([(268,cy-4),(288,cy-6)]),[36,36],stumpf=True,sch=0,hell=-.24)
  return B.bild(f,b)
def kandare(f,b=1400):
  B=Blatt(1390,930,ab=5);c=695
  for S in(lambda P:P,lambda P:sp(P,c)):   # Unterlegtrense dahinter
    B.roehre(S(kreis(116,252,66)),8.5,zu=True)
  B.roehre([(1208,252),(1130,252),(900,252),(712,252)],[21,20,17,13]);B.roehre(kreis(c+12,252,22),7.5,zu=True)
  B.roehre([(182,252),(260,252),(490,252),(692,252)],[21,20,17,13]);B.roehre(kreis(c+12,252,22,np.pi*1.06,np.pi*1.64,12,zu=False),7.5)
  x=np.linspace(262,1128,600);y=612-(np.abs((x-c)/433)**2.3)*430;l=np.r_[0,np.cumsum(np.hypot(np.diff(x),np.diff(y)))]
  N=41;K=[(np.interp(t,l,x),np.interp(t,l,y)) for t in np.linspace(0,l[-1],N)]
  for g in(0,1):                           # Kinnkette: flache & hochkant stehende Glieder
    for i in range(g,N-1,2):
      a,e=np.array(K[i]),np.array(K[i+1]);m=(a+e)/2;u=(e-a)/np.linalg.norm(e-a);n=np.array([-u[1],u[0]]);h=np.linalg.norm(e-a)*.78
      if g==0:B.roehre([m+u*h*np.cos(t)+n*15*np.sin(t) for t in np.linspace(0,2*np.pi,16,endpoint=False)],5,ow=2,zu=True,sch=.6)
      else:B.roehre([m-u*h*.8,m+u*h*.8],7,ow=2,glatt=False,sch=.6)
  for S in(lambda P:P,lambda P:sp(P,c)):
    B.roehre(S(kreis(178,790,74)),14,zu=True)
    B.roehre(S([(246,320),(246,280),(246,240),(246,190)]),[34,29,24,23])
    B.roehre(S(kreis(246,112,27,ry=76)),15,zu=True)
    B.roehre(S([(250,176),(272,196),(280,226),(268,250),(252,240)]),7)      # Kinnkettenhaken
    B.roehre(S([(244,390),(244,430),(244,480),(244,797)]),[33,27,24,24])
    B.roehre(S([(243,350),(244,351)]),52,glatt=False)
  x=np.linspace(262,1128,40);g=np.exp(-((x-c)/120)**2);B.roehre(np.c_[x,354-48*g],70-20*g,stumpf=True)
  for S in(lambda P:P,lambda P:sp(P,c)):
    B.strich(S([(262,287),(269,354),(262,421)]),3.4);B.strich(S([(270,287),(277,354),(270,421)]),1.4);B.strich(S([(228,520),(228,760)]),1.2)
    B.roehre(S(kreis(178,790,74,.02,.5,12,zu=False)),14,sch=.5) if False else None
  return B.bild(f,b)

def bez(d):
  import re
  t=re.findall(r'[MCL]|-?[\d.]+',d);P=[];i=0;z=None
  while i<len(t):
    if t[i] in'MCL':z=t[i];i+=1
    n=[float(v) for v in t[i:i+(6 if z=='C' else 2)]];i+=len(n)
    if z=='C':
      a=np.array(P[-1]);b,q,e=np.array(n).reshape(3,2)
      P+=[tuple((1-u)**3*a+3*(1-u)**2*u*b+3*(1-u)*u*u*q+u**3*e) for u in np.linspace(0,1,9)[1:]]
    else:P.append(tuple(n))
  return P
def trense(f,b=1290):
  """Trense in den Koordinaten der Tafel (Goubaux 1892), dreifach vergrößert"""
  q=3.;B=Blatt(1290,1098,k=2,ab=5);T=lambda P:[((x-1290)*q,(y-170)*q) for x,y in P];D=lambda d:T(bez(d))
  R=lambda d,b,**w:B.riemen(D(d),b*q,boden=.5,**w)
  R('M1604 452C1545 472 1440 474 1286 462',8,ton=.40)
  R('M1458 236C1450 285 1452 335 1446 385C1445 402 1448 412 1452 420',6,ton=.42)
  R('M1458 236C1476 262 1500 312 1552 398L1560 412',5,ton=.42)
  R('M1622 368C1608 378 1580 400 1562 412C1553 424 1546 438 1541 452',11,ton=.46)
  R('M1460 238C1478 262 1494 306 1532 352L1600 441',9,ton=.42)
  R('M1464 252C1490 262 1525 260 1556 252',9.5,ton=.46)
  R('M1450 231C1455 236 1460 242 1466 250',15,ton=.46,naht=False)
  X=lambda x,y,w,a,b=1.8:B.schnalle((x-1290)*q,(y-170)*q,w*q,a,b)
  X(1506,322,9,50);X(1448.5,360,6,95,1.4);X(1544,384,5,58,1.3);X(1553,425,9,122,1.6)
  B.roehre(T([(1604,452),(1612,453),(1628,457)]),[4*q,4.4*q,3*q])
  B.roehre(T(kreis(1606,452,17)),2.6*q,zu=True,boden=.5)
  B.riemen(T([(1597,437),(1601,441.5)]),10*q,naht=False);B.riemen(T([(1588,456.5),(1593,455)]),9.5*q,naht=False)
  for x,y,a in((1577,411,52),(1562,464,170)):
    u=np.radians(a);n=np.array([-np.sin(u),np.cos(u)])*5.6;B.roehre(T([(x-n[0],y-n[1]),(x+n[0],y+n[1])]),1.5*q,flach=.3,glatt=False,ow=1.2)
  return B.bild(f,b)

def sattel(f,b=1290,voll=False,rechts=False,bug=0):   # bug = Bügel um so viel kürzer
  ox,oy,w,h=(290,0,820,960) if voll else (300,-20,740,930)
  T=(lambda P:[(w-(x-ox),y-oy) for x,y in P]) if rechts else (lambda P:[(x-ox,y-oy) for x,y in P])
  B=Blatt(w,h,k=3,ab=4.3);k=B.k;X=(w-B.X/k if rechts else B.X/k)+ox;Y=B.Y/k+oy;ga=lambda x,y,a,b,w=0:np.exp(-(((X-x)*np.cos(w)+(Y-y)*np.sin(w))/a)**2-((-(X-x)*np.sin(w)+(Y-y)*np.cos(w))/b)**2)
  if voll:
    m=B.maske(T([(425,66),(352,230),(312,450),(326,690),(400,752),(700,760),(960,748),(1034,690),(1046,450),(1040,106),(900,150),(700,160),(540,120)]))
    e=np.minimum(np.abs(((X-Y)/74+.5)%1-.5),np.abs(((X+Y)/74+.5)%1-.5))*74/1.414
    B.flaeche(m,.13*np.exp(-(e/4)**2),(Y+.5*X)*k,rund=14,ow=2.4,boden=.55)
    n=gf(m.astype(float),1);inn=edt(m)>16*k
    for q in range(-900,1700,74):
      B.strich(T([(q,0),(q+960,960)]),1.0,glatt=False,nur=inn*.6);B.strich(T([(q+960,0),(q,960)]),1.0,glatt=False,nur=inn*.6)
    d=edt(m);e=np.clip(1.3*k-np.abs(d-12*k)+.5,0,1);B.ink=np.maximum(B.ink,e)
    m=B.maske(T([(424,600),(500,600),(470,948),(398,942)]),True)
    B.flaeche(m,.40,(X+.09*Y)*k,rund=12,ow=2.4,boden=.8)
    for z in(12,64):B.strich(T([(424+z,604),(398+z,944)]),2,weiss=True,glatt=False);B.strich(T([(424+z,604),(398+z,944)]),1.4,punkt=(6,3.6),glatt=False)
  else:
   for x,z in((487,455),(532,511)):   # Gurtstrupfen
    P=lambda q:x+(z-x)*(q-600)/280
    m=B.maske(T([(P(600)-14,600),(P(600)+14,600),(P(862)+13,862),(P(878)+5,878),(P(878)-5,878),(P(862)-13,862)]),True)
    B.flaeche(m,.60,(Y+.1*X)*k,rund=8,ow=2.4)
    for q in(690,725,760,795,830):B.strich(T([(P(q)-.6,q),(P(q)+.6,q)]),7,weiss=True,glatt=False)
  m=B.maske(T([(772,206),(786,176),(870,146),(935,104),(968,86),(986,100),(984,130),(962,158),(905,184),(840,200)]))   # Kissen
  B.flaeche(m,.55-.45*ga(925,140,60,10,-.55),(Y+.62*X-.0004*(X-880)**2)*k,kreuz=(Y-.9*X)*k,rund=30)
  fl=[(436,118),(408,180),(374,244),(353,320),(345,400),(355,480),(386,547),(438,603),(500,633),(568,640),(638,621),(692,572),(714,500),(724,420),(735,320),(757,240),(800,150),(700,120),(560,100)]
  m=B.maske(T(fl))
  ton=.60-.42*ga(505,300,34,120,.32)-.34*ga(690,262,14,70,.75)+.16*ga(600,560,130,70)-.12*ga(600,360,60,90)
  B.flaeche(m,ton,(Y+.10*X+.0011*(X-560)**2)*k,kreuz=(Y-.75*X)*k,rund=16,ow=3.2)
  fm=m
  p=[(436,178),(486,190),(508,222),(496,272),(468,330),(438,410),(408,490),(394,534),(372,484),(360,400),(366,325),(386,250),(412,196)]
  m=B.maske(T(p))
  B.flaeche(m&fm,.50-.46*ga(462,240,30,34,.3)-.30*ga(412,350,16,90,.25),(Y-.35*X+.002*(X-430)**2)*k,kreuz=(Y+.9*X)*k,rund=30,ow=2.6)
  for q in([(376,262),(430,282),(492,262)],[(364,322),(410,332),(464,322)],[(361,378),(400,386),(444,380)],[(366,430),(396,438),(424,436)]):B.strich(T(q),1.8)
  i=np.array(fl[1:16],float);cc=np.array([560,380.]);v=cc-i;v/=np.linalg.norm(v,axis=1)[:,None]
  B.strich(T(i+v*11),1.7,weiss=True);B.strich(T(i+v*11),1.7,punkt=(7,4.4))
  st=[(430,116),(431,82),(452,46),(500,21),(550,15),(592,32),(642,72),(702,101),(770,112),(832,103),(890,75),(940,35),(974,14),(992,9),(997,24),(982,64),(944,100),(882,136),(800,161),(730,156),(655,146),(590,155),(530,157),(472,142)]
  m=B.maske(T(st));obn=np.interp(X,[430,500,550,592,642,702,770,832,890,940,992],[90,21,15,32,72,101,112,103,75,35,9]);obn=gf(obn,(0,14*k))
  ton=.58-.50*ga(520,60,60,16,-.1)-.45*ga(760,124,130,7,.0)-.55*ga(905,82,75,9,-.62)+.12*ga(600,130,120,20)
  B.flaeche(m,ton,(Y-.55*(obn-60))*k,kreuz=(Y+.8*X)*k,rund=18,ow=3.4)
  B.strich(T([(508,20),(560,48),(624,92),(700,124),(782,136),(860,120),(925,82),(985,40)]),4.2,nur=m)      # Naht Sitz / kleines Blatt
  B.strich(T([(508,26),(556,56),(620,99),(698,131),(782,143),(862,127),(928,89),(984,50)]),1.5,punkt=(6,3.8),nur=m)
  B.strich(T([(800,160),(880,139),(945,101),(979,72)]),4)
  if voll:                                  # D-Ring vorn
    B.roehre(T([(452,150),(440,166),(450,182),(466,178),(466,158)]),4,ow=1.6)
  B.strich(T([(476,150),(532,166),(592,164),(655,155),(728,165),(790,170)]),1.5,punkt=(6,3.6),nur=fm)
  B.strich(T([(800,190),(872,166),(938,126),(974,104)]),1.4,punkt=(6,3.6))
  for x,y in((467,69),(448,138)):
    B.strich(T([(x-.5,y),(x+.5,y)]),17,glatt=False);B.strich(T([(x-.5,y),(x+.5,y)]),12,weiss=True,glatt=False)
  if voll:   # Steigbügelriemen & Bügel
    T0=T;T=lambda P:T0([(x,y-bug if y>=765 else y) for x,y in P])
    B.riemen(T([(575,146),(576,480),(577,806)]),31,ton=.40,sch=1.6)
    for q in range(560,760-bug,33):B.strich(T([(576.4,q),(576.6,q+.5)]),7,glatt=False);B.strich(T([(576,q-1),(576.2,q-1)]),3,weiss=True,glatt=False)
    B.roehre(T([(577,806),(560,822),(528,856),(510,900),(506,930)]),[13,12,9,9,10]);B.roehre(T([(577,806),(594,822),(626,856),(644,900),(648,930)]),[13,12,9,9,10])
    B.roehre(T([(504,932),(577,936),(650,932)]),13)
    m=B.maske(T([(522,916),(632,916),(638,930),(516,930)]),True);B.flaeche(m,.55,(X)*k,rund=5,ow=2)
    for q in range(528,632,9):B.strich(T([(q,918),(q,929)]),2,weiss=True,glatt=False)
    m=B.maske(T([(557,768),(595,768),(595,796),(557,796)]),True);B.flaeche(m,.46,(Y)*k,rund=6,ow=3)
  return B.bild(f,b)
if __name__=='__main__':
  import sys,os
  o=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'img','stich_')
  A=dict(wassertrense=wassertrense,olivenkopf=olivenkopf,dtrense=dtrense,knebeltrense=knebeltrense,ungebrochen=ungebrochen,kandare=kandare,trense=trense,sattel=lambda f:sattel(f,1200,True,True))
  for n in(sys.argv[1:] or A):A[n](o+n+'.webp')
