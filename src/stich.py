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
  def leg(s,m,ink):  # deckend auflegen
    s.ink=np.where(m,ink,s.ink);s.da=np.where(m,1,s.da)
  def linien(s,ph,ton):  # ph in Pixeln quer zur Linie, ton 0..1 -> Strichbreite
    t=np.abs((ph/s.ab)%1-.5)*2;return np.clip((ton-(t))*s.ab/2/1.2+.5,0,1)*(ton>.06)
  def roehre(s,P,r,ow=2.6,hell=.0,zu=False,glatt=True,stumpf=False):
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
    m=d<rr
    if stumpf:m&=~(((i==0)|(i==len(C)-1))&(np.abs((D*T[i]).sum(1))>1.5))
    ink=s.linien(q+.5*s.ab,ton);ow*=s.k;ink=np.maximum(ink,np.clip((d-(rr-ow))+.5,0,1))
    M=np.zeros(s.ink.shape,bool);I=np.zeros(s.ink.shape);M[y0:y1,x0:x1]=m.reshape(X.shape);I[y0:y1,x0:x1]=ink.reshape(X.shape);s.leg(M,I)
  def maske(s,P,eckig=False):
    P=np.array(P,float)*s.k;tck,_=splprep(np.vstack([P,P[:1]]).T,s=0,per=True);c=P if eckig else np.array(splev(np.linspace(0,1,1500),tck)).T
    im=Image.new('1',(s.W,s.H));ImageDraw.Draw(im).polygon([tuple(a) for a in c],fill=1);return np.asarray(im).copy()
  def flaeche(s,m,ton,ph,kreuz=None,ow=3,rund=26):
    d=edt(m);R=rund*s.k;h=np.sqrt(np.clip(1-(1-np.clip(d/R,0,1))**2,0,1))*R;h=gf(h,2*s.k);gy,gx=np.gradient(h);n=np.sqrt(gx**2+gy**2+1)
    lam=(-gx*L[0]-gy*L[1]+L[2])/n;t=np.clip(ton+(L[2]-lam)*.75,0,.95)
    ink=s.linien(ph,t)
    if kreuz is not None:ink=np.maximum(ink,s.linien(kreuz,np.clip((t-.62)*1.5,0,.6)))
    ink=np.maximum(ink,np.clip(ow*s.k-d+.5,0,1)*(d>0));s.leg(m,ink);return d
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
  def bild(s,f,breite):
    a=np.zeros((s.H,s.W,4),'uint8');v=255-s.ink*(255-26);a[...,:3]=v[...,None];a[...,3]=s.da*255
    im=Image.fromarray(a).convert('RGBa').resize((breite,round(breite*s.H/s.W)),3).convert('RGBA');im.save(f,quality=88,method=6);return im
def sp(P,c):return [(2*c-x,y) for x,y in P]

def olivenkopf(f,b=1290):
  B=Blatt(1350,680,ab=7);cy=340;c=675
  for S in(lambda P:P,lambda P:sp(P,c)):
    B.roehre(S([(358,cy-112),(318,cy-148),(262,cy-168),(196,cy-150),(130,cy-90),(100,cy),(130,cy+90),(196,cy+150),(262,cy+168),(318,cy+148),(358,cy+112)]),[30,28,21,15,13,13,13,15,21,28,30])
  def arm(S,e):
    B.roehre(S([(372,cy),(420,cy),(470,cy),(560,cy),(e,cy)]),[30,28,25,22,19])
  arm(lambda P:sp(P,c),620)
  B.roehre([(c+18+30*np.cos(t),cy+30*np.sin(t)) for t in np.linspace(0,2*np.pi,24,endpoint=False)],11,zu=True)
  arm(lambda P:P,676)
  B.roehre([(c+18+30*np.cos(t),cy+30*np.sin(t)) for t in np.linspace(np.pi*1.08,np.pi*1.62,14)],11)
  for S in(lambda P:P,lambda P:sp(P,c)):
    B.roehre(S([(352,cy-104),(352,cy+104)]),34,stumpf=True)
    B.roehre(S([(364,cy),(385,cy),(410,cy),(445,cy)]),[46,35,29,26.4],stumpf=True)
    for y in(-104,104):B.strich(S([(319,cy+y),(385,cy+y)]),4,glatt=False)
  return B.bild(f,b)

def kandare(f,b=1290):
  B=Blatt(1390,900,ab=7);c=695
  for S in(lambda P:P,lambda P:sp(P,c)):
    a=np.radians(-28);E=[(142+80*np.cos(t)*np.cos(a)-22*np.sin(t)*np.sin(a),222+80*np.cos(t)*np.sin(a)+22*np.sin(t)*np.cos(a)) for t in np.linspace(0,2*np.pi,30,endpoint=False)]
    B.roehre(S(E),9,zu=True)
    B.roehre(S([(178+74*np.cos(t),775+74*np.sin(t)) for t in np.linspace(0,2*np.pi,30,endpoint=False)]),14,zu=True)
    B.roehre(S([(246,320),(246,280),(246,240),(246,190)]),[34,29,24,23])
    B.roehre(S([(246+27*np.cos(t),112+76*np.sin(t)) for t in np.linspace(0,2*np.pi,30,endpoint=False)]),15,zu=True)
    B.roehre(S([(244,390),(244,430),(244,480),(244,782)]),[33,27,24,24])
    B.roehre(S([(243,350),(244,351)]),52,glatt=False)
  x=np.linspace(262,1128,40);g=np.exp(-((x-c)/120)**2);B.roehre(np.c_[x,354-48*g],70-20*g,stumpf=True)
  for S in(lambda P:P,lambda P:sp(P,c)):B.strich(S([(262,287),(269,354),(262,421)]),4)
  return B.bild(f,b)

def sattel(f,b=1290,voll=False,rechts=False):
  ox,oy,w,h=(290,0,820,960) if voll else (300,-20,740,930)
  T=(lambda P:[(w-(x-ox),y-oy) for x,y in P]) if rechts else (lambda P:[(x-ox,y-oy) for x,y in P])
  B=Blatt(w,h,k=3,ab=5.6);k=B.k;X=(w-B.X/k if rechts else B.X/k)+ox;Y=B.Y/k+oy;ga=lambda x,y,a,b,w=0:np.exp(-(((X-x)*np.cos(w)+(Y-y)*np.sin(w))/a)**2-((-(X-x)*np.sin(w)+(Y-y)*np.cos(w))/b)**2)
  if voll:
    m=B.maske(T([(425,66),(352,230),(312,450),(326,690),(400,752),(700,760),(960,748),(1034,690),(1046,450),(1040,106),(900,150),(700,160),(540,120)]))
    B.flaeche(m,.02,(Y+.0004*(X-680)**2)*k,rund=14,ow=2.6)
    n=gf(m.astype(float),1);inn=edt(m)>16*k
    for q in range(-900,1700,74):
      B.strich(T([(q,0),(q+960,960)]),1.3,glatt=False,nur=inn*.5);B.strich(T([(q+960,0),(q,960)]),1.3,glatt=False,nur=inn*.5)
    d=edt(m);e=np.clip(1.3*k-np.abs(d-12*k)+.5,0,1);B.ink=np.maximum(B.ink,e)
    m=B.maske(T([(424,600),(500,600),(470,948),(398,942)]),True)
    B.flaeche(m,.50,(X+.09*Y)*k,rund=12,ow=3)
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
  for x,y in((467,69),(448,138)):
    B.strich(T([(x-.5,y),(x+.5,y)]),17,glatt=False);B.strich(T([(x-.5,y),(x+.5,y)]),12,weiss=True,glatt=False)
  if voll:   # Steigbügelriemen & Bügel
    m=B.maske(T([(560,146),(590,146),(592,806),(562,806)]),True);B.flaeche(m,.46,(X+.0*Y)*k,rund=8,ow=3)
    B.roehre(T([(577,806),(560,822),(528,856),(510,900),(506,930)]),[13,12,9,9,10]);B.roehre(T([(577,806),(594,822),(626,856),(644,900),(648,930)]),[13,12,9,9,10])
    B.roehre(T([(504,932),(577,936),(650,932)]),13)
    m=B.maske(T([(557,768),(595,768),(595,796),(557,796)]),True);B.flaeche(m,.46,(Y)*k,rund=6,ow=3)
  return B.bild(f,b)
if __name__=='__main__':
  o='/home/claude/w/'
  A=[olivenkopf(o+'st_oliven.webp'),kandare(o+'st_kandare.webp'),sattel(o+'st_sattel.webp',1100),sattel(o+'st_sattel_voll.webp',1100,True,True)]
  im=Image.new('RGB',(3560,1560),'white');y=20
  for a in A[:2]:im.paste(a,(20,y),a);y+=a.height+20
  im.paste(A[2],(1330,60),A[2]);im.paste(A[3],(2440,60),A[3]);im.save(o+'st.png')
