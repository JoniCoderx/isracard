"""Yellow and rose gold from the white-gold photo, by code only (no AI, no cost, nothing redrawn): bracelets, necklace,
earrings. The metal is found by how it stands out from the paper right behind it (so soft shadows stay grey), on skin by
what has no skin colour; stones are found as circles, by their cooler light, or by their brightness.
usage: python gold2.py <masks file> <view> <white png 2048> <out dir> <piece>   (needs opencv)"""
import sys,cv2,runpy,os,numpy as np
mf,view,src,out,piece=sys.argv[1:6];V=runpy.run_path(mf)["VIEWS"][view];here=os.path.dirname(os.path.abspath(__file__));T=runpy.run_path(here+"/tones.py")
im=cv2.imread(src)[...,::-1].astype(np.float32);N=im.shape[0]
G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
D=lambda m,n:cv2.dilate(m.astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n)))
def poly(ps,on=0):
    m=np.full((N,N),on,np.uint8)
    for p in ps or []:cv2.fillPoly(m,[np.round(np.array(p)*16).astype(np.int32)],1,cv2.LINE_8,4)
    return m.astype(bool)
lum=lambda a:a@np.array([.299,.587,.114],np.float32)
g=lum(im);chroma=G(im[...,0]-im[...,2],1.2);worn=V.get("worn",0)
def strokes(ps):
    m=np.zeros((N,N),np.uint8)
    for w,p in ps:cv2.polylines(m,[np.round(np.array(p)*16).astype(np.int32)],False,255,max(1,round(2*w)),cv2.LINE_AA,4)
    return m/255
if "path" in V:V["hull"]=[[(0,0),(1,0),(0,1)]]
if "out" in V:V["hull"]=V["out"]
near=D(poly(V["hull"]),V.get("rim",15) if "out" in V else V.get("hd",3)).astype(bool) if "hull" in V else np.ones((N,N),bool)
if not worn:
    # the paper behind the piece, shadow included
    gx=np.hypot(cv2.Sobel(G(g,1),5,1,0),cv2.Sobel(G(g,1),5,0,1));top=np.median(g[:60]);M=D((gx>V.get("grad",26))|(g<V.get("dark",150)),V.get("grow",15)).astype(bool)&near
    if "nobg" in V:M|=poly(V["nobg"])
    B=np.zeros_like(im);W=np.zeros((N,N),np.float32)
    for s,k in((9,1),(30,.02),(90,.0004)):
        w=G(~M,s);B+=np.stack([G(im[...,i]*~M,s) for i in range(3)],-1)*k;W+=w*k
    B/=W[...,None]+1e-9;d=G(np.abs(im-B).max(2),.6)
    lo,hi=V.get("edge",(7,24));a=np.clip((d-lo)/(hi-lo),0,1)*near
else:
    if "path" in V:near=strokes(V["path"])>.3
    cx=chroma+V.get("lift_c",0);lo,hi=V.get("skin",(14,34));a=np.clip((hi-cx)/(hi-lo),0,1)*near
    a=np.maximum(a,np.clip((G(g,.8)-V.get("bright",400))/20,0,1)*near)
if "out" in V:   # the outline is traced, the openings are pointed at, everything else is metal
    z=cv2.erode(poly(V["out"]).astype(np.uint8),np.ones((V.get("skinw",4),)*2),borderValue=1).astype(bool);n,l,st,_=cv2.connectedComponentsWithStats((z&(a<.5)).astype(np.uint8),connectivity=4)
    ok=np.ones(n,bool);ok[0]=False
    for x,y in V["open"]:ok[l[int(y),int(x)]]=False
    a=np.maximum(a,G((a>=.5)&z|ok[l],.7)*z)
if "fill" in V:  # polished faces that shine as bright as the paper: whatever the metal closes in, but not the openings
    z=poly(V["fill"]);n,l,st,_=cv2.connectedComponentsWithStats((z&(a<.5)).astype(np.uint8),connectivity=4);edge=set(np.unique(l[D(~z,3).astype(bool)]))
    ok=np.ones(n,bool);ok[0]=False;ok[list(edge)]=False
    for x,y in V.get("open",[]):ok[l[int(y),int(x)]]=False
    # an opening is paper: flat, and the paper's own light. A shine on metal is neither
    dd=G(np.abs(im-B).max(2),1).ravel() if not worn else G(chroma,1).ravel();c=np.bincount(l.ravel(),minlength=n)+1e-6;mu=np.bincount(l.ravel(),dd,n)/c
    ok&=~((mu<V.get("flatd",4.5))&(st[:,4]>=V.get("omin",40))) if not worn else mu<V.get("flatd",20)
    for x,y in V.get("shut",[]):ok[l[int(y),int(x)]]=True
    if "list" in V:print(view,[(int(st[i,0]+st[i,2]/2),int(st[i,1]+st[i,3]/2),int(st[i,4]),round(float(mu[i]),1),bool(ok[i])) for i in range(1,n) if st[i,4]>60 and not ok[i]])
    a=np.maximum(a,G(cv2.morphologyEx(((a>=.5)&z|ok[l]).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((3,3))),.7)*z)
if "soft" in V:  # out of focus
    z=G(poly(V["soft"]),10);q=np.clip((G(np.abs(im-B).max(2),7)-2)/12,0,1);a=a*(1-z)+np.maximum(a,q)*z
if "force" in V:a=np.maximum(a,G(poly(V["force"]),V.get("forces",3)))
if "forcepath" in V:a=np.maximum(a,G(strokes(V["forcepath"]),V.get("fps",24)))
if "dark" in V and "ends" in V:a*=1-G(poly(V["ends"]),1.5)*np.clip((G(g,.6)-V["dark"])/25,0,1)
if "links" in V:   # a chain: only where there are sharp edges, so its own soft shadow stays grey
    z=poly(V["links"]);q=cv2.morphologyEx((gx>V.get("sharp",60)).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5)));a=a*(1-z)+a*z*G(cv2.erode(D(q,3),np.ones((3,3))),.7)
if "trace" in V:a=(a if "path" in V else 0)*1+0;a=np.maximum(a,G(np.maximum(strokes(V["trace"]),poly(V.get("tracep",[]))),.8))
if "cut" in V:a*=1-G(poly(V["cut"]),1.5)
if "warmth" in V:  # metal a little warmer than the paper, diamonds a little cooler
    n=im/B if not worn else im/im.max();cn=G((n[...,0]-n[...,2])*235,V.get("cb",1.4));lo,hi=V["warmth"];a=np.clip((cn-lo)/(hi-lo),0,1)*near
    if "all" in V:a=np.maximum(a,G(poly(V["all"]),V.get("alls",1.2)))
if "blurz" in V:z=G(poly(V["blurz"]),8);a=a*(1-z)+G(a,V.get("blurs",14))*z
stone=np.zeros((N,N),np.float32)
if "circles" in V:
    m=np.zeros((N,N),np.uint8)
    gy=cv2.Sobel(G(g,1.2),5,0,1);gx_=cv2.Sobel(G(g,1.2),5,1,0);gm=np.hypot(gx_,gy);th=np.arange(48)*np.pi/24;CC=[]
    for x,y,r in V["circles"]:
        best=(-1,);sn=V.get("snap",.16)*r
        for dr in np.linspace(-.1,.1,5)*r:
            for dx in np.linspace(-sn,sn,7):
                for dy in np.linspace(-sn,sn,7):
                    X=np.clip(x+dx+(r+dr)*np.cos(th),0,N-1).astype(int);Y=np.clip(y+dy+(r+dr)*np.sin(th),0,N-1).astype(int);q=np.minimum(gm[Y,X],160).mean()-.6*(dx*dx+dy*dy)**.5
                    if q>best[0]:best=(q,x+dx,y+dy,r+dr)
        CC.append(best[1:])
    for x,y,r in CC:cv2.circle(m,(round(x*16),round(y*16)),round(r*V.get("cr",1)*16),255,-1,cv2.LINE_AA,4)
    stone=np.maximum(stone,G(m/255,.8))
if "cool" in V:  # diamonds take the cooler light, the metal the warmer one
    t,op,small=V["cool"];z=(poly(V["coolz"]) if "coolz" in V else near)&~poly(V.get("solid",[]));m=(((cn if "warmth" in V else G(im[...,0]-im[...,2],V.get('cb',1.2)))<t)&z&(a>.02)).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((op,op)))
    def keep(m,k):
        n,l,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8),connectivity=4);o=st[:,4]>=k;o[0]=False;return o[l]
    m=keep(m,small);m=~keep(~m,V.get("cfill",900));stone=np.maximum(stone,G(cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((V.get('cclose',5),)*2)),1))
if "quads" in V:stone=np.maximum(stone,G(poly(V["quads"]),1))
if "clawp" in V:
    m=G(poly(V["clawp"]),1);stone*=1-m;a=np.maximum(a,m)
if "claws" in V:
    m=np.zeros((N,N),np.uint8)
    for x,y,r in V["claws"]:cv2.circle(m,(round(x*16),round(y*16)),round(r*16),255,-1,cv2.LINE_AA,4)
    m=G(m/255,.8);stone*=1-m;a=np.maximum(a,m)
if "pavepath" in V:V["pave"]=1
if "pave" in V:  # diamonds too fine to mark one by one: gold by brightness, the lights stay white
    pv=G(strokes(V["pavepath"]),1.5) if "pavepath" in V else G(poly(V["pave"]),2)
    if "solid" in V:pv*=1-G(poly(V["solid"]),1.5)
    a=a*(1-pv)+a*pv*np.interp(G(g/255,.7),V.get("pl",[0,.35,.6,.8,.95]),V.get("pa",[1,.95,.75,.35,.12])).astype(np.float32)
if "patch" in V:a=np.maximum(a,G(poly(V["patch"]),1.2)*(1-stone))
if "face" in V:a=np.maximum(a,G(poly(V["face"]),1))   # an engraved plate: gold all over
a=(a*(1-stone)).clip(0,1);A=a[...,None]
L0=g/255*V.get("gain",1)
if "face" in V:L0=L0*(1-(1-V.get("faced",.86))*G(poly(V["face"]),1))

if "dim" in V:L0=L0*(1-(1-V["dim"][1])*G(poly(V["dim"][0]),2))
L=np.interp(L0,*T["LIFT"]).astype(np.float32)
if not worn:
    c=(im/B).clip(0,2) if V.get("flat",1) else im   # colourless paper and stones; a little of the fire stays
    im=g[...,None]+(im-g[...,None])*(.3+.25*stone[...,None])
Lw=L0 if worn else L0+(L-L0)*V.get("wlift",.9)
if "face" in V:Lw=Lw*(1-G(poly(V["face"]),1))+g/255*G(poly(V["face"]),1)
def save(m,x):cv2.imwrite(f"{out}/{piece}-{m}-{view}.png",(x+.5).clip(0,255).astype(np.uint8)[...,::-1])
save("wg",im*(1-A*V.get("wa",1))+(Lw*255)[...,None]*A*V.get("wa",1))
glow=G(a,V.get("glow",7))*stone*V.get("warm",.35)
for m,t in T["TONES"].items():
    q=np.stack([np.interp(L*255,T["LV"],[x[i] for x in t]) for i in range(3)],-1);b=np.array(t[6],np.float32);cast=b/lum(b)
    base=im*(1+(cast-1)*(glow*np.clip(1.25-L,0,1))[...,None]);save(m,base*(1-A)+q*A)
cv2.imwrite(f"{out}/{piece}-mask-{view}.png",np.dstack([stone*255,a*255,a*255]).astype(np.uint8))
