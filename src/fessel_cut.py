"""Fessel (Dittrich, Tafel 17, Fig. 68-70) fuer die App freistellen.
Die Zeichnung selbst bleibt unveraendert: nur Papier auf Weiss, Nummern & Hilfslinien entfernt.
Aufruf im Repo-Ordner: python3 src/fessel_cut.py"""
import cv2, numpy as np
from scipy import ndimage as ndi
S = cv2.imread('img/quellen/fessel_dittrich_tafel17.jpg', 0)
Z = 1/.6                                    # Masse unten in 0,6-facher Groesse gemessen
W, H = 960, 1520
# Ziffern: (Mitte x, Mitte y, halbe Breite, halbe Hoehe); Linien: (x0,y0,x1,y1)
ZI = {'a': [(490,111,10,9),(442,142,10,9),(413,170,7,9),(385,346,7,11),(347,437,10,9),(280,583,8,11),(275,667,13,11),(200,761,15,11),(160,806,11,9)],
 'b': [(785,141,11,9),(817,198,6,10),(852,166,6,8),(852,212,11,10),(879,141,10,9),(925,129,10,9),(815,344,8,11),(902,328,11,9),(796,435,9,9),(767,508,7,10),(811,575,10,9),(723,590,8,10),(708,612,7,8),(764,604,12,9),(772,689,8,10),(651,695,6,11),(673,716,10,9),(602,755,9,11),(903,542,12,11)],
 'c': [(1316,81,8,9),(1355,132,9,9),(1386,169,8,9),(1212,149,8,9),(1235,203,5,10),(1264,216,5,11),(1342,363,7,9),(1260,408,7,10),(1419,371,7,7),(1199,510,7,10),(1412,478,11,10),(1257,563,11,10),(1171,636,7,10),(1243,657,9,8),(1125,666,7,9),(1113,735,7,11),(1168,746,10,10),(1249,743,13,10),(1063,764,8,11),(1007,778,13,11),(1090,844,12,11)]}
LI = {'a': [(493,330,604,330),(510,435,598,435),(205,466,327,466),(363,650,450,650),(0,836,40,834),(120,819,152,811),(167,810,192,831)],
 'b': [(700,193,768,191),(941,140,1042,140),(966,304,1048,304),(914,325,939,325),(912,441,1036,441),(640,470,770,470),(838,541,890,541),(833,590,902,590),(808,645,912,645)],
 'c': [(995,667,1066,666)]}
TXT = {'a': [(578,318,604,342),(574,423,598,447),(205,454,232,478),(427,638,450,662),(0,822,20,850)],
 'b': [(700,182,724,204),(1018,128,1042,152),(1026,292,1050,316),(1014,430,1036,452),(638,458,664,482),(897,546,918,556),(878,578,902,602),(888,634,912,658)],
 'c': [(994,655,1019,679)]}
X0 = {'a': 30, 'b': 478, 'c': 923}           # Zehenspitze links; alle drei Figuren haben denselben Massstab

# Stellen, an denen eine Ziffer oder Hilfslinie eine Linie der Zeichnung verdeckt:
# (x, y, Radius in px des Ausschnitts, ungefaehre Richtung in Grad, Kruemmung erlaubt, ganze Flaeche)
BR = {'a': [(627, 1037, 10, 60, 0, 1)],
 'b': [(418, 742, 9, -66, 0, 1), (645, 941, 9, -62, 0, 1), (681, 861, 10, -60, 0, 1), (639, 1032, 9, 55, 0, 1), (611, 1030, 9, 50, 0, 1), (784, 694, 9, -52, 0, 1)],
 'c': [(592, 640, 19, 8, 1, 0), (444, 1014, 19, 20, 1, 0), (347, 1182, 25, 35, 1, 0), (506, 206, 21, 89, 0, 0), (798, 240, 21, 81, 0, 0), (856, 575, 19, 90, 0, 0), (577, 896, 19, -58, 0, 0), (838, 742, 22, -35, 0, 0)]}

def glatt(B, mk):
    """Fuellt die Luecken wie eine gespannte Haut: kein Wert heller oder dunkler als der Rand."""
    f = B.astype(np.float32).copy(); q = cv2.medianBlur(B, 5).astype(np.float32); m = mk > 0
    L, n = ndi.label(m)
    for sl in ndi.find_objects(L):
        y0, y1, x0, x1 = max(sl[0].start-3, 0), sl[0].stop+3, max(sl[1].start-3, 0), sl[1].stop+3
        w = q[y0:y1, x0:x1].copy(); mm = m[y0:y1, x0:x1]; w[mm] = w[~mm].mean()
        for _ in range(500):
            w2 = cv2.blur(w, (3, 3)); w[mm] = w2[mm]
        f[y0:y1, x0:x1][mm] = w[mm]
    return f

def bruecke(g, mk, x, y, r, grad, kr, voll):
    """Setzt Linien ueber die Luecke fort: Werte links & rechts der Luecke entlang derselben Kurve mischen."""
    k0 = [k for k in BR if (x, y, r, grad, kr, voll) in BR[k]][0]; X, Y = x+int(X0[k0]*Z)-30, y+42
    src = g.copy(); q = np.arange(-r-2, r+3, 1.0)
    def kurve(t, n, th, ka):                 # t laengs, n quer
        return X+t*np.cos(th)-(n+ka*t*t/2)*np.sin(th), Y+t*np.sin(th)+(n+ka*t*t/2)*np.cos(th)
    def wert(px, py): return ndi.map_coordinates(src, [py, px], order=1)
    R = r+3; best = None
    for dth in np.radians(np.arange(-26, 27, 1.0)):
        for ka in (np.linspace(-.024, .024, 49) if kr else [0]):
            th = np.radians(grad)+dth
            M = np.array([wert(*kurve(np.full_like(q, v*(R+d)), q, th, ka)) for v in (-1, 1) for d in range(0, 15, 2)])
            e = 1-M.std(0).mean()/max(M.mean(0).std(), 1)
            if best is None or e > best[0]: best = (e, th, ka)
    e, th, ka = best
    yy, xx = np.mgrid[Y-r-4:Y+r+5, X-r-4:X+r+5]; dx, dy = xx-X, yy-Y
    t = dx*np.cos(th)+dy*np.sin(th); n = -dx*np.sin(th)+dy*np.cos(th)-ka*t*t/2
    def seite(v): return np.mean([wert(*kurve(np.full(t.shape, v*(R+d)), n, th, ka)) for d in (0., 1., 2., 3.)], 0)
    u = np.clip((t+R)/(2*R), 0, 1); f = seite(-1)*(1-u)+seite(1)*u
    rng = np.random.default_rng(3); f += rng.normal(0, 3, f.shape)
    m = (dx**2+dy**2 <= r*r).astype(np.float32)
    if not voll: m *= cv2.dilate(mk, np.ones((3, 3), np.uint8))[Y-r-4:Y+r+5, X-r-4:X+r+5] > 0
    m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1)
    g[Y-r-4:Y+r+5, X-r-4:X+r+5] = src[Y-r-4:Y+r+5, X-r-4:X+r+5]*(1-m)+f*m
    print(k0, x, y, 'Passung %.2f' % e, 'Grad %.0f' % np.degrees(th), 'Kr %.3f' % ka)

def figur(k):
    g = S.astype(np.float32).copy(); h, w = g.shape
    bh = cv2.morphologyEx(S, cv2.MORPH_BLACKHAT, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15)))
    loc = cv2.GaussianBlur(cv2.morphologyEx(S, cv2.MORPH_CLOSE, np.ones((9, 9))), (0, 0), 5)
    mk = np.zeros_like(S)
    for x, y, a, b in ZI[k]:
        s = np.s_[int((y-b)*Z):int((y+b)*Z), int((x-a)*Z):int((x+a)*Z)]
        t = np.zeros_like(S); t[s] = ((bh[s] > 34) & (S[s] < loc[s]-30))*255
        t = cv2.morphologyEx(t, cv2.MORPH_CLOSE, np.ones((3, 3)))
        L, n = ndi.label(t > 0, np.ones((3, 3)))
        sz = ndi.sum(t > 0, L, range(1, n+1)) if n else []
        for i, q in enumerate(sz):
            if q > 14: mk[L == i+1] = 255
    mk = cv2.dilate(mk, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
    B = S.copy()
    for a, b, c, d in LI[k]:
        if abs(d-b) > 6:                     # schraege Linie (Hufnaegel)
            t = np.zeros_like(S); cv2.line(t, (int(a*Z), int(b*Z)), (int(c*Z), int(d*Z)), 255, 9)
            t = ((t > 0) & (bh > 22)).astype(np.uint8)*255; mk |= cv2.dilate(t, np.ones((3, 3), np.uint8)); continue
        # waagrechte Hilfslinie: echte Lage suchen, dann nur diese 5-7 Zeilen senkrecht ueberbruecken
        xs = np.arange(int(a*Z), int(c*Z)); r = np.arange(-9, 10); best_ = None
        for o0 in r:
            for o1 in r:
                ys = np.round(np.linspace(b*Z+o0, d*Z+o1, len(xs))).astype(int)
                v = np.minimum(bh[ys, xs], 60).mean()
                if best_ is None or v > best_[0]: best_ = (v, ys)
        ys = best_[1]
        for x, y in zip(xs, ys):
            o, u = float(np.median(S[y-6:y-3, max(x-1, 0):x+2])), float(np.median(S[y+4:y+7, max(x-1, 0):x+2]))
            for i in range(-3, 4):
                q = (i+4)/8; B[y+i, x] = np.clip(o*(1-q)+u*q+(float(S[y-8-i, x])-float(np.median(S[y-12:y-4, x])))*.7, 0, 255)
    # glatte Helligkeit aus der Umgebung, Druckkorn aus dem Nachbarstueck
    f = glatt(B, mk)
    lo = cv2.GaussianBlur(f, (0, 0), 2.2); hi = f-lo
    best = np.zeros_like(hi); ok = np.zeros_like(mk, bool)
    for dx, dy in ((0, 26), (0, -26), (26, 0), (-26, 0), (30, 30), (-30, -30), (0, 42), (0, -42)):
        M = np.float32([[1, 0, dx], [0, 1, dy]])
        hs = cv2.warpAffine(hi, M, (w, h)); ms = cv2.warpAffine(mk, M, (w, h)) > 0
        n = (mk > 0) & ~ok & ~ms & (np.abs(hs) < 22); best[n] = hs[n]; ok |= n
    m = cv2.GaussianBlur((mk > 0).astype(np.float32), (0, 0), .8)[...]
    m = np.maximum(m, (mk > 0).astype(np.float32))
    g = B*(1-m)+(lo+best)*m
    for r in BR[k]: bruecke(g, mk, *r)
    for a, b, c, d in TXT[k]:
        g[int(b*Z):int(d*Z), int(a*Z):int(c*Z)] = 238
    x0 = int(X0[k]*Z)-30; y0 = 42
    c = np.full((H, W), 238, np.float32)
    sx = max(0, x0); e = g[y0:y0+H, sx:x0+W]; c[:e.shape[0], sx-x0:sx-x0+e.shape[1]] = e
    return c, x0, y0, mk

def weiss(c, k, x0, y0):
    """Papier wird reines Weiss; die Tonwerte der Zeichnung werden nur gleichmaessig gestreckt."""
    o = np.clip((c-32)*255/(226-32), 0, 255)
    b = cv2.GaussianBlur(c, (0, 0), 3)
    nah = ndi.binary_dilation(ndi.binary_opening(b < 219, np.ones((3, 3))), iterations=7)
    L, n = ndi.label(nah); sz = ndi.sum(nah, L, range(1, n+1))
    keep = np.isin(L, [i+1 for i, q in enumerate(sz) if q > 2500])
    a = cv2.GaussianBlur(keep.astype(np.float32), (0, 0), 3)
    return o*a+255*(1-a)

if __name__ == '__main__':
    for k, n in (('a', 'haut'), ('b', 'sehnen'), ('c', 'schnitt')):
        c, x0, y0, mk = figur(k)
        P = lambda pts: (np.array([[(x*Z-x0), (y*Z-y0)] for x, y in pts])).astype(np.int32)
        t = np.zeros((H, W), np.uint8)       # Nachbarfiguren weg
        if k == 'a': cv2.fillPoly(t, [P([(600, 0), (600, 960), (466, 960), (466, 740), (560, 600), (560, 0)])], 255)
        if k == 'b': cv2.fillPoly(t, [P([(430, 0), (430, 960), (477, 960), (474, 820), (486, 770), (560, 660), (560, 600), (600, 0)])], 255); cv2.fillPoly(t, [P([(920, 860), (1060, 600), (1060, 1000), (920, 1000)])], 255)
        if k == 'c': cv2.fillPoly(t, [P([(900, 0), (1060, 0), (1000, 650), (915, 800), (915, 960), (900, 960)])], 255)
        cv2.fillPoly(t, [P([(0, 918), (1700, 918), (1700, 1000), (0, 1000)])], 255)
        c[t > 0] = 238
        o = weiss(c, k, x0, y0)
        if k == 'a':                          # Bodenschatten laeuft nach rechts weich aus
            xx = (np.arange(W)+x0)/Z; f = np.clip((xx-420)/42, 0, 1)[None, :]; yy = (np.arange(H)+y0)/Z
            f = f*np.clip((yy-745)/20, 0, 1)[:, None]; o = o*(1-f)+255*f
        o = cv2.copyMakeBorder(o.astype(np.float32), 0, 0, 150, 150, cv2.BORDER_CONSTANT, value=255)   # Rand fuer die Namen
        cv2.imwrite(f'img/fessel_{n}.jpg', o.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 88, cv2.IMWRITE_JPEG_PROGRESSIVE, 1])
        print(n, x0, y0)
