"""Nerven & Gefaesse am Fuss (Sisson 1914, Fig. 572, nach Schmaltz) fuer die App freistellen.
Die Zeichnung selbst bleibt unveraendert: nur Papier auf Weiss, Hilfslinien entfernt, oben am Roehrbein abgeschnitten.
Aufruf im Repo-Ordner: python3 src/nerven_cut.py"""
import cv2, numpy as np
from scipy import ndimage as ndi
RAND = [(336,-5),(337,225),(331,290),(337,420),(330,560),(329,700),(322,800),(306,880),(296,940),(288,1000),(268,1070),(240,1145),(210,1225),(196,1240),(158,1282),(154,1300),(164,1345),(135,1410),(90,1480),(44,1543),(50,1560),(100,1565),(200,1554),(320,1527),(420,1496),(500,1461),(575,1415),(600,1405),(690,1383),(745,1349),(768,1310),(764,1280),(735,1235),(690,1190),(640,1145),(600,1115),(574,1094),(583,1020),(596,940),(620,860),(650,780),(690,708),(705,715),(700,800),(712,800),(760,735),(785,690),(797,620),(790,580),(765,545),(752,548),(760,470),(752,390),(735,280),(715,150),(700,-5)]
LIN = [(576,77,712,76),(530,183,722,181),(675,291,742,290),(634,398,758,398),(650,495,764,495),(610,607,697,606),(693,599,798,599,'h'),(533,726,688,724),(684,723,776,722,'h'),(606,838,640,838),(322,379,446,373),(322,497,354,495),(322,604,510,600),(316,804,502,797),(262,1078,392,1073),(150,1318,166,1318),(140,1404,204,1403),(598,1165,672,1160)]

def w(a, x, y): return ndi.map_coordinates(a, [np.asarray(y, float), np.asarray(x, float)], order=1, mode='nearest')

def linie(c, l):
    g = c.mean(2); hell = len(l) > 4; a = np.array(l[:4], float); s = -1 if hell else 1
    d = a[2:]-a[:2]; n = np.hypot(*d); t = np.linspace(0, 1, int(n)*2); q = np.array([-d[1], d[0]])/n; best = None
    for o0 in np.arange(-7, 7.5, .5):
        for o1 in np.arange(-7, 7.5, .5):
            o = o0*(1-t)+o1*t; x, y = a[0]+d[0]*t+q[0]*o, a[1]+d[1]*t+q[1]*o
            v = s*((w(g, x+q[0]*7, y+q[1]*7)+w(g, x-q[0]*7, y-q[1]*7))/2-w(g, x, y)); v = np.clip(v, -20, 70).mean()-.1*(abs(o0)+abs(o1))
            if best is None or v > best[0]: best = (v, x, y)
    v, x, y = best; yy, xx = np.mgrid[0:g.shape[0], 0:g.shape[1]]
    u = ((xx-x[0])*d[0]+(yy-y[0])*d[1])/(d@d); pos = np.clip(u, 0, 1)*(len(t)-1); I = np.arange(len(t))
    k = (xx-np.interp(pos, I, x))*q[0]+(yy-np.interp(pos, I, y))*q[1]; m = (np.abs(k) <= 5.5) & (u > -3/n) & (u < 1+3/n)
    F = np.stack([(lambda A, B: np.interp(pos[m], I, A)*(6.5-k[m])/13+np.interp(pos[m], I, B)*(6.5+k[m])/13)(*[np.median([w(c[..., j], x+q[0]*z*r, y+q[1]*z*r) for r in (6.5, 7.5, 8.5)], 0) for z in (-1, 1)]) for j in range(3)], 1)
    alt = c[m]; weg = s*(F.mean(1)-alt.mean(1)) > 10; M = np.zeros(g.shape, bool); M[m] = weg; M = ndi.binary_dilation(M, iterations=1) & m; W = np.zeros_like(c); W[m] = F
    a_ = cv2.GaussianBlur(M.astype(np.float32), (0, 0), .7)[..., None]; a_ = np.maximum(a_, M[..., None]); a_[~m] = 0; c[:] = c*(1-a_)+W*a_

if __name__ == '__main__':
    c = cv2.imread('img/quellen/nerven_schmaltz_sisson.jpg').astype(np.float32); pap = np.median(c[40:300, 120:300].reshape(-1, 3), 0); print('Papier', pap)
    for l in LIN: linie(c, l)
    o = np.clip((c/pap-.07)/(.97-.07), 0, 1)*255
    a = np.zeros(c.shape[:2], np.uint8); cv2.fillPoly(a, [np.array(RAND, np.int32)], 255); a = cv2.GaussianBlur(a, (0, 0), 1.6).astype(np.float32)/255
    a[:40] *= np.linspace(0, 1, 40)[:, None]          # oben weich auslaufen
    o = o*a[..., None]+255*(1-a[..., None])
    o = cv2.copyMakeBorder(o, 20, 20, 200, 200, cv2.BORDER_CONSTANT, value=(255, 255, 255)); print(o.shape)
    cv2.imwrite('img/huf_nerven.jpg', o.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 88, cv2.IMWRITE_JPEG_PROGRESSIVE, 1])
