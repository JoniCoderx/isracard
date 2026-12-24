# the finished photographs -> what the stage needs: the picture (jewel in it), a mask of the jewel, the depth
import cv2,numpy as np,json,sys
sys.path.insert(0,'wild');import v3,v5
G=v3.G;W,H=1080,1500;C=v5.C;old=json.load(open('wild/o/info.json'))
SP=dict(icon=[(461,275),(419,362),(379,524)],duet=[(396,529),(543,545),(475,396)],tria=[(478,700),(567,647),(384,730)],sillage=[(484,466),(416,548),(362,589)],eclipse=[(494,599),(335,547),(375,451)])
O='/home/user/isracard/lumera/site/public/p74/h/';info={};R=[]
for n in('icon','duet','tria','sillage','eclipse'):
    o,a=getattr(v5,n)();c=v3.S[n];x,y,s=C[n]
    hi=np.clip(o-200,0,55)*a[...,None];o=o+G(hi,2.5)*.35+G(hi,12)*.6;o=(o+np.random.default_rng(1).normal(0,1.4,(H,W,1))).clip(0,255).astype(np.uint8)
    ys,xs=np.where(a>.2);x0,x1,y0,y1=xs.min()-8,xs.max()+9,ys.min()-8,ys.max()+9
    k=1080/896*c.get('z',1.);src=cv2.imread(f"wild/{c['p']}.jpg");M=np.float32([[k,0,540-k*c['ox']] if 'ox' in c else [k,0,0],[0,k,c.get('oy',0)]])
    d=cv2.imread(f"dep/{c['p']}.png",0);d=cv2.resize(d,src.shape[1::-1]).astype(np.float32);d=cv2.warpAffine(d,M,(W,H),borderMode=cv2.BORDER_REPLICATE)
    d=G(cv2.dilate(d,np.ones((9,9),np.uint8)),5)
    if n in('icon','duet'):d=np.minimum(d,150)
    d=(d-d.min())/np.ptp(d)*255
    m=np.zeros((H,W),np.float32);cv2.ellipse(m,(int((x0+x1)/2),int((y0+y1)/2)),(int((x1-x0)*.62)+14,int((y1-y0)*.62)+14),0,0,360,1,-1);m=G(m,24);mid=float(np.median(d[(a>.5)]));d=d*(1-m)+mid*m
    cv2.imwrite(f'{O}{n}-depth.webp',cv2.resize(d,(270,375),interpolation=cv2.INTER_AREA).astype(np.uint8),[1*64,90])
    cv2.imwrite(f'{O}{n}-jewel.webp',cv2.cvtColor((a[y0:y1,x0:x1]*255).clip(0,255).astype(np.uint8),cv2.COLOR_GRAY2BGR),[64,86])
    cv2.imwrite(f'{O}{n}-plate.webp',o,[64,88]);cv2.imwrite(f'wild/f-{n}.png',o)
    for w in(720,1080):cv2.imwrite(f'{O}{n}-{w}.webp',o if w==1080 else cv2.resize(o,(720,1000),interpolation=cv2.INTER_AREA),[64,84])
    info[n]=dict(box=[round(float(v),4) for v in(x0/W,y0/H,(x1-x0)/W,(y1-y0)/H)],eyes=old[n]['eyes'],sp=[[round((x+p*s/900)/W,4),round((y+q*s/900)/H,4)] for p,q in SP[n]]);R.append(cv2.resize(o,(500,694),interpolation=cv2.INTER_AREA))
json.dump(info,open('/home/user/isracard/lumera/site/src/t74/wild74.json','w'));print(info);cv2.imwrite('wild/cmp.jpg',np.hstack(R))
