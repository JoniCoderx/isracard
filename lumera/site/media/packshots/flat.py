"""A packshot that runs out of the frame (a necklace): the framing stays, only the paper is made flat house grey.
usage: python3 -I flat.py <in 2048 image> <out dir> <name>  -> <name>-2048.jpg and 640/900/1254 webp"""
import sys, numpy as np
from PIL import Image, ImageFilter
src, out, name = sys.argv[1:4]
im = np.asarray(Image.open(src).convert("RGB"), float)
bg = np.median(np.concatenate([im[-48:].reshape(-1, 3), im[:, :48].reshape(-1, 3), im[:, -48:].reshape(-1, 3)]), 0)
d = np.abs(im - bg).max(2)
k = np.asarray(Image.fromarray(np.clip(d, 0, 255).astype(np.uint8)).filter(ImageFilter.BoxBlur(9)).filter(ImageFilter.BoxBlur(9)), float)
k = np.clip((k - 6) / 9, 0, 1); k = k * k * (3 - 2 * k)
# only near the piece itself: faint clouds far from the metal go completely
near = Image.fromarray(((d > 62) * 255).astype(np.uint8)).resize((512, 512), Image.BOX).point(lambda v: 255 if v > 40 else 0)
near = near.filter(ImageFilter.MaxFilter(25)).filter(ImageFilter.GaussianBlur(5)).resize(im.shape[1::-1], Image.BICUBIC)
k = (k * np.asarray(near, float) / 255)[..., None]
o = Image.fromarray(np.clip((bg + (im - bg) * k) * (246 / bg), 0, 255).astype(np.uint8))
o.save(f"{out}/{name}-2048.jpg", quality=95, subsampling=0)
for w in (640, 900, 1254): o.resize((w, w), Image.LANCZOS).save(f"{out}/{name}-{w}.webp", quality=90)
