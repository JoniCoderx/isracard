"""Full-frame views of bracelets, necklace and earrings on the house grey (#f6f6f6). The paper's level is read from the white version
at the corners given, so every colour gets the same correction. usage: level2.py <in> <white ref> <out dir> <name> <x,y;x,y or keep>"""
import sys,subprocess,numpy as np
src,ref,out,name,pts=sys.argv[1:6];N=2048
rd=lambda p:np.frombuffer(subprocess.check_output(["ffmpeg","-v","error","-i",p,"-f","rawvideo","-pix_fmt","rgb24","-"]),np.uint8).reshape(N,N,3).astype(np.float32)
im=rd(src)
if pts!="keep":
    w=rd(ref);bg=np.median(np.concatenate([w[int(y)-60:int(y)+60,int(x)-60:int(x)+60].reshape(-1,3) for x,y in (p.split(",") for p in pts.split(";"))]),0);im=im*(246/bg)
o=(im+.5).clip(0,255).astype(np.uint8).tobytes()
for a in (["-q:v","1","-pix_fmt","yuvj444p",f"{out}/{name}-2048.jpg"],*[["-vf",f"scale={z}:{z}:flags=lanczos","-c:v","libwebp","-quality","90",f"{out}/{name}-{z}.webp"] for z in(640,900,1254)]):
    subprocess.run(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{N}x{N}","-i","-"]+a,input=o,check=True)
