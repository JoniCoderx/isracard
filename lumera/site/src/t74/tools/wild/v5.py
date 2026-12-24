# the real jewel laid back into the light, the shadow and the contact of the touch pass
import cv2,numpy as np,json,sys
sys.path.insert(0,'wild');import v3,v4
G=v3.G;W,H=1080,1500;C=v4.C
def to(n,x,y):cx,cy,s=C[n];return cx+x*s/700,cy+y*s/700
def poly(n,pts,f=1.):
    m=np.zeros((H,W),np.float32);cv2.fillPoly(m,[np.int32([to(n,*p) for p in pts])],1.);return G(m,f) if f else m
def ell(n,c,r,a,f=1.):
    m=np.zeros((H,W),np.float32);s=C[n][2]/700;x,y=to(n,*c);cv2.ellipse(m,((x,y),(2*r[0]*s,2*r[1]*s),a),1.,-1);return G(m,f) if f else m
def fill(o,m,r=5):return cv2.inpaint(o.clip(0,255).astype(np.uint8),(m>.3).astype(np.uint8),r,cv2.INPAINT_TELEA).astype(np.float32)
def move(p,A,M):
    pm=cv2.warpAffine(p*A[...,None],M,(W,H),flags=cv2.INTER_AREA);a=cv2.warpAffine(A,M,(W,H),flags=cv2.INTER_AREA).clip(0,1);return pm/np.maximum(a,.02)[...,None],a
def sim(src,dst,s,rot,sy=1.):
    a=np.deg2rad(rot);R=np.array([[np.cos(a),-np.sin(a)],[np.sin(a),np.cos(a)]])@np.diag([s,s*sy]);t=np.array(dst)-R@np.array(src);return np.float32(np.hstack([R,t[:,None]]))
def stone(p):
    c=p.max(2)-p.min(2);l=p.mean(2);return G(np.clip((.34-c/np.maximum(p.max(2),18))/.14,0,1)*np.clip((l-25)/20,0,1),.7)
def grain(o,s=1.6,seed=1):
    r=np.random.default_rng(seed).normal(0,s,(H,W)).astype(np.float32);return o+G(r,.6)[...,None]*1.6
def tria():
    n='tria';b,(o,q,p,A,bx)=v4.lay(n,'wild/ai-falcon.jpg');s=C[n][2]/700
    M=np.float32([[1,0,DX*s],[0,1,DY*s]]);p,a=move(p,A,M)
    reg=poly(n,[(268,540),(300,520),(405,455),(470,430),(500,520),(420,600),(270,640),(235,600)],3)
    base=b*(1-0)
    ai=poly(n,[(265,552),(300,535),(330,540),(400,500),(425,478),(470,470),(475,500),(400,560),(310,602),(275,590)],1)
    base=fill(b,ai*(G(a,1.5)<2),4)
    st=stone(p)[...,None];t=p/255
    g=G(a,3.2);gx=cv2.Sobel(g,5,1,0)*3.2;gy=cv2.Sobel(g,5,0,1)*3.2
    rim=np.clip(-gx*.75-gy*.35,0,1)[...,None];low=np.clip(gy*.9+gx*.3,0,1)[...,None]
    l=t.max(2,keepdims=True);hi=np.clip((l-G(l[...,0],7)[...,None])*2.2,0,1)
    met=(l**2.2)*np.float32([.09,.11,.42])*(1-low*.55)+rim**1.4*np.float32([.24,.30,.95])*.8+hi*np.float32([.35,.4,.85])*.55+np.float32([.010,.010,.024])
    dia=np.clip((t.mean(2,keepdims=True)-.22)*1.28,0,1)**1.25*np.float32([.86,.86,1.0])
    r=(met*(1-st)+dia*st)*255
    k=(a*reg)[...,None];return base*(1-k)+r*k,G(a,1.2)
def icon():
    n='icon';b,(o,q,p,A,bx)=v4.lay(n,'wild/ai-panther.jpg');s=C[n][2]/700
    # the foot of the ring stands where the touch pass stood it
    M=sim(to(n,292,460),to(n,308,463),IS,IR);p,a=move(p,A,M)
    ai=np.maximum(ell(n,(362,350),(66,130),32,1),0);d=(b.max(2)-b.min(2)>34)&(b.mean(2)>34)
    old=cv2.dilate((d&(ai>.3)).astype(np.uint8),np.ones((5,5)))
    m=G(cv2.dilate(((ell(n,(360,350),(62,128),32,0)>0)&(np.arange(H)[:,None]<to(n,0,462)[1])).astype(np.uint8),np.ones((3,3))),5)
    # fur from the same paw, a hand to the right, over the place of the drawn ring
    sx,sy=int(122*s),int(-6*s);pt=np.roll(b,(-sy,-sx),(0,1));lo=G(fill(b,old.astype(np.float32),4),16);pt=(pt-G(pt,16))*.8+np.minimum(lo,G(pt,16)+14)*.8
    base=b*(1-m[...,None])+pt*m[...,None]
    # its weight: a tight dark line where it meets the paw and the stone, a soft one behind
    sh=np.maximum(G(np.roll(a,(5,6),(0,1)),3)*.75,G(np.roll(a,(12,14),(0,1)),11)*.6);base=base*(1-sh[...,None])
    st=stone(p)[...,None];t=p/255
    yy=np.arange(H)[:,None,None];u=np.clip((yy-to(n,0,200)[1])/(260*s),0,1)
    met=t**1.35*1.12*(1.05-.35*u);dia=np.clip((t-.12)*1.2,0,1)**1.2*(1.05-.25*u)
    r=(met*(1-st)+dia*st)*255
    out=base*(1-a[...,None])+r*a[...,None]
    # a few of its hairs cross the metal
    rr=np.random.default_rng(8);hl=np.zeros((H*4,W*4),np.float32)
    for hx,hy,ang,le in ((334,300,205,95),(330,318,196,110),(345,392,160,80),(420,392,118,90),(412,404,128,84),(428,376,100,96),(436,366,92,74)):
        X0,Y0=to(n,hx,hy);t_=np.linspace(0,1,40);an=np.deg2rad(ang)+t_*rr.uniform(-.35,.35);px=X0+np.cumsum(np.cos(an))*le*s/40;py=Y0+np.cumsum(np.sin(an))*le*s/40
        for i in range(39):cv2.line(hl,(int(px[i]*4),int(py[i]*4)),(int(px[i+1]*4),int(py[i+1]*4)),float(np.sin(np.pi*min(1,.25+t_[i]*.75))),3 if t_[i]<.6 else 2)
    hl=cv2.resize(hl,(W,H),interpolation=cv2.INTER_AREA)[...,None]
    out=out*(1-hl*.75)+np.float32([52,60,72])*hl*.75
    return out,a
def duet():
    n='duet';b,(o,q,p,A,bx)=v4.lay(n,'wild/ai-duet.jpg');s=C[n][2]/700
    M=sim(to(n,352,515),to(n,358,456),1.0,0,.9);p,a=move(p,A,M)
    ai=np.maximum(ell(n,(357,398),(204,46),0,0)-ell(n,(357,389),(168,17),0,0),0);ai=np.maximum(ai*(np.arange(H)[:,None]<to(n,0,432)[1]),poly(n,[(255,385),(360,385),(370,410),(440,395),(445,450),(420,460),(340,440),(262,450)],0))
    ys0=int(to(n,0,345)[1]);ys1=int(to(n,0,424)[1]);X0,X1=int(to(n,150,0)[0]),int(to(n,565,0)[0]);sm=b.copy();tp=G(b,4)[ys0];bt=G(b,4)[ys1+0]
    up=np.clip((np.arange(ys0,ys1)-ys0)/(ys1-ys0),0,1)[:,None,None];gm=b.copy();gm[ys0:ys1]=tp[None]*(1-up)+np.minimum(bt,tp*1.0+6)[None]*up
    gm+=(b-G(b,2.5))*0+G(np.random.default_rng(3).normal(0,7,(H,W)),.7)[...,None]
    zone=np.zeros((H,W),np.float32);zone[ys0+6:int(to(n,0,418)[1]),X0:X1]=1;zone=G(zone,5)
    # the stone's own top edge stays
    top=np.zeros((H,W),np.float32);cv2.ellipse(top,(tuple(map(float,to(n,350,506))),(560*s,2*92*s),0.),1.,-1);zone*=1-G(top,1.5)
    base=b*(1-zone[...,None])+gm*zone[...,None];ai=ai*G(top,1);keep=fill(b,cv2.dilate(ai,np.ones((5,5))),5);k2=np.clip(G(ai,1)*1.5,0,1)[...,None];base=base*(1-k2)+keep*k2;base+=0*(G(np.random.default_rng(3).normal(0,14,(H,W)),.7)*ai)[...,None]
    sh=np.maximum(G(np.roll(a,6,0),3)*.8,G(np.roll(a,16,0),10)*.6)*(np.arange(H)[:,None]>to(n,0,415)[1]);base*=1-G(sh,1.5)[...,None]
    t=p/255;l=t.mean(2,keepdims=True);r=np.clip((l-.10)*1.22,0,1)**1.25*np.float32([1.06,1.,.95])*250
    return base*(1-a[...,None])+r*a[...,None],a
def hairs(out,n,L,col,k,seed):
    rr=np.random.default_rng(seed);s=C[n][2]/700;hl=np.zeros((H*4,W*4),np.float32)
    for hx,hy,ang,le in L:
        X0,Y0=to(n,hx,hy);t_=np.linspace(0,1,40);an=np.deg2rad(ang)+t_*rr.uniform(-.3,.3);px=X0+np.cumsum(np.cos(an))*le*s/40;py=Y0+np.cumsum(np.sin(an))*le*s/40
        for i in range(39):cv2.line(hl,(int(px[i]*4),int(py[i]*4)),(int(px[i+1]*4),int(py[i+1]*4)),float(np.sin(np.pi*min(1,.25+t_[i]*.75))),3 if t_[i]<.6 else 2)
    hl=cv2.resize(hl,(W,H),interpolation=cv2.INTER_AREA)[...,None]*k;return out*(1-hl)+np.float32(col)*hl
def sillage():
    n='sillage';o,q,p,A,bx,_=v3.build(n);s=C[n][2]/700;f=700/900
    M=sim((0,0),(26*s,50*s),1,0);p,a=move(p,A,M)
    x,y,z=C[n];e=np.array([(0,787),(150,797),(230,790),(330,775),(430,738),(510,694),(575,630),(628,560),(650,480),(640,400),(610,320),(560,230),(510,170),(440,120),(300,50),(200,0),(900,0),(900,900),(0,900)])*f
    m=poly(n,e);cr=o[y:y+z,x:x+z].clip(0,255).astype(np.uint8);mm=m[y:y+z,x:x+z].astype(np.uint8);k=np.ones((int(15*s),)*2,np.uint8)
    g=np.where(cv2.erode(mm,k)>0,1,np.where(cv2.dilate(mm,k)>0,np.where(mm>0,3,2),0)).astype(np.uint8);cv2.grabCut(cv2.convertScaleAbs(cr,alpha=1.8,beta=4),g,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
    sn=((g==1)|(g==3)).astype(np.uint8);sn=cv2.morphologyEx(sn,cv2.MORPH_OPEN,np.ones((7,7)));sn=cv2.morphologyEx(sn,cv2.MORPH_CLOSE,np.ones((9,9)));_,lb,st_,_=cv2.connectedComponentsWithStats(sn);sn=(lb==1+st_[1:,4].argmax()).astype(np.uint8)
    F=np.zeros((H,W),np.float32);F[y:y+z,x:x+z]=sn;F=G(F,3.5);F=np.clip((F-.5)*3.2+.5,0,1)
    st=stone(p)[...,None]*0;t=p/255;c=t.max(2)-t.min(2);l=t.mean(2,keepdims=True)
    st=G(np.clip((.42-c/np.maximum(t.max(2),.08))/.16,0,1)*(l[...,0]>.1),.8)[...,None]
    near=G(F,16)[...,None];con=np.clip(1-near*1.75,.12,1)                         # the coil shades the metal it presses on
    lb_=G(l[...,0],9)[...,None];tt=np.clip(t+(l-lb_)*.9,0,1.2);tt=np.clip(tt-.10,0,1)*1.1
    met=(tt**1.75)*np.float32([.80,.96,1.0])*1.05
    met=met*(1-.45*np.clip(near*1.6,0,1))+np.float32([.10,.34,.14])*np.clip(near*1.7,0,1)*(tt.mean(2,keepdims=True)**1.1)*.8
    dia=np.clip((l-.14)*1.3,0,1)**1.15*np.float32([.98,1.,.97]);r=(met*(1-st)+dia*st)*con*255
    sh=G(np.roll(a,(10,12),(0,1)),7)*.5+G(a,20)*.35;base=o*(1-np.clip(sh,0,.85)[...,None]*(.35+.65*(1-F[...,None])))
    # and the ring darkens the scales it lies against
    base*=1-(G(a*(1-F),9)*F*.95)[...,None].clip(0,.85)
    k=(a*(1-F))[...,None];return base*(1-k)+r*k,k[...,0]
def eclipse():
    n='eclipse';o,q,p,A,bx,_=v3.build(n);a=A;t=p/255;l=t.mean(2,keepdims=True);c=t.max(2)-t.min(2)
    st=G(np.clip((.30-c/np.maximum(t.max(2),.08))/.10,0,1)*(l[...,0]>.12),.7)[...,None]
    g=G(a,2.6);gx=cv2.Sobel(g,5,1,0)*2.6;gy=cv2.Sobel(g,5,0,1)*2.6
    side=np.clip(np.abs(gx)*.9-gy*.1,0,1)[...,None];tt=np.clip(t+(l-G(l[...,0],6)[...,None])*1.6-.10,0,1)
    met=tt**1.55*np.float32([.86,.86,1.])*1.05*(1-.35*np.clip(gy,0,1)[...,None])+side**1.5*np.float32([.55,.36,.46])*.35
    dia=np.clip((l-.10)*1.5,0,1)**1.2*np.float32([1.05,.99,1.]);r=(met*(1-st)+dia*st)*255
    sh=G(np.roll(a,(5,0),(0,1)),2.2)*.75+G(np.roll(a,(13,0),(0,1)),8)*.75;out=o*(1-np.clip(sh,0,.9)[...,None])
    out=out*(1-a[...,None])+r*a[...,None]
    f=700/900;rr=np.random.default_rng(5);L=[]
    for i in range(26):L.append((rr.uniform(400,520)*f,rr.uniform(140,185)*f,rr.uniform(108,146),rr.uniform(90,240)*f))
    for i in range(16):L.append((rr.uniform(470,585)*f,rr.uniform(140,190)*f,rr.uniform(28,62),rr.uniform(80,200)*f))
    d=hairs(out,n,L,(20,16,17),.92,6);d=hairs(d,n,[(x_+1.2,y_,q_,e_*.8) for x_,y_,q_,e_ in L[::3]],(120,104,112),.5,6)
    return d,a
DX,DY,IS,IR=10,-8,.86,0
if __name__=='__main__':
    R=[]
    for n,f in (('sillage',sillage),('tria',tria),('eclipse',eclipse)) if len(sys.argv)<2 else (('icon',icon),('duet',duet)):
        o,a=f();o=o.clip(0,255);cv2.imwrite(f'wild/n-{n}.png',o.astype(np.uint8));cv2.imwrite(f'wild/m-{n}.png',(a*255).astype(np.uint8));x,y,s=C[n];R.append(cv2.resize(o[y:y+s,x:x+s],(900,900),interpolation=cv2.INTER_CUBIC))
    cv2.imwrite('wild/cmp.jpg',np.hstack(R).clip(0,255).astype(np.uint8))
