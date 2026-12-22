"""BLUSH worn photo: turn the rose-gold metal to white gold, for free. Inside the outline of the ring only, golden hues lose
their colour and gain a little light; the pink sapphires and everything outside the ring stay as they are.
python3 -I blush_worn_white.py <media/blush/blush-3-worn.webp> <out png>"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

src, out = sys.argv[1:]
im = Image.open(src).convert("RGB")
X, Y, N, Z = 500, 460, 200, 6
RING = [(92, 742), (112, 690), (170, 580), (235, 495), (300, 440), (385, 365), (440, 328), (485, 288), (540, 262), (575, 230),
        (640, 200), (690, 178), (745, 146), (800, 138), (855, 128), (925, 165), (1032, 310), (1046, 385), (1030, 455), (985, 418),
        (930, 402), (860, 416), (745, 478), (640, 546), (520, 632), (432, 718), (365, 815), (330, 905), (290, 955), (225, 922)]
m = Image.new("L", (N * Z, N * Z))
ImageDraw.Draw(m).polygon(RING, fill=255)
m = np.asarray(m.filter(ImageFilter.GaussianBlur(4)).resize((N, N), Image.BOX)).astype(float) / 255
a = np.asarray(im).astype(float).copy()
p = a[Y:Y + N, X:X + N]
r, g, b = p[..., 0], p[..., 1], p[..., 2]
c = np.maximum(p.max(-1) - p.min(-1), 1e-6)
hue = np.degrees(np.arctan2(np.sqrt(3) * (g - b), 2 * r - g - b))      # pink about -5..8, gold 20..45
w = np.clip((hue - 9) / 8, 0, 1)
w = np.maximum(w, np.clip((42 - c) / 20, 0, 1))                         # pale pixels (pave, highlights) go neutral too
w = (w * m)[..., None]
y = (0.299 * r + 0.587 * g + 0.114 * b)[..., None]
y = 255 * (y / 255) ** 0.88
a[Y:Y + N, X:X + N] = p * (1 - w) + y * np.array([0.995, 1.0, 1.008]) * w
Image.fromarray(np.clip(a + 0.5, 0, 255).astype(np.uint8)).save(out, optimize=True)
