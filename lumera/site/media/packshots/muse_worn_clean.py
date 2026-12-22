"""Removes the small loop of band that floats beside the finger in the MUSE worn photo, by copying the plain dark
background next to it. Only that spot changes.
python3 -I muse_worn_clean.py <Atlas 2048 jpg> <out png>"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

src, out = sys.argv[1:]
img = Image.open(src).convert("RGB")
im = np.asarray(img).astype(np.float32)
# the loop, up to the edge of the outer small diamond and of the finger; drawn at 8x for a smooth edge
X0, Y0, N, Z = 1150, 1170, 80, 8
loop = [(1181, 1191.5), (1186.5, 1191.3), (1190.4, 1194.6), (1190.6, 1199), (1193.5, 1204), (1198.5, 1207.5), (1203, 1210), (1204, 1212),
        (1199, 1219), (1180, 1221), (1171, 1214), (1172, 1199)]
m = Image.new("L", (N * Z, N * Z))
ImageDraw.Draw(m).polygon([((x - X0) * Z, (y - Y0) * Z) for x, y in loop], fill=255)
m = np.asarray(m.filter(ImageFilter.GaussianBlur(Z * 0.6)).resize((N, N), Image.BOX)).astype(np.float32)[..., None] / 255
DX, DY = -34, 22  # where the clean background is taken from
spot = im[Y0:Y0 + N, X0:X0 + N].copy()
clean = im[Y0 + DY:Y0 + DY + N, X0 + DX:X0 + DX + N]
im[Y0:Y0 + N, X0:X0 + N] = spot * (1 - m) + clean * m
res = Image.fromarray(np.clip(im + 0.5, 0, 255).astype(np.uint8))
res.save(out, optimize=True)
