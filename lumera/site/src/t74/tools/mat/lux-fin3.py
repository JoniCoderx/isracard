import cv2,numpy as np
O=cv2.imread('o3.png').astype(np.float32);H,W=O.shape[:2];yy,xx=np.mgrid[0:H,0:W].astype(np.float32);e=lambda v:v*v*(3-2*v)
# the far arm goes into the light of the studio
m=1-e(np.clip(1-xx/230,0,1))*e(np.clip((yy-985)/110,0,1));O=255-(255-O)*m[...,None]
out='/home/user/isracard/lumera/site/public/p74/w/'
for w,q in((1792,86),(1080,84)):cv2.imwrite(out+f'lux-{w}.webp',cv2.resize(O,(w,w*H//W),interpolation=cv2.INTER_AREA).clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,q])
