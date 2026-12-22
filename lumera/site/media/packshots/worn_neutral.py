"""DUET worn photo, white gold: takes the warm tint off the band and lifts it to bright metal
(colour and brightness only, never shape).
usage: python3 -I worn_neutral.py <in 2048 image> <out dir> <name>"""
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
src, outdir, name = sys.argv[1:4]
im = Image.open(src).convert("RGB"); k = 320 / 1100
polys = [[(312,618),(368,655),(330,715),(280,782),(222,778),(218,722),(265,660)], [(718,288),(815,230),(855,248),(850,290),(762,328)]]
m = Image.new("L", im.size, 0); d = ImageDraw.Draw(m)
for p in polys: d.polygon([(910 + x * k, 930 + y * k) for x, y in p], fill=255)
a = np.asarray(m.filter(ImageFilter.GaussianBlur(1.2)), float)[..., None] / 255
px = np.asarray(im, float); y = (px @ [0.299, 0.587, 0.114])[..., None]
t = np.clip((y - 28) / 60, 0, 1); y = y * (1 - t) + 255 * (y / 255) ** 0.5 * t  # lift the metal, leave the black hair behind it
out = Image.fromarray(np.clip(px * (1 - a) + y * [1.01, 1.0, 0.985] * a, 0, 255).astype(np.uint8))
out.save(f"{outdir}/{name}-2048.jpg", quality=95, subsampling=0)
for w in (640, 900, 1254): out.resize((w, w), Image.LANCZOS).save(f"{outdir}/{name}-{w}.webp", quality=88)
