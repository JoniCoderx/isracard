# THE LINE OF DESIRE as white letters standing on the wall: the letters, and apart from them the shadow the flash throws, so that the light can move.
# usage: python relief.py <jost variable .ttf>; writes p74/f/line-{d,m}{,-sh}.webp
import sys,numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
P='/home/user/isracard/lumera/site/public/p74/f/';SS=2
def make(n,lines,W,wght,out):
    PAD=round(W*.05);w=W*SS;fs=[]
    def lay(t,size):
        f=ImageFont.truetype(sys.argv[1],size);f.set_variation_by_axes([wght]);x=0;p=[]
        for ch in t:
            p.append((ch,x));x+=(f.getlength(ch)+size*(.075 if ch!=' ' else -.02))
        l=f.getbbox(t[0])[0];b=f.getbbox(t[-1]);return f,p,l,p[-1][1]+b[2]-l
    # the longest line fills the width; size is one for all unless given
    size=1000;m=max(lay(t,size)[3] for t,_ in lines);size=int(size*w/m)
    cap=-ImageFont.truetype(sys.argv[1],size).getbbox('H',anchor='ls')[1];H=int(cap*(len(lines)+(len(lines)-1)*.52));pad=PAD*SS
    A=Image.new('L',(w+2*pad,H+2*pad),0);d=ImageDraw.Draw(A);y=pad+cap
    for t,ind in lines:
        f,p,l,_=lay(t,size)
        for ch,x in p:d.text((pad+x-l,y),ch,font=f,fill=255,anchor='ls')
        y+=int(cap*1.52)
    a=np.asarray(A).astype(np.float32)/255;u=w/1300       # u: one pixel of the opening at 2560
    D=cv2.distanceTransform((a>.5).astype(np.uint8),cv2.DIST_L2,5);bev=2.6*u;h=np.sqrt(np.clip(1-(1-np.clip(D/bev,0,1))**2,0,1))*bev
    h=cv2.GaussianBlur(h,(0,0),.7*u);gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)/8;gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)/8
    N=np.dstack([-gx,-gy,np.ones_like(h)]);N/=np.linalg.norm(N,axis=2,keepdims=True);L=np.float32([.52,-.42,.74]);L/=np.linalg.norm(L)
    s=(N@L)/L[2];R=np.random.default_rng(3);g=cv2.GaussianBlur(R.normal(0,1,h.shape).astype(np.float32),(0,0),2.2*u);g/=g.std();g2=cv2.GaussianBlur(R.normal(0,1,h.shape).astype(np.float32),(0,0),60*u);g2/=g2.std()
    v=np.clip(.955*(.30+.70*np.clip(s,0,1.25))+g*.004+g2*.008,0,1.02);c=np.dstack([v*255*np.float32(k) for k in(1,.992,.975)])
    ims=np.dstack([c.clip(0,255),a*255]).astype(np.uint8)
    sh=np.zeros_like(a)
    for i in range(0,25):       # the hard shadow of the flash, drawn out from the letter
        t=i/24;M=np.float32([[1,0,-21*u*t],[0,1,13*u*t]]);sh=np.maximum(sh,cv2.warpAffine(a,M,a.shape[::-1]))
    hard=cv2.GaussianBlur(sh,(0,0),1.9*u);soft=cv2.warpAffine(cv2.GaussianBlur(a,(0,0),17*u),np.float32([[1,0,-16*u],[0,1,14*u]]),a.shape[::-1]);al=1-(1-.56*hard)*(1-.20*soft)
    ss=np.dstack([np.full_like(a,k) for k in(74,66,56)]+[al*255]).astype(np.uint8)
    for im,s_ in((ims,''),(ss,'-sh')):
        o=Image.fromarray(im);W2=W+2*PAD;o=o.resize((W2,round(o.height*W2/o.width)),Image.LANCZOS);o.save(P+f'line-{n}{s_}.webp',quality=88 if s_=='' else 60,alpha_quality=80,method=6)
    print(n,o.size,'pad',PAD/W,'cap',cap/SS/W)
make('d',[('THE LINE',0),('OF DESIRE',0)],2000,330,0)
make('m',[('THE LINE',0),('OF DESIRE',0)],1200,360,0)
