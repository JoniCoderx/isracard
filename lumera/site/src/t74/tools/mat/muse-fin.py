import cv2,numpy as np
O=cv2.imread('o.png').astype(np.float32);H,W=O.shape[:2];yy,xx=np.mgrid[0:H,0:W].astype(np.float32);c=(888,572)
for (x,y,r,a) in((1430,544,34,9),(440,888,34,8)):
    M=cv2.getRotationMatrix2D(c,a,1);R=cv2.warpAffine(O,M,(W,H));m=np.clip(1.6-np.hypot(xx-x,yy-y)/r,0,1)[...,None];O=O*(1-m)+R*m
f=np.clip(xx/160,0,1)*np.clip((W-1-xx)/160,0,1)*np.clip((H-1-yy)/330,0,1);f=(f*f*(3-2*f))[...,None];O*=f
out='/home/user/isracard/lumera/site/public/p74/w/'
def wr(n,w,q):cv2.imwrite(out+n,cv2.resize(O,(w,w*H//W),interpolation=cv2.INTER_AREA).clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,q])
wr('muse-1792.webp',1792,86);wr('muse-1080.webp',1080,84)
# the corona alone: what is golden and near the ring
d=np.hypot((xx-c[0])/1.,(yy-c[1])/1.);l=O.max(2);g=np.exp(-((d-565)/70)**2)*np.clip((l-40)/90,0,1)*np.clip((O[...,2]-O[...,0]*1.12)/40,0,1)
skin=((xx>560)&(xx<1290)&(yy>880))|((xx>600)&(xx<1250)&(yy>560));g[skin&(d<620)]*=np.clip((d[skin&(d<620)]-556)/20,0,1)
g[(yy>800)&(xx>620)&(xx<1240)]=0;g[(yy>1010)&(xx>500)&(xx<830)]=0
g=cv2.GaussianBlur(g,(0,0),14);A=(g/g.max()*235).clip(0,255);im=np.dstack([np.full_like(A,120),np.full_like(A,190),np.full_like(A,255),A]);cv2.imwrite(out+'muse-glow.webp',cv2.resize(im,(560,700),interpolation=cv2.INTER_AREA).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,80])
