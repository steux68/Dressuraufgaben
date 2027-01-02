"""Huf von unten (Sisson 1914, Fig. 713; Dittrich, Tafel 13, Fig. 47) & Huf von oben (Sisson, Fig. 714) freistellen.
Die Zeichnung selbst bleibt unveraendert: nur Papier auf Weiss, Zahlen & Druckkratzer entfernt.
Aufruf im Repo-Ordner: python3 src/huf_cut.py"""
import cv2, numpy as np
from scipy import ndimage as ndi
# z: (x, y, halbe Breite, halbe Hoehe, 'h' helle / 'd' dunkle / 'b' beide, Richtung der Linien in Grad oder None)
B = {
'huf_barhuf': dict(q='huf_barhuf_sisson', rest=(20, 105, 1448, 1725), skal=1050/1396,
 z=[(470, 191, 24, 18, 'd', None), (1058, 177, 24, 18, 'd', None), (744, 347, 17, 22, 'h', 90), (527, 587, 17, 22, 'h', 62), (977, 621, 17, 22, 'h', -62),
    (1210, 541, 15, 21, 'h', None), (1068, 745, 17, 19, 'b', -45), (1227, 697, 26, 22, 'b', None), (739, 1055, 15, 21, 'h', 90), (739, 1317, 17, 20, 'd', None),
    (728, 1527, 15, 18, 'h', 0), (736, 1578, 19, 20, 'd', 'k'), (728, 1659, 14, 20, 'h', None), (718, 952, 34, 24, 'h', 90), (832, 1318, 40, 16, 'h', None),
    (850, 1548, 76, 12, 'h', 90), (680, 1661, 13, 7, 'h', None), (776, 1668, 14, 6, 'h', None), (815, 1050, 14, 12, 'h', None), (1020, 320, 26, 12, 'h', None)]),
'huf_eisen': dict(q='huf_eisen_dittrich', rest=(262, 190, 1378, 1556), skal=1050/1084, weg=[(0, 1000), (200, 1000), (300, 1290), (460, 1480), (460, 1650), (0, 1650)],
 z=[(999, 1143, 10, 9, 'd', None), (951, 1341, 7, 6, 'd', None), (757, 837, 5, 5, 'h', None), (1023, 533, 5, 5, 'h', None)]),
'huf_oben': dict(q='huf_oben_sisson', rest=(30, 85, 1090, 1380), skal=1.04,
 z=[(547, 317, 15, 19, 'd', 90), (383, 373, 18, 17, 'd', 82), (327, 408, 15, 20, 'd', 'k'), (540, 751, 14, 17, 'd', None), (312, 946, 26, 22, 'd', None), (328, 932, 7, 7, 'd', None),
    (546, 1022, 16, 21, 'd', None), (524, 1182, 12, 19, 'd', None), (552, 987, 5, 5, 'h', None)]),
}

def weg(g, x, y, a, b, art, gr, roh=None):
    R = 24; s = np.s_[y-b-R:y+b+R+1, x-a-R:x+a+R+1]; p = g[s]; kern = np.zeros(p.shape, bool); kern[R:-R, R:-R] = 1
    aus = p[~kern]; glatt = cv2.GaussianBlur(p, (0, 0), .7); m = np.zeros_like(kern)
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (19, 19))
    if art in 'hb': m |= cv2.morphologyEx(glatt, cv2.MORPH_TOPHAT, k) > (38 if min(a, b) > 12 else 26)
    if art in 'db': m |= cv2.morphologyEx(glatt, cv2.MORPH_BLACKHAT, k) > min(46 if art == 'd' else 52, .42*np.median(aus)-4)
    m &= kern; L, n = ndi.label(m, np.ones((3, 3)))
    if n:
        sz = ndi.sum(m, L, range(1, n+1)); m = np.isin(L, [i+1 for i, q in enumerate(sz) if q >= max(6, .12*max(sz))])
    if not m.any(): print('leer', x, y); return 0
    m = ndi.binary_dilation(m, np.ones((3, 3)), iterations=2)
    f = p.copy()
    if gr == 'k':      # aus der unmittelbaren Nachbarschaft derselben Schraffur, beste Passung am Rand
        ring = ndi.binary_dilation(m, iterations=7) & ~m; best = None
        for dy in range(-46, 47):
            for dx in range(-60, 61):
                if abs(dy) < 2*b*.8 and abs(dx) < 2*a*.8+6: continue
                K = g[y-b-R+dy:y+b+R+1+dy, x-a-R+dx:x+a+R+1+dx]; e = np.abs((K-p)[ring]-np.median((K-p)[ring])).mean()
                if best is None or e < best[0]: best = (e, K-np.median((K-p)[ring]), dx, dy)
        w = cv2.GaussianBlur(ndi.binary_dilation(m, iterations=1).astype(np.float32), (0, 0), 1); w[m] = 1; f = best[1]*w+p*(1-w)
    elif gr is None:
        f[m] = np.median(p[~m]); t = np.where(m, f, cv2.medianBlur(p, 5))
        for _ in range(800): t[m] = cv2.blur(t, (3, 3))[m]
        # Korn aus der glattesten Nachbarschaft, damit die Stelle nicht wie ein Fleck wirkt
        best = None
        for dy, dx in ((2*b+8, 0), (-2*b-8, 0), (0, 2*a+8), (0, -2*a-8)):
            K = g[y-b-R+dy:y+b+R+1+dy, x-a-R+dx:x+a+R+1+dx]
            if K.shape != p.shape: continue
            K = K-cv2.GaussianBlur(K, (0, 0), 3.); q = np.abs(K[m]).max()
            if best is None or q < best[0]: best = (q, K)
        f[m] = (t+np.clip(best[1], -28, 28))[m]
    else:
        d = np.array([np.cos(np.radians(gr)), np.sin(np.radians(gr))]); ys, xs = np.where(m); H, W = p.shape
        def hole(v):
            o = np.zeros(len(ys)); dist = np.zeros(len(ys))
            for i, (yy, xx) in enumerate(zip(ys, xs)):
                for r in range(1, 90):
                    u, w = int(round(yy+v*d[1]*r)), int(round(xx+v*d[0]*r))
                    if not (0 <= u < H and 0 <= w < W): r = 89; u, w = np.clip(u, 0, H-1), np.clip(w, 0, W-1); break
                    if not m[u, w]: break
                # etwas weiter aussen gespiegelt lesen, das haelt das Korn
                u2, w2 = int(round(yy+v*d[1]*(2*r-1))), int(round(xx+v*d[0]*(2*r-1)))
                o[i] = p[u2, w2] if 0 <= u2 < H and 0 <= w2 < W and not m[u2, w2] else p[u, w]; dist[i] = r
            return o, dist
        o1, r1 = hole(1); o2, r2 = hole(-1); f[m] = (o1*r2+o2*r1)/(r1+r2)
    p[:] = f; return int(m.sum())

if __name__ == '__main__':
    for n, c in B.items():
        g = cv2.imread(f"img/quellen/{c['q']}.jpg", 0).astype(np.float32); x0, y0, x1, y1 = c['rest']
        if 'weg' in c: cv2.fillPoly(g, [np.array(c['weg'], np.int32)], 255)
        papier = np.median(np.r_[g[y0:y0+40, x0+5:x0+60].ravel(), g[y0:y0+40, x1-60:x1-5].ravel()])
        for z in c['z']: weg(g, *z)
        o = np.clip((g-26)*255/(papier-5-26), 0, 255)
        # Papier aussen: zusammenhaengend hell, mit 3 px Abstand zur Zeichnung
        hell = cv2.GaussianBlur(o, (0, 0), 1.2) > 236; hell[:y0] = hell[y1:] = True; hell[:, :x0] = hell[:, x1:] = True
        L, k = ndi.label(hell); a = L == L[0, 0]; a = ndi.binary_opening(a, np.ones((9, 9))); rest, k = ndi.label(~a); sz = ndi.sum(~a, rest, range(1, k+1)); innen = ndi.binary_fill_holes(rest == int(np.argmax(sz))+1)
        innen = cv2.GaussianBlur(ndi.binary_dilation(innen, iterations=2).astype(np.float32), (0, 0), 1.2); o = o*innen+255*(1-innen)
        o = o[y0:y1, x0:x1]; s = c['skal']; o = cv2.resize(o, None, fx=s, fy=s, interpolation=cv2.INTER_AREA if s < 1 else cv2.INTER_CUBIC)
        W, H = 1460, 1420; h, w = o.shape; v = np.full((H, W), 255, np.float32); X, Y = (W-w)//2, (H-h)//2; v[Y:Y+h, X:X+w] = o.clip(0, 255)
        cv2.imwrite(f'img/{n}.jpg', v.astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 88, cv2.IMWRITE_JPEG_PROGRESSIVE, 1]); print(n, (w, h), X, Y, s, papier)
