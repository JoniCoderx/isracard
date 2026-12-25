import cv2,numpy as np,sys
O='/home/user/isracard/lumera/site/public/p74/h/';rng=np.random.default_rng(3)
for n,src,box in (('hand','hand-clean.png',(938,944,1000)),('wrist','wrist-clean.png',(775,1115,1250))):
    if len(sys.argv)>1 and n not in sys.argv: continue
    i=cv2.imread(src);x,y,s=box
    for w in (900,1500,2200): cv2.imwrite(O+f'{n}-{w}.webp',cv2.resize(i,(w,w),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,84])
    c=cv2.resize(i[y:y+s,x:x+s],(1600,1600),interpolation=cv2.INTER_LANCZOS4).astype(np.float32)
    c+=.55*(c-cv2.GaussianBlur(c,(0,0),2.2));g=rng.normal(0,1,(1600,1600)).astype(np.float32);g=cv2.GaussianBlur(g,(0,0),.7)*1.6+cv2.GaussianBlur(g,(0,0),1.8)*2.2;l=c.mean(-1);c+=(g*3.0*(.35+.65*np.clip(1-np.abs(l-140)/140,0,1)))[...,None]
    m=np.ones((1600,1600),np.float32);r=np.linspace(0,1,90);r=r*r*(3-2*r);m[:90]*=r[:,None];m[-90:]*=r[::-1,None];m[:,:90]*=r;m[:,-90:]*=r[::-1]
    cv2.imwrite(O+f'{n}-near.webp',np.dstack([c.clip(0,255),m*255]).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,80]);np.save(f'near-{n}.npy',c)
