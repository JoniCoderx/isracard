"""Yellow and rose gold from the white-gold photo, by code only: no AI, no cost, nothing redrawn.
Each view has its metal and its stones traced once (masks_<piece>.py); only the metal takes the gold's colour, by its
own brightness, so shape, light, shadow and stones stay the white photo's own.
usage: python3 -I gold.py <masks file> <view> <white original> <out dir> <piece>  -> <piece>-{yg,rg}-<view>.png"""
import sys,subprocess,runpy,numpy as np
mf,view,src,out,piece=sys.argv[1:6]; V=runpy.run_path(mf)["VIEWS"][view]; N=2048
im=np.frombuffer(subprocess.check_output(["ffmpeg","-v","error","-i",src,"-f","rawvideo","-pix_fmt","rgb24","-"]),np.uint8).reshape(N,N,3).astype(np.float32)
bg=np.median(np.concatenate([im[:48].reshape(-1,3),im[:,:48].reshape(-1,3)]),0)
def box(a,r):
    if r<1:return a
    for ax in(0,1):
        p=[(0,0),(0,0)];p[ax]=(r+1,r);c=np.cumsum(np.pad(a,p,mode="edge"),axis=ax,dtype=np.float64);n=2*r+1
        a=(c[n:]-c[:-n])/n if ax==0 else (c[:,n:]-c[:,:-n])/n
    return a.astype(np.float32)
def spline(P,k=8):
    P=np.array(P,float);n=len(P);o=[]
    for i in range(n):
        a,b,c,d=P[i-1],P[i],P[(i+1)%n],P[(i+2)%n]
        for t in np.arange(k)/k:o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.array(o)
def poly(P,o,s,smooth):
    Q=(spline(P) if smooth else np.array(P,float))/s+np.array(o)
    x0,y0=np.maximum(np.floor(Q.min(0)).astype(int)-1,0);x1,y1=np.minimum(np.ceil(Q.max(0)).astype(int)+2,N)
    m=np.zeros((N,N),np.float32)
    if x1<=x0 or y1<=y0:return m
    Y,X=np.mgrid[y0:y1,x0:x1].astype(np.float32);ins=np.zeros(X.shape,bool);n=len(Q)
    for i in range(n):
        (ax,ay),(bx,by)=Q[i],Q[(i+1)%n]
        if ay==by:continue
        ins^=((Y>=min(ay,by))&(Y<max(ay,by))&(X<(Y-ay)*(bx-ax)/(by-ay)+ax))
    m[y0:y1,x0:x1]=ins;return m
metal=np.zeros((N,N),np.float32);stone=metal.copy();soft=metal.copy();cut=metal.copy();pave=metal.copy()
for kind,o,s,P in V["shapes"]:
    a=poly(P,o,s,kind not in("claw","cut"))
    if kind=="band":metal=np.maximum(metal,a)
    elif kind=="hole":metal*=1-a   # an opening: seen through, but its edge may still be metal
    elif kind=="cut":cut=np.maximum(cut,a)
    elif kind=="pave":pave=np.maximum(pave,a)   # diamonds too fine to mark: the gold shows by brightness, the lights stay white
    elif kind=="soft":soft=np.maximum(soft,a)
    elif kind=="softhole":soft*=1-a
    elif kind=="stone":stone=np.maximum(stone,a);metal*=1-a
    elif kind in("claw","sclaw"):metal=np.maximum(metal,a);stone*=1-a
d=np.abs(im-bg).max(2)
if V.get("gate",1):
    # the traced edge is only a guide: within a few pixels of it, what differs from the background is metal
    g=V.get("zone",6);u=np.maximum(metal,stone);b=box(u,g);core=(b>.985);zone=(b>.012)&~core
    if not V.get("bezel",1):zone&=box(metal,g)>.03   # a stone held by claws only: no metal along its edge
    lo,hi=V.get("edge",(8,24))
    keep=(np.where(core,1,np.where(zone,np.clip((box(d,1)-lo)/(hi-lo),0,1),0))*(1-stone)*(1-cut)).astype(np.float32)
else:
    n=V.get("grow",0);keep=((box(metal,n)>.02) if n else metal>0).astype(np.float32)*(1-stone)
a=box(box(keep.astype(np.float32),1),V.get("feather",1))
if soft.any():  # out-of-focus metal: a wide soft edge, led by how far it stands from the background
    f=box(box(box(soft,14),14),14);g=np.clip((box(box(d,9),9)-3)/13,0,1);c0=np.clip((f-.8)/.18,0,1);a=np.maximum(a,np.maximum(np.clip(f*1.25,0,1)*g,c0)*(1-box(np.maximum(metal,stone),2)))
    a=np.maximum(a,c0*(1-box(stone,2)))  # no seam where the sharp and the soft tracing overlap
if pave.any():
    lp=box(im@np.array([.299,.587,.114],np.float32)/255,1);pv=box(box(pave,V.get("pb",1)),V.get("pb",1));a=a*(1-pv)+a*pv*np.interp(lp,V.get('pl',[0,.35,.6,.8,.95]),V.get('pa',[1,.95,.75,.35,.12])).astype(np.float32)
L=im@np.array([.299,.587,.114],np.float32)/255*V.get("gain",1)
if not V.get("white") and V.get("gate",1):  # studio views: paper, shadow and diamonds are colourless; a little of the fire stays
    g=(im@np.array([.299,.587,.114],np.float32))[...,None];im=g+(im-g)*(.3+.25*stone[...,None])
L0=L.copy()
# fine jewellery photographs gold bright: the body of the metal sits near white and only the reflections go deep.
# LIFT opens the white photo's mid tones to that level; then each brightness has its own gold, light and peach (never
# copper) for rose, light champagne for yellow. Black stays black.
LIFT=V.get("lift",([0,.2,.36,.6,.74,.84,.92,1],[0,.19,.37,.69,.85,.915,.955,1]))
L=np.interp(L,*LIFT).astype(np.float32)
# white gold: the same light as the other two, and neutral, whatever warmth it took from the room or the skin
Lw=L0 if V.get("white") else L0+(L-L0)*V.get("wlift",.9)
w=(im*(1-a[...,None])+(Lw*255)[...,None]*(np.array([1.012,1,.982]) if V.get("white") else np.array([1,1,1.002]))*a[...,None]).clip(0,255)
subprocess.run(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{N}x{N}","-i","-",f"{out}/{piece}-wg-{view}.png"],input=(w+.5).clip(0,255).astype(np.uint8).tobytes(),check=True)
LV=[0,42,67,92,117,142,167,192,217,242,255]
TONES={"rg":[(0,0,0),(70,36,20),(101,58,38),(129,83,61),(156,110,86),(184,134,106),(208,158,129),(228,183,155),(247,213,192),(254,239,227),(255,251,247)],
"yg":[(0,0,0),(60,40,10),(89,66,25),(117,91,42),(143,117,64),(170,143,87),(200,168,107),(221,192,135),(244,219,171),(253,241,217),(255,251,243)]}
# what a warm ring gives back: a little of its colour in the stone beside it
glow=box(box(a,V.get("glow",10)),V.get("glow",10))*stone*V.get("warm",.35)
for m,t in TONES.items():
    q=np.stack([np.interp(L*255,LV,[k[i] for k in t]) for i in range(3)],-1)
    body=np.array(t[6],np.float32);cast=body/(body@np.array([.299,.587,.114]))
    base=im*(1+(cast-1)*(glow*np.clip(1.25-L,0,1))[...,None])
    r=(base*(1-a[...,None])+q*a[...,None]).clip(0,255)
    subprocess.run(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{N}x{N}","-i","-",f"{out}/{piece}-{m}-{view}.png"],input=(r+.5).clip(0,255).astype(np.uint8).tobytes(),check=True)
