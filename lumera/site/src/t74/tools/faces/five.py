# the opening: the owner's photograph of the panther and the five rings, wide and tall. usage: python five.py <wide x3> <tall x3>
# writes p74/f/five-{d,m}*.webp and three sets of facets for each, and prints where they lie (in %)
import cv2,numpy as np,sys
from PIL import Image
from scipy.spatial import cKDTree
P='/home/user/isracard/lumera/site/public/p74/f/'
def sv(I,n,sz,q=86):
    J=Image.fromarray(cv2.cvtColor(I.clip(0,255).astype(np.uint8),cv2.COLOR_BGR2RGB))
    for w,f in sz:J.resize((w,round(J.height*w/J.width)),Image.LANCZOS).save(P+f'five-{n}{f}.webp',quality=q,method=6)
A=cv2.resize(cv2.imread(sys.argv[1]),(3840,1646),interpolation=cv2.INTER_AREA).astype(np.float32)
T=cv2.resize(cv2.imread(sys.argv[2]),(2160,3840),interpolation=cv2.INTER_AREA).astype(np.float32)
# the tall one gets a little more of its own dark above it
up=480;r=cv2.GaussianBlur(T[4:60].mean(0)[None],(0,0),120)[0];g=T[20:20+up]-cv2.GaussianBlur(T[20:20+up],(0,0),12);k=np.linspace(.55,1,up)[:,None,None]
B=np.vstack([r[None]*k+g[::-1],T]);print('tall',B.shape)
# (x,y,rx,ry,cell) of the stones, in the px of the pictures as they came
o=lambda x,y:(1230+x*.5818,480+y*.5818);w=[(*o(210,258),15,11,4),(*o(242,292),12,20,2.6),(*o(146,513),15,11,4),(*o(178,531),8,8,3),(*o(126,497),7,8,3),(*o(738,220),12,17,4),(*o(773,190),13,14,4),(*o(742,498),36,38,3),(*o(996,424),14,21,4.4)]
q=lambda x,y:((190+x*.6909)*1.36,(980+y*.6909)*1.36);u=.6909*1.36
t=[(*q(225,266),15*1.62,11*1.62,6.4),(*q(258,302),12*1.62,20*1.62,4.2),(*q(161,533),24,17,6.4),(*q(193,549),13,13,5),(*q(140,513),11,12,5),(*q(769,232),19,27,6.4),(*q(806,197),20,22,6.4),(*q(774,518),57,62,4.8),(*q(1034,439),23,34,7)]
for n,I,st,s,dy in(('d',A,w,3840/3061,0),('m',B,t,2160/1530,up)):
    st=[(x*s,y*s+dy,a*s,b*s,c*s) for x,y,a,b,c in st];H,W=I.shape[:2];pad=12
    x0=int(min(z[0]-z[2] for z in st))-pad;x1=int(max(z[0]+z[2] for z in st))+pad;y0=int(min(z[1]-z[3] for z in st))-pad;y1=int(max(z[1]+z[3] for z in st))+pad
    c=I[y0:y1,x0:x1]/255.;h,ww=c.shape[:2];lum=c.max(2);sat=(c.max(2)-c.min(2))/(c.max(2)+1e-3);yy,xx=np.mgrid[y0:y1,x0:x1].astype(np.float32);al=np.zeros((3,h,ww),np.float32);ti=np.ones((3,h,ww,3),np.float32);R=np.random.default_rng(4)
    for x,y,a,b,ce in st:
        m=np.clip((1-((xx-x)/a)**2-((yy-y)/b)**2)*6,0,1)*np.clip((.26-sat)/.08,0,1)*np.clip((lum-.35)/.2,0,1);ix=(np.abs(xx-x)<a+3)&(np.abs(yy-y)<b+3)
        N=max(24,int(3.2*a*b/ce/ce));p=np.c_[R.uniform(x-a,x+a,N),R.uniform(y-b,y+b,N)];L=lum[np.clip(p[:,1]-y0,0,h-1).astype(int),np.clip(p[:,0]-x0,0,ww-1).astype(int)];_,i=cKDTree(np.c_[p,L*ce*3]).query(np.c_[xx[ix],yy[ix],lum[ix]*ce*3])
        G=R.integers(0,6,N);pw=R.uniform(.55,1,N);tn=np.ones((N,3),np.float32);f=R.random(N)<.2;tn[f]=np.float32([[1,.92,.76],[.74,.89,1],[1,.87,.95]])[R.integers(0,3,f.sum())]
        for l in range(3):
            v=(G[i]==l)*pw[i]*m[ix];o_=al[l][ix];k_=v>o_;o_[k_]=v[k_];al[l][ix]=o_;q_=ti[l][ix];q_[k_]=tn[i][k_];ti[l][ix]=q_
    for l in range(3):
        v=cv2.GaussianBlur(al[l],(0,0),.8);v=np.clip(v+cv2.GaussianBlur(v,(0,0),5)*.6,0,1);Image.fromarray((np.dstack([cv2.GaussianBlur(ti[l],(0,0),1.2),v])*255).astype(np.uint8)).save(P+f'five-{n}-f{l+1}.webp',quality=84,alpha_quality=88,method=6)
    print(n,'box',[round(z,3) for z in(x0/W*100,y0/H*100,(x1-x0)/W*100,(y1-y0)/H*100)],'glints',[(round(st[j][0]/W*100,2),round(st[j][1]/H*100,2)) for j in(0,2,6,5,7,8)])
sv(A,'d',((3840,'-3840'),(2560,''),(1600,'-1600')));sv(B,'m',((1440,'-1440'),(1080,''),(720,'-720')))
