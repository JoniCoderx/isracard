"""The metal colours of a worn photo on the same light backdrop: person and jewel come from the coloured picture, the wall and
the hair edges from the finished base picture. usage: python3 -I light_bg_gold.py <coloured image> (names are mapped below)"""
import sys, re, glob, numpy as np
from PIL import Image
f = sys.argv[1]; d, b = f.split("/"); piece, metal = re.match(r"(.+)-(wg|yg|rg)-worn-", b).groups()
base = {"dbangle": "duet-bangle", "dear": "duet-earrings", "dneck": "duet-necklace"}.get(piece, piece)
m = [x for x in glob.glob(f"mattes/{base}-?g-worn*.png")]; assert len(m) == 1, (f, m)
n = m[0][7:-4]; L = [x for x in glob.glob(f"*/{n}-lightbg-*.png")]; assert len(L) == 1, (f, L)
G = Image.open(f).convert("RGB"); z = lambda p, q: p if p.size == G.size else p.resize(G.size, q)
g = np.asarray(G, np.float32); l = np.asarray(z(Image.open(L[0]).convert("RGB"), 3), np.float32); a = np.asarray(z(Image.open(m[0]).convert("L"), 3), np.float32) / 255
k = np.clip((a - .97) / .03, 0, 1)[..., None]; inside = a > .995
diff = np.median(np.abs(g - l).mean(2)[inside]); far = (np.abs(g - l).mean(2)[inside] > 40).mean()
o = Image.fromarray((g * k + l * (1 - k) + .5).clip(0, 255).astype(np.uint8)); out = f"{d}/{piece}-{metal}-worn-lightbg"
if G.size[0] == 2048: o.save(f"{out}-2048.jpg", quality=95, subsampling=0)
for s in (640, 900, 1254): o.resize((s, s), Image.LANCZOS).save(f"{out}-{s}.webp", quality=90)
print(f"{b[:28]:28} median diff {diff:.1f}  changed {far*100:.2f}%", "CHECK" if diff > 3 or far > .02 else "")
