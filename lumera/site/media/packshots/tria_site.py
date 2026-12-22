"""TRIA for the site: each view framed from its 4K original on the house paper (246), then white, yellow and the site's rose by
rose2.py, then the set pictures. usage: python tria_site.py <work dir> <public/p73/g>   (after tria_gold.sh into the work dir)"""
import sys,cv2,subprocess,os,numpy as np,concurrent.futures as F
W,OUT=sys.argv[1:3];H=os.path.dirname(os.path.abspath(__file__));N=2048
ID=dict(ring="tria",bangle="tbangle",necklace="tneck",earrings="tear")
FR=[("ring","34",.52),("ring","top",.56),("ring","side",.5),("bangle","34",.78),("earrings","front",.64),("earrings","34",.64),("earrings","side",.64)]
def frame(j):
    p,v,f=j;im=cv2.imread(f"{H}/tria/original/tria-{p}-rg-{v}.jpg").astype(np.float32);k=im.shape[0]/2048
    bg=np.median(np.concatenate([im[:90].reshape(-1,3),im[-90:].reshape(-1,3),im[:,:90].reshape(-1,3),im[:,-90:].reshape(-1,3)]),0);d=np.abs(im-bg).max(2)
    z=lambda a,s:cv2.GaussianBlur(a,(0,0),s*k)
    e=np.clip((z(d,5)-5)/9,0,1);e=e*e*(3-2*e);m=cv2.dilate((cv2.resize(d,(512,512),interpolation=cv2.INTER_AREA)>40).astype(np.float32),np.ones((31,31)));e*=cv2.resize(cv2.GaussianBlur(m,(0,0),6),im.shape[1::-1])
    im=(bg+(im-bg)*e[...,None])*(246/bg);y,x=np.where(d>55);s=max(np.ptp(x),np.ptp(y))/f;cx,cy=(x.min()+x.max())/2,(y.min()+y.max())/2+s*.02;q=N/s
    o=cv2.warpAffine(cv2.GaussianBlur(im,(0,0),max(.01,.45*(1/q-1)+.01)),np.array([[q,0,N/2-cx*q],[0,q,N/2-cy*q]]),(N,N),flags=cv2.INTER_CUBIC,borderValue=(246,)*3)
    r=f"{W}/f-{p}-{v}.png";cv2.imwrite(r,o.clip(0,255).astype(np.uint8));subprocess.run([sys.executable,H+"/rose2.py",r,W,"s"+p,v],check=True)
def put(a,name,ws):
    for w in ws:
        h=round(a.shape[0]*w/a.shape[1]);b=cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA);subprocess.run(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","bgr24","-s",f"{w}x{h}","-i","-","-c:v","libwebp","-quality","90",f"{OUT}/{name}-{w}.webp"],input=b.tobytes(),check=True)
def view(j):
    p,v,m=j;own=any(p==a and v==b for a,b,_ in FR);a=cv2.imread(f"{W}/{'s' if own else 'tria'}{p}-{m}-{v}.png")
    if p=="necklace" and v=="front":a=a[150:1650,265:1765]
    put(a,f"{ID[p]}-{m[0]}-{v}",(640,900,1254))
def sets(j):
    m,k=j;w,h,L=((2560,1200,[("trianecklace","front",1280,693,.8),("sring","34",1280,430,.43),("sbangle","34",420,760,.4),("searrings","34",2130,620,.43)]) if k=="d" else
                (1400,1400,[("trianecklace","front",700,505,.62),("sring","34",700,300,.33),("sbangle","34",405,1080,.4),("searrings","34",1080,1055,.37)]))
    c=np.full((h,w,3),246,np.float32)
    for p,v,x,y,s in L:   # every photograph lies on the same paper: it is laid down as light, so no edge can show
        n=round(N*s);im=cv2.resize(cv2.imread(f"{W}/{p}-{m}-{v}.png"),(n,n),interpolation=cv2.INTER_AREA).astype(np.float32)/246
        x0,y0=round(x-n/2),round(y-n/2);X0,Y0,X1,Y1=max(0,x0),max(0,y0),min(w,x0+n),min(h,y0+n);c[Y0:Y1,X0:X1]*=im[Y0-y0:Y1-y0,X0-x0:X1-x0]
    a=(c+.5).clip(0,255).astype(np.uint8);cv2.imwrite(f"{W}/set-{m}-{k}.png",a);put(a,f"set-tria-{m[0]}-{k}",(900,1400,2000) if k=="d" else (640,1000,1400))
if __name__=="__main__":
    M=("wg","yg","rg");V=dict(ring=["34","worn","top","macro","side"],bangle=["34","worn","macro"],necklace=["front","worn","macro"],earrings=["front","worn","34","macro","side"])
    with F.ProcessPoolExecutor(4) as e:
        list(e.map(frame,FR));list(e.map(view,[(p,v,m) for p in V for v in V[p] for m in M]));list(e.map(sets,[(m,k) for m in M for k in "dm"]))
