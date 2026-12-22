"""A rose-gold studio photograph onto the house paper (246) in white, yellow and the site's rose. The grey studio is measured only
where it is empty and divided out. Every pixel then takes as much of the new gold as it has of the old rose, smoothly and with no
threshold, so the metal is even to its ends and out of focus; stones have no rose and stay white. Only the shadow is redrawn soft.
usage: python paper.py <original> <out dir> <piece> <view> [1 = close-up]"""
import sys,os,cv2,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from tones import LV,TONES
G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s);EL=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n));N=2048
SS=lambda x:(lambda t:t*t*(3-2*t))(np.clip(x,0,1));CC=cv2.connectedComponentsWithStats
def paper(src,macro=False,sharp=False):   # sharp: the whole piece is in focus, so its edge can be drawn tight
    im=cv2.imread(src)[...,:3].astype(np.float32);im=cv2.resize(im,(N,N),interpolation=cv2.INTER_AREA if im.shape[0]>=N else cv2.INTER_CUBIC)
    c=im[...,2]-im[...,0];c=G(c-np.median(np.concatenate([c[:60].ravel(),c[-60:].ravel()])),1.2);core=(c>26).astype(np.uint8);n,l,st,_=CC(core);core=((st[:,4]>160)[l]&(l>0)).astype(np.float32)
    far=1-cv2.dilate((cv2.resize(core,(256,256),interpolation=cv2.INTER_AREA)>.01).astype(np.uint8),EL(9 if macro else 45));yy,xx=np.mgrid[0:256,0:256]/255.;s=cv2.resize(im,(256,256),interpolation=cv2.INTER_AREA)
    D=2 if macro else 3;B=np.stack([xx**i*yy**j for i in range(D+1) for j in range(D+1-i)],-1);w=far>0
    for _ in range(4):f=B@np.linalg.lstsq(B[w],s[w],rcond=None)[0];w=(far>0)&((s-f).mean(2)>-3.5)   # what is darker than the fit is shadow
    r=im/cv2.resize(f.astype(np.float32),(N,N),interpolation=cv2.INTER_CUBIC)*246;L=r@np.array([.114,.587,.299],np.float32)
    want=np.interp(L,[0,15,39,63,87,111,135,159,183,207,231,246,255],[6,22,55,79,93,101,103,102,98,74,48,24,12]);c=r[...,2]-r[...,0]
    # the piece: metal, what it closes in, and the stones it does not
    m=(G(c,1)>(np.maximum(24,.42*want) if sharp else 18 if macro else 27)).astype(np.uint8)
    if "bangle-rg-34" in src:   # the rose its shadow picks up under both ends and at the ground is not metal
        for q in([(60,1098),(130,1122),(210,1152),(300,1188),(300,1400),(60,1400)],[(2000,1098),(1900,1126),(1820,1144),(1720,1164),(1720,1400),(2000,1400)],[(700,1334),(830,1340),(900,1354),(960,1368),(960,1420),(700,1420)]):cv2.fillPoly(m,[np.array(q,np.int32)],0)
    n,l,st,_=CC(m);m=((st[:,4]>max(300,st[1:,4].max()*.01))[l]&(l>0)).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,EL(9))
    n,l,st,_=CC(1-m,connectivity=4);t=np.bincount(l.ravel(),np.abs(L-G(L,3)).ravel(),n)/st[:,4];m0=m.copy();m|=(((st[:,4]<(70000 if macro else 12000))&(t>3.2)|(st[:,4]<500))[l]&(l>0)).astype(np.uint8)   # set stones
    hf=np.abs(L-G(L,3))*(1-cv2.dilate(m,EL(9)));T=G(hf,5);z=cv2.morphologyEx(cv2.morphologyEx((T>2).astype(np.uint8),cv2.MORPH_CLOSE,EL(25)),cv2.MORPH_OPEN,EL(11));n,l,st,_=CC(z);t=np.bincount(l.ravel(),T.ravel(),n)/st[:,4]
    if sharp:   # a row of stones along an open edge: it touches the gold and sparkles hard
        tch=np.bincount(l.ravel(),cv2.dilate(m,EL(7)).ravel().astype(float),n)/st[:,4];hard=(st[:,4]>60)&(t>4.2)&(tch>.10);hard[0]=0;edge=hard[l].astype(np.uint8)
    z=(((st[:,4]>400)&(t>3.4)&(st[:,2]<2.6*st[:,3])&(st[:,4]>.38*st[:,2]*st[:,3]))[l]&(l>0)).astype(np.uint8);z=cv2.dilate(z,EL(5));z=z|(cv2.dilate(edge,EL(5)) if sharp else 0);j=cv2.morphologyEx(m|z,cv2.MORPH_CLOSE,EL(13));o=m|z|(j&cv2.dilate(z,EL(27)));n,l,st,_=CC(1-o,connectivity=4);o|=((st[:,4]<900)[l]&(l>0)).astype(np.uint8)
    near=G(cv2.dilate(m,EL(35 if macro and not sharp else 13)),9 if macro and not sharp else 3);k=SS(G(c,.8)/want/.62)*near                       # how much of each pixel is gold
    flat=1-SS((G(np.abs(L-G(L,3)),4)-1.2)/1.6);k=np.maximum(k,SS(G(c,7)/want/.45)*flat*G(cv2.erode(m0,EL(5)),2) if macro else SS(G(c,9)/want/.3)*flat*G(cv2.erode(cv2.morphologyEx(m0,cv2.MORPH_CLOSE,EL(21)),EL(9)),2))   # flat metal that mirrors the table
    a=np.maximum(G(cv2.dilate(o,EL(3)),1),SS(G(c,1.5)/want/.5)*near)
    # its shadow: no colour, no grain; soft away from the piece, true where it touches
    fr=(1-cv2.dilate(o,EL(7)))*(1-np.clip(a,0,1));q=np.clip(1-L/246,0,1)*fr;bl=lambda s:G(q,s)/(G(fr,s)+1e-3);nr=G(cv2.dilate(o,EL(15)),9);q=bl(2.5)*nr+bl(13)*(1-nr);q=q*np.clip((bl(30)-.022)/.05,0,1)
    if not macro:e=SS(np.minimum(np.arange(N),N-1-np.arange(N))/(N*.09));q=q*np.minimum.outer(e,e)
    L0=np.interp(L,[0,39,87,135,159,183,207,231,255],[0,42,99,160,190,214,232,245,255]).astype(np.float32);sp=246*(1-q);out={}
    for g in("wg","yg","rg"):
        x=np.stack([L0]*3 if g=="wg" else [np.interp(L0,LV,[t[i] for t in TONES[g]]) for i in(2,1,0)],-1);x=x*k[...,None]+L[...,None]*(1-k[...,None]);out[g]=x*a[...,None]+sp[...,None]*(1-a[...,None])
    return out
if __name__=="__main__":
    for g,x in paper(sys.argv[1],len(sys.argv)>5 and '1' in sys.argv[5],len(sys.argv)>5 and 's' in sys.argv[5]).items():cv2.imwrite(f"{sys.argv[2]}/{sys.argv[3]}-{g}-{sys.argv[4]}.png",x.clip(0,255).astype(np.uint8))
