import cv2,numpy as np
A=cv2.imread('A.png').astype(np.float32);B=cv2.imread('B.png').astype(np.float32);g=B.mean(2,keepdims=True);B=g+(B-g)*.35;B*=np.float32([1.02,1,1.0])
W,H=1440,2880;x0,x1=760,2870;s=W/(x1-x0);ey=800;T=ey-335*s      # the eyes lie at 800
MA=np.float32([[s,0,-x0*s],[0,s,T]]);a=cv2.warpAffine(A,MA,(W,H),flags=cv2.INTER_AREA);ia=cv2.warpAffine(np.ones(A.shape[:2],np.float32),MA,(W,H))
t=(2025-1045)*s/(1333-435);MB=np.float32([[t,0,(1045-x0)*s-435*t],[0,t,ey-855*t]]);hb,wb=B.shape[:2];yb,xb=np.mgrid[0:hb,0:wb].astype(np.float32);q=np.clip(np.minimum(np.minimum(xb,wb-1-xb)/260,yb/420),0,1);B*=(q*q*(3-2*q))[...,None];b=cv2.warpAffine(B,MB,(W,H),flags=cv2.INTER_AREA)
Y,X=np.mgrid[0:H,0:W].astype(np.float32)
m=np.clip((Y-(ey-175)+18*np.sin(X/61)+11*np.sin(X/23))/110,0,1)*ia;m=(m*m*(3-2*m))[...,None];O=a*m+b*(1-m)*np.clip((ey+100-Y)/60,0,1)[...,None]
O*=np.clip((Y+260)/520,0,1)[...,None]                               # calm where the header lies
bot=T+1728*s;fb=np.clip((bot-20-Y)/430,0,1);O*=(fb*fb*(3-2*fb))[...,None]

P='/home/user/isracard/lumera/site/public/p74/f/'
from PIL import Image
def save(I,n,sz,q):
    J=Image.fromarray(cv2.cvtColor(I.clip(0,255).astype(np.uint8),cv2.COLOR_BGR2RGB))
    for w,f in sz:J.resize((w,round(J.height*w/J.width)),Image.LANCZOS).save(P+f'cat-{n}{f}.webp',quality=q,method=6)
save(A,'d',((3072,'-3072'),(2560,''),(1440,'-1440')),86);save(O,'m',((1440,'-1440'),(1080,''),(720,'-720')),86);cv2.imwrite('P.png',O.clip(0,255))
# facets of the stone: they catch the light in turn (see tools/faces/near.py for the way they are drawn)
from scipy.spatial import cKDTree
Ra=np.vstack([np.load('R.npz')['a'],[0,0,1]]);Rp=np.vstack([MA,[0,0,1]])@Ra
for n,I,R in(('d',A,Ra),('m',O,Rp)):
    hh,ww=I.shape[:2];cx,cy=R[0,0]*270+R[0,1]*274+R[0,2],R[1,0]*270+R[1,1]*274+R[1,2];sc=np.hypot(R[0,0],R[1,0]);r=int(200*sc)+6;x0_,y0_=int(cx)-r,int(cy)-r;q=I[y0_:y0_+2*r,x0_:x0_+2*r]/255.;lum=q.max(2)
    yy,xx=np.mgrid[y0_:y0_+2*r,x0_:x0_+2*r].astype(np.float32);Ri=np.linalg.inv(R);u=Ri[0,0]*xx+Ri[0,1]*yy+Ri[0,2];v=Ri[1,0]*xx+Ri[1,1]*yy+Ri[1,2];m=np.clip((1-((u-270)/110)**2-((v-274)/178)**2)*8,0,1)
    g=np.random.default_rng(5);ce=17*sc/.65;N=int(4*r*r/ce/ce);p=np.c_[g.uniform(x0_,x0_+2*r,N),g.uniform(y0_,y0_+2*r,N)];L=lum[(p[:,1]-y0_).astype(int),(p[:,0]-x0_).astype(int)];_,i=cKDTree(np.c_[p,L*ce*4]).query(np.c_[xx.ravel(),yy.ravel(),lum.ravel()*ce*4]);i=i.reshape(2*r,2*r)
    gr=g.integers(0,6,N);pw=g.uniform(.5,1,N);ti=np.ones((N,3),np.float32);fi=g.random(N)<.2;ti[fi]=np.float32([[1,.93,.78],[.76,.9,1],[1,.88,.95]])[g.integers(0,3,fi.sum())]
    for l in range(3):
        w=cv2.GaussianBlur(((gr[i]==l)*pw[i]*m).astype(np.float32),(0,0),.9);w=np.clip(w+cv2.GaussianBlur(w,(0,0),6)*.6,0,1);tt=cv2.GaussianBlur(ti[i],(0,0),1.4);Image.fromarray((np.dstack([tt,w])*255).astype(np.uint8)).save(P+f'cat-{n}-f{l+1}.webp',quality=86,method=6)
    print(n,'box %',[round(z,3) for z in(x0_/ww*100,y0_/hh*100,2*r/ww*100,2*r/hh*100)],'stone %',round(cx/ww*100,2),round(cy/hh*100,2))
