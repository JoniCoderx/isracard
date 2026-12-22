"""Worn photo on its own real backdrop, lifted to the house light grey. The person and the jewel stay as photographed,
and every loose hair stays, because nothing is cut out: only the slow colour of the wall is moved.
usage: python3 -I light_bg.py <in image> <matte png> <out folder/name>   -> <name>-lightbg-2048.png and .webp sizes
The mattes are the ones in mattes/ (white = person); one matte fits every metal colour of the same photo."""
import sys, numpy as np, cv2
from PIL import Image
src, matte, out = sys.argv[1:4]
I = Image.open(src).convert("RGB"); M = Image.open(matte).convert("L")
if I.size != M.size: I = I.resize(M.size, Image.LANCZOS)
im = np.asarray(I, np.float32); a = np.asarray(M, np.float32) / 255
H, W = a.shape; n = 256
free = cv2.erode((a < .01).astype(np.uint8), np.ones((5, 5))).astype(np.float32)
sw = cv2.resize(free, (n, n), interpolation=cv2.INTER_AREA)
sm = cv2.resize(im * free[..., None], (n, n), interpolation=cv2.INTER_AREA)
num = np.zeros((n, n, 3), np.float32); den = np.zeros((n, n), np.float32)
for s, k in ((5, 1.), (16, .05), (60, .002)):       # near wall first, further wall where the person covers it
    num += k * cv2.GaussianBlur(sm, (0, 0), s); den += k * cv2.GaussianBlur(sw, (0, 0), s)
L = num / np.maximum(den, 1e-7)[..., None]
lum = L.mean(2); med = np.median(lum[sw > .5]) if (sw > .5).any() else np.median(lum)
target = 245 * np.clip(lum / med, .5, 1.05) ** .12   # a trace of the real light fall-off is kept
d = cv2.resize(np.clip(target, 0, 250)[..., None] - L, (W, H), interpolation=cv2.INTER_CUBIC)
r = im + (1 - a)[..., None] * d
r8 = np.clip(r + .5, 0, 255).astype(np.uint8); keep = a >= .999; r8[keep] = np.asarray(I)[keep]
o = Image.fromarray(r8); o.save(f"{out}-lightbg-{W}.png")
for s in (640, 900, 1254):
    if s <= W: o.resize((s, s), Image.LANCZOS).save(f"{out}-lightbg-{s}.webp", quality=90)
print(out, W, "wall", int(med))
