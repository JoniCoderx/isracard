"""SILLAGE for the site: rose photographs (sillage/) -> three golds (rose2.py) -> one size per kind of view -> public/p73/g.
The main photographs and the set picture are then made by mains.py. usage: python sillage_site.py <scratch dir> <public/p73/g>"""
import sys,os,cv2,subprocess,numpy as np,concurrent.futures as F
S,OUT=sys.argv[1:3];H=os.path.dirname(os.path.abspath(__file__));W=S+"/sil";N=2048
SRC=dict(sillage="sillage",lbangle="sillage-bangle",lneck="sillage-necklace",lear="sillage-earrings")
# view: how much of the frame the piece fills (None: the photograph as it is; a tuple: crop x,y,size)
V=[("sillage","34",0),("sillage","top",.56),("sillage","side",.5),("sillage","macro",None),("sillage","worn",None),("lbangle","34",0),("lbangle","macro",None),("lbangle","worn",(130,130,1600)),
("lneck","front",0),("lneck","macro",None),("lneck","worn",(224,60,1600)),("lear","front",0),("lear","34",.64),("lear","side",.64),("lear","macro",None),("lear","worn",(430,180,1400))]
def job(j):
    p,v,f=j
    if v!="worn":   # from the untouched original: the earlier clean copies had lost the rose at the ends of the bangle
        o=next(q for x in("jpg","png") if os.path.exists(q:=f"{H}/sillage/original/{SRC[p]}-rg-{v}.{x}"));subprocess.run([sys.executable,H+"/paper.py",o,W,p,v]+(["1"] if v=="macro" else []),check=True)
    else:
        if p=="sillage":a=cv2.imread(H+"/originals2/sillage-ring-worn.jpg")[0:3277,410:3687];a=cv2.resize(a,(N,N),interpolation=cv2.INTER_AREA)
        else:a=cv2.imread(f"{H}/sillage/{SRC[p]}-rg-worn-lightbg-2048.png")[...,:3]
        for x0,y0,x1,y1 in dict(lbangle=[(740,1130,770,1155)],lneck=[(1035,1290,1070,1310)]).get(p,[]):   # a green speck on the metal
            c=a[y0:y1,x0:x1].astype(np.float32);c[...,1]=np.minimum(c[...,1],c[...,2]*.72+c[...,0]*.28);a[y0:y1,x0:x1]=c.astype(np.uint8)
        r=f"{W}/in-{p}.png";cv2.imwrite(r,a)
    if v=="worn":subprocess.run([sys.executable,H+"/rose2.py",r,W,p,v,H+"/masks_sillage.py"],check=True)
    if f==0:return
    I={m:cv2.imread(f"{W}/{p}-{m}-{v}.png").astype(np.float32) for m in("wg","yg","rg")}
    if isinstance(f,float):
        y,x=np.where(np.abs(I["wg"]-246).max(2)>45);q=f*N/max(np.ptp(x),np.ptp(y));M=np.array([[q,0,N/2-q*(x.min()+x.max())/2],[0,q,N*.49-q*(y.min()+y.max())/2]])
    for m,a in I.items():
        if isinstance(f,float):a=cv2.warpAffine(a,M,(N,N),flags=cv2.INTER_CUBIC,borderValue=(246,)*3)
        elif f:x,y,s=f;a=a[y:y+s,x:x+s]
        for z in(640,900,1254):
            b=cv2.resize(a.clip(0,255),(z,z),interpolation=cv2.INTER_AREA).astype(np.uint8);subprocess.run(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","bgr24","-s",f"{z}x{z}","-i","-","-c:v","libwebp","-quality","90",f"{OUT}/{p}-{m[0]}-{v}-{z}.webp"],input=b.tobytes(),check=True)
if __name__=="__main__":
    os.makedirs(W,exist_ok=True)
    with F.ProcessPoolExecutor(4) as e:list(e.map(job,V))
