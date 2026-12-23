import cv2,numpy as np,sys
sys.path.insert(0,'vt');import comp2 as C
N=1254
# the picture of the SILLAGE necklace without its necklace, turned round
b=cv2.imread('vt/real/lneck@.png');I=[cv2.imread(C.D+f'lneck-{v}-worn-1254.webp').astype(np.float32) for v in 'wyr'];a=C.mask(*I,'lneck')
A=cv2.warpAffine(a.astype(np.float32),np.float64(C.AL['lneck']),(N,N));q=(cv2.dilate(A,np.ones((13,13)))>.3).astype(np.uint8)
grey=((b.max(2).astype(int)-b.min(2)<34)*(cv2.dilate(A,np.ones((41,41)))>.3)*(cv2.blur(C.SK(b),(41,41))>.6)).astype(np.uint8);q|=cv2.dilate(grey,np.ones((7,7),np.uint8))
s=cv2.inpaint(b,q,5,cv2.INPAINT_TELEA).astype(np.float32);w=cv2.GaussianBlur(q.astype(np.float32),(0,0),1.5)[...,None]
hf=b.astype(np.float32);hf-=cv2.GaussianBlur(hf,(0,0),2);hf=np.roll(hf,(-90,30),(0,1)).clip(-9,9);s=s*(1-w)+(cv2.GaussianBlur(s,(0,0),3)+hf)*w
s=np.clip(s,0,255).astype(np.uint8)[:,::-1];cv2.imwrite('vt/real/tneck-worn@.png',s,[16,1])
x,y,c=360,450,480;g=cv2.resize(s[y:y+c,x:x+c],(N,N),interpolation=cv2.INTER_CUBIC).astype(np.float32);g+=(g-cv2.GaussianBlur(g,(0,0),3))*.35;g+=cv2.GaussianBlur(np.random.default_rng(1).normal(0,1,(N,N)).astype(np.float32),(0,0),.8)[...,None]*9
cv2.imwrite('vt/real/tneck-close@.png',np.clip(g,0,255).astype(np.uint8),[16,1])
t=cv2.imread('vt/real/tria@.png').astype(np.float32);m=np.zeros((N,N),np.float32)
for P in([(262,312),(275,328),(335,290),(480,170),(585,75),(600,35),(565,28),(420,160)],[(405,652),(418,722),(600,612),(765,482),(700,436),(640,478),(510,572)]):cv2.fillPoly(m,[np.int32(np.float32(P)/3+[560,600])],1)
m=cv2.GaussianBlur(m,(0,0),1.6)[...,None];cv2.imwrite('vt/real/tria2@.png',np.clip(t*(1-m)+(t*np.float32([.42,.42,.5]))*m,0,255).astype(np.uint8),[16,1])
