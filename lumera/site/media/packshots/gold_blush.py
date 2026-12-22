"""BLUSH: yellow and rose gold from the white-gold photo, by code only. The ring has pavé all along it, too fine to trace, so the
metal is found by colour: the site's own rose-gold photo of the same shot, laid over the white one (reg.py), shows where the
gold is; the sapphires are what is pink in the white photo and stay exactly as they are. The top view has no rose photo: there
the metal is what is not pink inside the traced ring, and the pavé takes the gold by its own brightness.
usage: python gold_blush.py <view> <white png> <aligned rose png or -> <out dir>   (needs opencv)"""
import sys,cv2,runpy,os,numpy as np
view,src,ref,out=sys.argv[1:5];im=cv2.imread(src)[...,::-1].astype(np.float32);N=im.shape[0];k=(N/2048)**2
here=os.path.dirname(os.path.abspath(__file__));V=runpy.run_path(here+"/masks_blush.py")["VIEWS"][view]
sc=V.get("scale",1)
G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
def poly(ps):
    m=np.zeros((N,N),np.uint8)
    for sign,p in ps:cv2.fillPoly(m,[np.round(np.array(p)).astype(np.int32)],1 if sign else 0)
    return m
def small(m,a):  # drop pieces smaller than a
    n,l,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8),connectivity=4);return (st[:,4]>=a)[l]&m.astype(bool)
hull=poly(V["hull"]).astype(bool)
c=im[...,0]-im[...,1:].mean(2)
L0=im@np.array([.299,.587,.114],np.float32)/255
pink=small((c>V.get("pink",10))&hull,V.get("pmin",500)*k*sc);pink=~small(~pink,V.get("fill",330)*k*sc)   # white facets inside a sapphire belong to it
P=G(pink,1)
if ref!="-":
    r=cv2.imread(ref)[...,::-1].astype(np.float32);r=cv2.resize(r,(N,N)) if r.shape[0]!=N else r
    # gold against pink and against diamond: green above blue, for its own brightness
    o=G((r[...,1]-r[...,2])/(r.max(2)+12),.8*N/2048);lo,hi=V.get("gold",(.03,.13));a=np.clip((o-lo)/(hi-lo),0,1)
    core=a>.5;core=~small(~core,V.get("shine",110)*k*sc);a=np.maximum(a,G(core,.8))
    # the white shine on a claw or a bar has no colour of its own: what is bright, smooth and closed in by gold is gold too
    gx=cv2.Sobel(G(L0,.8*N/2048),5,1,0),cv2.Sobel(G(L0,.8*N/2048),5,0,1);rough=G(np.hypot(*gx),2*(k*sc)**.5)
    sm=(core|((rough<V.get("rough",.12)/sc**.5)&(P<.3)&hull));gap=sm&~core;n,l,st,_=cv2.connectedComponentsWithStats(gap.astype(np.uint8),connectivity=4)
    near=np.bincount(l[cv2.dilate(core.astype(np.uint8),np.ones((3,3))).astype(bool)],minlength=n);ok=(st[:,4]<V.get("gleam",1500)*k*sc)&(near>.35*st[:,4]**.5*3.5);ok[0]=False
    a=np.maximum(a,G(cv2.morphologyEx((core|ok[l]).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((3,3))),.8))
    a=a*(1-P)*G(hull,1.2)
    if view=="worn":a=a*np.clip((26-c)/10,0,1)   # skin is not gold
else:
    d=np.abs(G(im[...,0],.8)-np.median(np.concatenate([im[:48,:,0].ravel(),im[:,:48,0].ravel()])));solid=np.clip((d-8)/14,0,1);e=lambda m,n:cv2.erode(m.astype(np.uint8),np.ones((n,n)))
    outer=poly(V["hull"][:1]);inside=e(outer,31)&e(hull,5);low=int(V["low"]);inside[low:]=e(hull,3)[low:]   # low: under this line the ring's edge is traced tight
    a=np.maximum(solid,inside)*(1-P)*G(hull,1)
    pv=G(poly(V["pave"]),2);a=a*(1-pv)+a*pv*np.interp(G(L0,.7),[0,.35,.6,.8,.95],[1,.8,.38,.14,.05])
for x,y,q in V.get("claws",[]):   # claws that stand in the sapphires' own pink light, or against the floor
    m=np.zeros((N,N),np.uint8);cv2.circle(m,(round(x*16),round(y*16)),round(q*16),1,-1,cv2.LINE_AA,4);m=G(m,.9);a=np.maximum(a,m);P=P*(1-m)
if "bar" in V:a=np.maximum(a,G(poly(V["bar"]),.9))
a=np.clip(a,0,1).astype(np.float32)
if view!="worn":
    g=(L0*255)[...,None];im=g+(im-g)*(.3+.7*np.clip(G(pink,2),0,1))[...,None]
T=runpy.run_path(here+"/tones.py");L=np.interp(L0,*T["LIFT"]).astype(np.float32);w=V.get("wlift",.9)
A=a[...,None]
def save(m,x):cv2.imwrite(f"{out}/blush-{m}-{view}.png",(x+.5).clip(0,255).astype(np.uint8)[...,::-1])
Lw=L0 if view=="worn" else L0+(L-L0)*w
save("wg",im*(1-A)+(Lw*255)[...,None]*A)
for m,t in T["TONES"].items():
    q=np.stack([np.interp(L*255,T["LV"],[x[i] for x in t]) for i in range(3)],-1);save(m,im*(1-A)+q*A)
cv2.imwrite(f"{out}/blush-mask-{view}.png",np.dstack([(P*255),(a*255),(a*255)]).astype(np.uint8))
