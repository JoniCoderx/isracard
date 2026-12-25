# the panther: phone frames cut from the 1080 set, the last frame enlarged for the rest, and one real blink of the old loop as patches of the eyes, laid on the still.
# usage: pan.py patch|frames|rest <work folder> <folder with pan59/1920 and pan60>
import cv2,numpy as np,sys,os
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
m,W,D=sys.argv[1:4];O=os.path.join(os.path.dirname(__file__),'../../../../public/p74/pan/');os.makedirs(O+'m',exist_ok=True)
X0,X1=304,1616;E=(780,160,1150,310);K=list(range(147,165))   # what a phone shows of the film; the eyes; the frames of the blink
base=cv2.imread(D+'/pan59/1920/f141.webp');rgb=lambda i:Image.fromarray(i[...,::-1])
if m=='frames':
    def f(k):Image.open(D+f'/pan59/1920/f{k+1:03d}.webp').convert('RGB').crop((X0,0,X1,1080)).save(O+f'm/f{k:03d}.webp',quality=76,method=5)
    list(ThreadPoolExecutor(4).map(f,range(141)))
if m=='patch':
    c=cv2.VideoCapture(D+'/pan60/loop-1920.mp4');fr=[]
    while 1:
        ok,i=c.read()
        if not ok:break
        fr.append(i)
    g=lambda i:cv2.cvtColor(i[60:480,640:1300],cv2.COLOR_BGR2GRAY).astype(np.float32);x0,y0,x1,y1=E;S=np.zeros(((y1-y0)*6,(x1-x0)*3,3),np.uint8);A=np.eye(2,3,dtype=np.float32)
    msk=np.ones(g(base).shape,np.uint8)*255;msk[120:220,180:480]=0
    for n,k in enumerate(K):
        cc,A=cv2.findTransformECC(g(base),g(fr[k]),A,cv2.MOTION_AFFINE,(3,80,1e-6),msk,5);B=A.copy();o=np.float32([640,60]);B[:,2]=A[:,2]+o-A[:,:2]@o
        w=cv2.warpAffine(fr[k],B,(1920,1080),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP);r,q=divmod(n,3);S[r*(y1-y0):(r+1)*(y1-y0),q*(x1-x0):(q+1)*(x1-x0)]=w[y0:y1,x0:x1]
        if n in(0,17):print(k,'match',round(cc,4))
    cv2.imwrite(W+'/ein/0000.png',S)
if m=='rest':
    big=cv2.imread(W+'/out/0000.jpg').astype(np.float32);lo=cv2.resize(base,(5760,3240),interpolation=cv2.INTER_CUBIC).astype(np.float32);bl=lambda i:cv2.resize(cv2.GaussianBlur(cv2.resize(i,(960,540),interpolation=cv2.INTER_AREA),(0,0),5),(5760,3240),interpolation=cv2.INTER_LINEAR)
    big=np.clip(big+bl(lo)-bl(big),0,255);print('tone kept',np.abs(cv2.resize(big,(1920,1080),interpolation=cv2.INTER_AREA)-base).mean())
    d=cv2.resize(big,(2880,1620),interpolation=cv2.INTER_AREA);p=cv2.resize(big[:,X0*3:X1*3],(1640,1350),interpolation=cv2.INTER_AREA);rgb(d.round().astype(np.uint8)).save(O+'end-d.webp',quality=88,method=6);rgb(p.round().astype(np.uint8)).save(O+'end-m.webp',quality=86,method=6)
    e=cv2.imread(W+'/eout/0000.jpg').astype(np.float32);x0,y0,x1,y1=E;h,w=(y1-y0)*3,(x1-x0)*3;ref=big[y0*3:y1*3,x0*3:x1*3];yy,xx=np.mgrid[0:h,0:w].astype(np.float32);a=np.zeros((h,w),np.float32)
    for cx,cy in((875-x0,232-y0),(1052-x0,232-y0)):r=np.hypot((xx/3-cx)/62,(yy/3-cy)/46);a=np.maximum(a,np.clip((1-r)/.38,0,1))
    a=a*a*(3-2*a);first=e[:h,:w];soft=lambda i:cv2.GaussianBlur(i,(0,0),24);out=[]
    for n in range(18):
        r,q=divmod(n,3);i=e[r*h:(r+1)*h,q*w:(q+1)*w];i=np.clip(i+soft(ref)-soft(first),0,255);out.append(np.dstack([i,a*255]))
    for t,s in(('d',.5),('m',1.25/3)):
        ww,hh=round(w*s),round(h*s);st=np.vstack([np.hstack([cv2.resize(out[r*3+q],(ww,hh),interpolation=cv2.INTER_AREA) for q in range(3)]) for r in range(6)]).clip(0,255).astype(np.uint8);Image.fromarray(cv2.cvtColor(st,cv2.COLOR_BGRA2RGBA)).save(O+f'blink-{t}.webp',quality=84,alpha_quality=90,method=6);print(t,ww,hh)
    Z=[]
    for n in(0,4,6,8,10,17):q=big[y0*3:y1*3,x0*3:x1*3];al=out[n][...,3:]/255;Z.append(cv2.resize(q*(1-al)+out[n][...,:3]*al,None,fx=.8,fy=.8))
    cv2.imwrite(W+'/z.jpg',np.vstack([np.hstack(Z[:2]),np.hstack(Z[2:4]),np.hstack(Z[4:])]))
