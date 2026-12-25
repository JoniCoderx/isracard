# the DUET necklace in three parts (left chain, right chain, the pendant with its shadow), clear of its ground, and three sets of facets of its two stones.
# usage: python swing.py <the photograph p73/g/dneck-w-front-1254 x3>; prints the boxes. All coordinates are in px of the 1254 picture
import cv2,numpy as np,sys,json
from PIL import Image
from scipy.spatial import cKDTree
P='/home/user/isracard/lumera/site/public/p74/f/';g=cv2.imread(sys.argv[1]).astype(np.float32);S=3762;Y,X=np.mgrid[0:S,0:S].astype(np.float32)
bg=np.float32([246,246,246]);med=np.median(g[1800:1900,1500:2200].reshape(-1,3),0);print('ground',med);g=np.minimum(g*(bg/med),255);g=np.where(np.abs(g-bg).max(2,keepdims=True)<2.2,bg,g)
mn,mx=g.min(2),g.max(2);dk0=((246-mn)/246);dk0=(dk0*np.clip((dk0-.004)/.02,0,1)).clip(0,1);J=cv2.GaussianBlur(cv2.erode(cv2.morphologyEx((dk0>.16).astype(np.uint8),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(31,31))),np.ones((3,3))).astype(np.float32),(0,0),1.2)
a=np.maximum(dk0,(mx-246)/9.*J).clip(0,1);F=np.where(a[...,None]>.004,(g-bg*(1-a[...,None]))/np.maximum(a[...,None],.004),0).clip(0,255)
el=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n));sd=np.sqrt(np.maximum(cv2.GaussianBlur(mx*mx,(0,0),2.2)-cv2.GaussianBlur(mx,(0,0),2.2)**2,0));so=cv2.erode(cv2.morphologyEx(((sd>10)|(dk0>.36)).astype(np.uint8),cv2.MORPH_CLOSE,el(7)),el(7))
sp=np.zeros_like(so);nn,ll,st,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(so,cv2.MORPH_CLOSE,el(41))[1950:2700,1200:2560]);sp[1950:2700,1200:2560]=(ll==1+st[1:,4].argmax())
so=cv2.GaussianBlur(np.maximum(so,cv2.erode(sp,el(5))).astype(np.float32),(0,0),1.1);F=F*(1-so[...,None])+g*so[...,None];a=np.maximum(a*(1-so),so)   # metal and stones are not glass: no shadow shows through them
L,R=np.float32([1275,2005]),np.float32([2495,2085]);dl,dr=np.float32([.62,.785]),np.float32([-.55,.835])
kl=np.clip(((X-L[0])*dl[0]+(Y-L[1])*dl[1])/14+.5,0,1);kr=np.clip(((X-R[0])*dr[0]+(Y-R[1])*dr[1])/14+.5,0,1)
left=(X<S/2);cl=(1-kl)*left;cr=(1-kr)*~left;w=lambda q,d:np.clip(((X-q[0])*d[0]+(Y-q[1])*d[1])/260+.35,0,1);sm=lambda v:v*v*(3-2*v);Js=cv2.GaussianBlur(J,(0,0),5);pe=np.where(left,kl*Js+(1-Js)*sm(w(L,dl)),kr*Js+(1-Js)*sm(w(R,dr)))
# the soft glow of the ground around the chains stays out
def cut(n,m,box,w):
    x0,y0,x1,y1=[int(v*3) for v in box];al=(a*m)[y0:y1,x0:x1];im=np.dstack([F[y0:y1,x0:x1][...,::-1],al*255]).clip(0,255).astype(np.uint8)
    i=Image.fromarray(im);h=round(i.height*w/i.width);i.resize((w,h),Image.LANCZOS).save(P+f'sw-{n}.webp',quality=90,alpha_quality=95,method=6);i.resize((w*6//11,round(i.height*(w*6//11)/i.width)),Image.LANCZOS).save(P+f'sw-{n}-s.webp',quality=88,alpha_quality=92,method=6);print(n,json.dumps([round(box[0]/12.54,3),round(box[1]/12.54,3),round((box[2]-box[0])/12.54,3),round((box[3]-box[1])/12.54,3)]))
near=lambda d:(cv2.GaussianBlur((cv2.dilate((a>.16).astype(np.uint8),np.ones((d,d)))).astype(np.float32),(0,0),16))
cut('l',cl*near(25),(20,0,460,700),1100);cut('r',cr*near(25),(800,0,1254,730),1135);cut('p',pe*np.clip((Y-1500)/300,0,1),(330,560,930,1000),1500)
o=np.float32([1050,1750]);pol=[[(290,480),(340,400),(440,345),(560,345),(700,400),(800,470),(770,560),(640,640),(500,690),(390,670),(310,600)],[(880,640),(860,600),(960,500),(1090,420),(1220,420),(1340,470),(1385,560),(1360,660),(1270,750),(1130,760),(990,720)]]
m=np.zeros((S,S),np.uint8)
for q in pol:cv2.fillPoly(m,[np.int32(np.float32(q)+o)],255)
m=cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),5);x0,y0,x1,y1=1310,2060,2460,2540;c=g[y0:y1,x0:x1]/255;lum=c.max(2);h,w=lum.shape;rg=np.random.default_rng(9);ce=30;N=int(1.7*h*w/ce/ce)
p=np.c_[rg.uniform(0,w,N),rg.uniform(0,h,N)];l0=lum[p[:,1].astype(int),p[:,0].astype(int)];yy,xx=np.mgrid[0:h,0:w].astype(np.float32);_,i=cKDTree(np.c_[p,l0*ce*4]).query(np.c_[xx.ravel(),yy.ravel(),lum.ravel()*ce*4]);i=i.reshape(h,w);G=rg.integers(0,6,N);pw=rg.uniform(.35,.95,N);tn=np.ones((N,3),np.float32);f=rg.random(N)<.24;tn[f]=np.float32([[1,.9,.7],[.68,.86,1],[1,.84,.94],[.8,.97,.9]])[rg.integers(0,4,f.sum())];dk=rg.random(N)<.42
for k in range(3):
    al=((G[i]==k)*pw[i]*m[y0:y1,x0:x1]).astype(np.float32);col=np.where((dk[i])[...,None],np.float32([.30,.32,.35]),tn[i]);al=al*np.where(dk[i],.62,1);al=cv2.GaussianBlur(al.astype(np.float32),(0,0),1.6);col=cv2.GaussianBlur(col.astype(np.float32),(0,0),1.2)
    Image.fromarray((np.dstack([col,al])*255).clip(0,255).astype(np.uint8)).resize((w*2//3,h*2//3),Image.LANCZOS).save(P+f'sw-f{k+1}.webp',quality=86,method=6)
print('f',[round(v/37.62,3) for v in(x0,y0,x1-x0,y1-y0)]);print('L',(L/3).tolist(),'R',(R/3).tolist())
