"""Catalogue framing: put one packshot on the house grey at a fixed size and position.
usage: python3 -I frame.py <in image> <out dir> <name>
Finds the piece, scales it so its larger side fills FILL of the frame, centres it (a touch above centre, as a
catalogue does), maps the photo's own grey to exactly BG, and writes <name>-{640,900,1254}.webp and a 2048 jpg."""
import sys, subprocess, numpy as np

OUT, FILL, BG, LIFT = 2048, 0.42, np.array([246, 246, 246], float), 0.02
src, outdir, name = sys.argv[1:4]
FILL = float(sys.argv[4]) if len(sys.argv) > 4 else FILL

def size(p):
    w, h = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "stream=width,height", "-of", "csv=p=0", p]).decode().strip().split(",")
    return int(w), int(h)

def read(p, vf=None):
    w, h = size(p) if not vf else (None, None)
    cmd = ["ffmpeg", "-v", "error", "-i", p] + (["-vf", vf] if vf else []) + ["-f", "rawvideo", "-pix_fmt", "rgb24", "-"]
    raw = subprocess.check_output(cmd)
    return raw

W, H = size(src)
img = np.frombuffer(read(src), np.uint8).reshape(H, W, 3).astype(float)

# the photo's own background: the median of a band along every edge
b = 48
edge = np.concatenate([img[:b].reshape(-1, 3), img[-b:].reshape(-1, 3), img[:, :b].reshape(-1, 3), img[:, -b:].reshape(-1, 3)])
bg = np.median(edge, axis=0)

# the piece: pixels clearly unlike the background (the soft shadow stays below this)
geo = sys.argv[5] if len(sys.argv) > 5 else None
ref = np.frombuffer(read(geo), np.uint8).reshape(H, W, 3).astype(float) if geo else img
d = np.abs(ref - bg).max(axis=2)
m = d > 62  # above the soft shadow, below the metal and the stones
rows = np.where(m.sum(1) >= 4)[0]; cols = np.where(m.sum(0) >= 4)[0]
y0, y1, x0, x1 = rows[0], rows[-1], cols[0], cols[-1]
ph, pw = y1 - y0, x1 - x0
s = FILL * OUT / max(ph, pw)

# the paper is made flat: faint clouds in the photo's own grey disappear, the shadow and the piece stay (the white
# photo decides where, so every colour gets the same paper)
def box(a, r):
    for ax in (0, 1):
        p = [(0, 0), (0, 0)]; p[ax] = (r + 1, r); c = np.cumsum(np.pad(a, p, mode="edge"), axis=ax); n = 2 * r + 1
        a = (c[n:] - c[:-n]) / n if ax == 0 else (c[:, n:] - c[:, :-n]) / n
    return a
k = np.clip((box(box(d, 9), 9) - 3.5) / 9, 0, 1); k = (k * k * (3 - 2 * k))[..., None]
img = bg + (img - bg) * k

# a generous crop around the piece, so its shadow comes along
mx, my = int(pw * 0.6), int(ph * 0.6)
cx0, cy0, cx1, cy1 = max(0, x0 - mx), max(0, y0 - my), min(W, x1 + mx), min(H, y1 + my)
cw, ch = cx1 - cx0, cy1 - cy0
tw, th = max(2, round(cw * s)), max(2, round(ch * s))
raw = subprocess.run(["ffmpeg", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-i", "-", "-vf", f"crop={cw}:{ch}:{cx0}:{cy0},scale={tw}:{th}:flags=lanczos", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], input=(img + .5).clip(0, 255).astype(np.uint8).tobytes(), stdout=subprocess.PIPE, check=True).stdout
crop = np.frombuffer(raw, np.uint8).reshape(th, tw, 3).astype(float)
crop = np.clip(crop * (BG / bg), 0, 255)  # the photo's grey becomes the house grey

# where the piece lands: its centre at the frame's centre, lifted a little
pcx = (x0 + x1) / 2 - cx0; pcy = (y0 + y1) / 2 - cy0
ox = round(OUT / 2 - pcx * s); oy = round(OUT / 2 - LIFT * OUT - pcy * s)

canvas = np.tile(BG, (OUT, OUT, 1))
# soft edge on the crop so no seam can show
fy = np.minimum(np.arange(th), np.arange(th)[::-1]) / max(1, th * 0.12)
fx = np.minimum(np.arange(tw), np.arange(tw)[::-1]) / max(1, tw * 0.12)
a = np.clip(np.minimum.outer(fy, fx), 0, 1)[..., None]
sy0, sx0 = max(0, oy), max(0, ox); sy1, sx1 = min(OUT, oy + th), min(OUT, ox + tw)
cy_a, cx_a = sy0 - oy, sx0 - ox
reg = (slice(sy0, sy1), slice(sx0, sx1)); cr = (slice(cy_a, cy_a + sy1 - sy0), slice(cx_a, cx_a + sx1 - sx0))
canvas[reg] = canvas[reg] * (1 - a[cr]) + crop[cr] * a[cr]
out = np.clip(canvas, 0, 255).astype(np.uint8).tobytes()

def enc(args, path):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{OUT}x{OUT}", "-i", "-"] + args + [path], input=out, check=True)

enc(["-q:v", "1", "-pix_fmt", "yuvj444p"], f"{outdir}/{name}-2048.jpg")
for w in (640, 900, 1254):
    enc(["-vf", f"scale={w}:{w}:flags=lanczos", "-c:v", "libwebp", "-quality", "90"], f"{outdir}/{name}-{w}.webp")
print(name, "bg", bg.round(1).tolist(), "piece", pw, "x", ph, "scale", round(s, 3))
