"""Körpersprache im Stichstil nach echten Fotos. Aufruf: python3 src/stich_koerper.py <Ordner mit Fotos & Masken> <Ausgabeordner> [Name …]
Fotos: Bildschirmaufnahmen der freien Originale (Liste & Lizenzen: QUELLEN unten), Masken <name>_m.png mit rembg (isnet-general-use).
Jedes Bild: Ausschnitt -> Maske -> Helligkeit -> Stichlinien über aufgeblasener Form (wie pferd() in stich_reiter.py)."""
import sys,os,numpy as np,cv2
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
sys.path.insert(0,R+'src')
import stich as S
from PIL import Image
from scipy.ndimage import gaussian_filter as gf,distance_transform_edt as edt,label,binary_fill_holes
W,H,K,AB=1000,800,2,3.3
def poisson(M):
  u=np.zeros(M.shape)
  f=4;g=cv2.resize(M.astype('f'),(M.shape[1]//f,M.shape[0]//f),interpolation=cv2.INTER_AREA);mm=g>.5;u=np.zeros(mm.shape)
  for lev in(8,4,2,1):
    a=cv2.resize(mm.astype('uint8'),(mm.shape[1]//lev+1,mm.shape[0]//lev+1),interpolation=0)>0
    u=cv2.resize(u.astype('f'),a.shape[::-1])*a
    for _ in range(300 if lev>1 else 120):
      v=np.zeros_like(u);v[1:-1,1:-1]=(u[:-2,1:-1]+u[2:,1:-1]+u[1:-1,:-2]+u[1:-1,2:]+lev*lev)/4;u=v*a
  return cv2.resize((np.sqrt(np.maximum(u,0)*2)*1.25*2).astype('f'),M.shape[::-1])*M      # Zeicheneinheiten
def poly(P,sh):
  m=np.zeros(sh,'uint8');cv2.fillPoly(m,[np.array(P,'int32')],255,cv2.LINE_AA);return gf(m/255.,1.2)
def hol(name,q,ohne=None,nur=None,dazu=None):
  a=cv2.imread(f'{q}/{name}.jpg').astype('f')/255;m=cv2.imread(f'{q}/{name}_m.png',0).astype('f')/255
  if nur is not None:m=m*poly(nur,m.shape)
  if dazu is not None:m=np.maximum(m,poly(dazu,m.shape))
  for P in ohne or[]:m=m*(1-poly(P,m.shape))
  return a,m
def stich(a,m,box,aus,spiegel=False,augen=(),ton=.42,aus_rand=(0,0,0,0),haar=1.,form=1.,ziel=None,schwelle=.5,teil=1,rand=0,grund=.27,luft=1.14,saum=70,schaerfe=.9):
  """box = Ausschnitt im Foto (x0,y0,breite), Hoehe = breite*.8; augen = [(x,y,rx,ry)] Fotokoordinaten, bleiben fotonah;
  aus_rand = weiches Auslaufen links,oben,rechts,unten (Anteil der Kante); haar = wie stark feine Zeichnung (Mähne) durchkommt"""
  x0,y0,b=box;x0-=b*(luft-1)/2;y0-=b*.8*(luft-1)/2;b*=luft;w,h=int(W*K),int(H*K);s=w/b
  A=np.array([[s,0,-x0*s],[0,s,-y0*s]],'f');B=S.Blatt(W,H,k=K,ab=AB)
  ip=cv2.INTER_CUBIC if s>1 else cv2.INTER_AREA
  g=(a*np.array([.14,.52,.34],'f')).sum(2);g=cv2.warpAffine(g,A,(w,h),flags=ip,borderMode=cv2.BORDER_REPLICATE);m0=cv2.warpAffine(m,A,(w,h),flags=cv2.INTER_LINEAR)
  m=m0>schwelle;l,n=label(m);c=np.bincount(l.ravel());c[0]=0;gr=np.argsort(c)[::-1][:teil];m=np.isin(l,gr[c[gr]>0])
  loch=binary_fill_holes(m)&~m;ll,nn=label(loch)
  if nn:cc=np.bincount(ll.ravel());m=m|np.isin(ll,[i for i in range(1,nn+1) if cc[i]<9000])
  # Ton: Lichter/Tiefen strecken, lokale Zeichnung heben, Mitte auf den Zielton
  v=np.clip(g,0,1);lo,hi=np.percentile(v[m],[1.5,98.5]);v=np.clip((v-lo)/(hi-lo),0,1)
  cl=cv2.createCLAHE(2.2,(6,5)).apply((v*255).astype('uint8'))/255.;v=.45*v+.55*cl
  me=np.median(v[m]);v=v**(np.log(1-ton)/np.log(np.clip(me,.05,.95)))
  v=gf(v,1.6*K) if schaerfe<.3 else v;v=np.clip(v+schaerfe*(v-gf(v,2.2*K)),0,1);v=cv2.bilateralFilter(v.astype('f'),5,.06,3);q=gf(v,.75*K)
  f9=gf(v,9*K);t=np.clip(.06+.92*(1-q)+.85*(f9-q),0,.94);t=np.where(t<.13,t*.55,t)
  pad=int(120*K);z=gf(poisson(np.pad(m,pad,mode='edge'))[pad:-pad,pad:-pad],5*K)*form
  X=B.X/K;Y=B.Y/K;p=(.80*Y-.45*X+.30*z+17*gf(v,7*K))*K
  ink=B.linien(p,t);ink=np.maximum(ink,B.linien((.75*Y+.75*X-.2*z)*K,np.clip((t-.64)*1.4,0,.5)))
  en=np.sqrt(np.maximum(gf((v-gf(v,2.5*K))**2,5*K),0));hw=np.clip((en-.025)/.07,0,1)*.38*haar      # Haar & feine Kanten
  au=np.zeros((h,w))
  for(ex,ey,rx,ry)in augen:au=np.maximum(au,np.exp(-(((B.X/s+x0-ex)/rx)**2+((B.Y/s+y0-ey)/ry)**2)**2))
  ph=np.clip((1-v)*1.1-.05,0,1);ink2=(.70-hw)*ink+(.30+hw)*ph;ink2=ink2*(1-.85*au)+.85*au*np.clip((1-v)*1.3-.10,0,1)
  # Hintergrund bleibt als weicher Hof stehen (01.01.2027, Steuart): unscharf, heller, läuft nach aussen aus; keine harte Schnittkante
  ms=gf(np.minimum(gf(m.astype('f'),1.2*K),1),.6)                            # weiche Pferdemaske
  w_=(1-m).astype('f')+1e-3;g1=cv2.GaussianBlur((g*w_).astype('f'),(0,0),22*K)/cv2.GaussianBlur(w_,(0,0),22*K)   # Grund ohne Pferdefarbe
  zb=(edt(~m)/K<110)&~m;l1,h1=np.percentile(g1[zb],[5,95]);gt=grund*(.55+.9*(1-np.clip((g1-l1)/max(h1-l1,.30),0,1)))
  gi=B.linien((.80*Y-.45*X)*K,gt);gi=.60*gi+.40*gt
  d=edt(np.pad(m,4,mode='edge'))[4:-4,4:-4];k=np.clip(.8*K-d+.5,0,1)*(d>0);ink2=np.maximum(ink2,.40*k)
  # ein gemeinsames weiches Oval für alle Bilder; angeschnittene Stellen des Pferdes laufen in den Grund aus
  glatt=lambda t:(lambda q:q*q*(3-2*q))(np.clip(t,0,1))
  fx=B.X/s+x0;fy=B.Y/s+y0;fk=np.minimum(np.minimum(fx,a.shape[1]-fx),np.minimum(fy,a.shape[0]-fy))*s/K
  ka=np.minimum(np.minimum(X,W-X),np.minimum(Y,H-Y));mh=ms*glatt(fk/max(saum,rand*1.2))*glatt(ka/60)
  for i,r in enumerate(aus_rand):
    if r:mh=mh*np.clip([X/W,Y/H,1-X/W,1-Y/H][i]/r,0,1)**1.3
  if ziel is not None:mh=mh*gf(cv2.warpAffine(poly(ziel,a.shape[:2]).astype('f'),A,(w,h)),22*K)
  rr=(np.abs((X-W/2)/(W*.5))**2.6+np.abs((Y-H/2)/(H*.5))**2.6)**(1/2.6);hf=glatt((1-rr)/.36)
  ink2=ink2*mh+gi*(1-mh);al=np.maximum(mh,hf)
  o=np.zeros((h,w,4));o[...,:3]=(255-ink2*(255-38)*.93)[...,None];o[...,3]=al*255
  if spiegel:o=o[:,::-1]
  i=Image.fromarray(np.clip(o,0,255).astype('uint8')).resize((W,H),Image.LANCZOS);i.save(aus+'.png');return i

def ohr_montage(q):
  """o1 (Ohren vorn) bekommt rechts das nach aussen gedrehte Ohr aus narval"""
  a,m=hol('o1',q);b,n=hol('narval',q)
  weg=poly([(515,180),(660,180),(665,400),(604,402),(575,385),(545,362),(524,343)],m.shape);m=m*(1-weg)
  f=.78;A=np.array([[f,0,568-583*f],[0,f,366-340*f]],'f');sz=(m.shape[1],m.shape[0])
  e=poly([(566,262),(640,80),(720,80),(700,330),(625,410),(590,420),(556,350)],n.shape)*n
  bb=cv2.warpAffine(b,A,sz);ee=gf(cv2.warpAffine(e.astype('f'),A,sz),1.5);ee=ee*np.clip((412-np.mgrid[0:sz[1],0:sz[0]][0])/35.,0,1)
  bb=np.clip(bb*1.12,0,1);return a*(1-ee[...,None])+bb*ee[...,None],np.maximum(m,ee)
QUELLEN={
'ohren_vorn':'Wathan u. a. 2015, EquiFACS, PLoS ONE, Abb. 15A, CC BY 4.0',
'ohren_flach':'Wathan u. a. 2015, EquiFACS, PLoS ONE, Abb. 15B, CC BY 4.0',
'ohren_seitlich':'Jebulon, CC0','ohren_geteilt':'Montage: EquiFACS Abb. 15A (CC BY 4.0) & Jebulon (CC0)',
'ohren_zurueck':'Xocolatl, CC0',
'augen_zu':'Brian Snelson, CC BY 2.0','augen_weit':'BLM Nevada, gemeinfrei',
'maul_lippe':'Wathan u. a. 2015, EquiFACS, PLoS ONE, Abb. 10A, CC BY 4.0','maul_zunge':'Jebulon, CC0',
'maul_nuestern':'michael warren, CC BY 2.0','maul_flehmen':'Jean Ogden, CC BY 2.0','maul_gaehnen':'Rachel C, CC BY 2.0',
'schweif_locker':'Kerri-Jo Stewart, CC BY 2.0','schweif_hoch':'Heather Moreton, CC BY 2.0','schweif_schlag':'Venturer3, CC BY 3.0','schweif_klemm':'Rob Mitchell, CC0',
'haltung_alarm':'BLM Nevada, gemeinfrei','haltung_doesen':'Heather Moreton, CC BY 2.0','haltung_scharren':'prakash dakhara, CC BY 3.0','haltung_steigen':'Leo Luijten, CC BY 2.0','haltung_ausschlagen':'Xocolatl, gemeinfrei'}
def alle(q,o,nur=()):
  def z(n,am,box,**k):
    if not nur or n in nur:stich(*am,box,o+'/'+n,**k);print(n)
  au1=[(325,612,32,30),(638,606,32,30)]
  z('ohren_vorn',hol('o1',q),(10,170,920),augen=au1,aus_rand=(0,0,0,.22))
  z('ohren_geteilt',ohr_montage(q),(10,170,920),augen=au1,aus_rand=(0,0,0,.22))
  if not nur or 'ohren_drehen' in nur:      # beide Ohrstellungen übereinander = Bewegung
    u,v=[Image.open(o+'/'+x+'.png').convert('RGBA') for x in('ohren_vorn','ohren_geteilt')];Image.blend(u,v,.42).save(o+'/ohren_drehen.png');print('ohren_drehen')
  z('ohren_flach',hol('o5',q,ohne=[[(100,740),(262,740),(285,860),(268,900),(270,1100),(100,1100)]]),(-20,150,940),augen=[(262,492,32,30),(628,515,34,30)],aus_rand=(0,0,0,.22))
  z('ohren_seitlich',hol('narval',q),(-60,80,1020),augen=[(277,570,22,26),(615,577,34,30)],aus_rand=(0,0,0,.2))
  z('ohren_zurueck',hol('marbach',q,nur=[(150,60),(900,60),(900,140),(790,275),(745,300),(712,420),(712,640),(668,790),(560,880),(600,1040),(160,1040)],ohne=[[(560,110),(690,110),(690,232),(640,225),(600,186)]]),(-60,70,1260),augen=[(590,495,62,42),(300,838,70,50)],ton=.34)
  z('augen_zu',hol('fohlen',q,nur=[(600,180),(1160,80),(1200,760),(900,770),(845,745),(800,790),(700,780),(678,700),(668,600),(632,520),(608,440),(612,350),(590,290)]),(420,170,800),augen=[(712,497,40,36),(760,725,70,40)],ziel=[(560,180),(880,180),(960,420),(880,800),(600,810),(560,500)])
  z('augen_weit',hol('weiss',q),(90,250,620),augen=[(492,505,60,40)],rand=40,aus_rand=(.12,.16,.16,.16))
  z('maul_lippe',hol('lippe',q,nur=[(0,0),(900,0),(900,260),(826,300),(846,440),(880,560),(915,660),(934,770),(926,838),(884,896),(850,917),(808,915),(803,938),(770,953),(715,938),(678,905),(655,850),(615,800),(585,725),(555,655),(480,600),(430,535),(300,540),(0,720)],dazu=[(440,300),(700,200),(820,300),(846,450),(880,565),(912,665),(930,770),(920,836),(880,892),(806,912),(770,948),(715,933),(682,900),(662,850),(620,790),(590,720),(560,650),(480,590)]),(170,40,1180),augen=[(795,392,40,30),(900,820,30,46),(770,870,70,70)],aus_rand=(.25,.2,0,0),ton=.34,schwelle=.3,saum=12)
  z('maul_zunge',hol('narval',q),(-30,690,900),augen=[(345,1135,50,70),(510,1125,45,70)],aus_rand=(0,.2,0,0))
  z('maul_nuestern',hol('maulscharf',q,ohne=[[(780,900),(770,640),(745,420),(890,60),(892,892)]]),(-110,-20,1080),augen=[(272,330,90,125)],aus_rand=(0,.16,0,0),ton=.50,luft=1.04,saum=90,haar=.25,schaerfe=.15)
  z('maul_flehmen',hol('flehmen',q),(-330,20,1400),augen=[(140,490,50,40),(583,370,36,36),(590,930,130,125)],rand=46)
  z('maul_gaehnen',hol('gaehnen',q,nur=[(300,0),(1037,0),(1037,900),(700,1000),(540,1130),(340,1110),(320,1000),(352,870),(310,912),(215,880),(212,800),(135,690),(150,600),(330,440),(330,200)]),(-80,10,1440),augen=[(740,392,62,36),(355,650,70,50),(390,960,120,150),(300,850,90,70)],rand=60,ton=.46)
  a,m=hol('turkmen',q);yy,xx=np.mgrid[0:m.shape[0],0:m.shape[1]];g=(a*np.array([.14,.52,.34])).sum(2)
  m=np.where((xx>975)&(yy>440)&(yy<730),m*np.clip((.86-g)/.16,0,1),m)
  z('schweif_locker',(a,m),(-70,10,1290),augen=[(184,146,16,12)],ton=.50,luft=1.05,saum=12)
  z('schweif_hoch',hol('willow',q),(100,40,1140),augen=[(177,226,14,12)])
  z('schweif_schlag',hol('frei',q),(40,-10,1060),augen=[(965,132,16,12)],ton=.40,luft=1.06,saum=5,spiegel=True)
  z('schweif_klemm',hol('nassganz',q),(-45,30,1200),augen=[(975,797,24,18)],ton=.46,luft=1.05,saum=12)
  z('haltung_alarm',hol('weiss',q),(-190,20,1230),augen=[(492,505,50,34),(240,985,50,60)],rand=50,aus_rand=(0,0,0,.18),ton=.46)
  z('haltung_doesen',hol('bailey',q),(0,-30,1300),augen=[(142,270,26,16)],ton=.5)
  z('haltung_scharren',hol('indien',q,ohne=[[(140,95),(215,95),(205,125),(190,170),(140,170)],[(1030,300),(1110,300),(1200,301),(1300,310),(1300,810),(1030,810)]]),(-10,-90,1270),augen=[],ton=.42,luft=1.1,saum=5)
  z('haltung_steigen',hol('konik',q,ohne=[[(0,180),(145,300),(145,410),(108,540),(90,600),(95,900),(0,940)]]),(-30,60,1060),augen=[(197,234,18,14)],ton=.36,saum=16)
  z('haltung_ausschlagen',hol('stute',q,ohne=[[(0,360),(250,370),(262,440),(345,520),(345,640),(390,1000),(0,1022)],[(1012,345),(1070,345),(1070,440),(1030,436),(1012,400)],[(836,500),(960,508),(960,535),(836,535)]]),(150,210,960),ton=.55,augen=[(276,345,12,10)])
def web(o,ziel):      # fertige Bilder klein & grau nach img/, dazu das runde Startbild
  for n in list(QUELLEN)+['ohren_drehen']:Image.open(f'{o}/{n}.png').resize((900,720),Image.LANCZOS).save(f'{ziel}/koerper_{n}.webp',quality=62,method=6,alpha_quality=70)
  i=Image.open(o+'/ohren_vorn.png');b=Image.new('RGB',(1000,1000),'white');b.paste(i,(10,110),i);b.crop((60,60,940,940)).resize((600,600),Image.LANCZOS).save(ziel+'/kreis_koerper.jpg',quality=86)
if __name__=='__main__':alle(sys.argv[1],sys.argv[2],sys.argv[3:]);web(sys.argv[2],R+'img')
