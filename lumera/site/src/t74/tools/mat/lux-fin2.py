import cv2,numpy as np
O=cv2.imread('o2.png').astype(np.float32);H,W=O.shape[:2];yy,xx=np.mgrid[0:H,0:W].astype(np.float32);c=(888,572)
b_=np.clip((O.max(2)-17)/26,0,1)[...,None];O*=b_*b_*(3-2*b_)
e=lambda v:v*v*(3-2*v)
O*=(e(np.clip(xx/110,0,1))*e(np.clip((W-1-xx)/300,0,1))*e(np.clip((yy+30)/110,0,1))*e(np.clip((H-1-yy)/520,0,1)))[...,None]
out='/home/user/isracard/lumera/site/public/p74/w/'
def wr(n,w,q):cv2.imwrite(out+n,cv2.resize(O,(w,w*H//W),interpolation=cv2.INTER_AREA).clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,q])
wr('lux-1792.webp',1792,86);wr('lux-1080.webp',1080,84)
# the corona alone
d=np.hypot(xx-882,yy-752);l=O.max(2);g=np.exp(-((d-735)/62)**2)*np.clip((d-672)/20,0,1)*np.clip((l-45)/90,0,1)*np.clip((O[...,2]-O[...,0]*1.12)/40,0,1);g[(yy>830)&(xx<700)]=0;g[yy>1230]=0
g=cv2.GaussianBlur(g,(0,0),14);A=(g/g.max()*235).clip(0,255);im=np.dstack([np.full_like(A,120),np.full_like(A,190),np.full_like(A,255),A]);cv2.imwrite(out+'lux-glow.webp',cv2.resize(im,(560,700),interpolation=cv2.INTER_AREA).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,80])
