import cv2,numpy as np,re
exec(open('cut.py').read().split("I=cv2.imread(P+'p73/g/aura")[0])
I=cv2.imread(P+'p73/g/tear-r-front-1254.webp')[230:980,270:520];I=cv2.resize(I,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC);a=matte(I,900,0);q=(a<.5).astype(np.uint8);n,L,s_,_=cv2.connectedComponentsWithStats(q);ed=set(L[0])|set(L[-1])|set(L[:,0])|set(L[:,-1]);a[~np.isin(L,list(ed))]=1;a=cv2.GaussianBlur(a,(0,0),1);save('ear2.png',I,a)
I=cv2.imread(P+'p73/g/tbangle-r-34-1254.webp')[380:840,100:1160];I=cv2.resize(I,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC);a=matte(I,60000,0);save('ban2.png',I,a)
J=cv2.imread(P+'p74/w/tria-d.webp',-1);print(J.shape);h,w=J.shape[:2];a=J[...,3]/255.
sx=w/500;y0,y1=int(110*sx),int(330*sx);ys=np.arange(y0,y1);xs=[(a[y,:int(75*sx)]*np.arange(int(75*sx))).sum()/max(a[y,:int(75*sx)].sum(),1e-3) for y in ys]
p=np.polyfit(ys,xs,2);x=np.polyval(p,ys);t=np.cumsum(np.hypot(np.gradient(x),1));T=np.arange(0,t[-1]);yy=np.interp(T,t,ys);xx=np.polyval(p,yy);dx=np.polyval(np.polyder(p),yy);n=np.hypot(dx,1);W=int(17*sx);u=np.arange(-W,W)
st=cv2.remap(J,(xx[:,None]+u[None]/n[:,None]).astype(np.float32),(yy[:,None]-u[None]*(dx/n)[:,None]).astype(np.float32),1);cv2.imwrite('strip2.png',st)
r=st[...,3].sum(1).astype(float);r-=r.mean();ac=np.correlate(r,r,'full')[len(r)-1:];print(st.shape,'period',[int(i) for i in range(40,len(ac)-1) if ac[i]>ac[i-1] and ac[i]>=ac[i+1] and ac[i]>.15*ac[0]][:6])
cv2.imwrite('pend2.png',J[int(290*sx):,int(60*sx):int(465*sx)])
J=cv2.imread(P+'p74/w/duet-d.webp',-1);h,w=J.shape[:2];a=J[...,3]/255.;print('duet',J.shape)
y0,y1=int(h*.08),int(h*.42);ys=np.arange(y0,y1);xs=[(a[y,:w//2]*np.arange(w//2)).sum()/max(a[y,:w//2].sum(),1e-3) for y in ys]
p=np.polyfit(ys,xs,2);x=np.polyval(p,ys);t=np.cumsum(np.hypot(np.gradient(x),1));T=np.arange(0,t[-1]);yy=np.interp(T,t,ys);xx=np.polyval(p,yy);dx=np.polyval(np.polyder(p),yy);n=np.hypot(dx,1);W=60;u=np.arange(-W,W)
st=cv2.remap(J,(xx[:,None]+u[None]/n[:,None]).astype(np.float32),(yy[:,None]-u[None]*(dx/n)[:,None]).astype(np.float32),1);cv2.imwrite('strip3.png',st)
r=st[...,3].sum(1).astype(float);r-=r.mean();ac=np.correlate(r,r,'full')[len(r)-1:];print(st.shape,'period',[int(i) for i in range(30,len(ac)-1) if ac[i]>ac[i-1] and ac[i]>=ac[i+1] and ac[i]>.1*ac[0]][:9])
cv2.imwrite('d3.png',J)
def chk(n):
    q=cv2.imread(n,-1);A=q[...,3:]/255.;q=(q[...,:3]*A+np.array([70,45,40])*(1-A)).astype(np.uint8);return cv2.resize(q,None,fx=600/q.shape[0] if q.shape[0]>q.shape[1] else 500/q.shape[1],fy=600/q.shape[0] if q.shape[0]>q.shape[1] else 500/q.shape[1])
L=[chk(n) for n in('ear2.png','ban2.png','pend2.png','strip2.png','strip3.png','d3.png')];cv2.imwrite('k.jpg',np.hstack([cv2.copyMakeBorder(i,0,620-i.shape[0],0,10,0) for i in L]))
