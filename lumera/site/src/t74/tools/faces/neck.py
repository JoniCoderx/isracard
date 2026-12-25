# the DUET necklace on her, laid anew at full sharpness: it comes out from under the lapels, takes the light and the shade of her skin and throws its shadow on it
# a picture that is turned round (its affine has a negative x) gets the same necklace, which is never mirrored
# usage: python neck.py <the product photograph x3> <clean frame x3> <affine json: her photograph -> frame> <out.png>
import cv2,numpy as np,sys,json
B=lambda a,q:cv2.GaussianBlur(a,(0,0),q)
g=cv2.imread(sys.argv[1]).astype(np.float32);b=cv2.imread(sys.argv[2]).astype(np.float32);A=np.float64(json.load(open(sys.argv[3])))*3;k=np.hypot(A[0,0],A[1,0]);fl=A[0,0]<0;to=lambda p:A[:,:2]@np.float64(p)+A[:,2]
# a window around the necklace, all the work is there
q0,q1=to((325,530)),to((580,800));q0,q1=np.minimum(q0,q1),np.maximum(q0,q1);x0,y0=np.floor(q0).astype(int);x1,y1=np.ceil(q1).astype(int);im=b[y0:y1,x0:x1].copy();H,W=im.shape[:2];w2=lambda p:to(p)-[x0,y0]
# her skin, not the cloth: warm against neutral, dark shade counts as skin
c=B(im,k*.5);sat=(c.max(2)-c.min(2))/(c.max(2)+8);sk=((sat>.33)|(c.max(2)<95)).astype(np.uint8);r=int(k*5)|1;E=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(r,r));sk=cv2.morphologyEx(cv2.morphologyEx(sk,cv2.MORPH_OPEN,E),cv2.MORPH_CLOSE,E)
n,l,s,_=cv2.connectedComponentsWithStats(sk);sk=(l==1+s[1:,4].argmax()).astype(np.float32);sk=np.clip((B(sk,k*.45)-.5)/.5+.5,0,1)
# the piece: metal and stones whole, the holes of the links open
mn,mx=g.min(2),g.max(2);d=(252-mn)/252;el=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n));sd=np.sqrt(np.maximum(B(mx*mx,2.2)-B(mx,2.2)**2,0))
chn=cv2.morphologyEx(((sd>11)|(d>.36)).astype(np.uint8),cv2.MORPH_CLOSE,el(7));chn=B(cv2.erode(chn,el(7)).astype(np.float32),1.)   # metal is where the light changes fast; the soft shadow of the studio is not it
pol=[[(290,480),(340,400),(440,345),(560,345),(700,400),(800,470),(770,560),(640,640),(500,690),(390,670),(310,600)],[(880,640),(860,600),(960,500),(1090,420),(1220,420),(1340,470),(1385,560),(1360,660),(1270,750),(1130,760),(990,720)]];o=np.float32([1050,1750])
hard=np.sqrt(np.maximum(B(mx*mx,3)-B(mx,3)**2,0));solid=((hard>5)&(d>.03)).astype(np.uint8);solid=cv2.morphologyEx(solid,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(33,33)))
for q in pol:cv2.fillPoly(solid,[np.int32(np.float32(q)*[1,1]+o)],1)
n,l,s,_=cv2.connectedComponentsWithStats(solid[1980:2700,1200:2560]);keep=np.zeros_like(solid);keep[1980:2700,1200:2560]=(l==1+s[1:,4].argmax());keep=B(cv2.erode(keep,np.ones((7,7))).astype(np.float32),1.2)
# where the three parts hang, in her photograph's px
u=56/400/3*k;Lp,Rp=np.float64([1311,2058]),np.float64([2445,2136]);mid=(Lp+Rp)/2;at=w2((456.5,701));M=np.hstack([np.eye(2)*u,(at-u*mid)[:,None]]);J=lambda p:u*(np.float64(p)-mid)+at
def warp(rgb,al):
    p=np.dstack([rgb*al[...,None],al]);p=B(p,max(.42/u,.3)) if u<1 else p;p=cv2.warpAffine(p,M,(W,H),flags=cv2.INTER_LINEAR);return p
P=warp(g,keep)
def bez(P_,n=1400):t=np.linspace(0,1,n)[:,None];P_=np.float64(P_);return (1-t)**3*P_[0]+3*(1-t)**2*t*P_[1]+3*(1-t)*t*t*P_[2]+t**3*P_[3]
def line(c0,c1,y0_,y1_):
    ys=[];xs=[]
    for y in range(y0_,y1_,3):
        t=np.nonzero(chn[y,c0:c1]>.5)[0]
        if len(t)>3:ys.append(y);xs.append(c0+(t.min()+t.max())/2)
    ys,xs=np.float64(ys),np.float64(xs);f=np.polyfit(ys,xs,4);e=np.abs(np.polyval(f,ys)-xs)<22;f=np.polyfit(ys[e],xs[e],4);Y_=np.arange(y1_-1,y0_,-1.);X_=np.polyval(f,Y_);T=np.gradient(np.stack([X_,Y_],1),axis=0);L=np.r_[0,np.cumsum(np.hypot(*T[1:].T))];T/=np.linalg.norm(T,axis=1)[:,None];return X_,Y_,T,L
def chain(ln_,path):
    C=bez(path);S_=np.r_[0,np.cumsum(np.hypot(*np.diff(C,axis=0).T))];yy,xx=np.mgrid[0:H,0:W];near=np.zeros((H,W),np.uint8);cv2.polylines(near,[np.int32(C)],False,1,int(26*u*3));ii=np.nonzero(near);Q=np.stack([ii[1],ii[0]],1).astype(np.float64);j=np.concatenate([((Q[t:t+6000,None]-C[None])**2).sum(2).argmin(1) for t in range(0,len(Q),6000)])
    T=np.gradient(C,axis=0);T/=np.linalg.norm(T,axis=1)[:,None];D=Q-C[j];sl=S_[-1]-S_[j]-(D*T[j]).sum(1);v=D[:,0]*-T[j][:,1]+D[:,1]*T[j][:,0]
    X_,Y_,TT,LL=ln_;z=(sl/u)%(2*LL[-1]);z=np.where(z>LL[-1],2*LL[-1]-z,z);n_=np.interp(z,LL,np.arange(len(LL)));f=lambda c:np.interp(n_,np.arange(len(LL)),c);q=np.stack([f(X_)+v/u*-f(TT[:,1]),f(Y_)+v/u*f(TT[:,0])],1)
    p=B(np.dstack([g*chn[...,None],chn]),max(.36/u,.3));mxs,mys=np.zeros((H,W),np.float32)-9,np.zeros((H,W),np.float32)-9;mxs[ii],mys[ii]=q[:,0],q[:,1];r_=cv2.remap(p,mxs,mys,cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT);vv=np.full((H,W),99.);vv[ii]=np.abs(v)/u;r_[vv>30]=0;return r_
Lj,Rj=J((1262,1975)),J((2500,2050))
cl=chain(line(100,1300,120,1950),([w2((569,564)),w2((546,609)),w2((517,650)),Lj] if fl else [w2((348,576)),w2((371,617)),w2((397,653)),Lj]));cr=chain(line(2500,3720,120,2030),[w2((348,576)),w2((371,617)),w2((397,653)),Rj] if fl else [w2((569,564)),w2((546,609)),w2((517,650)),Rj])
p=cl+cr*(1-cl[...,3:]);p=P+p*(1-P[...,3:]);a=p[...,3].clip(0,1)*sk
rgb=(p[...,:3]/np.maximum(p[...,3:],1e-3)).clip(0,255)/255
# the light: hard and warm; in the shade of the lapel it goes down with the skin
skin=B(im*sk[...,None],k*5)/np.maximum(B(sk,k*5),.05)[...,None];lit=(skin.max(2)/140).clip(.30,1.10)[...,None];hot=np.clip((rgb.min(2,keepdims=True)-.80)/.17,0,1)
tone=rgb**1.42*np.float32([.965,.985,1.0]);tone=tone*(1-.07)+tone*(skin/255/.5)*.07;tone=np.clip(tone*lit*1.04+hot*lit*.12,0,1)*255
# its shadow: near and dark where it touches, softer away from the sun
sh=lambda dx,dy,q,o_:B(cv2.warpAffine(a,np.float32([[1,0,(-dx if fl else dx)*k],[0,1,dy*k]]),(W,H)),q*k)*o_
S_=1-(1-sh(-.5,.9,.45,.50))*(1-sh(-2.0,3.0,1.3,.42));S_=(S_*sk).clip(0,.8)
und=(1-np.clip((B(sk,k*1.6)-.5)/.42,0,1))*sk   # under the edge of the lapel it is darker
r_=im*(1-S_[...,None]*np.float32([.96,.92,.86]));t2=tone*(1-.5*und[...,None]);r_=r_*(1-a[...,None])+t2*a[...,None]
b[y0:y1,x0:x1]=r_;cv2.imwrite(sys.argv[4],b.clip(0,255).astype(np.uint8));print('scale',round(k,2),'window',x0,y0,x1,y1)
