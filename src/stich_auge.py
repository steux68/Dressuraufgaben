"""Pferdeauge im Längsschnitt, eigene Zeichnung im Stichstil (01.01.2027). Aufruf: python3 src/stich_auge.py img/auge_schnitt.jpg
Massstab: 13 Einheiten = 1 mm. Masse: Länge rund 41 mm (Warmblut 40,65 mm, doi 10.1186/s12917-018-1448-6), Linse 12,8 mm dick, vordere Kammer 5 mm
(Ultraschall, repositorio.unesp.br e5bf0855). Höhe 47 mm & Linsenhöhe 20 mm nach Lehrbuch, Wandschichten zur Lesbarkeit dicker gezeichnet. Vorn = rechts, oben = oben."""
import sys,os,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import stich as S
from PIL import Image
from scipy.ndimage import gaussian_filter as gf,distance_transform_edt as edt,binary_opening
W,H,K=1200,1000,2
CX,CY,A,BB=600,500,262,309
B=S.Blatt(W,H,k=K,ab=5.2);X=B.X/K;Y=B.Y/K;L=S.L
ss=lambda t:(lambda q:q*q*(3-2*q))(np.clip(t,0,1))
def ab(v):B.ab=v*K
def form(m,ton,ph,rund=30,ow=2.2,licht=.75,kreuz=None,sch=.5,ink=None):      # Fläche mit Rundung, Linien & Kontur
  d=edt(m)/K;h=np.sqrt(np.clip(1-(1-np.clip(d/rund,0,1))**2,0,1))*rund;h=gf(h,1.5*K);gy,gx=np.gradient(h*K);n=np.sqrt(gx**2+gy**2+1)
  lam=(-gx*L[0]-gy*L[1]+L[2])/n;t=np.clip(ton+(L[2]-lam)*licht,0,.95);i=B.linien(ph*K,t)
  if kreuz is not None:i=np.maximum(i,B.linien(kreuz*K,np.clip((t-.6)*1.5,0,.6)))
  if ink is not None:i=np.maximum(i,ink)
  B.leg(m,np.maximum(i,np.clip((ow-d)*K+.5,0,1)),sch)
def M(P,e=False):      # maske, ohne Zeichenfehler bei Punkten ausserhalb des Blatts
  m=B.maske(P,e);return binary_opening(m,iterations=3)&m
# ---- Fettpolster der Augenhöhle: weicher Grund hinter dem Auge ----
g=ss((X-20)/120)*ss((800-X)/200)*ss((Y-150)/140)*ss((870-Y)/140);ab(6.5)
B.ink=B.linien((.8*Y-.45*X+14*np.sin(X/37)*np.sin(Y/29))*K,.30*g+.10*g*np.sin(X/23+Y/31)**2)*ss(g*3);B.da=ss(g*3)
# ---- Muskeln & Sehnerv ----
ab(4.6)
R=lambda P,r,**k:B.roehre(P,r,**k)
R([(20,318),(260,262),(480,178),(660,122),(780,122),(868,178),(905,262)],[15,21,20,13,7,5,4],ow=1.6)          # Lidheber
R([(20,385),(190,345),(360,272),(500,212),(610,190),(722,222)],[20,32,35,26,13,1.5],ow=1.8)                      # oberer gerader
R([(20,735),(190,752),(360,775),(500,800),(610,811),(722,779)],[20,32,35,26,13,1.5],ow=1.8)                      # unterer gerader
R([(20,455),(170,440),(300,408),(396,322)],[15,27,26,6],ow=1.6);R([(20,690),(170,702),(300,705),(402,700)],[15,26,26,6],ow=1.6)   # Rückziehmuskel
R([(-20,566),(110,584),(230,588),(352,572)],[30,31,31,33],ow=2.4,stumpf=False)                                  # Scheide des Sehnervs
ab(3.4);R([(-20,566),(110,584),(230,588),(360,572)],[20,21,21,22],ow=1.2,sch=.2)
# ---- Augapfel: Schichten von aussen nach innen ----
ell=lambda q:((X-CX)/(A-q))**2+((Y-CY)/(BB-q))**2<1
RH=235;hx=818-np.sqrt(RH**2-165**2);horn=lambda q:((X-hx)**2+(Y-CY)**2<(RH-q)**2)&(X>806)
aussen=ell(0)|horn(0);w=np.arctan2(Y-CY,X-CX);rr=np.hypot((X-CX)/A,(Y-CY)/BB)
ab(5.2);form(aussen,.04,rr*300,rund=16,ow=3,licht=.35,sch=1.)                                                  # Lederhaut, fast weiss
dq=lambda q:(1-rr)*A
hinten=X<800                                                                                                  # Ader- & Netzhaut enden vorn
ah=ell(21)&(X<772)
ab(3.2);tap=ss((w*57.3+172)/10)*ss((-98-w*57.3)/12)*(w<0)                                                     # Spiegelschicht: oben hinten
B.leg(ah,np.maximum(B.linien(w*57.3*4.2*K,np.where(ah,.86-.0*tap,0)),0),0)
nz=ell(36)&(X<800)
B.leg(nz,np.zeros_like(X),0)                                                                                  # Netzhaut: helles Band
ta=ell(21)&~ell(30)&(w*57.3>-174)&(w*57.3<-100);ab(3.0);B.leg(ta,np.maximum(B.linien((rr*A)*K,np.where(ta,.34,0)),np.clip((1.1-edt(ta)/K)*K+.5,0,1)),0)
# Innenraum als hohle Schale
inn=(ell(45)|(ell(21)&(X>770)))&(X<=806)|(horn(14)&(X>806))
zz=np.sqrt(np.clip(1-((X-CX)/(A-45))**2-((Y-CY)/(BB-45))**2,0,1));nx=-(X-CX)/A;ny=-(Y-CY)/BB;lam=(nx*L[0]+ny*L[1]+zz*L[2])
ab(5.6);t=np.clip(.50-.52*lam,.05,.62)*ss((800-X)/120);ph=.80*Y-.45*X+.55*((X-CX)*.86+(Y-CY)*.5)**2/400
B.leg(inn,np.maximum(B.linien(ph*K,t),0),0)
for q,b in((36,1.1),(45,1.5),(21,1.2)):                                                                       # feine Trennlinien
  e=(1-np.hypot((X-CX)/(A-q),(Y-CY)/(BB-q)))*A;B.ink=np.maximum(B.ink,np.clip((b-np.abs(e))*K+.5,0,1)*(X<(770 if q!=21 else 800))*aussen)
# ---- Austritt des Sehnervs (blinder Fleck) ----
px=CX-(A-40)*np.sqrt(1-(72/(BB-40))**2)
m=M([(341,551),(px-14,548),(px+1,538),(px+9,552),(px+5,565),(px+4,572),(px+5,580),(px+9,592),(px+1,606),(px-14,597),(341,595)]);ab(3.4);q_=(Y-572)/24.
B.leg(m,np.maximum(B.linien((Y+.05*X)*K,np.where(m,np.clip(.30+.34*q_,.1,.7),0)),np.clip((1.5-edt(m)/K)*K+.5,0,1)*(X>344)),0)
# ---- Strahlenkörper & Aufhängefasern ----
def spieg(P,o):return P if o>0 else [(x,2*CY-y) for x,y in P]
for o in(1,-1):
  for j in range(9):
    f=j/8;a0=(752-62*f*0+6*np.sin(j),CY-131*1+0);ya=CY-(222-52*f);xa=724+62*f
    B.strich(spieg([(xa,ya),(744+5*f,CY-128+ 5*np.sin(3*f))],o),.8)
  P=[(806,322),(818,338),(803,352),(786,336),(778,347),(768,329),(757,337),(749,316),(737,321),(731,299),(716,300),(712,280),(694,277),(672,252),(650,240),(664,232),(700,243),(740,268),(778,298)]
  m=M(spieg(P,o));ab(3.8);form(m,.52,.9*X+.5*Y*o,rund=12,ow=1.5,licht=.5,kreuz=.5*X-.8*Y,sch=.3)
# ---- Linse ----
yy=(Y-CY)/130.;vo=np.clip(1-yy**2,0,1);xv=752+58*vo**.62;xh=752-108*vo**.56
li=(np.abs(yy)<1)&(X<xv)&(X>xh);u=np.where(X>752,(X-752)/np.maximum(xv-752,1),(752-X)/np.maximum(752-xh,1));ri=np.sqrt(np.clip(yy**2+(1-yy**2)*u**2,0,1))
nx=np.where(X>752,1,-1)*u*.75;ny=yy*.8;nz_=np.sqrt(np.clip(1-nx**2-ny**2,.05,1));lam=nx*L[0]+ny*L[1]+nz_*L[2]
ab(6.4);t=np.clip(.66-.62*lam,.06,.7);t=np.where(lam>.93,0,t);d=edt(li)/K
B.leg(li,np.maximum(B.linien(ri*118*K,t),np.clip((2.4-d)*K+.5,0,1)),0)
# ---- Iris mit Traubenkörnern ----
for o in(1,-1):
  P=[(812,336),(824,344),(826,372),(824,402),(821,428),(815,440),(807,434),(806,410),(803,384),(797,358),(798,342)]
  m=M(spieg(P,o));ab(3.4);form(m,.62,Y+.3*X,rund=9,ow=1.5,licht=.5,kreuz=X-.3*Y,sch=0)
for x,y,r in((820,430,11),(832,441,10),(817,449,11),(829,458,9),(818,466,7),(819,561,6),(826,568,5)):
  ab(2.6);form((X-x)**2+(Y-y)**2<r*r,.78,X+Y,rund=r,ow=1.3,licht=.5,sch=.3)
# ---- Hornhaut ----
hh=horn(0)&~horn(14);ab(4.2);form(hh,.10,np.hypot(X-hx,Y-CY),rund=10,ow=1.9,licht=.35,sch=0)
for o in(1,-1):B.strich(spieg([(806,322),(818,334)],o),2)
# ---- Lider ----
V=lambda P,o=1:[(x-40,y) if o>0 else (x-40,y) for x,y in P]
fell=.55*X-.83*Y
m=M(V([(700,-60),(770,0),(840,44),(900,104),(946,178),(974,262),(976,340),(957,390),(930,408),(907,404),(899,380),(891,338),(871,290),(842,248),(806,214),(778,196),(770,178),(790,150),(770,112),(716,76),(640,40)]));ab(5.4);form(m,.20,fell,rund=28,ow=2.6,licht=.8,kreuz=.8*X+.5*Y,sch=1.)
m=M(V([(930,612),(955,620),(973,652),(976,712),(958,782),(918,852),(862,914),(790,972),(710,1030),(640,1060),(600,1010),(680,960),(740,912),(776,866),(772,836),(778,806),(806,790),(842,756),(869,710),(885,666),(906,622)]));form(m,.20,-fell+1.0*X,rund=28,ow=2.6,licht=.8,kreuz=.8*X+.5*Y,sch=0)  # kein Schatten: np.roll würde ihn vom Blattrand nach oben wickeln
for P in([(925,392),(911,392),(907,350),(893,302),(880,268),(893,262),(912,296),(926,345)],[(928,628),(914,630),(900,676),(886,716),(872,742),(886,748),(906,720),(922,676)]):
  m=M(V(P));ab(4);form(m,.02,X,rund=8,ow=1.7,licht=.3,sch=.2)
for x,y in V(((742,18),(790,44),(834,78),(873,120),(905,168),(929,222),(943,278),(948,328),(943,368),(950,650),(953,698),(942,748),(920,796),(890,840),(852,882),(806,922),(756,958))):
  ab(2.8);form(((X-x)/11.)**2+((Y-y)/9.)**2<1,.50,X-Y,rund=9,ow=1.4,licht=.6,sch=.2)
# Bindehaut: innen am Lid hinunter, Umschlag, zurück zum Hornhautrand
B.strich([(863,402),(855,372),(846,338),(827,292),(799,252),(765,222),(746,212),(752,232),(776,262),(800,296),(812,322)],1.9)
B.strich([(863,624),(843,668),(826,712),(800,754),(766,780),(746,790),(752,770),(776,738),(800,704),(812,678)],1.9)
for j in range(8):x=915-5*j;B.strich([(x,393+1.7*j),(x+38+5*j,424+6*j),(x+112-4*j,428+11*j)],1.6)      # Wimpern oben lang
for j in range(3):x=911-9*j;B.strich([(x,620),(x+18,604-2*j),(x+44,602-5*j)],1.1)
# Ausgabe: Ränder laufen weich aus
al=ss(X/90)*ss(np.minimum(Y,H-Y)/75+(X<560)*9)*B.da;v=255-(255-34)*np.clip(B.ink,0,1)*al*.95
Image.fromarray(np.clip(v,0,255).astype('uint8')).resize((W,H),Image.LANCZOS).convert('RGB').save(sys.argv[1],quality=90)
