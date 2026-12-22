"""Bring the rose gold of a packshot to the house rose gold (the SILLAGE ring), leaving diamonds, greys and shadow alone.
usage: python -I rose_match.py <in image> <out png> [reference jpg]
Works on colour only (a and b in Lab): the gold's median colour is moved onto the reference's; lightness is untouched."""
import sys, os, numpy as np
from PIL import Image
from skimage.color import rgb2lab, lab2rgb
src, out = sys.argv[1:3]
ref = sys.argv[3] if len(sys.argv) > 3 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "sillage/sillage-rg-34-2048.jpg")
load = lambda p: rgb2lab(np.asarray(Image.open(p).convert("RGB")) / 255.)
def stats(L):
    c = np.hypot(L[..., 1], L[..., 2]); m = (c > 18) & (L[..., 0] > 45) & (L[..., 0] < 85)
    a, b = L[..., 1][m], L[..., 2][m]
    return np.median(np.arctan2(b, a)), np.median(np.hypot(a, b))
A, R = load(src), load(ref)
(h0, c0), (h1, c1) = stats(A), stats(R)
c = np.hypot(A[..., 1], A[..., 2]); h = np.arctan2(A[..., 2], A[..., 1])
w = np.clip((c - 5) / 10, 0, 1)                       # neutral pixels stay as they are
h2, c2 = h + (h1 - h0) * w, c * (1 + (c1 / c0 - 1) * w)
A[..., 1], A[..., 2] = c2 * np.cos(h2), c2 * np.sin(h2)
Image.fromarray((lab2rgb(A).clip(0, 1) * 255 + .5).astype(np.uint8)).save(out)
print(os.path.basename(src), "hue %.1f -> %.1f, chroma %.1f -> %.1f" % (np.degrees(h0), np.degrees(h1), c0, c1))
