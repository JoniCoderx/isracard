"""One artwork per collection: the piece itself (its own photograph) coming apart into gold dust and light, on black."""
import sys,cv2,numpy as np,concurrent.futures as F
sys.path.insert(0,'/home/user/isracard/lumera/site/media/packshots');sys.dont_write_bytecode=True;A=sys.argv[:];sys.argv=['x','.','.']
from mains import src
G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s);EL=lambda n:cv2.getStructuringElement(2,(n,n));CC=cv2.connectedComponentsWithStats
def noise(h,w,seed,sc):
    r=np.random.default_rng(seed);o=np.zeros((h,w),np.float32);a=1
    for s in(sc,sc/2,sc/4,sc/8):o+=a*cv2.resize(r.random((max(2,int(h/s)+2),max(2,int(w/s)+2))).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC);a*=.55
    return (o-o.min())/(o.max()-o.min())
def cut(p,g,v):
    w,y=src(p,'wg',v),src(p,'yg',v);im=src(p,g,v);d=G(np.abs(w-y).max(2),.8);L=w.mean(2);want=np.interp(L,[0,40,90,140,185,215,235,255],[8,40,78,80,72,58,30,8]);m=(d>np.maximum(9,.42*want)).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_OPEN,EL(3));n,l,st,_=CC(m);m=((st[:,4]>250)[l]&(l>0)).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,EL(9))
    L=w.mean(2);n,l,st,_=CC(1-m,connectivity=4);t=np.bincount(l.ravel(),np.abs(L-G(L,3)).ravel(),n)/np.maximum(st[:,4],1);m|=(((t>3.2)&(st[:,4]<200000)|(st[:,4]<300))[l]&(l>0)).astype(np.uint8)
    hf=G(np.abs(L-G(L,3))*(1-cv2.dilate(m,EL(9))),5);z=(hf>3.6).astype(np.uint8);z=cv2.morphologyEx(cv2.morphologyEx(z,cv2.MORPH_CLOSE,EL(25)),cv2.MORPH_OPEN,EL(15));m|=cv2.dilate(z,EL(5))
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,EL(13));n,l,st,_=CC(1-m,connectivity=4);m|=((st[:,4]<1500)[l]&(l>0)).astype(np.uint8)
    pap=((np.abs(L-246)<4)&(G(np.abs(L-G(L,3)),4)<1.3)).astype(np.uint8);pap=cv2.morphologyEx(pap,cv2.MORPH_OPEN,EL(9));n,l,st,_=CC(pap);pap=((st[:,4]>1500)[l]&(l>0)).astype(np.uint8);m&=1-cv2.dilate(pap,EL(5));h2=G(np.abs(L-G(L,3)),3)
    for _ in range(9):ring=m-cv2.erode(m,EL(5));m=m*(1-(ring&(d<.30*want)&(h2<(5 if p!='dneck' else 3.2))).astype(np.uint8))
    if p=="eneck":m[1882:]=0;q=((np.abs(L-246)<5)&(np.mgrid[0:2048,0:2048][0]<720)).astype(np.uint8);q=cv2.morphologyEx(q,cv2.MORPH_OPEN,EL(5));m&=1-cv2.dilate(q,EL(3))
    if p=="lneck" and v=="front":cv2.fillPoly(m,[np.array([(820,1340),(872,1361),(915,1376),(960,1384),(1100,1388),(1100,1440),(820,1440)],np.int32)],0)
    if p=="tneck" and v=="front":m[1272:1330,862:912]=0;m[1272:1330,1118:1158]=0;m[1290:1330,700:745]=0
    if p=="dneck":b_=cv2.morphologyEx(m,cv2.MORPH_CLOSE,EL(71));b_[:int(930)]=0;m|=cv2.erode(b_,EL(3))
    if p=="dneck":yy,xx=np.mgrid[0:2048,0:2048];q=(yy>1330)&(xx>1100)&(G(np.abs(L-G(L,3)),6)<7)&(L<225);m[cv2.dilate(q.astype(np.uint8),EL(9))>0]=0
    if p=="dneck" and v=="macro":   # white on white: where the mask bit into the stones, the prong and the chain, their outline is drawn by hand
        pl=lambda q,c:cv2.fillPoly(m,[np.array(q,np.int32)],c)
        pl([(540,840),(590,834),(660,838),(670,900),(540,900)],1);pl([(1180,1320),(1560,1300),(1640,1300),(1625,1345),(1590,1395),(1545,1430),(1500,1438),(1462,1428),(1437,1402),(1400,1403),(1300,1388),(1200,1355)],1)
        pl([(1040,1046),(1080,1060),(1100,1060),(1045,1090),(1012,1116),(985,1104),(1018,1074)],0);pl([(840,1184),(880,1200),(893,1172),(915,1150),(880,1160)],0)
        LK=(((282,10),(30,46)),((300,105),(27,52)),((318,222),(35,60)),((339,347),(39,54)),((359,457),(40,50)),((383,585),(41,56)));m[:640,:480]=0
        for i,(c,r_) in enumerate(LK):cv2.ellipse(m,c,r_,0,0,360,1,-1);cv2.line(m,c,LK[i+1][0] if i<5 else (398,680),1,46)
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,EL(5));n,l,st,_=CC(m);m=((st[:,4]>700)[l]&(l>0)).astype(np.uint8);a=np.clip(G(cv2.erode(m,EL(5)),1.3)*1.1-.05,0,1);return im,a
P=dict(  # piece, gold, view, point of the photograph that is placed, (x, y, scale) wide and phone, warmth of the ground
 icon=("soul","yg","macro",(1010,1060),(.35,.52,1.16),(.5,.32,.92),(10,16,24)),duet=("dneck","wg","macro",(1020,1090),(.36,.52,1.12),(.5,.33,1.0),(26,18,11)),
 tria=("tneck","rg","front",(1035,1258),(.35,.60,2.05),(.5,.38,1.7),(14,14,26)),sillage=("lneck","yg","front",(1030,1285),(.35,.58,1.95),(.5,.37,1.6),(17,20,20)))
def make(j):
    n,k=j;p,g,v,(ax,ay),D,M,gr=P[n];W,H=(2400,1080) if k=='d' else (1200,1440);cx,cy,s=D if k=='d' else M;im,a=cut(p,g,v)
    ys,xs=np.where(a>.5);q=s*(H if k=='d' else W)/2048;T=np.float32([[q,0,cx*W-q*ax],[0,q,cy*H-q*ay]]);o=cv2.warpAffine(im,T,(W,H),flags=cv2.INTER_AREA);a=cv2.warpAffine(a,T,(W,H),flags=cv2.INTER_AREA)
    # as if lit on black: more contrast, brighter lights
    x=(o/255)**2.05*1.02;L=x.mean(2);yy,xx=np.mgrid[0:H,0:W].astype(np.float32);u=(xx/W-(cx-.02))/.30 if k=='d' else (yy/H-(cy+.02))/.26
    nz=noise(H,W,7,90);dis=np.clip((nz*.9+.35-u*.95)*3.2,0,1);dis=np.maximum(dis,np.clip(-u*4,0,1));keep=a*dis
    e=np.linspace(0,1,40);edge=(xx/W<.015)|(yy/H<.02)
    lig=np.exp(-(((xx/W-cx)/.42)**2+((yy/H-cy)/.75)**2)*1.6);bg=np.array(gr,np.float32)/255*lig[...,None]*1.7+np.array((7,7,8))/255
    c=bg*(1-keep[...,None])+x*keep[...,None]
    r=np.random.default_rng(11);w=(a*(1-dis)*(.25+L)*np.where(yy>(cy*H-.17*H),1,.22)+a*.05*np.clip(u+.6,0,1)).ravel();N=230000 if k=='d' else 170000;ix=r.choice(w.size,N,p=w/w.sum());px=(ix%W).astype(np.float32);py=(ix//W).astype(np.float32)
    col=x.reshape(-1,3)[ix];col=.55*col/(col.max(1,keepdims=True)+.05)+.45*np.array({'yg':(.42,.72,1.),'wg':(1.,.95,.9),'rg':(.52,.66,1.)}[g])
    f1=noise(H,W,21,420)*2-1;f2=noise(H,W,22,420)*2-1;life=np.minimum(r.gamma(1.2,.27,N),r.uniform(.75,1.5,N));fine=noise(H,W,23,120)*2-1;acc=np.zeros((H,W,3),np.float32);st=105
    for i in range(st):
        X=np.clip(px,0,W-1).astype(int);Y=np.clip(py,0,H-1).astype(int);t=i/st;go=(life>t)
        a1=f1[Y,X];b1=f2[Y,X];c1=fine[Y,X]
        if k=='d':px+=go*(8+6*a1);py+=go*(5.5*b1+4*c1-1.2)
        else:py+=go*(6+5*a1);px+=go*(4.5*b1+3.4*c1)
    in_=(px>=0)&(px<W-1)&(py>=0)&(py<H-1);b=(r.pareto(2.2,N)*.22+.10)*np.exp(-life*1.5)*1.25;np.add.at(acc,(py[in_].astype(int),px[in_].astype(int)),(col*b[:,None])[in_])
    big=r.choice(N,260,replace=False);spark=np.zeros_like(acc)
    for i in big:
        if in_[i]:cv2.circle(spark,(int(px[i]),int(py[i])),int(r.integers(1,3)),(col[i]*1.2).tolist(),-1,cv2.LINE_AA)
    d=G(acc,.55)*1.5+G(acc,2.2)*2.2+G(acc,14)*3.2+spark+G(spark,5)*2.2
    hi=np.clip(c-.78,0,1)*keep[...,None];c=c+G(hi,8)*.7+G(hi,40)*.8;c=1-(1-np.clip(c,0,1))*np.exp(-d*1.15)
    c=c**(1/1.05)+(r.normal(0,.006,(H,W,1)));cv2.imwrite(f'dg/art-{n}-{k}.png',(c.clip(0,1)*255).astype(np.uint8))
if __name__=='__main__':
    with F.ProcessPoolExecutor(4) as e:list(e.map(make,[(n,k) for n in P for k in(A[1] if len(A)>1 else 'd')]))
    cv2.imwrite('dg/art.png',np.vstack([np.hstack([cv2.resize(cv2.imread(f'dg/art-{n}-d.png'),(1280,576),interpolation=3) for n in r]) for r in(('icon','duet'),('tria','sillage'))]))
