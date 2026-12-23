"""The founder scene of the About page: the owner's own photograph, parted into the view and the figure (a silhouette), so
the two can move apart. usage: python about_founder.py <photo.png> <mask.png>  ->  public/p73/about/{city,figure}-{d,m}.webp"""
import sys,cv2,numpy as np
i=cv2.imread(sys.argv[1]).mean(2).astype('f4')/255;h,w=i.shape;a=(cv2.imread(sys.argv[2],0)>127).astype('u1')
P=lambda m,q:cv2.fillPoly(m,[np.array(q,'i4')],1)
hd=np.zeros_like(a);P(hd,[(720,800),(728,745),(724,728),(738,700),(736,672),(760,656),(800,650),(835,656),(853,678),(857,705),(853,738),(847,768),(900,800)]);t=a[:778].copy();a[:778]=t&hd[:778]
P(a,[(752,800),(786,772),(778,838),(752,828)]);z=np.zeros_like(a);z[1170:1340,600:704]=1;a[(z>0)&(i>.42)]=0;a=cv2.morphologyEx(a,cv2.MORPH_OPEN,np.ones((3,3)))
g=(i*255).astype('u1');m=cv2.dilate(a,np.ones((15,15)));f=cv2.inpaint(cv2.resize(g,None,fx=.5,fy=.5,interpolation=3),cv2.resize(m,(w//2,h//2),interpolation=0),5,cv2.INPAINT_TELEA);f=cv2.GaussianBlur(cv2.resize(f,(w,h),interpolation=cv2.INTER_CUBIC).astype('f4')/255,(0,0),3)
fr=i[570:632,796:880].mean(0);f[600:1000,796:880]=fr   # the window's upright runs on behind the figure
M=cv2.GaussianBlur(m.astype('f4'),(0,0),3);b=i*(1-M)+f*M
bg=np.clip((b-.10)/.78,0,1)**1.2*.95;em=np.zeros((h,w),'f4');em[1130:1290,100:320]=1;em=cv2.GaussianBlur(em,(0,0),24);bg=bg*(1-em)+cv2.GaussianBlur(bg,(0,0),9)*em
A=cv2.GaussianBlur(a.astype('f4'),(0,0),1.0);L=np.clip(cv2.GaussianBlur(i,(0,0),1.2),0,1)**1.3*.085+.012;rs=lambda x,W,H:cv2.resize(x,(W,H),interpolation=cv2.INTER_LANCZOS4)
for (x0,y0,x1,y1),W,n in(((0,500,1086,1179),2600,'d'),((470,470,970,1359),1080,'m')):
    H=round(W*(y1-y0)/(x1-x0));c=rs(bg[y0:y1,x0:x1],W,H).clip(0,1);c=c+(c-cv2.GaussianBlur(c,(0,0),1.6))*.5+np.random.default_rng(4).normal(0,.014,c.shape)
    cv2.imwrite(f'public/p73/about/city-{n}.webp',(np.stack([c*.965,c*.988,c],2).clip(0,1)*255).astype('u1'),[64,84])
    p=rs(L[y0:y1,x0:x1],W,H).clip(0,1);q=np.clip((rs(A[y0:y1,x0:x1],W,H).clip(0,1)-.25)/.6,0,1);cv2.imwrite(f'public/p73/about/figure-{n}.webp',(np.stack([p*.965,p*.988,p,q],2)*255).astype('u1'),[64,86])
