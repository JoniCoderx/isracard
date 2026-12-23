# the chains go on past the photograph: a run of links, repeated by its own exact step
import numpy as np,cv2
from PIL import Image
PX,PT=300,600
for n in('duet','eclipse','icon','sillage','tria'):
    im=np.array(Image.open(f'gl/{n}.webp')).astype(np.float32);C=np.zeros((2048+PT,2048+2*PX,4),np.float32);C[PT:,PX:PX+2048]=im;al=im[...,3]/255
    for side in(0,1):
        x0=0 if side==0 else 1300;S_=np.zeros_like(al);S_[:, :700 if side==0 else 2048]=1
        if side:S_[:,:1300]=0
        ys=np.where((al*S_).sum(1)>30)[0];y0=ys.min()+34;m=al*S_
        cen=lambda y:(m[y]*np.arange(2048)).sum()/max(m[y].sum(),1e-3)
        # where the run begins, a little inside the photograph, clear of its cut edge
        while not(24<cen(y0)<2024) or m[y0].sum()<5 or m[y0,:12].sum()>0 or m[y0,-12:].sum()>0:y0+=1
        y0+=10;XT=0;H=230
        if n=='icon':XT=2;yj=y0;y0=y0+215
        if n=='eclipse':H=130
        w=60;c0=cen(y0+H//2);sl=(cen(y0+H)-cen(y0))/H
        P=im.copy();P[...,3]*=S_
        if n=='eclipse' and side==0:P[:,480:,3]=0;P[430:,:,3]=0
        def patch(cx,cy):
            M=np.float32([[1,0,cx-80],[0,1,cy-H/2]]);return cv2.warpAffine(P,M,(160,H),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP)
        g=lambda q:q[...,:3].mean(2)*q[...,3]/255
        a=g(patch(c0,y0+H/2));a=a-a.mean();best=(-1,)
        for dy in range(70,150 if n in('icon','eclipse') else 330):
            cx=c0+sl*dy
            for dx in range(-14,15,2):
                b=g(patch(cx+dx,y0+H/2+dy));b=b-b.mean();s=(a*b).sum()/np.sqrt((a*a).sum()*(b*b).sum()+1);s-=dy*2e-5
                if s>best[0]:best=(s,dx+cx-c0,dy)
        s,vx,vy=best;print(n,side,'y0',y0,'corr',round(s,3),'step',round(vx,1),vy)
        yy,xx=np.mgrid[0:C.shape[0],0:C.shape[1]].astype(np.float32);xx-=PX;yy-=PT
        # the join crosses the chain at a right angle
        ax=np.array([vx,vy])/np.hypot(vx,vy);L=np.hypot(vx,vy);yj=y0 if n!='icon' else yj;J=np.array([cen(yj+6),yj+6.]);t=(xx-J[0])*ax[0]+(yy-J[1])*ax[1];k=np.ceil(np.maximum(-t,0)/L)+XT;near=np.abs((xx-J[0])*ax[1]-(yy-J[1])*ax[0])<70
        e=cv2.remap(P,xx+(k*vx).astype(np.float32),yy+(k*vy).astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT);sel=near&(t<0);C[sel]=e[sel]
    C=C.clip(0,255).astype(np.uint8);R=C[...,:3]*(C[...,3:]/255.);cv2.imwrite(f'gl/{n}.jpg',cv2.resize(R[...,::-1].astype(np.uint8),None,fx=.4,fy=.4,interpolation=3)[:640]);Image.fromarray(C).save(f'gl/{n}-x.webp',quality=92,alpha_quality=96,method=5)
