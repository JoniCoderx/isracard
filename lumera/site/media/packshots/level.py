"""A full-frame view (macro) on the house grey: the photo's own background level becomes #f6f6f6, taken from the white
version so every colour gets the same correction. usage: level.py <in> <white ref> <out dir> <name> [keep]"""
import sys,subprocess,numpy as np
src,ref,out,name=sys.argv[1:5];N=2048
rd=lambda p:np.frombuffer(subprocess.check_output(["ffmpeg","-v","error","-i",p,"-f","rawvideo","-pix_fmt","rgb24","-"]),np.uint8).reshape(N,N,3).astype(np.float32)
im,w=rd(src),rd(ref)
if len(sys.argv)<6:
    bg=np.median((w[520:780,500:1500] if "signed" in name else w[20:260,(slice(20,500) if "icon" in name else slice(900,1900))]).reshape(-1,3),0);im=im*(246/bg)
o=(im+.5).clip(0,255).astype(np.uint8).tobytes()
for a in (["-q:v","1","-pix_fmt","yuvj444p",f"{out}/{name}-2048.jpg"],*[["-vf",f"scale={z}:{z}:flags=lanczos","-c:v","libwebp","-quality","90",f"{out}/{name}-{z}.webp"] for z in(640,900,1254)]):
    subprocess.run(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{N}x{N}","-i","-"]+a,input=o,check=True)
