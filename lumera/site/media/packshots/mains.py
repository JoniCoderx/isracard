"""One standard for every main photograph in the catalogue (the owner, 22 Dec 2026: "אותו הדבר ... בתמונות הראשיות, בסידור, בהכל").
Rings: the ring itself is 52% of the frame high; bracelets 80% wide; earrings 74% wide or 56% high; necklaces: the pendant at 61%
down, the chain leaving through the top edge. Same paper (246), same soft shadow, same strength of light and dark.
ICON's necklace: its own chain is laid steeper, link by link from the photograph (the knot itself is not touched).
usage: python mains.py <scratch dir with set/, flat/, tria/> <public/p73/g>"""
import sys,cv2,os,subprocess,numpy as np,concurrent.futures as F
S,OUT=sys.argv[1:3];H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H);from snap import snap
N=2048;G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s);EL=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
def src(p,m,v):
    for f in (f"{H}/{p}-gold/{p}-{m}-{v}-2048.jpg",f"{S}/tria/{dict(tria='sring',tbangle='sbangle',tear='searrings',tneck='trianecklace').get(p,p)}-{m}-{v}.png",f"{S}/sil/{p}-{m}-{v}.png",f"{S}/flat/{p}-{m}-{v}.png",f"{S}/set/{p.replace('icon-','')}-{m}-{v}-2048.jpg"):
        if os.path.exists(f):return cv2.imread(f).astype(np.float32)
    raise SystemExit(f"no source {p} {m} {v}")
# piece, view: what is measured, its size, centre height; k: strength of the photograph's own shadow; g: contrast; s: soft shadow added
T={}
for p in ("icon","icon-plain"):T[p,"34"]=("h",.52,.475,.5,1.0,0)
for p in ("duet","tria","vow","muse","promise","arc","blush","sillage","eclipse"):T[p,"34"]=("h",.52,.475,1,1.0,0)
T["moment","full"]=("w",.8,.49,1,1.12,.10);T["dbangle","34"]=("w",.8,.49,1,1,0);T["tbangle","34"]=("w",.8,.49,1,1,0);T["cadence","front"]=("w",.8,.49,1,1.05,.10)
T["aura","pair"]=("w",.74,.49,0,1.15,.15);T["dear","front"]=("w",.8,.49,1,1,0);T["tear","front"]=("h",.56,.49,1,1,0)
T["soul","detail"]=("pend",.30,.61,1,1.4,.14);T["dneck","front"]=("pend",.30,.61,1,1,0);T["tneck","front"]=("pend",.385,.61,1,1,0)
T["ebrac","34"]=("w",.8,.49,1,1,0);T["eear","front"]=("w",.66,.49,1,1,0);T["eneck","front"]=("pend",.325,.61,1,1,0)
T["lbangle","34"]=("w",.8,.49,1,1,0);T["lear","front"]=("h",.56,.49,1,1,0);T["lneck","front"]=("pend",.385,.61,1,1,0)
PEND=dict(eneck=(622,1046,1336,1760),lneck=(634,1184,1424,1380),soul=(742,1000,1306,1602),dneck=(722,1091,1306,1347),tneck=(685,1189,1386,1328))
def body(p,v):
    y,w=src(p,"yg",v),src(p,"wg",v);d=G(np.abs(y-w).max(2),1);m=(d>7).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(m);m=((st[:,4]>250)[l]&(l>0)).astype(np.uint8);return m,w
def relay(im,paths):
    """the chain, straightened, lengthened by its own links and laid along a steeper line"""
    o=im.copy()
    for side,P in zip((-1,1),paths):
        a=np.array(P,np.float32);d=np.r_[0,np.cumsum(np.hypot(*np.diff(a,axis=0).T))];n=int(d[-1]);t=np.arange(n);X=np.interp(t,d,a[:,0]);Y=np.interp(t,d,a[:,1]);X,Y=[np.polyval(np.polyfit(t/n,q,3),t/n) for q in(X,Y)]
        d=np.r_[0,np.cumsum(np.hypot(np.diff(X),np.diff(Y)))];n=int(d[-1]);X,Y=[np.interp(np.arange(n),d,q).astype(np.float32) for q in(X,Y)]   # true length: the links keep their shape
        tx,ty=np.gradient(X),np.gradient(Y);h=np.hypot(tx,ty);nx,ny=-ty/h,tx/h;w=np.arange(-62,63);R=cv2.remap(im,(X[:,None]+nx[:,None]*w).astype(np.float32),(Y[:,None]+ny[:,None]*w).astype(np.float32),cv2.INTER_CUBIC,borderValue=(246,)*3)
        # lengthen: plain links from before the little diamond, joined where they repeat
        cut=n-90;g=R.mean(2);best=min(range(150,700),key=lambda s:np.abs(g[s:s+70]-g[cut:cut+70]).mean());tail=R[best+35:best+35+620];ramp=np.linspace(0,1,24)[:,None,None];L=R[:cut+35].copy();L[-24:]=L[-24:]*(1-ramp)+R[best+35-24:best+35]*ramp;L=np.concatenate([L,tail])
        # erase the old chain, the knot stays
        z=np.zeros((N,N),np.uint8);cv2.polylines(z,[np.round(np.stack([X,Y],1)).astype(np.int32)],False,255,120);K=np.zeros((N,N),np.uint8);cv2.ellipse(K,(858 if side<0 else 1190,1284),(121,126),0,0,360,255,-1);z=G(z*(K==0),3)[...,None]/255*(1-(G(K,1)[...,None]/255));o=o*(1-z)+246*z
        A=np.array((754,1226) if side<0 else (1291,1226),float);B=A+np.array((side*610,-1240.));q=np.linspace(0,1,900);bow=np.array((side*.9,.45));C=A+(B-A)*q[:,None]+bow*(np.sin(np.pi*q)*26)[:,None];dd=np.r_[0,np.cumsum(np.hypot(*np.diff(C,axis=0).T))];m=min(int(dd[-1]),len(L)-2)
        # for every pixel near the new line: its place on the chain
        s=np.arange(m);cx,cy=np.interp(s,dd,C[:,0]),np.interp(s,dd,C[:,1]);u=np.gradient(cx),np.gradient(cy);yy,xx=np.mgrid[0:1300,0:N].astype(np.float32);pr=((xx-A[0])*(B-A)[0]+(yy-A[1])*(B-A)[1])/np.hypot(*(B-A));i=np.clip(pr,0,m-1).astype(int)
        for _ in range(2):i=np.clip(i+((xx-cx[i])*u[0][i]+(yy-cy[i])*u[1][i]),0,m-1).astype(int)
        al=(xx-cx[i])*u[0][i]+(yy-cy[i])*u[1][i]+i;ac=-(xx-cx[i])*u[1][i]+(yy-cy[i])*u[0][i]
        W=cv2.remap(L.astype(np.float32),(ac+62).astype(np.float32),al.astype(np.float32),cv2.INTER_CUBIC,borderValue=(246,)*3);e=(np.clip((56-np.abs(ac))/8,0,1)*np.clip((al+6)/10,0,1))[...,None]*(1-G(K[:1300],1)[...,None]/255)
        W=246*(1-e)+W*e;o[:1300]*=np.minimum(W/246,1.03)
    return o
def twin(im,m):
    """AURA: in the photograph the right earring's knot crosses the other way. The left one, which is right, stands in both places"""
    l=np.where(m[:,:N//2].any(0))[0];r=np.where(m[:,N//2:].any(0))[0]+N//2;yl=np.where(m[:,:N//2].any(1))[0];yr=np.where(m[:,N//2:].any(1))[0];dx=round((r.min()+r.max()-l.min()-l.max())/2);dy=yr.max()-yl.max();h=(l.max()+r.min())//2
    s=np.roll(np.roll(im,dx,1),dy,0);e=min(N,l.max()+dx+(r.min()-l.max())//2);s[:,e:]=246 if im.max()>1 else 0;o=im.copy();o[:,h:]=s[:,h:];return o
def job(j):
    (p,v),(how,size,cy,k,g,s)=j;m,w=body(p,v);y,x=np.where(m>0);x0,x1,y0,y1=x.min(),x.max(),y.min(),y.max()
    if how=="pend":
        if PEND[p]:x0,y0,x1,y1=PEND[p]
        else:   # the pendant: the rows where the metal and stones between the chains are widest and lowest
            r=m.sum(1);low=np.where(r>r.max()*.35)[0];y0,y1=low.min(),low.max();xx=np.where(m[y0+int((y1-y0)*.35):y1].sum(0)>0)[0];x0,x1=xx.min(),xx.max()
    F_=(y1-y0 if how=="h" else x1-x0)/size;q=N/F_;cx,cc=(x0+x1)/2,(y0+y1)/2;M=np.array([[q,0,N/2-cx*q],[0,q,cy*N-cc*q]])
    paths=[snap(w.mean(2),a,26) for a in ([(752,1224),(560,1040),(300,745),(150,600),(60,480),(2,395)],[(1292,1224),(1480,1040),(1750,745),(1905,600),(1990,480),(2045,395)])] if p=="soul" else None
    if p=="aura":m0=m;m=(twin(m[...,None],m)[...,0]>0).astype(np.uint8)
    core=cv2.morphologyEx(m,cv2.MORPH_CLOSE,EL(31));core=G(cv2.dilate(core,EL(5)),1.5)[...,None]
    if s:   # the object itself, for a shadow that lies under it and touches it
        a,b=[relay(q,paths) if paths else twin(q,m0) if p=="aura" else q for q in (src(p,"yg",v),src(p,"wg",v))];d=G(np.abs(a-b).max(2),.8);ob=cv2.morphologyEx((d>14).astype(np.uint8),cv2.MORPH_CLOSE,EL(7));n,l,st,_=cv2.connectedComponentsWithStats(1-ob,connectivity=4);dk=np.bincount(l.ravel(),np.abs(246-b.mean(2)).ravel(),n)/np.maximum(st[:,4],1);ob|=(((dk>5)&(st[:,4]<9000)|(st[:,4]<60))[l]&(l>0)).astype(np.uint8)
        if p=="soul":K=(cv2.imread(H+"/mattes/soul-detail-knot.png",0)>90).astype(np.uint8);Z=np.zeros_like(K);cv2.ellipse(Z,(1024,1300),(292,312),0,0,360,1,-1);ob=np.where(Z>0,K,cv2.morphologyEx((d>30).astype(np.uint8),cv2.MORPH_CLOSE,EL(11))).astype(np.uint8);[cv2.circle(ob,c_,42,1,-1) for c_ in((342,454),(1696,454))]
        ob=G(ob,1);sh=np.roll(G(ob,20),22,0)*s*1.5+np.roll(G(ob,7),9,0)*s
    for c in ("wg","yg","rg"):
        im=src(p,c,v)
        if paths:im=relay(im,paths)
        if p=="aura":im=twin(im,m0)
        if k<1:im=im*core+(246-(246-im)*k)*(1-core)
        if g!=1:im=246*np.power(np.clip(im/246,0,1.04),g)
        if s:
            if p=="soul":g_=G(Z*(1-K),2)[...,None];im=im*(1-g_)+np.minimum(np.maximum(im.max(2,keepdims=True),232),246)*g_   # no gold haze round the knot
            im=im*(1-(sh*(1-ob))[...,None])
        if p=="soul" and c!="wg":   # the knot: gold where the matte says metal, the diamonds stay white
            from tones import LV,TONES
            mt=cv2.imread(H+"/mattes/soul-detail-metal.png").max(2).astype(np.float32)/255;t=keep.mean(2);mt=(np.clip(mt*1.7,0,1)*np.clip((G(mt,4)-.27)/.2,0,1)*G(K,1))[...,None];tn=np.stack([np.interp(t,LV,[q[i] for q in TONES[c]]) for i in(2,1,0)],-1)
            new=keep*(1-mt)+tn*mt;zk=G(cv2.erode(Z,EL(9)),4)[...,None]*G(cv2.dilate(K,EL(3)),1)[...,None];im=im*(1-zk)+new*zk
        if c=="wg":keep=im.copy()
        o=cv2.warpAffine(im,M,(N,N),flags=cv2.INTER_CUBIC,borderValue=(246,)*3) if q>=1 else cv2.warpAffine(G(im,.35/q),M,(N,N),flags=cv2.INTER_CUBIC,borderValue=(246,)*3)
        o=o.clip(0,255);cv2.imwrite(f"{S}/mains/{p}-{c}-{v}.png",o.astype(np.uint8))
        for z in (640,900,1254):
            a=cv2.resize(o,(z,z),interpolation=cv2.INTER_AREA);b=G(a,.7);a=(a+(a-b)*.35).clip(0,255).astype(np.uint8);subprocess.run(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","bgr24","-s",f"{z}x{z}","-i","-","-c:v","libwebp","-quality","90",f"{OUT}/{p}-{c[0]}-{v}-{z}.webp"],input=a.tobytes(),check=True)
def family(j):
    """ICON's and SILLAGE's set pictures from the same main photographs, laid out like DUET's: nothing overlaps, so each lies on the paper as light"""
    k_,g=j;nm={"icon":{},"sillage":{"soul":"lneck","icon":"sillage","moment":"lbangle","aura":"lear"},"eclipse":{"soul":"eneck","icon":"eclipse","moment":"ebrac","aura":"eear"}}[k_];vw={"soul-detail":"front","moment-full":"34","aura-pair":"front"}
    for v,w,h,L,Z in (("d",2560,1200,((f"soul-{g}-detail",1280,650,.635),(f"icon-{g}-34",1280,300,.36),(f"moment-{g}-full",420,740,.44),(f"aura-{g}-pair",2130,740,.44)),(900,1400,2000)),("m",1400,1400,((f"soul-{g}-detail",700,640,.625),(f"icon-{g}-34",700,295,.36),(f"moment-{g}-full",390,1170,.39),(f"aura-{g}-pair",1030,1170,.36)),(640,1000,1400))):
        c=np.full((h,w,3),246,np.float32)
        for k,x,y,s in L:
            b_,_,v_=k.split("-");k=f"{nm[b_]}-{g}-{vw.get(b_+'-'+v_,v_)}" if nm else k
            if k[:4]=="eear":s*=.86
            if k[:4]=="ecli":s*=.82;y-=15
            if k[:4]=="lear":s*=.84;y-=20
            n=round(N*s);a=cv2.resize(cv2.imread(f"{S}/mains/{k}.png"),(n,n),interpolation=cv2.INTER_AREA).astype(np.float32)/246;f=np.ones(n,np.float32)
            if k[:4]=="icon":f=np.clip((.84-np.arange(n)/n)/.08,0,1).astype(np.float32)   # the reflection ends before the knot
            if k[:4] not in("soul","lnec","enec"):a=1-(1-a)*(f*np.clip(np.minimum(np.arange(n),n-1-np.arange(n))/(n*.05),0,1))[:,None,None]
            x0,y0=round(x-n/2),round(y-n/2);X0,Y0,X1,Y1=max(0,x0),max(0,y0),min(w,x0+n),min(h,y0+n);c[Y0:Y1,X0:X1]*=a[Y0-y0:Y1-y0,X0-x0:X1-x0]
        for z in Z:
            o=cv2.resize(c.clip(0,255),(z,round(h*z/w)),interpolation=cv2.INTER_AREA).astype(np.uint8);subprocess.run(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","bgr24","-s",f"{o.shape[1]}x{o.shape[0]}","-i","-","-c:v","libwebp","-quality","90",f"{OUT}/set-{k_}-{g[0]}-{v}-{z}.webp"],input=o.tobytes(),check=True)
if __name__=="__main__":
    os.makedirs(S+"/mains",exist_ok=True);only=sys.argv[3:]
    with F.ProcessPoolExecutor(4) as e:list(e.map(job,[j for j in T.items() if not only or j[0][0] in only]))
    with F.ProcessPoolExecutor(3) as e:list(e.map(family,[(k,g) for k in("icon","sillage","eclipse") for g in("wg","yg","rg") if not only or k in only]))
