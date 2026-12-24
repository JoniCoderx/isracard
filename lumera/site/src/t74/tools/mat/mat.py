import cv2,numpy as np,sys
def matte(i,I,prev=None):
    f=I.astype(np.float32);g=cv2.GaussianBlur(f.max(2),(0,0),2.2)
    H,W=g.shape;yy,xx=np.mgrid[0:H,0:W]
    # the ground: from the paws down it stays as it was filmed
    m=(g>7.5).astype(np.uint8);m[int(H*.735):]=0
    m[(xx<W*.10)|(xx>W*.82)]=0
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5)))
    n,l,s,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(41,41))))
    m=(l==1+np.argmax(s[1:,4])).astype(np.uint8)
    # holes
    c,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);m[:]=0;cv2.drawContours(m,c,-1,1,-1)
    # let the picture itself decide the edge
    b=np.clip((f/255*6.5)**.62*255,0,255).astype(np.uint8);sc=.5;bs=cv2.resize(b,None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA);ms=cv2.resize(m,(bs.shape[1],bs.shape[0]),interpolation=0)
    k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(17,17));q=np.full(ms.shape,cv2.GC_BGD,np.uint8);q[cv2.dilate(ms,k)>0]=cv2.GC_PR_BGD;q[ms>0]=cv2.GC_PR_FGD;q[cv2.erode(ms,k)>0]=cv2.GC_FGD
    cv2.grabCut(bs,q,None,np.zeros((1,65)),np.zeros((1,65)),3,cv2.GC_INIT_WITH_MASK);r=((q==1)|(q==3)).astype(np.uint8)
    n,l,s,_=cv2.connectedComponentsWithStats(r);r=(l==1+np.argmax(s[1:,4])).astype(np.uint8);r=cv2.morphologyEx(r,cv2.MORPH_CLOSE,k);r=cv2.morphologyEx(r,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)))
    # black air that the edge has swallowed is given back
    gl=cv2.resize(cv2.blur(g,(23,23)),(r.shape[1],r.shape[0]));inn=cv2.erode(r,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(61,61)));r[(gl<2.3)&(inn==0)]=0;r=cv2.morphologyEx(r,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)))
    a=cv2.resize(cv2.GaussianBlur(r.astype(np.float32),(0,0),1.6),(W,H),interpolation=cv2.INTER_CUBIC).clip(0,1)
    return a
def comp(I,a):
    H,W=a.shape;yy,xx=np.mgrid[0:H,0:W];x=(xx/W-.5)*W/H;y=yy/H-.42
    g=np.exp(-(x*x*1.3+y*y*2.2)*1.6);bg=np.stack([18*g+3,6*g+1,96*g+10],2);fl=np.clip((yy/H-.60)/.16,0,1);bg*=(1-fl)[...,None]*.95+.05
    f=I.astype(np.float32);rim=cv2.GaussianBlur(1-a,(0,0),9)*a
    return np.maximum(0,bg*(1-a[...,None])+f*1.25+rim[...,None]*np.array([20,6,120])*.8*(1-fl[...,None]))
if __name__=='__main__':
    o=[]
    for i in (1,107):
        I=cv2.imread(f'lf/{i:03d}.png');a=matte(i,I);o.append(np.hstack([cv2.resize(a*255,(960,540))[...,None].repeat(3,2),cv2.resize(comp(I,a),(960,540))]))
    cv2.imwrite('mt.jpg',np.vstack(o).clip(0,255).astype(np.uint8))
