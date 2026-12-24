import cv2,numpy as np,sys
cv2.setNumThreads(1)
def matte(I):
    f=I.astype(np.float32);g=cv2.GaussianBlur(f.max(2),(0,0),2.4);H,W=g.shape;yy,xx=np.mgrid[0:H,0:W]
    m=(g>7.).astype(np.uint8);m[int(H*.735):]=0
    # the ring stands before him: it does not count until something is behind it
    ring=((np.abs(xx-956)<345)&(yy>700))|(((xx-956)/125.)**2+((yy-705)/195.)**2<1)
    q0=m.copy();q0[ring]=0;q0=cv2.morphologyEx(q0,cv2.MORPH_OPEN,np.ones((9,9)));q0=cv2.morphologyEx(q0,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(37,37)))
    n,l,s,c=cv2.connectedComponentsWithStats(q0)
    if n<2:return np.zeros((H,W),np.float32)
    k=[i for i in range(1,n) if s[i,4]>9000 and s[i,1]<H*.62]
    if not k:return np.zeros((H,W),np.float32)
    m=np.isin(l,k).astype(np.uint8);r=ring.astype(np.uint8)
    # he goes on behind the ring
    hull=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(161,121)),borderType=cv2.BORDER_CONSTANT,borderValue=0);m=np.where((r>0)&(hull>0),1,m).astype(np.uint8)
    cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);m[:]=0;cv2.drawContours(m,cs,-1,1,-1)
    b=np.clip((f/255*6.5)**.62*255,0,255).astype(np.uint8);bs=cv2.resize(b,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA);ms=cv2.resize(m,(bs.shape[1],bs.shape[0]),interpolation=0);e=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(17,17))
    q=np.full(ms.shape,cv2.GC_BGD,np.uint8);q[cv2.dilate(ms,e)>0]=cv2.GC_PR_BGD;q[ms>0]=cv2.GC_PR_FGD;q[cv2.erode(ms,e)>0]=cv2.GC_FGD
    try:cv2.grabCut(bs,q,None,np.zeros((1,65)),np.zeros((1,65)),2,cv2.GC_INIT_WITH_MASK);z=((q==1)|(q==3)).astype(np.uint8)
    except cv2.error:z=ms
    z=cv2.morphologyEx(z,cv2.MORPH_CLOSE,e);z=cv2.morphologyEx(z,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)))
    return cv2.GaussianBlur(z.astype(np.float32),(0,0),1.6)
if __name__=='__main__':
    k,n=int(sys.argv[1]),int(sys.argv[2])
    for i in range(1+k,142,n):cv2.imwrite(f'wm/{i:03d}.png',matte(cv2.imread(f'wf/{i:03d}.png'))*255)
