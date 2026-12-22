"""ARC has nine diamonds; the model drew eight in the 3/4 and worn photos. This adds the ninth at the end of the row
from the photo's own pixels: the last diamond with its claws, turned along the band and made slightly smaller.
python3 -I arc_ninth_stone.py 34|worn <Atlas 2048 jpg> <out png>"""
import math
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

VIEWS = {
    # src/dst: centre of the last diamond / of the new one; discs and polys: what is copied, in source pixels
    "34": dict(src=(1227.6, 801.7), dst=(1279, 858), turn=18, along=0.88, across=0.88, light=1.0, soft=0.7,
               discs=[(1227.6, 801.7, 40), (1200, 758, 14.5), (1178, 797, 14.5), (1266, 821, 15), (1247.5, 836, 11.5)],
               polys=[[(1187, 812), (1186, 829), (1201, 846), (1219, 856), (1233, 855), (1245, 842), (1227, 800)]]),
    "worn": dict(src=(1146.5, 1044), dst=(1166.5, 1063), turn=17, along=0.84, across=0.88, light=0.96, soft=0.6,
                 discs=[(1146.5, 1044, 15.6), (1137, 1029.5, 5.2), (1129, 1043, 5), (1165, 1054, 6.8)], polys=[]),
}
view, src, out = sys.argv[1:]
v = VIEWS[view]
im = Image.open(src).convert("RGB")
Z = 4
bx, by = int(v["src"][0]) - 70, int(v["src"][1]) - 70
mask = Image.new("L", (140 * Z, 140 * Z))
d = ImageDraw.Draw(mask)
for x, y, r in v["discs"]:
    d.ellipse([(x - r - bx) * Z, (y - r - by) * Z, (x + r - bx) * Z, (y + r - by) * Z], fill=255)
for p in v["polys"]:
    d.polygon([((x - bx) * Z, (y - by) * Z) for x, y in p], fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(v["soft"] * Z)).resize((140, 140), Image.BOX)
full = Image.new("L", im.size)
full.paste(mask, (bx, by))

# output -> source: undo the shift, the turn and the scaling along/across the band
t = math.radians(v["turn"])
a = math.radians(44)  # direction of the band there
R = lambda g: np.array([[math.cos(g), -math.sin(g)], [math.sin(g), math.cos(g)]])
fwd = R(a) @ np.diag([v["along"], v["across"]]) @ R(-a) @ R(t)
inv = np.linalg.inv(fwd)
off = np.array(v["src"]) - inv @ np.array(v["dst"])
co = (inv[0, 0], inv[0, 1], off[0], inv[1, 0], inv[1, 1], off[1])
new = np.asarray(im.transform(im.size, Image.AFFINE, co, Image.BICUBIC)).astype(np.float32) * v["light"]
m = np.asarray(full.transform(im.size, Image.AFFINE, co, Image.BICUBIC)).astype(np.float32)[..., None] / 255
base = np.asarray(im).astype(np.float32)
Image.fromarray(np.clip(base * (1 - m) + new * m + 0.5, 0, 255).astype(np.uint8)).save(out, optimize=True)
