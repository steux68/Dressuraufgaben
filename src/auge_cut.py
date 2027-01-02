"""Pferdeauge (Sisson 1914, Fig. 694 Augapfel & Fig. 692 Augenhoehle) fuer die App freistellen.
Die Zeichnung selbst bleibt unveraendert: nur Papier auf Weiss, Beschriftung & Hilfslinien entfernt.
Aufruf im Repo-Ordner: python3 src/auge_cut.py"""
import cv2, numpy as np
from scipy import ndimage as ndi
import fessel_cut as fc
B = {
'augapfel': dict(
 rand=[(30,540),(200,392),(300,308),(400,241),(500,191),(560,151),(650,108),(740,88),(800,86),(880,96),(960,131),(1020,160),(1052,160),(1068,188),(1115,238),(1205,312),(1295,406),(1350,518),(1372,640),(1367,742),(1335,853),(1285,943),(1205,1034),(1125,1114),(1055,1169),(1027,1202),(1024,1244),(985,1243),(940,1256),(870,1282),(790,1294),(700,1290),(600,1268),(480,1231),(330,1171),(190,1115),(49,1062)],
 zif=[],
 lin=[(993,175,1050,122),(1054,182,1208,138),(1101,398,1182,326,'h'),(1180,328,1234,280,'d'),(1158,523,1362,398),(37,700,193,711),(42,872,376,758),(50,989,240,952),(172,1188,265,1104),(1131,806,1362,976),(1190,908,1297,1065),(999,1044,1075,1113,'h'),(1073,1111,1190,1217,'d'),(941,1232,990,1305)], dunkel=True),
'hoehle': dict(
 rand=[(6,416),(100,404),(240,390),(318,365),(376,316),(405,248),(434,176),(485,110),(556,60),(630,42),(702,55),(747,85),(800,83),(880,75),(942,95),(984,130),(988,160),(1044,200),(1078,250),(1090,268),(1112,270),(1183,295),(1243,345),(1312,380),(1422,392),(1446,456),(1400,486),(1335,526),(1275,596),(1232,655),(1192,725),(1145,795),(1115,865),(1092,942),(1088,1040),(1092,1130),(1102,1232),(1086,1285),(1042,1306),(980,1308),(900,1298),(800,1278),(700,1248),(610,1218),(520,1203),(450,1216),(400,1205),(340,1180),(332,1150),(349,1120),(339,1100),(346,1070),(366,1040),(366,962),(344,893),(295,824),(235,774),(185,694),(145,654),(75,624),(60,592),(14,440)],
 zif=[(536,180,15,18),(886,112,14,16),(957,275,15,17),(838,417,24,18),(896,360,24,17),(1041,370,20,16),(884,558,17,18),(957,556,12,16),(1195,352,14,16),(378,443,13,20),(220,570,15,22),(497,493,15,20),(527,557,15,22),(580,565,12,16),(711,604,12,16),(601,677,12,16),(705,695,12,17),(762,765,20,18),(855,746,11,15),(737,940,15,22),(885,990,20,18),(784,1054,10,17),(710,1086,24,24),(866,1107,14,22),(440,400,20,16),(425,517,11,20),(406,640,15,20),(693,406,6,6),(438,815,7,7)],
 lin=[(527,70,604,145),(408,197,617,312),(257,380,262,408),(841,70,846,165),(965,80,922,192),(1030,122,978,202),(1070,185,1036,222),(1095,200,1037,275),(1118,238,1050,318),(1200,280,1120,370),(897,345,908,327),(1040,355,1043,332),(893,568,900,598),(965,568,975,592),(455,402,535,406),(455,402,580,470),(432,518,470,528),(415,640,430,648),(196,787,245,752),(318,1020,515,838),(318,1022,520,936),(572,985,566,1230),(638,992,568,1230),(770,845,873,972),(842,882,873,972),(742,1008,776,1050),(685,1060,700,1078),(1095,560,1268,620),(1045,548,1222,680),(1017,590,1168,772)], dunkel=True,
 # Stellen, an denen Linien der Zeichnung unter der Beschriftung fortgesetzt werden: (x, y, Radius, Grad)
 br=[(857,746,17,-38),(505,842,13,-65),(485,478,12,-72),(845,886,15,-50),(603,1110,14,-32),(641,1000,13,-42),(450,960,15,-60)])}

def w(a, x, y): return ndi.map_coordinates(a, [np.asarray(y, float), np.asarray(x, float)], order=1, mode='nearest')

def linie(g, l, dunkel):
    breit = len(l) > 4; hell = breit and l[4] == 'h'; l = l[:4]   # 'h' hell, 'd' dunkel, beide mit Rand
    if hell: g *= -1; dunkel = True        # helle Linie: im Negativ suchen
    a = np.array(l, float); d = a[2:]-a[:2]; n = int(np.hypot(*d)); t = np.linspace(0, 1, n*2); q = np.array([-d[1], d[0]])/np.hypot(*d)
    def spur(o0, o1):
        o = o0*(1-t)+o1*t; return a[0]+d[0]*t+q[0]*o, a[1]+d[1]*t+q[1]*o
    best = None
    for o0 in np.arange(-6, 6.5, .5):
        for o1 in np.arange(-6, 6.5, .5):
            x, y = spur(o0, o1); m = w(g, x, y); s = (w(g, x+q[0]*5, y+q[1]*5)+w(g, x-q[0]*5, y-q[1]*5))/2
            v = np.clip(s-m, -10 if dunkel else None, 60); v = (v if dunkel else np.abs(np.clip(v, -60, 60))).mean()-.15*(abs(o0)+abs(o1))
            if best is None or v > best[0]: best = (v, o0, o1)
    x, y = spur(*best[1:]); z = np.zeros_like(g); c = np.zeros_like(g)
    R = 7.
    L = [np.median([w(g, x+q[0]*v*r, y+q[1]*v*r) for r in ((7, 8, 9) if breit else (5, 6, 7))], 0) for v in (-1, 1)]
    # entlang der Linie nur leicht glaetten, damit kreuzende Linien scharf bleiben
    yy, xx = np.mgrid[0:g.shape[0], 0:g.shape[1]]; u = ((xx-x[0])*d[0]+(yy-y[0])*d[1])/(d@d); pos = np.clip(u, 0, 1)*(len(t)-1)
    cx, cy = np.interp(pos, np.arange(len(t)), x), np.interp(pos, np.arange(len(t)), y); k = (xx-cx)*q[0]+(yy-cy)*q[1]
    m = (np.abs(k) <= (6.2 if breit else 4.2)) & (u > -.01-3/n) & (u < 1.01+3/n)
    l0, l1 = np.interp(pos[m], np.arange(len(t)), L[0]), np.interp(pos[m], np.arange(len(t)), L[1]); f = l0+(l1-l0)*(k[m]+(7 if breit else 5))/(14 if breit else 10)
    alt = g[m]; dif = f-alt; weg = np.ones_like(dif, bool) if breit else (dif > 9) if dunkel else (np.abs(dif) > 9)
    M = np.zeros_like(g, bool); M[m] = weg; M = ndi.binary_dilation(M, iterations=1) & m; F = np.zeros_like(g); F[m] = f
    korn = g-cv2.GaussianBlur(g, (0, 0), 2.); sx, sy = int(round(q[0]*(16 if breit else 11))), int(round(q[1]*(16 if breit else 11))); K = np.clip(np.roll(korn, (sy, sx), (0, 1)), -16, 16)
    g[M] = (F+K*.8)[M]
    if hell: g *= -1
    return best

def ziffer(g, z):
    x, y, a, b = z; s = np.s_[y-b-6:y+b+7, x-a-6:x+a+7]; p = g[s]; loc = cv2.GaussianBlur(cv2.morphologyEx(p, cv2.MORPH_CLOSE, np.ones((9, 9))), (0, 0), 4)
    bh = cv2.morphologyEx(p, cv2.MORPH_BLACKHAT, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15)))
    m = (bh > 30) & (p < np.minimum(loc-28, 92)); rand = np.zeros_like(m); rand[6:-6, 6:-6] = 1; m &= rand
    L, n = ndi.label(m, np.ones((3, 3))); sz = ndi.sum(m, L, range(1, n+1)) if n else []
    k = np.isin(L, [i+1 for i, q in enumerate(sz) if q > 9]); k = ndi.binary_dilation(k, np.ones((3, 3)), iterations=2)
    f = p.copy(); f[k] = np.median(p[~k]); q = cv2.medianBlur(p, 5); f0 = np.where(k, f, q)
    for _ in range(600):
        f0[k] = cv2.blur(f0, (3, 3))[k]
    korn = p-cv2.GaussianBlur(p, (0, 0), 2.); best = None
    for dy, dx in ((b+6, 0), (-b-6, 0), (0, a+8), (0, -a-8)):
        K = (g-cv2.GaussianBlur(g, (0, 0), 2.))[y-b-6+dy:y+b+7+dy, x-a-6+dx:x+a+7+dx]
        if K.shape == p.shape and (best is None or abs(K.std()-korn[~k].std()) < best[0]): best = (abs(K.std()-korn[~k].std()), K)
    p[k] = (f0+np.clip(best[1], -20, 20))[k]

if __name__ == '__main__':
    for n, c in B.items():
        g = cv2.imread(f'img/quellen/auge_{n}_sisson.jpg', 0).astype(np.float32)
        papier = np.median(g[20:60, 20:300]); H, W = g.shape
        for z in c['zif']: ziffer(g, z)
        for l in c['lin']: linie(g, l, c['dunkel'])
        for x, y, r, gr in c.get('br', []):
            e = (x, y-42, r, gr, 1, 1); fc.BR = {'z': [e]}; fc.X0 = {'z': 18}; fc.bruecke(g, None, *e)
        o = np.clip((g-24)*255/(papier-6-24), 0, 255)
        a = np.zeros((H, W), np.uint8); cv2.fillPoly(a, [np.array(c['rand'], np.int32)], 255); a = cv2.GaussianBlur(a.astype(np.float32)/255, (0, 0), 2)
        o = o*a+255*(1-a)
        o = cv2.copyMakeBorder(o, 40, 40, 60, 60, cv2.BORDER_CONSTANT, value=255)
        cv2.imwrite(f'img/auge_{n}.jpg', o.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 88, cv2.IMWRITE_JPEG_PROGRESSIVE, 1]); print(n, o.shape, papier)
