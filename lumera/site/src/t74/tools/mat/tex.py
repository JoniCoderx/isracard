
import numpy as np,cv2,sys
rng=np.random.default_rng(7)
def noise(N,f,s):
    r=np.random.default_rng(s);g=r.random((int(f)+4,int(f)+4)).astype(np.float32);u=np.linspace(0,f,N,dtype=np.float32)+1;X,Y=np.meshgrid(u,u);return cv2.remap(g,X,Y,cv2.INTER_CUBIC)*2-1
def fbm(N,f,s,o=6,p=.5):
    a=1;t=0;z=0
    for i in range(o):t=t+a*noise(N,f*2**i,s+i*13);z+=a;a*=p
    return t/z
def smp(a,X,Y):return cv2.remap(a.astype(np.float32),X.astype(np.float32),Y.astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
def ramp(t,c):
    p=np.array([k[0] for k in c]);v=np.array([[int(k[1][i:i+2],16) for i in(1,3,5)] for k in c],float);return np.stack([np.interp(t,p,v[:,i]) for i in range(3)],-1)
N=2400;yy,xx=np.mgrid[0:N,0:N].astype(np.float32);x=xx/N-.5;y=yy/N-.5
def malachite():
    w1=fbm(N,3,1,5);w2=fbm(N,3,2,5);X=x+.10*w1;Y=y+.10*w2
    # growth rings about a few hearts, each pushing the others aside
    c=[(-.16,.02,1.),(.33,-.30,.82),(.42,.34,.9),(-.42,-.42,.75),(-.40,.44,.85),(.10,.62,.8),(.06,-.62,.8)]
    d=np.stack([np.hypot((X-a)*1.0,(Y-b)*1.12)*k*(1+.16*np.sin(np.arctan2(Y-b,X-a)*3+i*2)) for i,(a,b,k) in enumerate(c)]);k=26.;f=-np.log(np.exp(-k*d).sum(0))/k
    f=f+.0045*fbm(N,6,5,4)
    u=f*44;b=noise1(u,11);fine=noise1(u*5.3,17);t=np.clip(.46+.50*b+.20*fine+.05*fbm(N,40,30,3),0,1)
    col=ramp(t,[(0,'#01150f'),(.22,'#033226'),(.42,'#05583f'),(.62,'#0b7f5b'),(.80,'#2fae83'),(.93,'#7fd9b2'),(1,'#b5efd2')])
    fib=smp(noise(N,300,41),(f*N*1.2)%N,np.full_like(f,0)+yy);col*=(1+.05*fib)[...,None];return col,t
def noise1(u,s):
    r=np.random.default_rng(s);g=(r.random(4096)*2-1).astype(np.float32);i=np.floor(u).astype(int);f=u-i;f=f*f*(3-2*f);return g[i%4096]*(1-f)+g[(i+1)%4096]*f
def lapis():
    w1=fbm(N,4,3,6);w2=fbm(N,4,4,6);X=xx+260*w1;Y=yy+260*w2;b=smp(fbm(N,5,6,7,.55),X,Y);g=fbm(N,60,8,4)
    t=np.clip(.5+.75*b+.10*g,0,1);col=ramp(t,[(0,'#03082b'),(.3,'#07124f'),(.55,'#0d2183'),(.78,'#1735ab'),(1,'#2b55cf')])
    v=np.abs(smp(fbm(N,3,21,6),X*.9,Y*.9));m=np.clip(1-v/.030,0,1)**2*np.clip(fbm(N,3,22,4)*2.2+.1,0,1);col=col*(1-.55*m[...,None])+np.array([176,190,222])*.55*m[...,None]
    # pyrite: grains gathered along bands
    band=np.clip(1-np.abs(smp(fbm(N,2.4,31,5),X*1.1,Y*1.1))/.16,0,1)**1.4;p=np.zeros((N,N),np.float32);r=np.random.default_rng(5)
    for _ in range(26000):
        a,c=r.integers(0,N,2)
        if r.random()>band[c,a]*.9+.05:continue
        z=r.pareto(2.6)*1.5+.8;z=min(z,11);k=r.integers(4,7);an=np.sort(r.random(k))*6.283;pt=np.stack([a+np.cos(an)*z*r.uniform(.6,1.3,k),c+np.sin(an)*z*r.uniform(.5,1.2,k)],1)
        cv2.fillPoly(p,[(pt*8).astype(np.int32)],float(r.uniform(.35,1)),cv2.LINE_AA,3)
    p=np.clip(cv2.GaussianBlur(p,(0,0),.6),0,1);gold=np.stack([212+40*p,164+40*p,84+50*p],-1);col=col*(1-p[...,None])+gold*p[...,None];return col,p
def pearl():
    w1=fbm(N,2,51,6);w2=fbm(N,2,52,6);X=xx+520*w1;Y=yy+520*w2;a=smp(fbm(N,2.2,53,7,.5),X,Y);l=smp(fbm(N,8,54,6),X*.6,Y*1.6);h=a*1.0+l*.22;return None,(h-h.min())/(h.max()-h.min())
k=sys.argv[1];c,m=globals()[k]()
if c is None:c=np.repeat((m*255)[...,None],3,2)
o=np.dstack([c[...,::-1],m*255]).clip(0,255).astype(np.uint8);cv2.imwrite(f't-{k}.png',o);cv2.imwrite(f't-{k}.jpg',cv2.resize(o[...,:3],(800,800),interpolation=cv2.INTER_AREA))
