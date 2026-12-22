"""Worn photo on clean white: the person and the jewel stay pixel for pixel, only the background becomes pure white.
usage: python3 -I white_bg.py <in image> <matte png> <out png>
The matte (white = person) comes from BiRefNet-portrait; it is sharpened on the photo's own edges (guided filter), and
the old background colour is taken out of hair and soft edges, so no grey or beige rim stays. Needs numpy, pillow,
opencv, pymatting. The same matte fits every metal colour of the same photo."""
import sys, numpy as np, cv2
from PIL import Image
from pymatting import estimate_foreground_ml
src, matte, out = sys.argv[1:4]
u8 = np.asarray(Image.open(src).convert("RGB")); im = u8 / 255.0
a = np.asarray(Image.open(matte).convert("L").resize((im.shape[1], im.shape[0]), 3)) / 255.0
def guided(I, p, r, e):
    b = lambda x: cv2.blur(x, (2 * r + 1, 2 * r + 1))
    mI = b(I); mp = b(p); A = (b(I * p) - mI * mp) / (b(I * I) - mI * mI + e); B = mp - A * mI
    return b(A) * I + b(B)
band = cv2.dilate(((a > .02) & (a < .98)).astype(np.uint8), np.ones((9, 9))) > 0
g = np.mean([guided(im[..., c], a, 6, 1e-4) for c in range(3)], 0)
a = np.where(band, np.clip(.5 * a + .5 * g, 0, 1), a)
a = np.clip((a - .05) / .90, 0, 1)
fg = np.clip(estimate_foreground_ml(im, a), 0, 1)
r = np.where((a >= .999)[..., None], im, fg * a[..., None] + 1 - a[..., None])
r8 = (r * 255 + .5).astype(np.uint8); r8[a >= .999] = u8[a >= .999]
Image.fromarray(r8).save(out)
print(out.split("/")[-1], "untouched", round(float((a >= .999).mean()), 3), "white", round(float((a <= .001).mean()), 3))
