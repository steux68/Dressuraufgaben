"""Pferdeauge im Längsschnitt im Stichstil, Fassung 2 (01.01.2027). Aufruf: python3 src/stich_auge.py img/auge_schnitt.jpg
Aufbau nach „1413 Structure of the Eye“, OpenStax College, CC BY 3.0 (Wikimedia Commons), neu gezeichnet & auf das Pferd umgebaut.
Massstab 13,5 Einheiten = 1 mm. Augapfel 43,7 mm lang & 47,6 mm hoch, Hornhaut 25 mm hoch, Linse 12,8 mm dick, vordere Kammer 5 mm.
Pferd statt Mensch: Spiegelschicht, Traubenkörner, Rückziehmuskel, drittes Augenlid, Sehnerv tief, nur kurze Gefässe um den Sehnervenkopf.
Wandschichten sind zur Lesbarkeit dicker. Vorn = rechts."""
import sys,os,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import stich as S
from PIL import Image
from scipy.ndimage import gaussian_filter as gf,distance_transform_edt as edt,binary_opening
from scipy.spatial import cKDTree
from scipy.interpolate import splprep,splev
W,H,K=1200,1000,2
B=S.Blatt(W,H,k=K,ab=5.2);X=B.X/K;Y=B.Y/K;L=S.L;rng=np.random.default_rng(4)
ss=lambda t:(lambda q:q*q*(3-2*q))(np.clip(t,0,1))
def ab(v):B.ab=v*K
def M(P,e=False):m=B.maske(P,e);return binary_opening(m,iterations=2)&m
def rand(m,w):return np.clip((w-edt(m)/K)*K+.5,0,1)*m
def lin(ph,t):return B.linien(ph*K,np.broadcast_to(t,X.shape))
def form(m,ton,ph,rund=30,ow=2.,licht=.7,kreuz=None):
  d=edt(m)/K;h=np.sqrt(np.clip(1-(1-np.clip(d/rund,0,1))**2,0,1))*rund;h=gf(h,1.5*K);gy,gx=np.gradient(h*K);n=np.sqrt(gx**2+gy**2+1)
  t=np.clip(ton+(L[2]-(-gx*L[0]-gy*L[1]+L[2])/n)*licht,0,.95);i=lin(ph,t)
  if kreuz is not None:i=np.maximum(i,lin(kreuz,np.clip((t-.6)*1.5,0,.6)))
  B.leg(m,np.maximum(i,rand(m,ow)),0)
def kurve(P,n=900):t,_=splprep(np.array(P,float).T,s=0,k=min(3,len(P)-1));return np.array(splev(np.linspace(0,1,n),t)).T
def schatten(m,dx,dy,w,st=.6):      # weicher Kernschatten von m auf das, was schon da ist
  z=np.zeros(m.shape);a=gf(m.astype(float),w*K);z[dy*K:,dx*K:]=a[:-dy*K or None,:-dx*K or None]
  ab(4.6);B.ink=np.maximum(B.ink,lin(Y-.8*X,np.clip(z*st,0,.8)*(B.da>.5)))
def band(O,U,n,ton,sehne,hell=0,ow=1.8):      # Muskel zwischen zwei Kurven: Faserbündel, die in eine helle Sehne auslaufen
  a,b=kurve(O,500),kurve(U,500);P=np.vstack([a,b[::-1]]);m=M(P[::6],True)
  da,ia=cKDTree(a).query(np.c_[X[m],Y[m]]);db,ib=cKDTree(b).query(np.c_[X[m],Y[m]])
  v=da/(da+db+1e-6);u=(ia+ib)/1000.;vv=np.zeros(X.shape);uu=np.zeros(X.shape);vv[m]=v;uu[m]=u
  f=np.abs(np.sin(np.pi*(vv*n+.10*np.sin(uu*9+vv*5))))                    # Bündel
  rundung=ss((vv-.35)/.65)*.42+ss((.16-vv)/.16)*.16
  br=np.zeros(X.shape);br[m]=da+db
  t=np.clip(ton+rundung+(.5-f)*.34,.05,.9);s=ss((uu-sehne)/.10);zack=ss((uu-sehne+.035*np.sin(vv*n*6.28*1.5))/.03)
  t=t*(1-zack)+zack*(.10+.30*ss((vv-.6)/.4))
  dist=np.zeros(X.shape);dist[m]=(da-db)/2
  ab(4.0);B.leg(m,np.maximum(lin(dist,np.where(m,t,0)),rand(m,ow)),0);return m
def strich(P,w,weiss=False,glatt=True):
  C=kurve(P,700)*K if glatt and len(P)>2 else np.linspace(np.array(P[0],float),np.array(P[-1],float),400)*K
  w=w*K;x0,y0=np.maximum(C.min(0)-w-3,0).astype(int);x1,y1=np.minimum(C.max(0)+w+3,(B.W,B.H)).astype(int)
  if x1<=x0 or y1<=y0:return
  z=(slice(y0,y1),slice(x0,x1));d=cKDTree(C).query(np.c_[B.X[z].ravel(),B.Y[z].ravel()],distance_upper_bound=w+2)[0].reshape(y1-y0,x1-x0);a=np.clip(w/2-d+.5,0,1)
  B.ink[z]=B.ink[z]*(1-a) if weiss else np.maximum(B.ink[z],a);B.da[z]=np.maximum(B.da[z],a>0)
B.strich=strich
# ================= Augapfel: Mass & Masken
CX,CY,A,BB=565,500,275,322;R=219.7;HX=660
def ell(q,qy=None):return ((X-CX)/(A-q))**2+((Y-CY)/(BB-(q if qy is None else qy)))**2<1
def horn(q):return ((X-HX)**2+(Y-CY)**2<(R-q)**2)&(X>796)
aussen=ell(0)|horn(0);rr=np.hypot((X-CX)/A,(Y-CY)/BB);w=np.degrees(np.arctan2(Y-CY,X-CX))
NY=592;NW=36                                                                             # Sehnerv: Mitte & halbe Dicke an der Wand
# ================= Fettgewebe der Augenhöhle
pts=np.c_[rng.uniform(-20,900,520),rng.uniform(40,960,520)]
for _ in range(3):
  g=np.c_[rng.uniform(-20,900,30000),rng.uniform(40,960,30000)];i=cKDTree(pts).query(g)[1];pts=np.array([g[i==j].mean(0) if (i==j).any() else pts[j] for j in range(len(pts))])
xs=X+5*np.sin(Y/19+1)+3*np.sin(Y/7);ys=Y+5*np.sin(X/23)+3*np.sin(X/8)
d2,_i=cKDTree(pts).query(np.c_[xs.ravel(),ys.ravel()],k=2);fu=((d2[:,1]-d2[:,0])/2).reshape(X.shape);dd=d2[:,0].reshape(X.shape);ii=_i[:,0].reshape(X.shape)
px_=pts[ii][...,0];py_=pts[ii][...,1]
fett=ss((X-8)/110)*ss((Y-78)/90)*ss((922-Y)/90)*ss((800-X)/90)
sh=np.clip(((xs-px_)*.55+(ys-py_)*.85)/22,-1,1);ab(4.6)
B.ink=np.maximum(lin(.55*xs+.9*ys+0*ii,np.clip(.06+.30*ss(sh),0,.5)*fett*(fu>1.6)),np.clip((1.5-fu)*K*.6+.3,0,.75)*(fett>.25)*ss(fett*1.6));B.ink*=ss(fett*1.5);B.da=(fett>.02)*1.
# ================= Muskeln
band([(-30,232),(150,176),(330,118),(520,74),(690,66),(806,104)],[(-30,258),(150,204),(330,146),(520,98),(690,84),(802,114)],3,.40,.80)      # Lidheber
band([(-30,296),(120,246),(280,178),(430,134),(560,138),(690,190),(728,240)],[(-30,392),(130,330),(290,246),(430,190),(560,180),(680,206),(722,236)],6,.36,.72)   # oberer gerader
band([(-30,742),(130,770),(290,812),(430,844),(560,838),(680,794),(722,765)],[(-30,842),(120,872),(280,908),(430,900),(560,870),(690,810),(728,761)],6,.34,.72)   # unterer gerader
band([(-30,436),(90,420),(200,386),(290,326),(352,286)],[(-30,516),(90,502),(200,470),(276,424),(316,372)],5,.38,.90)                     # Rückziehmuskel
band([(-30,688),(90,690),(200,694),(290,688),(340,690)],[(-30,740),(90,752),(220,764),(330,768),(394,752)],4,.40,.90)
# ================= Sehnerv, längs aufgeschnitten
yn=lambda x:NY+ .00042*(x-300)**2*1.0
n_=Y-(NY+.00036*(X-300)**2);nx=X<352
huelle=(np.abs(n_)<NW+17)&(X<318);innen=(np.abs(n_)<NW)&(X<345)
ab(4.4);B.leg(huelle,np.maximum(lin(n_,.10+.45*ss((n_-30)/24)),rand(huelle,2)*(X<300)),0)
B.leg((np.abs(n_)<NW+6)&(X<318),np.ones(X.shape)*.92,0)
# ================= Lederhaut (Schnittfläche) & Hornhaut
q=(1-rr)*A
ab(5.2);t=.05+.22*ss((w-20)/90)*ss((170-w)/60)+.05*(np.sin(w*.9)>.4);l=np.maximum(lin(q,t),rand(aussen,2.6));B.leg(aussen&~(innen&(X<330)),l,0)
# Innenraum ab hier: Hohlform
dick=22-7*np.exp(-((np.abs(w)-78)/26)**2)                                                 # am Äquator dünner
I0=(q>dick)&(X<806)|(horn(13)&(X>=800))
def bogen(cx,a,b):return (X-cx)+a*np.sqrt(np.clip(1-((Y-CY)/b)**2,0,1))      # Breitenkreise, schräg von hinten gesehen: links gewölbt
hohl=.50*ss((470-X)/200)*ss((560-Y)/260)+.34*ss((330-Y)/120)*ss((720-X)/160)
hell=np.exp(-(((X-520)/90)**2+((Y-650)/70)**2));hohl=hohl+.16*ss((Y-560)/190)+.07
ph=bogen(560,150,330)
# 1 Lederhaut von innen
ab(5.0);B.leg(I0,np.maximum(lin(ph,np.clip(.16+hohl*.55-.2*hell,.0,.8)*(X<796)),rand(I0,1.8)*(X<800)),0)
# 2 Aderhaut, 3 Spiegelschicht, 4 Netzhaut: je eine Stufe weiter innen, oben hinten aufgeklappt
def kante(P):c=kurve(P);return M(np.vstack([c,[(1100,c[-1,1]),(1100,1100),(200,1100),(200,c[0,1])]])[::1],True)
C1=[(286,470),(322,424),(352,352),(402,300),(470,262),(540,246),(590,226),(612,196),(614,170)]
C2=[(290,500),(338,462),(374,392),(426,344),(496,312),(566,300),(622,272),(648,226),(652,170)]
C3=[(290,540),(354,508),(398,438),(452,396),(524,368),(598,352),(660,312),(690,250),(694,180)]
def stufe(C,tief,ton,phase,abst,lippe,zus=None):
  m=kante(C)&((q>dick+tief)|(X>740))&I0&(X<806)
  d=edt(kante(C))/K;ab(abst);i=lin(phase,np.where(m,ton,0))
  if zus is not None:i=np.maximum(i,zus)
  i=np.where(d<lippe,0,i);i=np.maximum(i,np.clip((1.5-np.abs(d-lippe))*K*.6,0,1)*.9)      # helle Schnittkante der Schicht
  i=np.maximum(i,rand(m,1.7)*(X<740));
  aus=gf(m.astype(float),7*K)*~m*I0;ab(4.2);B.ink=np.maximum(B.ink,lin(Y+.7*X,np.clip(aus*1.5-.08,0,.85)*I0*(X<740)))      # Schatten der Stufe
  B.leg(m,i,0);return m
ader=.30*np.sin(.11*X+.05*Y+2.2*np.sin(Y/31))*np.sin(.09*Y-.04*X+2*np.sin(X/27))
m1=stufe(C1,0,np.clip(.74+ader*.5,.45,.92),X*.6+Y*.8+3*np.sin(X/16),4.2,7)
glanz=np.sin(.16*(X*.62-Y*.78)+1.6*np.sin(.02*(X+Y)))
m2=stufe(C2,7,np.clip(.24+.20*glanz+hohl*.35,.0,.75),ph,4.2,5)
m3=stufe(C3,13,np.clip(.11+hohl*.50-.14*hell,.078,.6)*(X<770),ph,5.6,8)
# Schichten im Schnitt ringsum (unten & oben vorn): dunkles Band Aderhaut, helles Band Netzhaut
for a_,b_,tn,pw in((0,10,.84,w*4.0),(10,13,0,None),):
  r=(q>dick+a_)&(q<=dick+b_)&(X<742)&kante(C3)
  ab(3.0);B.leg(r,np.maximum(lin(pw,tn) if pw is not None else np.zeros(X.shape),0),0)
nr=(q>dick+10)&(q<=dick+21)&(X<700)&kante(C3)&(w>0);ab(4);B.leg(nr,np.maximum(lin(q,.0),np.clip((1.1-np.abs(q-dick-21))*K*.6,0,1)),0)
B.ink=np.maximum(B.ink,np.clip((1.3-np.abs(q-dick))*K*.6,0,1)*I0*(X<800)*kante(C1));B.ink=np.maximum(B.ink,np.clip((1.2-np.abs(q-dick-10))*K*.6,0,1)*(X<742)*kante(C3))
# ================= Sehnerv tritt ein, Fasern laufen in die Netzhaut aus
kopf=M([(296,NY-NW),(316,NY-NW-1),(330,NY-NW-8),(344,NY-NW-14),(352,NY-NW+2),(351,NY-16),(345,NY),(351,NY+16),(354,NY+NW-2),(350,NY+NW+14),(334,NY+NW+8),(316,NY+NW+1),(296,NY+NW)])
nerv=innen&(X<300)|kopf;nn=n_/(1+.0*X)
bue=np.abs(np.sin(np.pi*(nn/15+.07*np.sin(X/40))))
ab(3.4);B.leg(nerv,np.maximum(lin(nn,np.clip(.20+.34*(1-bue)+.34*ss((nn-4)/30),.05,.85)),rand(nerv,1.6)*((X>302)|(np.abs(nn)>NW-3))),0)
for o,wd in((-5,4.2),(5,3.2)):                                                            # Zentralgefässe
  P=[(x,NY+.00036*(x-300)**2+o*(1-ss((x-250)/90))) for x in np.linspace(-20,345,12)];B.strich(P,wd+2.2,weiss=True);B.strich(P,wd)
# kurze Gefässe, nur um den Sehnervenkopf
def gef(P,w0):
  c=kurve(P,60)
  for j in range(0,54,9):B.strich(c[j:j+12],max(w0*(1-j/62),.7))
for a_,l_,bg in((-62,70,8),(-44,96,14),(-28,122,10),(-14,138,-6),(-3,146,6),(9,140,-8),(21,126,8),(36,104,-10),(54,78,-8)):
  a=np.radians(a_);o=(350,NY+.45*a_*.55);e=lambda r,v:(o[0]+r*np.cos(a)-v*np.sin(a),o[1]+r*np.sin(a)+v*np.cos(a))
  gef([o,e(l_*.3,bg*.5),e(l_*.62,-bg*.25),e(l_,bg)],3.);gef([e(l_*.45,bg*.1),e(l_*.66,bg*1.1),e(l_*.9,bg*2.0)],1.8);gef([e(l_*.64,-bg*.25),e(l_*.84,-bg*1.1)],1.4)
# ================= Strahlenkranz: hintere Ringhälfte, schräg gesehen
RX=742
def oval(a,b):return ((X-RX)/a)**2+((Y-CY)/b)**2
th=np.arctan2((Y-CY)/222,(RX-X)/168);N=30;fa=np.abs(np.sin(th*N));welle=5*np.abs(np.sin(th*N))
re=np.sqrt(oval(168,228));f=(re-.66)/.34                                                   # 0 innen .. 1 aussen
kranz=(re<1-.018*(1-fa))&(re>.70-.06*fa)&(X<RX+2)&I0
ab(3.6);t=np.clip(.16+.62*(1-fa)**1.2+.22*ss((.5-f)/.5)+.18*ss((Y-CY)/200),.0,.92);t=np.where(f>.72,np.clip(.10+.35*(1-fa)+.1*ss((Y-CY)/200),0,.7),t)
aus=gf(kranz.astype(float),6*K)*~kranz*I0*(X<RX);ab(4.4);B.ink=np.maximum(B.ink,lin(Y+.7*X,np.clip(aus*1.3-.12,0,.7)))
ab(3.6);B.leg(kranz,np.maximum(lin(th*190,t),np.maximum(rand(kranz,1.5)*(X<RX-1),np.clip(1.2-np.abs(f-.72)*50,0,.8)*(X<RX-2))),0)
# Aufhängefasern der hinteren Hälfte
for a in np.radians(np.arange(-86,87,4.3)):
  B.strich([(RX-168*.68*np.cos(a),CY+228*.68*np.sin(a)),(RX-4-100*np.cos(a),CY+134*np.sin(a))],.8,glatt=False)
# ================= Linse als Körper (Rückseite stärker gewölbt)
LX=732;yy=(Y-CY)/136.;vo=np.clip(1-yy**2,0,1);xv=LX+70*vo**.60;xh=LX-103*vo**.54
li=(np.abs(yy)<1)&(X<xv)&(X>xh);u=np.where(X>LX,(X-LX)/np.maximum(xv-LX,1),(X-LX)/np.maximum(LX-xh,1))
nxx=u*.86*np.sqrt(vo);nyy=yy*.92;nz=np.sqrt(np.clip(1-nxx**2-nyy**2,.02,1));lam=nxx*L[0]+nyy*L[1]+nz*L[2]
t=np.clip(.60-.60*lam,.0,.72)+.14*ss((u-.45)/.5);kern=np.hypot(u/.62,yy/.62);t=np.where(kern<1,t*.82+.03,t)
gl=np.exp(-(((X-688)/20)**2+((Y-425-.25*(X-688))/46)**2)**2);t=t*(1-gl)
rf=ss((lam+.55)/.25);t=t*(.70+.30*rf);ab(5.0)
pl=(X-LX)*.62+52*np.sqrt(vo)
B.leg(li,np.maximum(lin(pl,np.clip(t,0,.9)),np.maximum(rand(li,2.2),np.clip((1.0-np.abs(kern-1)*60)*.9,0,.75)*(u>-.9))),0)
# ================= Strahlenkörper & Iris im Schnitt (oben & unten)
def sp(P,o):return P if o>0 else [(x,2*CY-y) for x,y in P]
for o in(1,-1):
  for j in range(6):
    f_=j/5;B.strich(sp([(746+40*f_,318+22*f_),(LX-8+34*f_,CY-136+12*f_**2)],o),.8,glatt=False)
  P=[(676,214),(706,226),(742,250),(774,284),(800,326),(806,344),(796,350),(788,342),(783,350),(774,338),(770,345),(759,330),(754,336),(744,316),(738,321),(730,300),(722,302),(714,280),(700,262),(680,240),(660,222)]
  m=M(sp(P,o));so=1 if o>0 else -1;ab(3.4)
  muskelph=(X-676)*.80-(Y-CY)*so*-.60 if 0 else (Y-CY)*so*.72-X*.70
  t_=q-dick;ton=np.where(t_<16,.34,.66);form(m,.44,muskelph,rund=11,ow=1.7,licht=.55,kreuz=X*.7+(Y-CY)*so*.7)
  for x,y in((752,274),(764,292),(776,308),(770,322),(786,326),(758,304),(744,284)):      # Gefässanschnitte in den Zotten
    yy_=y if o>0 else 2*CY-y;c=(X-x)**2+(Y-yy_)**2<9;B.leg(c,rand(c,1.),0)
  P=[(803,336),(812,350),(815,376),(814,402),(812,424),(808,436),(801,432),(800,408),(801,380),(798,356),(794,344)]
  if o<0:P=P[:3]+[(815,386),(814,414),(812,432),(807,440),(801,434)]+P[7:]
  m=M(sp(P,o));ab(3.2);form(m,.58,Y+.25*X,rund=8,ow=1.6,licht=.5,kreuz=X-.3*Y)
def trauben(K_):      # von hinten nach vorn, jedes Korn eine Kugel mit Glanzpunkt
  for x,y,r_ in K_:
    d=np.hypot(X-x,(Y-y)*.94);m=d<r_;u_=(X-x)/r_;v_=(Y-y)/r_;lam=u_*L[0]+v_*L[1]+np.sqrt(np.clip(1-u_**2-v_**2,0,1))*L[2]
    ab(2.5);B.leg(m,np.maximum(lin(d,np.where(m,np.clip(1.06-.62*lam,0,.95)*(lam<.93),0)),np.clip((1.3-(r_-d))*K+.5,0,1)*m),0)
trauben([(807,438,8),(821,436,9),(829,447,9),(808,452,9),(818,452,12),(829,461,10),(810,466,9),(821,471,10),(814,481,7),(825,482,5)])
trauben([(808,562,5),(816,563,5),(812,556,5)])
# ================= Hornhaut
hh=horn(0)&~horn(13)&(X>798);ab(3.8);dr=np.hypot(X-HX,Y-CY);B.leg(hh,np.maximum(lin(dr,.14+.30*ss((Y-CY)/170)),rand(hh,2)*(X>800)),0)
for o in(1,-1):      # Übergang Lederhaut/Hornhaut, schräg verzahnt
  for j in range(5):B.strich(sp([(797+1.5*j,330-1.2*j+2),(806+1.2*j,341-1.5*j+1)],o),1.,glatt=False)
B.strich([(HX+(R-25)*np.cos(a),CY+(R-25)*np.sin(a)) for a in np.radians(np.linspace(-26,-9,12))],1.1);B.strich([(HX+(R-31)*np.cos(a),CY+(R-31)*np.sin(a)) for a in np.radians(np.linspace(-22,-13,12))],.9)
# ================= Drittes Augenlid (unten, zwischen Lid & Auge)
from scipy.ndimage import gaussian_filter1d as g1
_y=np.arange(0,321.);_x=np.where(_y<172,HX+np.sqrt(np.clip(R**2-_y**2,0,None)),CX+A*np.sqrt(np.clip(1-(_y/BB)**2,0,None)));_x=g1(_x,7,mode='nearest')
_t=np.c_[np.gradient(_x),np.ones(321)];_t/=np.linalg.norm(_t,axis=1)[:,None]
def hv2(g,y):      # Punkt im Abstand g vor der Augenfläche, y = Höhe auf dem Auge
  a=abs(y-CY);i=min(int(a),320);o=1 if y>=CY else -1;return (_x[i]+g*_t[i,1],CY+o*(a-g*_t[i,0]))
yd=np.linspace(592,772,24);D=[hv2(4,y) for y in yd];DA=[hv2(4+17*np.sin(np.pi*min(.04+(y-592)/230,1))**.7,y) for y in yd[::-1]]
m=M(D+DA,True);ab(3.8);form(m,.14,Y+.3*X,rund=10,ow=1.9,licht=.5)
kn=[hv2(12.5,y) for y in np.linspace(618,738,12)];B.strich(kn,7.5);B.strich(kn,4.6,weiss=True)      # Knorpel
# ================= Lider
def lid(P,inn,o):
  m=M(P+inn,True);f=(.62*X-.78*Y*o);ab(4.6);form(m,.13,f,rund=24,ow=2.3,licht=.62,kreuz=.8*X+.5*Y*o);return m
c_o=kurve([(742,-30),(790,20),(842,84),(884,160),(910,240),(917,310),(910,352),(896,374),(878,381),(861,374)],40)
i_o=[hv2(5,y) for y in np.linspace(366,240,20)]+[tuple(a) for a in kurve([hv2(5,236),(741,200),(754,186),(768,166),(764,138),(738,104),(700,62),(650,-30)],30)[1:]]
lo=lid([tuple(a) for a in c_o],i_o,1)
c_u=kurve([(880,612),(897,616),(914,634),(925,676),(922,742),(898,820),(854,896),(796,966),(740,1030)],40)
i_u=[tuple(a) for a in kurve([(640,1030),(690,962),(744,910),(778,866),(786,832),(774,806),(768,790),(778,776),hv2(25,742)],30)[:-1]]+[hv2(25,y) for y in np.linspace(742,612,18)]
lu=lid([tuple(a) for a in c_u],i_u,-1)
def quer(x,y,a,b):m=((X-x)/a)**2+((Y-y)/b)**2<1;ab(2.6);form(m,.42,X-Y,rund=7,ow=1.2,licht=.6)
def laengs(c,ab_,von,bis,n):      # Punkte entlang der Aussenhaut, um ab_ nach innen versetzt
  c=kurve(c,400);T=np.gradient(c,axis=0);T/=np.linalg.norm(T,axis=1)[:,None];return c,np.c_[-T[:,1],T[:,0]],np.linspace(von*399,bis*399,n).astype(int)
for c,von,bis in((c_o,.14,.90),(c_u,.10,.86)):      # Ringmuskel: Faserbündel quer geschnitten
  P,Nn,ix=laengs(c,0,von,bis,15)
  for j,k_ in enumerate(ix):
    x,y=P[k_]+Nn[k_]*(19+1.5*(j%2));quer(x,y,6.5,5.2)
  ho=P+Nn*8;B.strich(ho[8:-30:4],1.)      # Oberhaut
for c,von,bis,ne in((c_o,.10,.84,26),(c_u,.14,.86,24)):      # kurze Fellhaare
  P,Nn,ix=laengs(c,0,von,bis,ne*3)
  for j,k_ in enumerate(ix):
    T=np.array([Nn[k_][1],-Nn[k_][0]]);r_=rng.uniform(.8,1.2);v=(1 if c is c_o else 1);p=P[k_];e=p-Nn[k_]*6.5*r_+T*11*r_
    B.strich([p+Nn[k_]*2,(p+e)/2-Nn[k_]*1.2,e],1.)
tp=M([(886,362),(873,362),(868,344),(868,312),(858,276),(842,250),(850,244),(868,262),(880,296),(886,330)]);ab(6.5);form(tp,.16,Y+.3*X,rund=7,ow=1.4,licht=.2)      # Lidplatte
tu=M([(x-18,y) for x,y in((892,636),(902,644),(907,676),(901,716),(889,744),(881,738),(890,708),(894,676),(887,646))]);ab(6.5);form(tu,.16,Y-.3*X,rund=7,ow=1.4,licht=.2)
for j in range(9):      # Wimpern
  f_=j/8;B.strich([(902-14*f_,368+9*f_),(936-10*f_,392+16*f_),(978-30*f_,398+52*f_)],1.9-.5*f_)
for j in range(3):B.strich([(900-7*j,617-2*j),(912-4*j,606-3*j),(930-4*j,603-5*j)],1.)
# ================= Ausgabe: Ränder laufen weich aus
al=ss(X/100)*ss(np.minimum(Y,H-Y)/80+((X<560)&(Y>100)&(Y<900))*9)*(B.da>0);v=255-(255-34)*np.clip(B.ink,0,1)*al*.95
Image.fromarray(np.clip(v,0,255).astype('uint8')).resize((W,H),Image.LANCZOS).convert('RGB').save(sys.argv[1],quality=90)
