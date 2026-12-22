"""Macro shots fill the frame, so frame.py does not apply: only the photo's grey is mapped to the house grey.
usage: python3 -I macro.py <in 2048x2048 image> <out dir> <name>"""
import sys, subprocess, numpy as np
src, outdir, name = sys.argv[1:4]; N = 2048
img = np.frombuffer(subprocess.check_output(["ffmpeg","-v","error","-i",src,"-f","rawvideo","-pix_fmt","rgb24","-"]), np.uint8).reshape(N, N, 3).astype(float)
bg = np.median(np.concatenate([img[:200].reshape(-1, 3), img[:500, -400:].reshape(-1, 3)]), axis=0)
out = np.clip(img * (242 / bg), 0, 255).astype(np.uint8).tobytes()
def enc(args, path):
    subprocess.run(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{N}x{N}","-i","-"] + args + [path], input=out, check=True)
enc(["-q:v","2"], f"{outdir}/{name}-2048.jpg")
for w in (640, 900, 1254):
    enc(["-vf",f"scale={w}:{w}:flags=lanczos","-c:v","libwebp","-quality","88"], f"{outdir}/{name}-{w}.webp")
print(name, "bg", bg.tolist())
