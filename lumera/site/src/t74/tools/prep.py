# the five pieces from their full-size photographs: prep.py <name>  ->  gl/hi/<name>.npz-like png (4096 core, straight alpha)
import numpy as np,cv2,sys,torch
from scipy.ndimage import distance_transform_edt as D
P='/home/user/isracard/lumera/site/media/packshots/';n=sys.argv[1];torch.set_num_threads(4)
def sr(g,mix=.75):
    from spandrel import ModelLoader
    M=ModelLoader('cpu').load_from_file('up/x2.pth').model.eval().to(torch.bfloat16);h,w=g.shape[:2];o=np.zeros((h*2,w*2,3),np.float32);T=512;p=24
    for y in range(0,h,T):
        for x in range(0,w,T):
            y0,x0,y1,x1=max(y-p,0),max(x-p,0),min(y+T+p,h),min(x+T+p,w);t=torch.from_numpy(g[y0:y1,x0:x1,::-1].copy()/255.).permute(2,0,1)[None]
            ph,pw=(-t.shape[2])%4,(-t.shape[3])%4;t=torch.nn.functional.pad(t,(0,pw,0,ph),mode='replicate').to(torch.bfloat16)
            with torch.inference_mode():r=M(t).float()[0].permute(1,2,0).numpy()[...,::-1]*255
            ey,ex=min(y+T,h),min(x+T,w);o[y*2:ey*2,x*2:ex*2]=r[(y-y0)*2:(y-y0)*2+(ey-y)*2,(x-x0)*2:(x-x0)*2+(ex-x)*2]
    return np.clip(o*mix+cv2.resize(g,(w*2,h*2),interpolation=cv2.INTER_LANCZOS4).astype(np.float32)*(1-mix),0,255)
def guided(I,p,r,e):
    b=lambda x:cv2.blur(x,(2*r+1,2*r+1));mi,mp=b(I),b(p);a=(b(I*p)-mi*mp)/(b(I*I)-mi*mi+e);c=mp-a*mi;return b(a)*I+b(c)
def ref(k,box=None):
    z=np.load(f'wt/ai/cut{k}.npz');im=z['im'].astype(np.float32).clip(0,255);a=np.squeeze(z['a']).astype(np.float32);a=a/255 if a.max()>2 else a
    if box:x,y,w=box;im,a=im[y:y+w,x:x+w],a[y:y+w,x:x+w]
    return im,a
def match(im,r,a):   # the gold the site already shows: learned from the approved cut-out of the same photograph
    s=cv2.resize(im,(r.shape[1],r.shape[0]),interpolation=cv2.INTER_AREA);m=a>.98;X=s[m]/255.;Y=r[m]/255.;f=lambda v:np.stack([np.ones(len(v)),*v.T,*(v**2).T,v[:,0]*v[:,1],v[:,1]*v[:,2],v[:,0]*v[:,2],*(v**3).T],1)
    ix=np.random.default_rng(0).choice(len(X),min(200000,len(X)),replace=False);W=np.linalg.lstsq(f(X[ix]),Y[ix],rcond=None)[0];print('fit err',np.abs(f(X[ix])@W-Y[ix]).mean()*255)
    v=im.reshape(-1,3)/255.;o=np.empty_like(v)
    for i in range(0,len(v),1<<20):o[i:i+(1<<20)]=f(v[i:i+(1<<20)])@W
    return (o.reshape(im.shape)*255).clip(0,255).astype(np.float32)
if n in('eclipse','tria'):
    im=cv2.imread(P+dict(eclipse='eclipse/original/eclipse-rg-necklace-macro.jpg',tria='tria/original/tria-necklace-rg-macro.jpg')[n]).astype(np.float32);m=cv2.imread(f'gl/hi/{n}-m.png',0).astype(np.float32)/255;m=cv2.resize(m,(4096,4096),interpolation=cv2.INTER_CUBIC).clip(0,1)
    hsv=im.max(2)-im.min(2);G=(hsv*1.2+(255-im.mean(2))*.8)/255;a=np.where((m>.02)&(m<.985)|(cv2.dilate(np.uint8((m>.02)&(m<.985)),np.ones((9,9)))>0),guided(G,m,7,2e-4),m);a=np.clip((a-.14)/.74,0,1)
    if n=='eclipse':r,ra=ref('e');im=match(im,r,ra)
    else:
        r,ra=ref('e');s=cv2.resize(cv2.imread(P+'eclipse/original/eclipse-rg-necklace-macro.jpg'),(2048,2048),interpolation=3).astype(np.float32);k=ra>.98;g=np.float32([np.median(r[k][:,c][(s[k].max(1)-s[k].min(1))>70]/np.maximum(s[k][:,c][(s[k].max(1)-s[k].min(1))>70],1)) for c in range(3)]);w=np.clip((hsv-24)/50,0,1)[...,None];im=im*(1-w)+(im*g).clip(0,255)*w;print('gain',g)
elif n=='sillage':
    g=cv2.imread(P+'sillage/original/sillage-necklace-rg-front.jpg')[1200:3248,1024:3072];r,ra=ref('s',(512,600,1024));im=match(sr(g),r,ra);a=cv2.resize(ra,(4096,4096),interpolation=cv2.INTER_CUBIC)
    G=(255-sr(g,0.).mean(2))/255;a=guided(G.astype(np.float32),np.clip((cv2.GaussianBlur(a,(0,0),2.2)-.5)*1.5+.5,0,1).astype(np.float32),6,3e-4);a=np.clip((a-.2)/.62,0,1)
else:
    r,ra=ref(dict(duet='d',icon='i')[n]);g=r.astype(np.uint8);im=sr(g);a=cv2.resize(ra,(4096,4096),interpolation=cv2.INTER_CUBIC);a=np.clip((cv2.GaussianBlur(a,(0,0),1.3)-.5)*1.7+.5,0,1)
    if n=='duet':
        m=cv2.imread('gl/hi/duet-m.png',0).astype(np.float32)/255;m=cv2.resize(m,(4096,4096),interpolation=cv2.INTER_CUBIC).clip(0,1);G=(255-sr(g,0.).mean(2))/255;a=guided(G.astype(np.float32),m,6,4e-4);a=np.clip((a-.30)/.52,0,1)
        v=im/255.;im=255*np.clip(v-.16*np.sin(2*np.pi*np.clip((v-.18)/.82,0,1))*(v>.18)*.55-.02,0,1)
    else:
        q=a[2432-90:2432+90,2290-90:2290+110];q[:]=np.maximum(q,cv2.morphologyEx(q,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(61,61))))
a=a.astype(np.float32);ix=D(a<.985,return_indices=True)[1];im=np.where(a[...,None]>=.985,im,im[ix[0],ix[1]])
cv2.imwrite(f'gl/hi/{n}.png',np.dstack([im,a*255]).clip(0,255).astype(np.uint8),[16,1]);print(n,'ok')
