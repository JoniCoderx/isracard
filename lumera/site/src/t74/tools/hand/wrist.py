# a tennis bracelet on the wrist of the photograph: every stone at its own lean, its four claws, the two rails under it, and its shade on the skin
import sys;sys.path.insert(0,'.')
import numpy as np,math,cv2,os
from PIL import Image
from scipy.ndimage import gaussian_filter as gf
import metal as M
from tilt import CT,LYING,N as TN
from lib import dev
KW=13.2                                    # pixels of the photograph for a millimetre at the wrist
A,B=727.8/2/KW,20.;BOW=47/KW;SW,SH=66.,17.;ZC=2.0;PX=16;SS=1.5
M.TILT=0
def raster(ws,W,H,step=1): # as metal.raster, on an oblong sheet
    h=np.full((H,W),-99.,np.float32);N=np.zeros((H,W,3),np.float32);px=W/SW
    for q,r in ws:
        T=np.gradient(q,axis=0);T/=np.maximum(np.linalg.norm(T,axis=1,keepdims=True),1e-6)
        for (x,y,z),rr,t in zip(q,r,T):
            u,v=(x/SW+.5)*W,(.5-(z-ZC)/SH)*H;R=rr*px;a0,a1,b0,b1=max(0,int(u-R-1)),min(W,int(u+R+2)),max(0,int(v-R-1)),min(H,int(v+R+2))
            if a0>=a1 or b0>=b1: continue
            gx,gy=np.meshgrid((np.arange(a0,a1)+.5-u)/R,(np.arange(b0,b1)+.5-v)/R);d=gx*gx+gy*gy;up=np.sqrt(np.clip(1-d,0,1));y_=y+rr*up;w=(d<1)&(y_>h[b0:b1,a0:a1]);h[b0:b1,a0:a1][w]=y_[w];nn=np.stack([gx,-gy,up],-1);tt=np.array([t[0],t[2],t[1]]);hz=math.hypot(tt[0],tt[1])
            if hz>.12:
                sd=np.array([-tt[1],tt[0],0])/hz;bu=np.array([0,0,1])-tt[2]*tt;bu/=np.linalg.norm(bu);co,si=nn@bu,nn@sd;al=nn@tt;s_=np.stack([si*sd[0]+al*tt[0]/hz,si*sd[1]+al*tt[1]/hz,np.maximum(co,0)],-1);nn=nn*.15+s_*.85;nn/=np.maximum(np.linalg.norm(nn,axis=-1,keepdims=True),1e-4)
            N[b0:b1,a0:a1][w]=nn[w]
    return h,N
def tone(c,gain,k): c=np.clip(c*gain,0,None);c=c*(1+c/7)/(1+c*.55);c=np.clip(c,0,1)**(1/2.2);s=c*c*(3-2*c);return c*(1-k)+s*k
_st={}
def stone(k,deg):
    if (k,deg) not in _st:
        r=dev(f't-{k}-{deg}.raw',TN,TN,1.35+1.5*max(0,(abs(deg)-35)/49)**1.5,.72,.8).astype(np.float32);r[...,:3]*=np.array([1.,.99,.97],np.float32);_st[k,deg]=np.dstack([r[...,:3]*r[...,3:],r[...,3:]])
    return _st[k,deg]
def places(k,size):
    L,W=CT[k];s=size/(W if k in LYING else L);long_,wide=L*s,W*s;al=long_ if k in LYING else wide;ac=wide if k in LYING else long_;pitch=al*.93+.06
    ph=np.linspace(-math.pi/2,math.pi/2,4001);arc=np.concatenate([[0],np.cumsum(np.hypot(np.diff(A*np.sin(ph)),np.diff(B*np.cos(ph))))]);mid=arc[2000];n=int(mid/pitch)+1
    return [(float(np.interp(mid+i*pitch,arc,ph))) for i in range(-n,n+1) if 0<mid+i*pitch<arc[-1]],s,al,ac,ph
def frame(f,lift=0,dz=0,dt=0):
    c=np.array([A*math.sin(f),B*math.cos(f)-B,0]);t=np.array([A*math.cos(f),-B*math.sin(f),0]);t/=np.linalg.norm(t);n=np.array([-t[1],t[0],0]);p=c+n*lift+t*dt
    return np.array([p[0],p[1],BOW*(1-(p[0]/A)**2)+dz]),t,n
def bracelet(k,size,g):
    W,H=int(SW*PX*SS),int(SH*PX*SS);F,s,al,ac,ph=places(k,size);px=W/SW;h0=1.0+.34*min(al,ac);wr=.175+.04*size if k not in('pear','marquise') else .13+.024*size
    lo=[]
    for sg in (1,-1):
        q=np.array([frame(f,.62,sg*ac*.30)[0] for f in ph[60:-60:5]]);lo.append((q,np.full(len(q),wr*1.25)))
    cl=[]
    for f in F:
        c=[]
        lx=al/2;lz=ac/2
        if k in('round','oval','cushion','pear'): P=[(sx*lx*.74,sz*lz*.74) for sx in(1,-1) for sz in(1,-1)]
        elif k=='marquise': P=[(sx*lx*.42,sz*lz*.80) for sx in(1,-1) for sz in(1,-1)]+[(lx*.97,0)]
        else: P=[(sx*lx*.93,sz*lz*.95) for sx in(1,-1) for sz in(1,-1)]
        if k=='pear': P=[(sx*lx*.80,lz*.52) for sx in(1,-1)]+[(0,-lz*.97)]
        for x,z in P:
            q=[]
            for a,l in((1.04,-.75*h0),(1.04,-.1),(1.0,.18),(.80,.34)): q.append(frame(f,h0+l,z*a,x*a)[0])
            q=np.array(q);tt=np.linspace(0,1,4);u=np.linspace(0,1,16);c.append((np.stack([np.interp(u,tt,q[:,j]) for j in range(3)],1),np.full(16,wr)))
        cl.append(c);lo+=[(q[:8],r[:8]) for q,r in c]
    def lit(ws):
        h,N=raster(ws,W,H);a=(h>-90).astype(np.float32);m=N.copy()
        for j in range(3): m[...,j]=gf(N[...,j]*a,.9)/np.maximum(gf(a,.9),1e-3)
        m/=np.maximum(np.linalg.norm(m,axis=-1,keepdims=True),1e-4);x,y=m[...,0].copy(),m[...,1].copy();c_,s_=math.cos(math.radians(34.5)),math.sin(math.radians(34.5));m[...,0]=x*c_+y*s_;m[...,1]=-x*s_+y*c_   # the light belongs to the room, not to the bracelet
        f=np.array(M.F0[g]);c=np.maximum(M.light(m),.26);fr=(1-np.clip(m[...,2],0,1))[...,None]**5;return tone(c*(f+(1-f)*fr),1.35,.30).astype(np.float32),a
    c0,a0=lit(lo);xx=((np.arange(W)+.5)/W-.5)*SW;fade=(1-.28*M.sm(A*.90,A*1.04,np.abs(xx)))[None,:,None];col=c0*a0[...,None]*.92;Al=a0.copy()
    order=sorted(range(len(F)),key=lambda i:-abs(F[i]))
    for i in order:
        f=F[i];p,t,n=frame(f,h0);lean=math.degrees(math.atan2(n[0],n[1]));lean=7 if k=='princess' and abs(lean)<4 else lean;d=int(np.clip(round(lean/7)*7,-63,63));S=stone(k,d);sq=min(1,max(.12,math.cos(math.radians(abs(lean))))/math.cos(math.radians(63))) if abs(lean)>63 else 1;sp=1.08*max(CT[k])*s*px/TN
        u,v=(p[0]/SW+.5)*W,(.5-(p[2]-ZC)/SH)*H;dz=-2*p[0]*BOW/A**2;ang=math.degrees(math.atan2(dz*max(abs(t[0]),.05),1))
        X=cv2.GaussianBlur(S,(0,0),max(.01,.42/sp)) if sp<1 else S;Mx=cv2.getRotationMatrix2D((TN/2,TN/2),ang,sp);q_=np.array([[sq,0,TN/2*(1-sq)],[0,1,0],[0,0,1.]]);Mx=Mx@q_;Mx[0,2]+=u-TN/2;Mx[1,2]+=v-TN/2;w=cv2.warpAffine(X,Mx,(W,H),flags=cv2.INTER_LINEAR);wa=w[...,3]
        col=col*(1-wa[...,None])+w[...,:3];Al=Al*(1-wa)+wa
        x0,x1=max(0,int(u-ac*px)),min(W,int(u+ac*px+1))
        c1,a1=lit([(q[7:],r[7:]) for q,r in cl[i]]) if 0 else cache_claws(lit,[(q[7:],r[7:]) for q,r in cl[i]],W,H,u,max(al,ac)*px)
        a1_=a1[...,None];col=col*(1-a1_)+c1*a1_;Al=Al*(1-a1)+a1
    col=col*fade;P=np.dstack([col,Al]).astype(np.float32);oW,oH=int(SW*PX),int(SH*PX);P=cv2.resize(P,(oW,oH),interpolation=cv2.INTER_AREA);a=P[...,3];sh=np.zeros_like(a)
    # the window is up and to the left of the photograph; along the bracelet that is mostly across it
    for dx,dy,sig,am in ((.05,.25,.22,.42),(.10,.65,.60,.30),(.2,1.2,1.3,.12)):
        q=gf(a,sig*PX);q=np.roll(np.roll(q,int(round(dy*PX)),0),int(round(dx*PX)),1);sh=1-(1-sh)*(1-am*q)
    x2=((np.arange(oW)+.5)/oW-.5)*SW;sh*=(1-M.sm(A*.93,A*1.0,np.abs(x2)))[None,:];T=a+(1-a)*sh;c=(P[...,:3]+np.array([.27,.13,.085])*((1-a)*sh)[...,None])/np.maximum(T,1e-4)[...,None];return np.dstack([c,T])
def cache_claws(lit,ws,W,H,u,w):
    global SW
    # only the piece of the sheet round this stone is worked on
    x0=int(max(0,u-w*1.3-6));x1=int(min(W,u+w*1.3+6));sw=SW;px=W/SW;off=((x0+x1)/2/W-.5)*SW
    ws=[(q-np.array([off,0,0]),r) for q,r in ws];SW=(x1-x0)/px
    global _W;c=np.zeros((H,W,3),np.float32);a=np.zeros((H,W),np.float32)
    try:
        h,N=raster(ws,x1-x0,H);al=(h>-90).astype(np.float32);m=N.copy()
        for j in range(3): m[...,j]=gf(N[...,j]*al,.9)/np.maximum(gf(al,.9),1e-3)
        m/=np.maximum(np.linalg.norm(m,axis=-1,keepdims=True),1e-4);f=np.array(M.F0[G_[0]]);k=np.maximum(M.light(m),.26);fr=(1-np.clip(m[...,2],0,1))[...,None]**5;c[:,x0:x1]=tone(k*(f+(1-f)*fr),1.35,.30);a[:,x0:x1]=al
    finally: SW=sw
    return c,a
G_=['w']
C0=np.array([980+112.,1380+150.]);C1=np.array([980+712.,1380+562.]);MID=(C0+C1)/2
def on(plate,im,scale=1.):
    k=KW/PX*scale;h,w=im.shape[:2];R=cv2.getRotationMatrix2D((w/2,h/2),-34.476,k);
    # the sheet's own middle stands ZC above the chord
    th=math.radians(34.476);cx=MID[0]*scale+ZC*KW*scale*math.sin(th);cy=MID[1]*scale-ZC*KW*scale*math.cos(th);R[0,2]+=cx-w/2;R[1,2]+=cy-h/2
    pm=im.copy();pm[...,:3]*=pm[...,3:];q=cv2.warpAffine(pm.astype(np.float32),R,(plate.shape[1],plate.shape[0]),flags=cv2.INTER_AREA);return plate*(1-q[...,3:])+q[...,2::-1]*255
if __name__=='__main__':
    pl=cv2.imread('wrist-clean.png').astype(np.float32);R=[]
    for a in sys.argv[2:]:
        k,z,g=a.split(',');G_[0]=g;o=on(pl,bracelet(k,float(z),g)) if k!='ref' else cv2.imread('/home/user/isracard/lumera/site/public/p74/z/cadence-w-worn.webp');R.append(o[1380:2080,980:1780].clip(0,255).astype(np.uint8))
    cv2.imwrite(sys.argv[1],np.hstack(R))
