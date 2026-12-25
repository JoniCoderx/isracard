"""the pictures of the About page (public/p74/a): the owner's own photograph, only enlarged (his face is not touched: plain resampling there,
the sharper enlargement is used for the city and the window), and the two cities.
usage: about.py <owner photo> <the same, enlarged x3> <dubai> [tel aviv]"""
import sys, cv2, numpy as np
O = "public/p74/a/"; q = [cv2.IMWRITE_WEBP_QUALITY, 84]
a, e = cv2.imread(sys.argv[1]), cv2.imread(sys.argv[2]).astype("f4"); h, w = a.shape[:2]
L = cv2.resize(a, (w * 3, h * 3), interpolation=cv2.INTER_LANCZOS4).astype("f4"); L += (L - cv2.GaussianBlur(L, (0, 0), 2.2)) * .55
m = np.zeros((h, w), "f4"); cv2.ellipse(m, (795, 735), (105, 125), 0, 0, 360, 1, -1); m = cv2.GaussianBlur(cv2.resize(m, (w * 3, h * 3)), (0, 0), 24)[..., None]
g = np.random.default_rng(3).normal(0, 2.1, (h * 3, w * 3, 1)).astype("f4")
i = (L * m + (e * .4 + L * .6) * (1 - m) + g).clip(0, 255)
def put(n, x, ws):
    for W in ws: cv2.imwrite(f"{O}{n}-{W}.webp", cv2.resize(x, (W, round(W * x.shape[0] / x.shape[1])), interpolation=cv2.INTER_AREA).clip(0, 255).astype("u1"), q)
put("ariel-d", i[1740:3560], (1400, 2200, 3000)); put("ariel-m", i[640:4120, 620:3120], (800, 1400))
for n, k in (("dubai", 3), ("telaviv", 4)):
    if len(sys.argv) > k:
        c = cv2.imread(sys.argv[k]).astype("f4"); H, W = c.shape[:2]
        put(n, c, (1400, 2200) if W < 3000 else (1400, 2200, 3200))
