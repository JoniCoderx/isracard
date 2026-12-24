import cv2,numpy as np,os
O='/home/user/isracard/lumera/site/public/p74/h/';r=[]
for k in('icon','duet','tria','sillage','eclipse'):
  a=cv2.imread(f'wd/p-{k}.png').astype(np.float32)
  g=np.clip(a-215,0,40)/40*255;g=cv2.GaussianBlur(g,(0,0),9)*.10+cv2.GaussianBlur(g,(0,0),38)*(.20 if k in('eclipse','icon') else .07);a=255-(255-a)*(255-g.clip(0,255))/255
  a+=(a-cv2.GaussianBlur(a,(0,0),1.2))*.35
  h,w=a.shape[:2];y,x=np.mgrid[0:h,0:w];v=1-.16*np.clip(np.hypot((x-w/2)/w*1.25,(y-h*.42)/h)-.35,0,1)**1.4*2;a*=v[...,None]
  n=np.random.default_rng(2).normal(0,1.6,(h,w,1));a=np.clip(a+n,0,255).astype(np.uint8)
  for s in(720,1080):
    b=a if s==1080 else cv2.resize(a,(720,867),interpolation=cv2.INTER_AREA);cv2.imwrite(f'{O}{k}-{s}.webp',b,[cv2.IMWRITE_WEBP_QUALITY,82]);print(k,s,os.path.getsize(f'{O}{k}-{s}.webp')//1024,end=' ')
  r.append(cv2.resize(a,(540,650),interpolation=cv2.INTER_AREA))
cv2.imwrite('vt/v.jpg',np.hstack(r))
