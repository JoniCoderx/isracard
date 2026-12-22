"""Rose and yellow gold on the approved white-gold photo, so all three colours share one shape, size and position.
The AI rose image only tells which pixels are metal; the light, the stones and the background are the white photo's own.
usage: python3 -I metal_colors.py <white 2048 jpg> <AI rose 2048 image> <out dir> <piece> <view>"""
import sys, numpy as np
from PIL import Image, ImageFilter
white, rose, outdir, piece, view = sys.argv[1:6]
W = np.asarray(Image.open(white).convert("RGB"), float); R = np.asarray(Image.open(rose).convert("RGB"), float)
L = [0.299, 0.587, 0.114]; w, r = W @ L, R @ L
# the AI may move the piece by a few pixels: find that shift and undo it
def edges(a): gy, gx = np.gradient(a); return np.hypot(gx, gy)
A, B = edges(w), edges(r)
c = np.fft.ifft2(np.fft.fft2(A) * np.conj(np.fft.fft2(B))).real
s = np.unravel_index(c.argmax(), c.shape); R = np.roll(R, s, (0, 1))
corr = np.corrcoef(A.ravel(), np.roll(B, s, (0, 1)).ravel())[0, 1]
a = np.clip((R[..., 0] - R[..., 2] - 22) / 26, 0, 1)
a = np.asarray(Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(1.2)), float)[..., None] / 255
t = (w / 255)[..., None]
# metal colour by brightness: black stays black, the body takes the gold, the brightest glints go almost white
TONES = {"rg": [(0, 0, 0), (120, 66, 50), (222, 160, 138), (255, 243, 236)], "yg": [(0, 0, 0), (112, 76, 28), (217, 176, 102), (255, 247, 226)]}
for m, tone in TONES.items():
    q = np.stack([np.interp(t[..., 0], [0, 0.36, 0.76, 1], [k[i] for k in tone]) for i in range(3)], -1)
    im = Image.fromarray(np.clip(W * (1 - a) + q * a, 0, 255).astype(np.uint8)); n = f"{outdir}/{piece}-{m}-{view}"
    im.save(n + "-2048.jpg", quality=95, subsampling=0)
    for z in (640, 900, 1254): im.resize((z, z), Image.LANCZOS).save(f"{n}-{z}.webp", quality=88)
print(view, "shift", [int(v if v < 1024 else v - 2048) for v in s], "edge match", round(float(corr), 3))
