"""Trense & Sattel auf Dittrichs Pferd, alles in einer Schraffur (01.01.2027).
Aufruf: python3 src/stich_pferd.py /tmp/pferd [t|s] (Ordner muss es geben); trense_pferd.webp & sattel_pferd.webp danach nach img/.
Koordinaten = Pixel von img/pferd_seite_haut.jpg, gespiegelt (wie in stich_reiter.py)."""
import sys,os,inspect,numpy as np
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
sys.path.insert(0,R+'src')
import stich as S
from PIL import Image
AUS=(sys.argv[1] if len(sys.argv)>1 else '/tmp/pferd').rstrip('/')+'/'
def werkzeug(ox,oy,w,h,k,ab):        # Pferd aus stich_reiter.py, aber mit eigenem Ausschnitt & eigener Strichweite
  q=open(R+'src/stich_reiter.py').read().split("import cv2\n")[0].replace("OX,OY,W,H=215,-190,1210,1030",f"OX,OY,W,H={ox},{oy},{w},{h}").replace("K=float(sys.argv[1]) if len(sys.argv)>1 else 2",f"K={k}").replace("AB=3.3",f"AB={ab}")
  d={'__file__':R+'src/stich_reiter.py'};exec(q,d);return d
def auf(p,B,br):
  a=np.zeros((B.H,B.W,4),'uint8');a[...,:3]=(255-B.ink*(255-26))[...,None];a[...,3]=B.da*255;p.alpha_composite(Image.fromarray(a).resize(br,3))

def trense():
  ox,oy,w,h=1002,4,420,357;d=werkzeug(ox,oy,w,h,5,2.1);p=d['pferd']()
  q=3.;B=S.Blatt(w*3,h*3,k=2,ab=5);T=lambda P:[((x-ox)*q,(y-oy)*q) for x,y in P]
  R_=lambda P,b,**k:B.riemen(T(P),b*q,boden=.5,**k)
  R_([(1306,301),(1262,317),(1180,327),(1090,324),(1000,312)],7.6,ton=.40)                       # Zügel
  R_([(1194,97),(1185,140),(1178,195),(1176,240),(1183,272)],5.6,ton=.42)                       # Kehlriemen
  R_([(1194,98),(1204,132),(1217,172),(1234,209),(1256,239),(1277,256)],4.8,ton=.42)            # Nasenriemen, Halteriemen
  R_([(1352,212),(1328,228),(1300,244),(1281,254),(1271,270),(1263,297)],10.4,ton=.46)          # Nasenriemen
  R_([(1194,98),(1206,126),(1221,162),(1240,202),(1264,240),(1302,291)],8.5,ton=.42)            # Backenstück
  R_([(1198,107),(1220,114),(1248,114),(1275,107)],9,ton=.46)                                   # Stirnriemen
  R_([(1182,79),(1188,88),(1197,103)],14,ton=.46,naht=False)                                    # Genickstück
  X=lambda x,y,b,a,c=1.8:B.schnalle((x-ox)*q,(y-oy)*q,b*q,a,c)
  X(1227,175,8.5,64);X(1177.5,212,5.8,92,1.4);X(1245,225,4.8,54,1.3);X(1269,275,8.5,110,1.6)
  B.roehre(T([(1306,301),(1314,302),(1330,308)]),[3.8*q,4.1*q,2.8*q])
  B.roehre(T(S.kreis(1308,301,16)),2.5*q,zu=True,boden=.5)
  B.riemen(T([(1299,287),(1303,291.5)]),9.4*q,naht=False);B.riemen(T([(1289,307),(1294,305)]),9*q,naht=False)
  for x,y,a in((1281,263,53),(1262,317,162)):
    u=np.radians(a);n=np.array([-np.sin(u),np.cos(u)])*5.4;B.roehre(T([(x-n[0],y-n[1]),(x+n[0],y+n[1])]),1.5*q,flach=.3,glatt=False,ow=1.2)
  # Auge, Nüster & Schopf weich aus Dittrichs Blatt, Auge & Nüster kräftiger: Schraffur ist dafür zu grob
  i=S.Image.open(R+'img/pferd_seite_haut.jpg').convert('L').transpose(0);c=Image.new('L',(w,h),255);c.paste(i,(-ox,-oy));c=c.resize(p.size,3)
  a=np.asarray(c)/255.;a=np.clip(a+.9*(a-S.gf(a,7)),0,1);k=p.width/w;yy,xx=np.mgrid[:p.height,:p.width];X=xx/k+ox;Y=yy/k+oy;v=np.asarray(p.convert('L')).astype(float)
  fl=lambda x,y,rx,ry,n=2:np.exp(-(((X-x)/rx)**2+((Y-y)/ry)**2)**n)
  for m,lo,hi,du in((fl(1245,158,23,16),.16,.80,28),(fl(1369,287,20,20),.14,.78,34),(fl(1281,84,21,25,3),.05,1.,95)):
    q=du+(255-du)*np.clip((a-lo)/(hi-lo),0,1);v=v*(1-m)+q*m
  p=Image.fromarray(v.clip(0,255).astype('uint8')).convert('RGBA')
  auf(p,B,p.size);return p

def sattel():
  ox,oy,w,h=322,268,660,562;d=werkzeug(ox,oy,w,h,3,3.0);p=d['pferd']();m=np.asarray(p.convert('L'))
  f=AUS+'s.webp';S.sattel(f,1640,True,True,bug=96);s=Image.open(f).convert('RGBA');z=.471*3*820/1640;s=s.resize((int(s.width*z),int(s.height*z)),3)
  g=Image.new('RGBA',p.size);g.paste(s,(int((432-ox)*3),int((304-oy)*3)))
  from scipy.ndimage import binary_fill_holes,binary_closing
  k=binary_fill_holes(binary_closing(m<250,iterations=9));Y=np.arange(m.shape[0])[:,None]/3+oy
  a=np.asarray(g).copy();a[...,3]=np.where((Y>640)&~k,0,a[...,3]);p.alpha_composite(Image.fromarray(a));return p   # Gurt endet am Bauch
if __name__=='__main__':
  if 's' not in sys.argv[2:]:trense().convert('RGB').resize((1680,1428),3).save(AUS+'trense_pferd.webp',quality=80,method=6)
  if 't' not in sys.argv[2:]:sattel().convert('RGB').resize((1680,1431),3).save(AUS+'sattel_pferd.webp',quality=80,method=6)
