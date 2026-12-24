import cv2,numpy as np
K=3 # work at 3x
B=cv2.imread('b.jpg');B=cv2.fastNlMeansDenoisingColored(B,None,4.2,5,5,17);H,W=B.shape[:2];B=cv2.resize(B,(W*K,H*K),interpolation=cv2.INTER_LANCZOS4)
g=cv2.GaussianBlur(B,(0,0),2.2);B=np.clip(B.astype(np.float32)*1.12-g.astype(np.float32)*.12,0,255);C=(B/255)**2
def lay(J,M,expo=1.,con=1.25,sh=(5,7),ss=5,sk=.62,warm=(.86,.97,1.06)):
    """J rgba source, M 2x3 matrix source->canvas"""
    global C
    s=np.sqrt(abs(np.linalg.det(M[:,:2])));q=J
    if s<.6:
        k=max(.02,s);sg=.45/k;q=cv2.GaussianBlur(np.dstack([J[...,:3]*(J[...,3:]/255.),J[...,3]]).astype(np.float32),(0,0),sg)
    else:q=np.dstack([J[...,:3]*(J[...,3:]/255.),J[...,3]]).astype(np.float32)
    o=cv2.warpAffine(q,M,(W*K,H*K),flags=cv2.INTER_LINEAR);a=np.clip(o[...,3]/255,0,1);c=o[...,:3]/255/np.maximum(a,1e-3)[...,None];c=np.clip(c,0,1)**2
    sat=(c.max(2)-c.min(2))/np.maximum(c.max(2),1e-3);ice=np.clip((.34-sat)/.16,0,1)[...,None]*np.clip((c.max(2)-.35)/.3,0,1)[...,None];gold=np.clip((c**con)*expo,0,1.5)*np.array(warm);y=(c.mean(2,keepdims=True)**1.7)*1.75;c=gold*(1-ice)+y*np.array([1.04,1.,.97])*ice
    d=cv2.warpAffine(a,np.float32([[1,0,sh[0]],[0,1,sh[1]]]),(W*K,H*K));d=np.maximum(cv2.GaussianBlur(d,(0,0),ss),.7*cv2.GaussianBlur(d,(0,0),ss*2.6))*sk
    C=C*(1-d[...,None]*np.array([1.,.96,.88]));C=C*(1-a[...,None])+c*a[...,None]
def mat(J,cx,cy,w,rot=0,sx=1.):
    h0,w0=J.shape[:2];s=w*K/w0;r=np.deg2rad(rot);R=np.array([[np.cos(r),-np.sin(r)],[np.sin(r),np.cos(r)]])@np.diag([s*sx,s]);t=np.array([cx*K,cy*K])-R@np.array([w0/2,h0/2]);return np.float32(np.hstack([R,t[:,None]]))
# chain
st=cv2.imread('strip.png',-1).astype(np.float32);L=134*2 # whole links
def chain(P,w):
    global C
    P=np.array(P,float)*K;n=2000;t=np.linspace(0,1,n);k=len(P)
    # Catmull-Rom through the points
    Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);u=t*(k-1);i=np.minimum(u.astype(int),k-2);f=(u-i)[:,None];p0,p1,p2,p3=Q[i],Q[i+1],Q[i+2],Q[i+3]
    X=.5*((2*p1)+(-p0+p2)*f+(2*p0-5*p1+4*p2-p3)*f**2+(-p0+3*p1-3*p2+p3)*f**3)
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(X,axis=0).T))];sc=48/(w*K)
    x0,y0=np.floor(X.min(0)-12).astype(int);x1,y1=np.ceil(X.max(0)+12).astype(int);yy,xx=np.mgrid[y0:y1,x0:x1];pts=np.stack([xx,yy],-1).reshape(-1,2).astype(np.float32)
    D=((pts[:,None]-X[None,::4])**2).sum(2);j=D.argmin(1)*4;tg=np.gradient(X,axis=0);tg/=np.hypot(*tg.T)[:,None];v=pts-X[j];s=d[j]+(v*tg[j]).sum(1);n_=v[:,0]*-tg[j][:,1]+v[:,1]*tg[j][:,0]
    m=st.copy();m[...,:3]*=m[...,3:]/255;m=cv2.GaussianBlur(m,(0,0),max(.1,.42*sc))
    mx=(24+n_*sc).reshape(xx.shape).astype(np.float32);my=(20+np.mod(s*sc,L)).reshape(xx.shape).astype(np.float32);o=cv2.remap(m,mx,my,1,borderMode=cv2.BORDER_CONSTANT);o[(s<=0).reshape(xx.shape)|(s>=d[-1]).reshape(xx.shape)]=0
    F=np.zeros((H*K,W*K,4),np.uint8);A=o[...,3:];F[y0:y1,x0:x1]=np.clip(np.dstack([o[...,:3]/np.maximum(A/255,1e-3),A]),0,255).astype(np.uint8);return F
I=np.float32([[1,0,0],[0,1,0]])
for P in([(445,650),(452,690),(464,740),(481,803)],[(638,630),(601,678),(561,734),(523,805)]):lay(chain(P,3.4),I,expo=1.05,con=1.5,sh=(2,5),ss=2.5,sk=.55)
pd=cv2.imread('pend.png',-1);pd[:,:]=pd
yy,xx=np.mgrid[0:pd.shape[0],0:pd.shape[1]];cut=((xx<130)&(yy<305))|((xx>845)&(yy<385));pd[cut&(yy<300),3]=0
lay(pd,mat(pd,500,816,66,0,.93),expo=1.1,con=1.55,sh=(6,12),ss=7,sk=.8)
au=cv2.imread('aura.png',-1);lay(au,mat(au,578,452,46,4,.90),expo=1.12,con=1.5,sh=(3,7),ss=5,sk=.62)
np.save('C.npy',C.astype(np.float32))
def star(cx,cy,z,p):
    global C
    yy,xx=np.mgrid[0:H*K,0:W*K].astype(np.float32);dx=(xx/K-cx)/z;dy=(yy/K-cy)/z;a=.26;dx,dy=dx*np.cos(a)-dy*np.sin(a),dx*np.sin(a)+dy*np.cos(a);r2=dx*dx+dy*dy
    C=C+((.0011/(np.abs(dx*dy)*46+r2*1.2+.0011))*np.clip(1-np.sqrt(r2)/1.,0,1)**2+np.exp(-r2*900)*.8)[...,None]*p*np.array([.86,.95,1.])
star(513,795,15,1.);star(586,461,13,1.);star(490,839,8,.7)
rs=np.random.RandomState(3);out=np.sqrt(np.clip(C,0,1));out+=cv2.GaussianBlur(rs.randn(H*K,W*K).astype(np.float32),(0,0),.8)[...,None]*.018
O=cv2.resize(out,(W*2,H*2),interpolation=cv2.INTER_AREA);cv2.imwrite('o.png',np.clip(O*255,0,255).astype(np.uint8))
