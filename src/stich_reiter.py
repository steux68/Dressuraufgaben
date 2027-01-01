"""Reiter im Stichstil auf dem Dittrich-Pferd nach Foto (Fassung 2, 01.01.2027). Aufruf: python3 src/stich_reiter.py 2 /tmp/reiter (Ordner muss es geben); sitz_reiter.webp & sitz_bein.webp danach nach img/.
Koordinaten = Pixel von img/pferd_seite_haut.jpg, gespiegelt; Blatt beginnt bei (215,-190), 1210 x 1030.
Vorlage: Julie de Deken 2 WDM Vidauban 2014 GPF (13060170784) (2).jpg, WDM - World Dressage Masters, CC BY 2.0, Wikimedia Commons.
img/quellen/reiter_wdm_ausschnitt.jpg = Ausschnitt des Originals (2618 x 2000) ab Pixel (1067,202), 605 x 1089, vergroessert auf 1200 x 2160."""
import sys,os,inspect,numpy as np
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
sys.path.insert(0,R+'src')
AUS=(sys.argv[2] if len(sys.argv)>2 else R+'img').rstrip('/')+'/'
import stich as S
from PIL import Image,ImageOps
from scipy.ndimage import gaussian_filter as gf,distance_transform_edt as edt
from scipy.interpolate import splprep,splev
from scipy.spatial import cKDTree
OX,OY,W,H=215,-190,1210,1030
K=float(sys.argv[1]) if len(sys.argv)>1 else 2
AB=3.3
L=S.L
T=lambda P:[(x-OX,y-OY) for x,y in P]
class B2(S.Blatt):
  def poisson(s,m,it=None):      # aufgeblasene Form: gleichmäßig runde Oberfläche
    ys,xs=np.where(m);y0,y1,x0,x1=max(ys.min()-2,0),ys.max()+3,max(xs.min()-2,0),xs.max()+3
    M=m[y0:y1,x0:x1];f=max(1,int(round(s.k*1.0)));  # grob rechnen
    g=np.array(Image.fromarray((M*255).astype('uint8')).resize((M.shape[1]//f+1,M.shape[0]//f+1),2))/255.
    mm=g>.5;u=np.zeros(mm.shape);h2=1.
    for lev in(8,4,2,1):
      a=np.array(Image.fromarray(mm.astype('uint8')*255).resize((mm.shape[1]//lev+1,mm.shape[0]//lev+1),0))>0
      u=np.array(Image.fromarray(u.astype('f')).resize(a.shape[::-1],1))*a
      for _ in range(400 if lev>1 else 150):
        v=np.zeros_like(u);v[1:-1,1:-1]=(u[:-2,1:-1]+u[2:,1:-1]+u[1:-1,:-2]+u[1:-1,2:]+lev*lev)/4;u=v*a
    z=np.sqrt(np.maximum(u,0)*2)*1.25
    z=np.array(Image.fromarray(z.astype('f')).resize(M.shape[::-1],1))*M
    Z=np.zeros(m.shape);Z[y0:y1,x0:x1]=z;return Z      # in Zeicheneinheiten (1 = 1 Einheit)
  def strich(s,P,w,weiss=False,punkt=None,glatt=True,nur=None):
    Q=np.array(P,float)*s.k;g=int(40*s.k);x0=max(int(Q[:,0].min())-g,0);x1=min(int(Q[:,0].max())+g,s.W);y0=max(int(Q[:,1].min())-g,0);y1=min(int(Q[:,1].max())+g,s.H)
    w0=(slice(y0,y1),slice(x0,x1));v=(s.X,s.Y,s.ink,s.da);s.X,s.Y,s.ink,s.da=[a[w0] for a in v]
    n=nur[w0] if nur is not None else None
    S.Blatt.strich(s,P,w,weiss,punkt,glatt,n);i,d=s.ink,s.da;s.X,s.Y,s.ink,s.da=v;s.ink=s.ink.copy();s.da=s.da.copy();s.ink[w0]=i;s.da[w0]=d
  def falte(s,P,b,h):             # weiche Falte als Höhenrücken (h>0) oder Rinne (h<0), läuft an den Enden aus
    P=np.array(T(P),float);tck,_=splprep(P.T,s=0,k=min(3,len(P)-1));t=np.linspace(0,1,300);C=np.array(splev(t,tck)).T
    d,i=cKDTree(C).query(np.c_[s.X.ravel(),s.Y.ravel()]/s.k,distance_upper_bound=b*4)
    i=np.minimum(i,299);a=np.sin(np.pi*t)**.6;o=np.where(np.isfinite(d),h*np.exp(-(np.where(np.isfinite(d),d,99)/b)**2)*a[i],0);return o.reshape(s.X.shape)
def rund(s,P):return s.maske(T(P))

def sattel_bild():               # vorhandener Sattel, ohne Bügel, Strichweite passend zum Reiter
  q=inspect.getsource(S.sattel).split("  if voll:   # Steigb")[0]+'  return B.bild(f,b)\n'
  q=q.replace('ab=4.3','ab=7.2');d=dict(S.__dict__);exec(q,d);d['sattel'](AUS+'sat.webp',1640,True,True)
  return Image.open(AUS+'sat.webp').convert('RGBA')

def zaum():
  B=B2(W,H,k=K,ab=AB)
  ri=lambda P,b,**w:B.riemen(T(P),b,ton=.5 if b>5 else .36,naht=b>6.8,**w)
  ri([(1190,92),(1183,140),(1182,200),(1190,250),(1200,271)],4.2)
  ri([(1352,211),(1326,229),(1296,251),(1274,275),(1265,300)],8.5)
  ri([(1188,84),(1203,112),(1222,160),(1250,214),(1302,290)],6.6)
  ri([(1200,103),(1226,110),(1250,109),(1276,107)],7)
  ri([(1184,80),(1190,87),(1196,98)],11)
  B.schnalle(1231-OX,178-OY,7,62,.75);B.schnalle(1183-OX,214-OY,5,90,.6);B.schnalle(1279-OX,268-OY,8.5,128,.75)
  B.roehre(T(S.kreis(1312,304,13.5)),2.3,zu=True,ow=.9)
  return B
def blatt_img(B):
  a=np.zeros((B.H,B.W,4),'uint8');a[...,:3]=(255-B.ink*(255-26))[...,None];a[...,3]=B.da*255;return Image.fromarray(a)
def pferd():
  i=ImageOps.mirror(Image.open(R+'img/pferd_seite_haut.jpg')).convert('L');c=Image.new('L',(W,H),255);c.paste(i,(-OX,-OY))
  c=c.resize((int(W*K),int(H*K)),3);a=np.asarray(c).astype(float)/255
  B=B2(W,H,k=K,ab=AB);m=S.gf((a<.955).astype(float),1.5*K)>.5
  from scipy.ndimage import binary_fill_holes,label
  m=binary_fill_holes(m);l,n=label(m);m=l==np.argmax(np.bincount(l.ravel())[1:])+1
  g0=int(150*K);z=gf(B.poisson(np.pad(m,g0,mode='edge'))[g0:-g0,g0:-g0],4*K);f=gf(a,7*K);X=B.X/K+OX;Y=B.Y/K+OY
  q=gf(a,1.1*K);t=1-q;t=np.clip((t-.20)/.62,0,1);t=np.clip(.10+.80*t+1.1*(gf(a,9*K)-q),.0,.95)
  p=(.80*Y-.45*X+.28*z+16*f)*K
  ink=B.linien(p,t);ink=np.maximum(ink,B.linien((.75*Y+.75*X-.2*z)*K,np.clip((t-.66)*1.4,0,.5)))
  d=edt(m);ink=np.maximum(ink,np.clip(1.3*K-d+.5,0,1)*(d>0))
  au=np.exp(-(((X-1246)/24)**2+((Y-160)/17)**2)**2)+.7*np.exp(-(((X-1368)/20)**2+((Y-286)/22)**2)**2);au=np.clip(au,0,1)
  g=(.70*ink+.30*(1-a)*.9)*m;g=g*(1-au)+np.clip((1-a)*1.25-.08,0,1)*au*m;v=255-g*(255-60)*.72
  return Image.fromarray(v.astype('uint8')).convert('RGBA')
import cv2
M=cv2.imread(R+'img/quellen/reiter_wdm_ausschnitt.jpg');G=cv2.cvtColor(M,cv2.COLOR_BGR2GRAY).astype('f')/255
D=np.pi/180;ss=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def rot(p,c,th):
  x=p[...,0]-c[0];y=p[...,1]-c[1];co,si=np.cos(th),np.sin(th);return np.stack([c[0]+x*co-y*si,c[1]+x*si+y*co],-1)
TT,TH,TF,TA,TE=3.5,-9,-7,12,-31       # Grad: Rumpf vor, Kopf auf, Fuß (Absatz tief), Oberarm zurück, Unterarm hoch
def rumpf(p):
  p=rot(p,(385,415),TH*D*ss(-p[...,1],-445,-375))
  p=rot(p,(430,1010),TT*D*ss(-p[...,1],-1090,-900))
  return rot(p,(505,1750),TF*D*ss(p[...,1],1690,1790))
E0=(485,795);S0=(335,500)
def arm(p):
  u=(p[...,0]-E0[0])*.83+(p[...,1]-E0[1])*.55
  p=rot(p,E0,TE*D*ss(u,-60,60))
  p=rot(p,S0,TA*D*ss(p[...,1],430,640))
  return rot(p,(430,1010),TT*D*ss(-p[...,1],-1090,-900))
Q=.4757;PX,PY=440,1155;UX,UY=614,352
zu=lambda p:np.stack([UX+(p[...,0]-PX)*Q,UY+(p[...,1]-PY)*Q],-1)
U=lambda P,f=rumpf:[tuple(a) for a in zu(f(np.array(P,float)))]
def karte(f,X,Y):                       # Umkehrung: Blatt -> Foto
  o=np.stack([(X-UX)/Q+PX,(Y-UY)/Q+PY],-1);q=o.copy()
  for _ in range(60):q=q+.6*(o-f(q))
  return q
def lumi(f,X,Y,gam=.5,weich=.8):
  st=4;q=karte(f,X[::st,::st],Y[::st,::st]).astype('f');q=cv2.resize(q,X.shape[::-1],interpolation=1)
  return cv2.remap(cv2.GaussianBlur(G**gam,(0,0),weich),q[...,0],q[...,1],1,borderMode=cv2.BORDER_REPLICATE)
class B3(B2):
  def stoff(s,m,ton,ph,foto=None,af=.25,relief=None,tiefe=.8,wickel=.2,ow=1.5,licht=.5,kreuz=None,sch=1.,ab=AB,rand=None,norm=None,lokal=0,gew=None):
    z=gf(s.poisson(m)*tiefe,1.5*s.k)
    if relief is not None:z=z+relief
    gy,gx=np.gradient(z*s.k);n=np.sqrt(gx**2+gy**2+1);lam=(-gx*L[0]-gy*L[1]+L[2])/n
    t=ton+(L[2]-lam)*licht
    if foto is not None:
      v=foto[m];a,b,c=np.percentile(v,[8,50,92]) if norm is None else norm
      h=np.clip((b-foto)/(c-a+1e-6),-1.3,1.3)
      if lokal:h=h+lokal*(gf(foto,6*s.k)-gf(foto,.5*s.k))/(c-a+1e-6)
      t=t+af*h*(1 if gew is None else gew)
    t=np.clip(t,0,.95);s.ab=ab*s.k;ink=s.linien((ph+wickel*z)*s.k,t)
    if kreuz is not None:ink=np.maximum(ink,s.linien((kreuz-wickel*z)*s.k,np.clip((t-.6)*1.5,0,.55)))
    s.ab=AB*s.k;d=edt(m);w=ow*s.k*np.clip(1.15-lam*.9,.45,1.5)
    if rand is not None:w=w*rand
    s.leg(m,np.maximum(ink,np.clip(w-d+.5,0,1)*(d>0)*(w>.3)),sch);s.t=t;return z
ST=[(520,1345),(535,1310),(552,1287),(576,1278),(600,1285),(614,1305),(622,1335),(640,1363),(628,1410),(612,1470),(603,1535),(592,1600),(581,1655),(574,1702),(577,1732),(592,1752),(608,1774),(628,1788),(660,1795),(695,1799),(724,1806),(741,1821),(738,1840),(708,1852),(660,1862),(600,1868),(565,1869),(552,1881),(500,1886),(445,1881),(438,1872),(445,1850),(440,1820),(441,1785),(454,1755),(459,1715),(458,1660),(464,1600),(470,1540),(481,1455),(500,1392)]
def stiefel(B,X,Y):
  m=rund(B,U(ST));f=lumi(rumpf,X,Y,.42,1.1);B.q=None
  q=karte(rumpf,X[::4,::4],Y[::4,::4]);q=cv2.resize(q.astype('f'),X.shape[::-1]);px,py=q[...,0],q[...,1]
  g=ss(py+.35*(px-500),1730,1815)
  ph=(py*.99+.10*px)*Q+g*.0016*(px-560)**2*Q
  B.stoff(m,.60,ph,f*(1-ss(py,1700,1760))+gf(f,2.2*B.k)*ss(py,1700,1760),af=.42,lokal=.4,gew=1-.45*ss(py,1700,1780),licht=.6,wickel=.25,ow=1.7,kreuz=.8*X+.6*Y,norm=tuple(np.percentile(f[m],[10,55,93])))
  s=lambda P,w,**k:B.strich(T(U(P)),w,nur=m,**k)
  s([(523,1352),(540,1317),(556,1297),(577,1288),(597,1295),(608,1313),(616,1340),(632,1366)],.9,weiss=True)
  s([(441,1863),(470,1868),(520,1866),(560,1854),(620,1852),(690,1841),(735,1832)],1.1,weiss=True)
  s([(458,1738),(490,1722),(530,1712),(576,1708)],.8,weiss=True,punkt=(4,2.4))
  return m
def reiter3():
  B=B3(W,H,k=K,ab=AB);X=B.X/B.k+OX;Y=B.Y/B.k+OY;F=B.falte
  fr=lumi(rumpf,X,Y);R=lambda P:T(U(P));A=lambda P:T(U(P,arm));ri=lambda P,b,**w:B.riemen(P,b,ton=.5 if b>5 else .4,naht=b>6.8,**w)
  # Hose
  m=rund(B,U([(238,1030),(246,1085),(275,1128),(330,1152),(368,1195),(430,1252),(490,1308),(522,1342),(560,1330),(610,1345),(648,1366),(658,1332),(652,1270),(630,1205),(600,1145),(566,1085),(545,1035),(535,960),(480,900),(300,900)]))
  ax=.62*X+.78*Y;fh=lumi(rumpf,X,Y,1.,1.5);gw=ss(ax,ax[m].min()+75,ax[m].min()+120)
  B.stoff(m,.13,ax,fh,af=.14,gew=gw,licht=.5,wickel=.45,tiefe=.75,ow=1.4,relief=F(U([(548,1040),(500,1045),(450,1030)]),5,-2.4)+F(U([(556,1066),(505,1078),(455,1070)]),5,-1.6)+F(U([(330,1140),(380,1120),(420,1085)]),6,-1.6)+F(U([(560,1290),(600,1265),(640,1262)]),5,-1.0))
  B.strich(R([(400,1040),(440,1120),(500,1210),(560,1285)]),.8,punkt=(4,2.6),nur=m*.6)
  # Bügelriemen & Stiefel & Bügel
  bx,by=U([(655,1836)])[0];x0,y0=U([(600,1440)])[0]
  ri(T([(x0,y0),((x0+bx-6)/2,(y0+by-60)/2),(bx-6,by-59)]),8);stiefel(B,X,Y)
  B.roehre(T([(bx-7,by-62),(bx-11,by-44),(bx-12,by-20),(bx-11,by+9)]),[3.6,3.3,3,3.2],ow=1);B.roehre(T([(bx-6,by-62),(bx+3,by-46),(bx+9,by-22),(bx+13,by+5)]),[3.6,3.3,3,3.2],ow=1);B.roehre(T([(bx-14,by+14),(bx+2,by+14),(bx+17,by+9)]),4.2,ow=1.1)
  # Gesicht & Hals
  P=[(395,244),(440,226),(500,222),(524,228),(524,246),(522.5,258),(525,267),(531,280),(537.5,294),(538,302),(532,309),(521,312.5),(519,318),(521.5,325),(520,331),(513.5,336),(518,341),(518.5,348),(513,354),(511.5,361),(514,371),(512,383),(502,392),(488,396),(474,399),(455,420),(420,420),(350,380),(340,345),(352,318),(370,296),(380,270)]
  m=rund(B,U(P));B.stoff(m,.13,.35*X+.9*Y,fr,af=.10,licht=.42,wickel=.1,tiefe=.7,ow=1.1,sch=.3,ab=2.3,norm=(.45,.66,.8),relief=F(U([(500,262),(512,268),(524,266)]),4,-2)+F(U([(470,330),(462,360),(455,380)]),8,1.2))
  s=lambda P,w,**k:B.strich(R(P),w,**k)
  s([(489,262),(497,256),(508,256),(516,262)],1.3);s([(494,268),(503,270.5),(512,268)],.7);s([(506,258),(508,263),(507,268)],2.4)
  s([(484,246),(497,239),(514,241)],1.5);s([(513.5,336),(506,336.5),(499,339)],1.0);s([(532,309),(526,306),(523,300)],.9)
  # Haar & Knoten
  m=rund(B,U([(300,280),(345,284),(355,262),(372,240),(400,226),(446,222),(447,238),(418,244),(396,249),(383,268),(375,292),(360,308),(345,330),(330,348),(305,340),(280,310)]));B.stoff(m,.55,.75*X-.65*Y+.003*(X-560)**2,fr,af=.15,licht=.5,wickel=.1,ow=1.1,sch=.3,ab=2.4)
  m=rund(B,U([(247,332),(252,314),(268,303),(292,303),(315,314),(327,334),(322,354),(304,371),(284,370),(262,354)]));B.stoff(m,.42,.9*X+.4*Y+.012*(Y+30)**2,fr,af=.25,licht=.7,wickel=.5,ow=1.2,sch=.5,ab=2.4)
  s([(262,318),(284,326),(312,350)],.9);s([(256,340),(278,345),(300,366)],.9)
  # Ohr
  m=rund(B,U([(398,256),(408,248),(421,250),(428,262),(427,280),(421,297),(413,304),(407,296),(401,278)]));B.stoff(m,.08,Y,None,licht=.4,ow=1.,sch=.2,ab=2.3)
  s([(403,264),(411,256),(420,260),(421,275),(415,288)],.9);s([(410,270),(414,276),(411,284)],.8)
  # Kinnriemen
  for P in([(318,298),(360,309),(400,319),(430,322)],[(448,236),(440,280),(430,325),(426,360),(446,392),(470,401)]):B.riemen(R(P),4,ton=.68,naht=False,sch=.3)
  B.schnalle(*R([(409,321)])[0],5,14,.55)
  # Plastron
  m=rund(B,U([(318,348),(345,341),(400,358),(452,381),(478,398),(493,410),(507,428),(511,452),(508,482),(498,513),(480,492),(458,466),(436,440),(390,410),(340,395)]));B.stoff(m,.07,.5*X+.8*Y,lumi(rumpf,X,Y,1.2,1),af=.16,licht=.35,wickel=.2,ow=1.1,sch=.3,ab=2.6)
  s([(470,420),(485,445),(492,480)],.8);s([(458,408),(470,432),(478,455)],.7)
  # Helm
  m=rund(B,U([(262,200),(265,168),(279,132),(304,102),(338,82),(378,68),(412,63),(448,68),(480,80),(508,100),(530,130),(546,168),(553,206),(548,219),(520,222),(480,225),(430,225),(392,228),(370,241),(357,258),(350,278),(343,289),(322,288),(296,284),(274,277),(266,252)]))
  B.stoff(m,.62,.95*Y+.10*X+.0035*(X-600)**2,fr,af=.30,licht=.75,wickel=.15,kreuz=X+.3*Y,ow=1.7,ab=2.9,norm=(.3,.42,.62))
  for w,k in((3.2,{}),(1.5,dict(weiss=True))):s([(378,74),(420,80),(465,105),(503,145),(527,190),(535,221)],w,nur=m,**k)
  s([(268,206),(300,196),(360,182),(430,174),(500,180),(530,188)],.9,weiss=True,nur=m)
  for a in((322,112),(336,104),(350,98)):s([a,(a[0]+15,a[1]-6)],2.4,glatt=False,nur=m)
  m=rund(B,U([(528,212),(552,208),(578,217),(602,229),(610,236),(600,238),(572,233),(545,227),(522,225)]));B.stoff(m,.6,Y-.45*X,None,licht=.8,ow=1.3,sch=.5)
  # Jacke: Rumpf
  m=rund(B,U([(304,404),(280,424),(262,465),(246,530),(236,585),(235,650),(244,720),(259,785),(263,825),(256,885),(243,955),(233,1025),(237,1062),(300,1075),(390,1058),(470,1014),(524,968),(543,940),(543,880),(545,800),(553,725),(561,680),(547,610),(524,545),(502,505),(475,470),(440,440),(400,425),(350,405)]))
  q=cv2.resize(karte(rumpf,X[::4,::4],Y[::4,::4]).astype('f'),X.shape[::-1]);px,py=q[...,0],q[...,1]
  frei=1-ss(px-(300+(py-600)*.75),-25,15)*(1-ss(py,850,880))          # wo im Foto der Arm liegt: nur Form
  frei=frei*(1-ss(px-(470-(py-870)*.5),-20,10)*ss(py,830,860));frei=np.maximum(frei,1-ss(py,560,620))
  rel=F(U([(250,800),(330,806),(420,804)]),4,-2.2)+F(U([(560,830),(500,845),(450,842)]),7,-2)+F(U([(566,900),(520,920),(470,915)]),7,-1.8)+F(U([(440,860),(400,930),(350,1000)]),9,-1.6)+F(U([(262,760),(300,772),(350,770)]),5,-1.8)+F(U([(262,700),(300,690),(345,668)]),5,-1.8)+F(U([(258,846),(310,856),(370,850)]),5,-1.5)
  pj=Y-.10*(X-600)+.0014*(X-600)**2
  B.stoff(m,.54,pj,np.clip(fr,.18,.45),af=.22,lokal=2.2,gew=frei,licht=.6,wickel=.2,tiefe=.8,relief=rel,kreuz=.8*Y+.75*X,ow=1.7,norm=(.27,.36,.45))
  J=m;sj=lambda P,w,**k:B.strich(R(P),w,nur=J,**k)
  sj([(259,808),(330,800),(430,806),(545,828)],1.2);sj([(259,811),(330,803.5),(430,809.5),(545,831)],.7,weiss=True)
  sj([(272,812),(276,900),(268,990),(270,1070)],1.1);sj([(275,812),(279,900),(271,990),(273,1070)],.7,weiss=True)
  # Kragen & Revers
  m=rund(B,U([(430,452),(452,470),(480,500),(508,540),(533,600),(552,668),(553,700),(536,694),(512,655),(484,592),(455,530),(432,480)]));B.stoff(m,.52,.8*X-.55*Y,np.clip(fr,.18,.42),af=.12,licht=.5,tiefe=.35,ow=1.2,sch=.6,norm=(.24,.33,.42))
  m=rund(B,U([(300,410),(307,380),(320,350),(345,358),(392,382),(425,412),(446,446),(452,474),(432,470),(405,450),(378,428),(345,411)]));B.stoff(m,.66,.5*X+.85*Y,None,licht=.6,tiefe=.4,ow=1.2,sch=.5)
  for P in((551,735),(547,800),(545,880)):
    x,y=U([P])[0];B.strich(T([(x-5,y),(x-4.6,y+.2)]),5,glatt=False);B.strich(T([(x-5.6,y-.8),(x-5.3,y-.7)]),2,weiss=True,glatt=False)
  # Zügel
  hx,hy=U([(852,960)],arm)[0];print('Hand',hx,hy)
  ri(T([(hx-4,hy),(hx+120,hy+(303-hy)*.235),(1060,hy+(303-hy)*(1060-hx)/(1312-hx)),(1200,hy+(303-hy)*(1200-hx)/(1312-hx)),(1300,303)]),7)
  ri(T([(hx-10,hy+6),(hx-6,hy+50),(hx-14,hy+88),(hx-28,hy+104)]),5,sch=.5)
  # Hand
  fa=lumi(arm,X,Y,1.2,1.)
  m=rund(B,U([(765,868),(798,862),(826,864),(845,873),(855,890),(857,912),(860,934),(858,954),(848,969),(832,978),(812,981),(788,978),(762,972),(738,962)],arm))
  B.stoff(m,.13,X+.25*Y,fa,af=.12,licht=.55,wickel=.25,ow=1.3,sch=.6,ab=2.4,relief=F(U([(858,912),(838,905),(818,906)],arm),2,-1.6)+F(U([(859,934),(838,927),(818,928)],arm),2,-1.6)+F(U([(854,956),(836,949),(818,949)],arm),2,-1.6)+F(U([(812,884),(806,920),(808,955)],arm),4,1.3))
  for P in([(857,911),(842,905),(824,905)],[(860,933),(842,927),(824,927)],[(855,955),(840,949),(824,948)]):B.strich(A(P),1.1)
  B.roehre(A([(800,876),(824,871),(842,876),(855,889)]),[4.6,5.6,5.2,3.8],ow=1.1,hell=.22,sch=.4)
  # Arm: kein Umriss an der Schulter, damit kein Gelenk wie bei einer Puppe entsteht
  m=rund(B,U([(330,425),(385,432),(425,470),(438,530),(462,590),(494,655),(527,712),(556,742),(605,778),(690,826),(742,851),(772,864),(769,885),(752,930),(735,967),(690,945),(620,906),(560,870),(520,858),(490,848),(450,800),(400,738),(345,665),(302,603),(284,555),(283,500),(298,450)],arm))&(J|(X>U([(470,800)],arm)[0][0]))
  q=cv2.resize(karte(arm,X[::4,::4],Y[::4,::4]).astype('f'),X.shape[::-1]);px,py=q[...,0],q[...,1]
  d=(px-E0[0])*.83+(py-E0[1])*.55;s1=(px-S0[0])*.48+(py-S0[1])*.88;s2=(px-E0[0])*.9+(py-E0[1])*.44
  e=ss(d,-70,70);lauf=((1-e)*s1+e*(s2+333))*Q
  sw=ss(py+.25*(px-340),520,640);off=np.median((pj-lauf)[m&(sw>0)&(sw<.5)]);ph=pj*(1-sw)+(lauf+off)*sw
  fj=lumi(arm,X,Y);w=ss(py+.3*(px-340),560,625)
  ra=sum(F(U(P,arm),b,h) for P,b,h in(([(545,738),(510,762),(462,788)],4,-3),([(556,750),(528,790),(494,822)],4,-2.6),([(540,722),(490,735),(432,745)],5,-2.2),([(500,668),(450,690),(395,695)],6,-1.6),([(585,770),(570,810),(548,850)],4.5,-1.8),([(655,808),(650,845),(640,890)],5,-1.5),([(438,545),(390,535),(330,548)],5,-1.5),([(455,606),(400,606),(330,610)],5,-1.6),([(470,800),(500,836),(560,862)],6,1.5)))
  B.stoff(m,.52,ph,np.clip(fj,.18,.46),af=.24,lokal=2.4,relief=ra,licht=.75,wickel=.15,tiefe=.75,kreuz=.7*X+.8*Y,ow=1.8,sch=0,rand=w,norm=(.27,.37,.45))
  for P,b in(([(303,602),(345,665),(400,738),(450,800),(488,845)],3.2),):B.strich(A([(x-2,y+3) for x,y in P]),b)
  for x,y in((634,903),(652,912),(669,920),(686,928)):
    x,y=U([(x,y)],arm)[0];B.strich(T([(x,y),(x+.3,y)]),4.2,glatt=False);B.strich(T([(x-.5,y-.5),(x-.3,y-.5)]),1.8,weiss=True,glatt=False)
  for n,P in(('Ohr',(412,275)),('Schulter',(335,490)),('Absatz',(450,1850)),('Kreuz',(252,800)),('Knie',(640,1330)),('Handgelenk',None),('Ellbogen',None)):
    print(n,U([P])[0] if P else U([(752,915) if n[0]=='H' else E0],arm)[0])
  return B
if __name__=='__main__':
  import os
  if not os.path.exists(AUS+f'grund{K:g}.png'):
    p=pferd();s=sattel_bild();z=.471*820/1640*K;s=s.resize((int(s.width*z),int(s.height*z)),3).crop((0,0,int(s.width*z),int((717-304)*K)))
    p.alpha_composite(s,(int((432-OX)*K),int((304-OY)*K)))
    p.alpha_composite(blatt_img(zaum()));p.save(AUS+f'grund{K:g}.png')
  p=Image.open(AUS+f'grund{K:g}.png');B=reiter3();r=blatt_img(B);r.save(AUS+'r3.png');b=B3(W,H,k=K,ab=AB);stiefel(b,b.X/b.k+OX,b.Y/b.k+OY);blatt_img(b).save(AUS+'st3.png');p.alpha_composite(r);p.convert('RGB').save(AUS+'out3.png')
  # Bilder für die App: ganz (1815 px) & Bein mit blassem, verwahrendem Schenkel
  p.convert('RGB').resize((1815,1545),3).save(AUS+'sitz_reiter.webp',quality=78,method=6)
  g=Image.open(AUS+'st3.png').rotate(-13,center=((700-OX)*K,(430-OY)*K),resample=3);g.putalpha(g.getchannel('A').point(lambda v:int(v*.5)))
  q=Image.open(AUS+f'grund{K:g}.png');q.alpha_composite(g);q.alpha_composite(r)
  q.convert('RGB').crop((int((455-OX)*K),int((285-OY)*K),int((1000-OX)*K),int((749-OY)*K))).save(AUS+'sitz_bein.webp',quality=80,method=6)
