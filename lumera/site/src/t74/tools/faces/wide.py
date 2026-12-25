# the wide photograph of DUET: the owner's picture (she on the left, the wall free on the right) with her own sharper portrait laid in register; then neck.py; then a quieter, whiter light. And the shadows of the large necklace on that wall
# usage: wide.py base|grade|shadow <work folder> [product photograph x3]
import cv2,numpy as np,sys,json
from PIL import Image
m,W=sys.argv[1:3];O='/home/user/isracard/lumera/site/public/p74/f/';B=lambda a,q:cv2.GaussianBlur(a,(0,0),q);K=3840/1344
if m=='base':
    g=cv2.resize(cv2.imread(W+'/go/0000.jpg'),(3840,2160),interpolation=cv2.INTER_AREA).astype(np.float32);A=np.float64(json.load(open(W+'/a.json')))*K;Z=A.copy();Z[0]=[-A[0,0],-A[0,1],3840-A[0,2]];json.dump((Z/3).tolist(),open(W+'/w.json','w'))   # turned round: he lies on the left before it, so she stands on the right, and the sun comes from the left
    M=A.copy();M[:,:2]/=3;M[:,2]+=(1/3-1)*0;f=cv2.imread(W+'/fo/0000.jpg');w=cv2.warpAffine(f,M,(3840,2160),flags=cv2.INTER_AREA).astype(np.float32)
    a=np.zeros((1120,896),np.float32);a[0:1120,34:862]=1;a=cv2.warpAffine(a,A,(3840,2160),flags=cv2.INTER_LINEAR);a=B(a,26);a=np.clip((a-.5)*2,0,1);a=a*a*(3-2*a);a[:8]=0;a=a[...,None]
    lo=lambda i:B(i,60);w=w+(lo(g*a+w*(1-a))-lo(w))*.9;cv2.imwrite(W+'/base.png',np.clip(g*(1-a)+w*a,0,255).astype(np.uint8)[:,::-1])
if m=='grade':
    b=cv2.imread(W+'/neck.png').astype(np.float32)/255;mx,mn=b.max(2),b.min(2);sat=(mx-mn)/(mx+.01);cl=np.clip((.30-sat)/.10,0,1)*np.clip((mx-.12)/.2,0,1);cl=B(cl,3)[...,None];l=b.mean(2,keepdims=True)
    n=l+(b-l)*np.float32([.34,.4,.4]);n=np.clip(n,0,1)**.86*1.015;s=np.clip(b,0,1)**.95;o=np.clip(s*(1-cl)+n*cl,0,1);o=(o*255+np.random.default_rng(3).normal(0,.8,o.shape[:2])[...,None]).clip(0,255).astype(np.uint8);im=Image.fromarray(o[...,::-1]);im.save(W+'/final.png')
    for w,q in((1600,84),(2560,82),(3840,76)):im.resize((w,w*9//16),Image.LANCZOS).save(O+f'duet-r-{w}.webp',quality=q,method=6)
    print('wall',o[900,3000],o[300,3500],'shade',o[600,420])
if m=='shadow':
    g=cv2.imread(sys.argv[3]).astype(np.float32);mx=g.max(2);d=(252-g.min(2))/252;e=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n));sd=np.sqrt(np.maximum(B(mx*mx,2.2)-B(mx,2.2)**2,0));c=cv2.erode(cv2.morphologyEx(((sd>11)|(d>.36)).astype(np.uint8),cv2.MORPH_CLOSE,e(7)),e(7))
    s=np.zeros_like(c);n,l,st,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(c,cv2.MORPH_CLOSE,e(41))[1950:2700,1200:2560]);s[1950:2700,1200:2560]=(l==1+st[1:,4].argmax())
    Y,X=np.mgrid[0:3762,0:3762];pt=lambda q,v:((X-q[0])*v[0]+(Y-q[1])*v[1])>0;P=np.where(X<1881,pt((1275,2005),(.62,.785)),pt((2495,2085),(-.55,.835)));c=np.maximum(c,s)
    for n,k,(x0,y0,x1,y1) in(('l',(X<1881)&~P,(-45,-120,460,700)),('r',(X>=1881)&~P,(800,-120,1300,730)),('p',P,(330,560,930,1000))):
        q=np.pad((c*k).astype(np.float32),((360,0),(135,138)))   # the chain goes on above the picture, so its shadow has no end there
        if n!='p':
            sx=-177 if n=='l' else 165;t=q[360:720].copy();q[:360]=np.roll(t,sx,1)
        a=B(q,13)[y0*3+360:y1*3+360,x0*3+135:x1*3+135];h,w=a.shape;a=cv2.resize(a,(w//3,h//3),interpolation=cv2.INTER_AREA);z=np.zeros(a.shape+(4,),np.uint8);z[...,:3]=(46,38,32);z[...,3]=(a*255).clip(0,255);Image.fromarray(z).save(O+f'sh-{n}.webp',quality=70,alpha_quality=80,method=6)
