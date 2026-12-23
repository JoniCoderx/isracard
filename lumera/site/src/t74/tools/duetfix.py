# DUET's chain. On the left the cut-out carried the ghost of the backdrop; the same chain hangs clean on the right. Its links are carried
# over, turned to the left chain's own direction, and both runs go on upward with one exact, seamless period
import numpy as np,cv2,sys
from PIL import Image
sys.path.insert(0,'gl');from grid import cr,on
K=4096;PX,PT=600,1200
im=cv2.imread('gl/hi/duet.png',-1).astype('f');a=im[...,3:]/255;pm=np.dstack([im[...,:3]*a,im[...,3:]])   # premultiplied from here
g=pm[...,:3].mean(2)
def patch(cx,cy,w=300,h=460):return cv2.warpAffine(g,np.float32([[1,0,cx-w/2],[0,1,cy-h/2]]),(w,h),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP)
m=im[...,3].copy();m[:,:2600]=0;cen=lambda y:float((m[y]*np.arange(K)).sum()/m[y].sum())
P0=(cen(1250),1250);A=patch(*P0);A=A-A.mean();best=(-1,)
for dx in np.arange(-146,-128,1.):
    for dy in np.arange(234,254,1.):
        B=patch(P0[0]+dx,P0[1]+dy);B=B-B.mean();s=(A*B).sum()/np.sqrt((A*A).sum()*(B*B).sum())
        if s>best[0]:best=(s,dx,dy)
s,vx,vy=best;print('period',best);v=np.array([vx,vy]);L=np.hypot(vx,vy);ax=v/L;nx=np.array([-ax[1],ax[0]])
C=np.zeros((K+PT,K+2*PX,4),'f');yy,xx=np.mgrid[0:C.shape[0],0:C.shape[1]].astype('f');xx-=PX;yy-=PT
smp=lambda x,y:cv2.remap(pm,x.astype('f'),y.astype('f'),cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT)
def right(x,y):
    "the right chain at any height: photograph below J, the exact period above"
    J=np.array([cen(1190),1190.]);t=(x-J[0])*ax[0]+(y-J[1])*ax[1];n=(x-J[0])*nx[0]+(y-J[1])*nx[1];q=np.mod(t,L);ov=70.;w=np.clip((q-(L-ov))/ov,0,1);w=w*w*(3-2*w)
    f=lambda q:smp(J[0]+q*ax[0]+n*nx[0],J[1]+q*ax[1]+n*nx[1]);T=f(q)*(1-w[...,None])+f(q-L)*w[...,None];T[np.abs(n)>150]=0
    ph=smp(x,y);b=np.clip(t/ov,0,1);b=(b*b*(3-2*b))[...,None];return T*(1-b)+ph*b
poly=lambda pts,b=1.6:cv2.GaussianBlur(cv2.fillPoly(np.zeros((K,K),'f'),[np.int32(pts)],1.),(0,0),b)
# left: the ring and everything over it goes; the setting stays
kill=poly([(300,0),(1200,0),(1200,1300),(1070,1535),(1040,1572),(1012,1584),(985,1588),(955,1592),(934,1612),(917,1640),(897,1664),(882,1692),(866,1722),(852,1752),(700,1780),(300,1700)])
base=pm*(1-kill[...,None]);full=np.zeros_like(C);full[PT:,PX:PX+K]=base
# right: continue upward
near=(xx>2600);t=(xx-cen(1190))*ax[0]+(yy-1190)*ax[1];sel=near&(t<90)&(yy<1500);y0,y1=0,PT+1600;x0=PX+2600
R=right(xx[y0:y1,x0:],yy[y0:y1,x0:]);sl=sel[y0:y1,x0:];full[y0:y1,x0:][sl]=R[sl]
# the right side's ring and chain, as seen in a mirror, turned to the left chain's line, set in behind the setting
CR,CL=np.array([3338.,1990.]),np.array([849.,1600.]);sc=.90;d1=np.arctan2(-240.,-40.7);ph_=d1-np.arctan2(-abs(vy),-abs(vx));c_,s_=np.cos(ph_),np.sin(ph_);w_=slice(0,PT+2000),slice(0,PX+1500)
X=(xx[w_]-CL[0])/sc;Y=(yy[w_]-CL[1])/sc;SX=CR[0]-(c_*X+s_*Y);SY=CR[1]+(-s_*X+c_*Y)
Q=right(SX,SY);r_=np.hypot(SX-CR[0],SY-CR[1]);ml=np.maximum(np.clip((172-r_)/3,0,1),np.clip((SY<1968)*(SX-3400)/3,0,1));ml=np.maximum(ml,np.clip((1838-SY)/3,0,1)*(SX>3330));ml=ml*(SX>3170);Q=Q*ml[...,None]
D=full[w_];D[:]=D+Q*(1-D[...,3:]/255)
vl=sc*np.array([-c_*vx-s_*vy,-s_*vx+c_*vy]);print('left step u',vl/4096,'right step u',v/4096)
al=full[...,3:].clip(0,255);O='/home/user/isracard/lumera/site/public/p74/'
str8=np.where(al>5,full[...,:3]/np.maximum(al,1)*255,235).clip(0,255)
def out(w,t,q):
    a=cv2.resize(al[...,0]/255,(w,w),interpolation=cv2.INTER_AREA);p=cv2.resize(full[...,:3],(w,w),interpolation=cv2.INTER_AREA);rgb=np.where(a[...,None]>.02,p/np.maximum(a[...,None],.004),235).clip(0,255);Image.fromarray(np.dstack([rgb[...,::-1],a[...,None]*255]).round().astype('uint8')).save(f'{O}duet-{t}.webp',quality=q,alpha_quality=96,method=5,exact=True)
out(3972,'p',90);out(2800,'p-m',90)
v_=full[...,:3]+np.array([90,40,20])*(1-al/255);cv2.imwrite('gl/hi/ch.png',np.hstack([cv2.resize(v_[PT-1100:PT+2300,PX+200:PX+1500],(1000,2615),interpolation=3)[:2000],cv2.resize(v_[PT-1100:PT+2300,PX+2900:PX+4600],(1000,2000),interpolation=3)]))
cv2.imwrite('gl/hi/ch2.png',v_[PT+1100:PT+1900,PX+500:PX+1300])
