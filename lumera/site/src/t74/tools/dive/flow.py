# how the water moves between one solved moment and the next: a small map for each pair, all on one sheet
import cv2,numpy as np,sys
O='/home/user/isracard/lumera/site/public/p74/'
F=[cv2.imread(f'full/f00{i:02d}.png') for i in range(4,49)];F=[cv2.resize(f,(1024,585),interpolation=cv2.INTER_AREA) for f in F]
G=[cv2.createCLAHE(3,(8,8)).apply(cv2.cvtColor(f,cv2.COLOR_BGR2GRAY)) for f in F]
d=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);d.setFinestScale(1);d.setPatchSize(12);d.setVariationalRefinementAlpha(40.);d.setVariationalRefinementIterations(8)
def fl(a,b):
    f=d.calc(a,b,None);return cv2.GaussianBlur(f,(0,0),5)
fs=[(fl(G[i],G[i+1])-fl(G[i+1],G[i]))/2 for i in range(44)]
print('max px/1024',[round(float(np.percentile(np.hypot(*np.moveaxis(f,2,0)),99.5)),1) for f in fs])
SC=.12
def sheet(sub,name):
    A=np.zeros((6*74,8*128,3),'f')+128
    for i,f in enumerate(fs):
        g=f/np.array([1024,585],'f')
        if sub:x0,x1=[round((v+1.862)/4.9*1024) for v in(-1.25,1.25)];g=g[:,x0:x1]
        t=cv2.resize(g,(128,74),interpolation=cv2.INTER_AREA)/SC*255+128;y,x=divmod(i,8);A[y*74:y*74+74,x*128:x*128+128,2]=t[...,0];A[y*74:y*74+74,x*128:x*128+128,1]=t[...,1]
    from PIL import Image
    Image.fromarray(A.clip(0,255).round().astype('uint8')[...,::-1]).save(O+name,lossless=True,quality=100,method=6)
sheet(0,'dive/flow.webp')
# phones keep every second moment, so their map spans two
fs=[(fl(G[i],G[i+2])-fl(G[i+2],G[i]))/2 for i in range(0,43,2)];SC=.24;sheet(1,'dive-m/flow.webp')
fs=[(fl(G[i],G[i+1])-fl(G[i+1],G[i]))/2 for i in range(44)]
# proof: the moment between two others, made from them, beside the true one
def mid(a,b,f,t=.5):
    h,w=a.shape[:2];Y,X=np.mgrid[0:h,0:w].astype('f');A=cv2.remap(a,X-f[...,0]*t,Y-f[...,1]*t,1);B=cv2.remap(b,X+f[...,0]*(1-t),Y+f[...,1]*(1-t),1);return cv2.addWeighted(A,1-t,B,t,0)
r=[]
for i in(10,18):
    f=(fl(G[i],G[i+2])-fl(G[i+2],G[i]))/2;c=(slice(100,480),slice(150,650));r.append(np.hstack([F[i+1][c],mid(F[i],F[i+2],f)[c],mid(F[i],F[i+1],fs[i])[c]]))
cv2.imwrite('v.png',np.vstack(r))
