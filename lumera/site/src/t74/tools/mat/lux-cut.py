import cv2,numpy as np
P='/home/user/isracard/lumera/site/public/'
def matte(I,HB=2600,D=1):
    f=I.astype(np.float32)/255;s=f.max(2)-f.min(2);l=f.min(2)
    a=np.clip((s-.07)/.10,0,1);a=np.maximum(a,D*np.clip((.72-f.max(2))/.12,0,1))
    m=(a>.5).astype(np.uint8);k=cv2.getStructuringElement(2,(17,17));c=cv2.morphologyEx(m,cv2.MORPH_CLOSE,k)
    # keep real openings
    n,L,st,_=cv2.connectedComponentsWithStats(1-c);o=c.copy()
    for i in range(1,n):
        if st[i,4]<HB:o[L==i]=1
    n,L,st,_=cv2.connectedComponentsWithStats(o);k=1+np.argmax(st[1:,4]);o=(L==k).astype(np.float32);return cv2.GaussianBlur(o,(0,0),1.2)
def save(n,I,a):
    ys,xs=np.where(a>.3);b=(xs.min()-4,ys.min()-4,xs.max()+5,ys.max()+5);b=[max(0,v) for v in b];cv2.imwrite(n,np.dstack([I,(a*255).astype(np.uint8)])[b[1]:b[3],b[0]:b[2]])
I=cv2.imread(P+'p73/g/aura-y-pair-1254.webp');H=I[300:900,120:640];H=cv2.resize(H,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC);save('aura.png',H,matte(H))
I=cv2.imread(P+'p73/g/icon-y-top-1254.webp')[430:760,290:970];I=cv2.resize(I,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC);save("ring.png",I,matte(I,300,0))
J=cv2.imread(P+'p74/w/icon-d.webp',-1);print(J.shape)
a=J[...,3].astype(np.float32)/255
# pendant alone
pd=J[1030:2048,560:1530].copy();cv2.imwrite('pend.png',pd)
# straight strip of chain
ys=np.arange(930,1290);xs=[]
for y in ys:
    r=a[y,380:720];xs.append(380+(r*np.arange(340)).sum()/max(r.sum(),1e-3))
p=np.polyfit(ys,xs,2);x=np.polyval(p,ys);ds=np.hypot(np.gradient(x),1);t=np.cumsum(ds);T=np.arange(0,t[-1]);yy=np.interp(T,t,ys);xx=np.polyval(p,yy);dx=np.polyval(np.polyder(p),yy);nrm=np.hypot(dx,1);w=np.arange(-24,24)
mx=(xx[:,None]+w[None]/nrm[:,None]).astype(np.float32);my=(yy[:,None]-w[None]*(dx/nrm)[:,None]).astype(np.float32);st=cv2.remap(J,mx,my,1);cv2.imwrite('strip.png',st);print(st.shape)
def chk(n):
    q=cv2.imread(n,-1);A=q[...,3:]/255.;return cv2.resize((q[...,:3]*A+np.array([70,45,40])*(1-A)).astype(np.uint8),(420,420*q.shape[0]//q.shape[1]) if q.shape[1]>100 else (96,q.shape[0]*2))
L=[chk(n) for n in('aura.png','ring.png','pend.png','strip.png')];h=max(i.shape[0] for i in L);cv2.imwrite('k.jpg',np.hstack([cv2.copyMakeBorder(i,0,h-i.shape[0],0,10,0) for i in L]))
