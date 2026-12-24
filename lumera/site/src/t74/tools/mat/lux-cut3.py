import cv2,numpy as np
exec(open('cut.py').read().split("I=cv2.imread(P+'p73/g/aura")[0])
I=cv2.imread(P+'p73/g/vow-r-top-1254.webp')[350:830,240:980];I=cv2.resize(I,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC);a=matte(I,900,0)
# the oval is filled, the opening of the band is not
q=(a<.5).astype(np.uint8);n,L,s_,c_=cv2.connectedComponentsWithStats(q)
for i in range(2,n):a[L==i]=1
yy,xx=np.mgrid[0:a.shape[0],0:a.shape[1]].astype(np.float32)
el=((np.abs(xx-762)/238)**2.15+(np.abs(yy-519)/384)**2.15)
# the prongs and the edge of the stone are where it is not white
g=cv2.GaussianBlur(I.max(2),(0,0),1.5);dk=(g<236)&(el<1.13)
o=((el<.95)|dk).astype(np.uint8);o=cv2.morphologyEx(o,cv2.MORPH_CLOSE,np.ones((15,15)));o=cv2.morphologyEx(o,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(11,11)))
a[(yy<250)&(el>1.1)]=0
a=np.maximum(cv2.GaussianBlur(a,(0,0),1),cv2.GaussianBlur(o.astype(np.float32),(0,0),1.5))
cv2.imwrite('vr.jpg',(I*a[...,None]+60*(1-a[...,None])).astype(np.uint8));save('vow2.png',I,a)
