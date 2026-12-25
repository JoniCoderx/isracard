import sys;sys.path.insert(0,'.')
from metal import *
from lib import dev
import cv2
OUT=432;SS=2
def tone(c,gain,k): c=np.clip(c*gain,0,None);c=c*(1+c/7)/(1+c*.55);c=np.clip(c,0,1)**(1/2.2);s=c*c*(3-2*c);return c*(1-k)+s*k
def ring_image(shape,ct,g,parts={}):
    n=OUT*SS;lo,hi,(L,W,yg)=wires(shape,ct);H,N=raster(lo,n,SPAN);c0,a0=shade(H,N,g,n);H1,N1=raster(hi,n,SPAN);c1,a1=shade(H1,N1,g,n)
    c0=tone(c0,1.02,.35);c1=tone(c1,1.05,.35)
    # the ends go down between the fingers, where little light comes
    y,x=np.mgrid[0:n,0:n];X=((x+.5)/n-.5)*SPAN;Z=(.5-(y+.5)/n)*SPAN;cs,sn=math.cos(math.radians(TILT)),math.sin(math.radians(TILT));bx=X*cs-Z*sn
    c0*=np.array([1,.93,.88])**(sm(7.6,10.1,np.abs(bx))[...,None]*1.2)*(1-.55*sm(8.0,10.1,np.abs(bx)))[...,None]
    s=ct**(1/3);N0=520;raw=dev(f's-{shape}.raw',N0,N0,1.2,.75,.8).astype(np.float32);raw[...,:3]=raw[...,:3]*.80+.20*(raw[...,3:]>0) if shape=='princess' else raw[...,:3];raw[...,:3]*=np.array([1.,.99,.968],np.float32);sp=1.06*max(SZ[shape])*s;k=sp/SPAN*n/N0
    al=raw[...,3:];pm=np.dstack([raw[...,:3]*al,al]);sg=max(.01,.5/k*.9)
    if k<1: pm=cv2.GaussianBlur(pm,(0,0),sg)
    M=cv2.getRotationMatrix2D((N0/2,N0/2),-TILT,k);M[:,2]+=n/2-N0/2;st=cv2.warpAffine(pm,M,(n,n),flags=cv2.INTER_LINEAR);sa=st[...,3:]
    # the stone keeps light from the metal under it, and the claws lay a thin shade on the stone
    ao=gf(sa[...,0],.55*n/SPAN);c0*=(1-.45*ao)[...,None]
    cl=gf(np.roll(np.roll(a1,int(.10*n/SPAN),0),int(.08*n/SPAN),1),.10*n/SPAN);col=c0*a0[...,None];A=a0[...,None]
    col=col*(1-sa)+st[...,:3]*(1-.5*cl)[...,None];A=A*(1-sa)+sa;a1=a1[...,None];col=col*(1-a1)+c1*a1;A=A*(1-a1)+a1
    P=np.dstack([col,A]);P=cv2.resize(P,(OUT,OUT),interpolation=cv2.INTER_AREA)
    # its shade on the skin: close under the wire, and a wider one below the stone, away from the window
    px=OUT/SPAN;a=P[...,3];h=yg;sh=np.zeros_like(a);s0=cv2.resize(sa[...,0] if sa.ndim==3 else sa,(OUT,OUT),interpolation=cv2.INTER_AREA)
    for src,dx,dy,sig,am in ((a,.10,.22,.22,.50),(a,.22,.50,.60,.26),(s0,.10*h,.26*h,.12*h+.2,.50),(s0,.16*h,.46*h,.34*h,.24)):
        q=gf(src,sig*px);q=np.roll(np.roll(q,int(round(dy*px)),0),int(round(dx*px)),1);sh=1-(1-sh)*(1-am*q)
    sh*=1-sm(8.4,9.9,np.abs(cv2.resize(bx.astype(np.float32),(OUT,OUT),interpolation=cv2.INTER_AREA)))
    T=a+(1-a)*sh;c=(P[...,:3]+np.array([.13,.065,.05])*((1-a)*sh)[...,None])/np.maximum(T,1e-4)[...,None];return np.dstack([c,T])
CX,CY=1100+338,1050+394;K=10.15            # where the ring sits in the photograph, and its scale: 10.15 px of the picture for a millimetre
def on(plate,im,scale=1.0):
    n=int(round(SPAN*K*scale));i=cv2.resize(im.astype(np.float32),(n,n),interpolation=cv2.INTER_AREA);x,y=int(round(CX*scale-n/2)),int(round(CY*scale-n/2));o=plate.astype(np.float32).copy();r=o[y:y+n,x:x+n];a=i[...,3:];r[:]=r*(1-a)+i[...,2::-1]*255*a;return o
if __name__=='__main__':
    pl=cv2.imread('hand-clean.png');R=[]
    ref=cv2.imread('/home/user/isracard/lumera/site/public/p74/z/vow-w-worn.webp')
    big=2;PL=cv2.resize(pl,None,fx=big,fy=big,interpolation=cv2.INTER_CUBIC)
    for a in sys.argv[2:]:
        sh,ct,g=a.split(',')
        if sh=='ref': o=cv2.resize(cv2.imread(f'/home/user/isracard/lumera/site/public/p74/z/vow-{g}-worn.webp'),None,fx=big,fy=big,interpolation=cv2.INTER_CUBIC)
        else: o=on(PL,ring_image(sh,float(ct),g),big)
        cx,cy=CX*big,CY*big;R.append(o[cy-300:cy+300,cx-300:cx+300].clip(0,255).astype(np.uint8))
    cv2.imwrite(sys.argv[1],np.hstack(R))
