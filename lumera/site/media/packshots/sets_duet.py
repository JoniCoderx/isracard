"""Family pictures: the catalogue's own photographs side by side on one coloured paper (code only). Each photograph lies on its
paper as light: what was paper takes the new colour, shadows stay shadows. Pieces never overlap and are never mirrored."""
import cv2,numpy as np,sys
P='/home/user/isracard/lumera/site/media/packshots/'
def rd(k):
    import os
    a=k.split('-');f=f"{P}{a[0]}-gold/{k}-2048.jpg"
    return cv2.imread(f if os.path.exists(f) else f"set/{k}-2048.jpg").astype(np.float32)
def raw(k):
    """the DUET family's photographs as they are: the paper made even, the piece from its own mask"""
    n,g,v=k.split('-');im=cv2.imread(f"gold/{k}.png").astype(np.float32);q=cv2.imread(f"gold/{n}-mask-{v}.png").astype(np.float32)/255;al=np.maximum(q[...,0],q[...,2])
    w=cv2.imread(f"gold/{n}-wg-{v}.png").astype(np.float32);bg=np.median(np.concatenate([w[:120].reshape(-1,3),w[-200:].reshape(-1,3)]),0);im=im*(246/bg)
    near=cv2.GaussianBlur(cv2.dilate((al>.5).astype(np.float32),np.ones((61,61))),(0,0),34)[...,None]
    return 246+(im-246)*np.maximum(np.clip(near*1.15,0,1),al[...,None]),al[...,None]
def src(k):
    if k[0]=="d" and k[:4]!="duet":return raw(k)
    """the photograph, and which part of it is the piece: metal is what changes between two golds, stones are what lies closed in by it"""
    n,g,v=k.rsplit('-',2) if k.count('-')==2 else (k.split('-')[0],)+tuple(k.split('-')[1:])
    im=rd(k);y,r=rd(f"{n}-yg-{v}"),rd(f"{n}-rg-{v}");w=rd(f"{n}-wg-{v}")
    d=np.maximum(np.abs(y-w).max(2),np.abs(r-w).max(2));m=(cv2.GaussianBlur(d,(0,0),1)>5).astype(np.uint8)
    n_,l,st,_=cv2.connectedComponentsWithStats(m);m=(st[:,4]>400)[l]&(l>0);m=m.astype(np.uint8)
    K=lambda q:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(q,q))
    c=cv2.morphologyEx(m,cv2.MORPH_CLOSE,K(5))
    if n=="blush":c|=((im.max(2)-im.min(2))>22).astype(np.uint8);c=cv2.morphologyEx(c,cv2.MORPH_CLOSE,K(13))
    # small gaps closed in by metal are stones or a shine; larger ones are openings and show the paper
    n_,l,st,_=cv2.connectedComponentsWithStats(1-c,connectivity=4);c|=((st[:,4]<GAP.get(n,1500))[l]&(l>0)).astype(np.uint8)
    if n in FINE:
        gr=w.mean(2);tex=cv2.GaussianBlur(np.abs(gr-cv2.GaussianBlur(gr,(0,0),3)),(0,0),4);q=cv2.morphologyEx(c,cv2.MORPH_CLOSE,K(FINE[n]));q&=(tex>2).astype(np.uint8);c|=cv2.morphologyEx(q,cv2.MORPH_OPEN,K(7));c=cv2.morphologyEx(c,cv2.MORPH_CLOSE,K(7))
    for p in STONES.get(n,[]):cv2.fillPoly(c,[np.array(p,np.int32)],1)
    a=cv2.GaussianBlur(cv2.erode(c,K(3)).astype(np.float32),(0,0),.9)
    if n in("moment","soul"):a=np.minimum(a,np.clip((cv2.GaussianBlur(d,(0,0),.8)-6)/22,0,1))
    return im,a[...,None]
FINE=dict(muse=90,arc=80,icon=27,aura=27,cadence=90)
GAP=dict(soul=60,duet=9000,icon=900,plain=700,moment=60,aura=700,cadence=26000,promise=60000,arc=4000,blush=6000)
STONES=dict(vow=[[(690,590),(705,530),(750,485),(830,465),(910,480),(1000,500),(1070,550),(1140,620),(1200,720),(1235,810),(1248,900),(1230,980),(1180,1035),(1100,1055),(1010,1035),(920,980),(820,900),(750,820),(710,720)]],
duet=[[(995,605),(1000,680),(985,760),(960,840),(905,910),(840,905),(770,860),(750,800),(780,740),(840,690),(910,650)],[(1205,480),(1260,490),(1300,540),(1310,600),(1290,660),(1230,695),(1150,705),(1075,700),(1075,650),(1095,580),(1140,520)]],
muse=[[(1040,610),(1045,660),(1030,720),(985,790),(920,840),(870,850),(855,800),(865,740),(900,680),(950,630)]])
hexc=lambda h:np.array([int(h[i:i+2],16) for i in (5,3,1)],np.float32)
def paper(w,h,cs):
    x=np.linspace(0,1,w)[None,:,None]+np.linspace(-.12,.12,h)[:,None,None];n=len(cs);t=np.clip(x,0,1)*(n-1);i=np.clip(t.astype(int),0,n-2);f=t-i;f=f*f*(3-2*f);C=np.stack([hexc(c) for c in cs])
    b=C[i[...,0]]*(1-f)+C[i[...,0]+1]*f
    y=np.linspace(0,1,h)[:,None,None];return (b*(1.03-.09*np.abs(y-.42)**1.3)).clip(0,255)
def make(name,w,h,cs,items):
    c=np.full((h,w,3),246,np.float32)
    # paper around a piece fades to nothing, so no edge of a photograph can show
    for k,x,y,s in items:
        im,al=src(k);n=round(2048*s);z=lambda q:cv2.resize(q,(n,n),interpolation=cv2.INTER_AREA).reshape(n,n,-1);im,al=z(im),z(al)
        e=np.clip(np.minimum(np.arange(n),np.arange(n)[::-1])/(n*.1),0,1);m=np.minimum.outer(e,e)[...,None]
        x0,y0=round(x-n/2),round(y-n/2);X0,Y0,X1,Y1=max(0,x0),max(0,y0),min(w,x0+n),min(h,y0+n);sl=(slice(Y0-y0,Y1-y0),slice(X0-x0,X1-x0));r=c[Y0:Y1,X0:X1];A=al[sl];p=im[sl]
        q=np.clip((1-p/246).mean(2,keepdims=True),0,1);q=q*np.clip((cv2.GaussianBlur(q,(0,0),5)[...,None]-.008)/.02,0,1);sh=1-q*m[sl]   # its shadow, falling on whatever lies behind
        amb=1
        c[Y0:Y1,X0:X1]=r*sh*(1-A)+(p*amb)*A
    cv2.imwrite(f"clean-{name}.jpg",(c+.5).clip(0,255).astype(np.uint8),[1,95])
import concurrent.futures as F
J=[]
for g in ("wg","yg","rg"):
    J+=[(f"set-duet-{g[0]}-d",2560,1200,0,[(f"dneck-{g}-front",1280,650,.635),(f"duet-{g}-34",1290,370,.4),(f"dbangle-{g}-34",410,740,.48),(f"dear-{g}-front",2130,790,.46)]),
        (f"set-duet-{g[0]}-m",1400,1400,0,[(f"dneck-{g}-front",700,640,.625),(f"duet-{g}-34",710,350,.4),(f"dbangle-{g}-34",395,1130,.4),(f"dear-{g}-front",1035,1160,.36)])]
import sys
if __name__=="__main__":
    with F.ProcessPoolExecutor(4) as e:list(e.map(make,*zip(*J)))
