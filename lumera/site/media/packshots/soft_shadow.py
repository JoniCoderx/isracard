"""After flat.py: when a macro's shadow came out ragged, everything under the piece's lower edge becomes clean house grey with one
soft shadow. The piece itself is not touched. usage: python3 -I soft_shadow.py <flat 2048 jpg> <out dir> <name>"""
import sys, numpy as np
from PIL import Image, ImageFilter
src, out, name = sys.argv[1:4]
g = np.asarray(Image.open(src).convert("RGB"), float); H, W = g.shape[:2]
metal = (g[..., 0] - g[..., 2]) > 62
metal = np.asarray(Image.fromarray((metal * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(5))) > 128
low = np.where(metal.any(0), H - 1 - metal[::-1].argmax(0), 0).astype(float)
p = np.pad(low, 20, mode="edge"); low = np.median(np.lib.stride_tricks.sliding_window_view(p, 41), 1)
p = np.pad(low, 6, mode="edge"); low = np.convolve(p, np.ones(13) / 13, "valid")
y = np.arange(H)[:, None]; under = np.clip((y - low[None] - 2) / 3, 0, 1)
c = int(low.argmax()); base = low[c]
x = np.arange(W)[None]
sh = 60 * np.exp(-((x - c) / 330.) ** 2 - ((y - base - 4) / 16.) ** 2) + 16 * np.exp(-((x - c) / 620.) ** 2 - ((y - base - 14) / 48.) ** 2)
paper = np.repeat((246 - sh)[..., None], 3, 2)
o = Image.fromarray(np.clip(g * (1 - under[..., None]) + paper * under[..., None], 0, 255).astype(np.uint8))
o.save(f"{out}/{name}-2048.jpg", quality=95, subsampling=0)
for s in (640, 900, 1254): o.resize((s, s), Image.LANCZOS).save(f"{out}/{name}-{s}.webp", quality=90)
