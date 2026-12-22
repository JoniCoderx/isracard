"""BLUSH top view: one front sapphire came out narrow. Moves the joints of the front row sideways so the widths step evenly
from the middle out; the pave above and the rest of the picture stay as they are. python3 -I blush_top_even.py <in> <out png>"""
import sys
import numpy as np
from PIL import Image

src, out = sys.argv[1:]
a = np.asarray(Image.open(src).convert("RGB")).astype(np.float32)
FROM = [0, 414, 532, 708, 918, 1066, 1296, 1484, 1624, 2047]   # joints between the front stones, original pixels
TO = [0, 414, 520, 688, 886, 1102, 1304, 1484, 1624, 2047]
H, W = a.shape[:2]
x = np.arange(W, dtype=np.float32)
s = np.interp(np.linspace(0, W - 1, W), TO, FROM)
k = np.hanning(41); k /= k.sum()                               # ease the joints between the pieces
d = np.convolve(np.pad(s - x, 20, mode="edge"), k, "valid")
y = np.arange(H, dtype=np.float32)
f = np.clip((y - 985) / 60, 0, 1) * np.clip((1500 - y) / 120, 0, 1)
f = f * f * (3 - 2 * f)
o = a.copy()
for j in np.nonzero(f)[0]:
    p = np.clip(x + d * f[j], 0, W - 1.001)
    i = p.astype(int); t = (p - i)[:, None]
    o[j] = a[j, i] * (1 - t) + a[j, i + 1] * t
Image.fromarray(np.clip(o + 0.5, 0, 255).astype(np.uint8)).save(out, optimize=True)
