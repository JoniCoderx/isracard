"""The pictures of the designer (public/p74/ow), from the studio photographs of public/line.
   One photograph for a shape, the yellow gold one: the other metals are the same photograph with only its metal coloured anew, so that a change of
   metal changes the metal and nothing else. Every bracelet has the same width, the same height and the same place, on pure black.
   python3 src/t74/tools/ow.py <preview.jpg>"""
import cv2, sys, numpy as np
P = '/'.join(__file__.split('/')[:-4]) + '/public/'; W, H = 1500, 820; BW, BH = 1250, 545
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); sm = lambda t: (lambda c: c * c * (3 - 2 * c))(np.clip(t, 0, 1))
edge = sm(xx / 90) * sm((W - 1 - xx) / 90) * sm(yy / 60) * sm((H - 1 - yy) / 170)
CUTS = ('round', 'oval', 'cushion', 'princess', 'emerald', 'marquise', 'pear', 'baguette')
def base(c):
    i = cv2.imread(f'{P}line/{c}-yellow-1600.jpg'); g = cv2.cvtColor(i, cv2.COLOR_BGR2GRAY).astype(np.float32)
    d = (cv2.blur((np.abs(cv2.Laplacian(cv2.GaussianBlur(g, (0, 0), 1.2), cv2.CV_32F)) > 7).astype(np.float32), (9, 9)) > .22).astype(np.uint8)
    n, l, s, _ = cv2.connectedComponentsWithStats(cv2.dilate(d, np.ones((25, 25)))); k = 1 + np.argmax(s[1:, 4]); x, y, w, h = s[k][:4] + np.array([12, 12, -24, -24])
    M = np.float32([[BW / w, 0, W / 2 - (x + w / 2) * BW / w], [0, BH / h, 372 - (y + h / 2) * BH / h]]); fl = cv2.INTER_AREA if BW < w else cv2.INTER_CUBIC
    o = cv2.warpAffine(i, M, (W, H), flags=fl, borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    m = cv2.warpAffine((l == k).astype(np.uint8) * d * 255, M, (W, H)); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((15, 15))); m = cv2.GaussianBlur((m > 90).astype(np.float32), (0, 0), 5)[..., None]
    lum = o.max(2, keepdims=True); o = o * sm((lum - 7) / 26) * edge[..., None]
    under = o[600:760, 300:1200].max(2).mean(); q = min(1, 26 / max(1, under)); return o * (m + (1 - m) * q), m, q
def metal(o, k):
    """the gold is what is warm in the picture: how warm says how much of it there is"""
    f = o / 255; L = f @ np.float32([.114, .587, .299]); mx, mn = f.max(2), f.min(2); warm = np.clip((f[..., 2] - f[..., 0]), 0, 1) / np.maximum(mx, .06); a = sm((warm - .10) / (.16 if warm[mx > .2].mean() < .13 else .26))[..., None]
    n = {'white': (1.0, .995, .985, 1.16), 'platinum': (.985, .985, .985, .96), 'rose': (.60, .755, 1.10, 1.02), 'yellow': (.44, .80, 1.08, 1.04)}[k]; v = np.clip(L * n[3], 0, 1)[..., None]
    grey = v * np.float32(n[:3]); out = f * (1 - a) + grey * a
    if k in ('white', 'platinum'): c = out.mean(2, keepdims=True); out = c + (out - c) * (.45 if k == 'white' else .3)   # what the gold left inside the stones
    return np.clip(out, 0, 1) * 255
T = []
for c in CUTS:
    o, m, q = base(c); print(c, round(q, 2), end=' | ')
    for k in ('white', 'yellow', 'rose', 'platinum'):
        p = metal(o, k)
        for w, sig, qq in ((1500, 1, 84), (1200, .9, 82), (900, .8, 84)):
            r = np.clip(p if w == W else cv2.resize(p, (w, round(H * w / W)), interpolation=cv2.INTER_AREA), 0, 255).astype(np.uint8); r = cv2.addWeighted(r, 1.2, cv2.GaussianBlur(r, (0, 0), sig), -.2, 0); cv2.imwrite(f'{P}p74/ow/{c}-{k}-{w}.webp', r, [cv2.IMWRITE_WEBP_QUALITY, qq])
        T.append(cv2.resize(r, (480, 262), interpolation=cv2.INTER_AREA))
if len(sys.argv) > 1: cv2.imwrite(sys.argv[1], np.vstack([np.hstack([T[c * 4 + k] for c in range(8)]) for k in range(4)]))
