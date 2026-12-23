# the chains go on past the photograph: a run of links, repeated by its own exact step
import numpy as np,cv2
from PIL import Image
import sys
K=4096;Z=2;PX,PT=600,1200
for n in sys.argv[1:]:
    im=cv2.imread(f'gl/hi/{n}.png',-1).astype(np.float32);C=np.zeros((K+PT,K+2*PX,4),np.float32);C[PT:,PX:PX+K]=im;al=im[...,3]/255
    for side in(0,1):
        x0=0 if side==0 else 1300;S_=np.zeros_like(al);S_[:, :1400 if side==0 else K]=1
        if side:S_[:,:2600]=0
        ys=np.where((al*S_).sum(1)>60)[0];y0=ys.min()+68;m=al*S_
        cen=lambda y:(m[y]*np.arange(K)).sum()/max(m[y].sum(),1e-3)
        # where the run begins, a little inside the photograph, clear of its cut edge
        while not(48<cen(y0)<4048) or m[y0].sum()<10 or m[y0:y0+(1000 if n=='tria' else 1),:24].sum()>0 or m[y0,-24:].sum()>0:y0+=1
        y0+=20;XT=0;H=460
        if n=='icon':XT=4;yj=y0;y0=y0+430
        if n=='eclipse':H=260
        w=60;c0=cen(y0+H//2);sl=(cen(y0+H)-cen(y0))/H
        P=im.copy();P[...,3]*=S_
        if n=='eclipse' and side==0:P[:,960:,3]=0;P[860:,:,3]=0
        def patch(cx,cy):
            M=np.float32([[1,0,cx-160],[0,1,cy-H/2]]);return cv2.warpAffine(P,M,(320,H),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP)
        g=lambda q:q[...,:3].mean(2)*q[...,3]/255
        a=g(patch(c0,y0+H/2));a=a-a.mean();best=(-1,)
        for dy in range(140,300 if n in('icon','eclipse') else 660,2):
            cx=c0+sl*dy
            for dx in range(-28,29,3):
                b=g(patch(cx+dx,y0+H/2+dy));b=b-b.mean();s=(a*b).sum()/np.sqrt((a*a).sum()*(b*b).sum()+1);s-=dy*1e-5
                if s>best[0]:best=(s,dx+cx-c0,dy)
        s,vx,vy=best;print(n,side,'y0',y0,'corr',round(s,3),'step',round(vx,1),vy)
        yy,xx=np.mgrid[0:C.shape[0],0:C.shape[1]].astype(np.float32);xx-=PX;yy-=PT
        # the join crosses the chain at a right angle
        ax=np.array([vx,vy])/np.hypot(vx,vy);L=np.hypot(vx,vy);yj=y0 if n!='icon' else yj;J=np.array([cen(yj+12),yj+12.]);t=(xx-J[0])*ax[0]+(yy-J[1])*ax[1];k=np.ceil(np.maximum(-t,0)/L)+XT;near=np.abs((xx-J[0])*ax[1]-(yy-J[1])*ax[0])<140
        e=cv2.remap(P,xx+(k*vx).astype(np.float32),yy+(k*vy).astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT);sel=near&(t<0);C[sel]=e[sel]
    C=C.clip(0,255).astype(np.uint8);O='/home/user/isracard/lumera/site/public/p74/'
    for w,t,q in((3972,'p',90),(3320,'p-m',88)):
        a=C[...,3:].astype(np.float32)/255;pm=cv2.resize(C[...,:3].astype(np.float32)*a,(w,w),interpolation=cv2.INTER_AREA);al=cv2.resize(a,(w,w),interpolation=cv2.INTER_AREA);rgb=np.where(al[...,None]>.004,pm/np.maximum(al[...,None],.004),0);full=cv2.resize(C[...,:3],(w,w),interpolation=cv2.INTER_AREA);rgb=np.where(al[...,None]>.02,rgb,full).clip(0,255).astype(np.uint8)
        Image.fromarray(np.dstack([rgb[...,::-1],(al*255).clip(0,255).astype(np.uint8)])).save(f'{O}{n}-{t}.webp',quality=q,alpha_quality=96,method=5,exact=True)
    s_=cv2.resize(C[...,:3].astype(np.float32)*(C[...,3:]/255.),(900,900),interpolation=3);cv2.imwrite(f'gl/hi/{n}-x.jpg',s_)
