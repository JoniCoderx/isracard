import sys,math,numpy as np,cv2,os,subprocess
sys.path.insert(0,'/tmp/claude-0/-home-user-isracard/cbce1d7f-fb80-59fc-b523-1be1a454b815/scratchpad/rt')
from lib import GOLD,dev,curve
from PIL import Image
SZ=dict(round=(6.5,6.5),oval=(7.7,5.7),emerald=(7,5),radiant=(6.5,5.2),cushion=(5.7,5.5),princess=(5.5,5.5),pear=(8.5,5.5),marquise=(10,5),asscher=(5.5,5.5),heart=(6.5,6.5))
ST='/home/user/isracard/lumera/site/public/p74/st/'
TILT=8.2;SPAN=24.;PX=18
def outline(shape,L,W):
    fl=-1 if shape=='pear' else 1
    f=ST+('emerald-cut' if shape=='emerald' else shape)+'-640.webp';a=np.array(Image.open(f).convert('RGBA'))[...,3]>128
    ys,xs=np.where(a);x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max();cx,cy=(x0+x1)/2,(y0+y1)/2
    def at(deg): # direction measured in the stone's own box, 0 = right, 90 = towards the hand
        r=math.radians(deg);dx,dy=math.cos(r)*(x1-x0)/2,-fl*math.sin(r)*(y1-y0)/2;t=1.6
        while t>0:
            X,Y=int(round(cx+dx*t)),int(round(cy+dy*t))
            if 0<=X<a.shape[1] and 0<=Y<a.shape[0] and a[Y,X]: break
            t-=.01
        return (dx*t/(x1-x0)*W,-fl*dy*t/(y1-y0)*L)
    return at
CLAWS=dict(round=(45,135,225,315),oval=(50,130,230,310),cushion=(45,135,225,315),emerald=(45,135,225,315),radiant=(45,135,225,315),asscher=(45,135,225,315),princess=(45,135,225,315),pear=(270,50,130,195,345),marquise=(90,270,28,152,208,332),heart=(270,55,125,190,350))
def bez(a,b,c,d,n=14): return [tuple((1-t)**3*a[k]+3*(1-t)**2*t*b[k]+3*(1-t)*t*t*c[k]+t**3*d[k] for k in range(3)) for t in np.linspace(0,1,n)]
def scene(shape,ct,g,stone=True):
    s=ct**(1/3);L,W=SZ[shape];L*=s;W*=s;hw,hl=W/2,L/2;R=9.05;yg=1.0+.43*W*.9+.35;o=[]
    th=math.radians(TILT);c,sn=math.cos(th),math.sin(th)
    # the picture's right and up, turned so that the ring lies across the finger
    o.append('view 0 0 0 %f 0 %f %f 0 %f %f %f'%(c,sn,-sn,c,SPAN,SPAN))
    o.append('metal %.3f %.3f %.3f .035'%GOLD[g]);o.append('env 0 .5 .55 .47 .42')
    x0=min(8.1,hw+2.7);t0=math.asin(x0/R);P=lambda t:(R*math.sin(t),-R+R*math.cos(t),0)
    for sg in (1,-1):
        ts=np.linspace(t0,math.radians(96),26);o+=curve([(sg*P(t)[0],P(t)[1],0) for t in ts],[.74+.24*min(1,(t-t0)/.5) for t in ts])
        for sz in (1,-1):
            a=P(t0);b=P(t0-.10);e=(hw*.90,yg-.45,sz*hl*.36)
            o+=curve([(sg*p[0],p[1],p[2]) for p in bez(a,(b[0],b[1]+.12,sz*.1),(hw+1.0,yg-1.7,sz*(hl*.36-.35)),e)],[.72-.36*min(1,k/9) for k in range(14)])
    ts=np.linspace(-t0,t0,22);o+=curve([P(t) for t in ts],.5)
    at=outline(shape,L,W)
    # the basket: a fine rail under the girdle, and the claws that rise from it and fold over the edge
    rail=[at(d) for d in range(0,361,15)];o+=curve([(x*.80,yg-1.25,z*.80) for x,z in rail],.27)
    cr=.30+.045*s
    for d in CLAWS[shape]:
        x,z=at(d);n=math.hypot(x,z);k=lambda q:(x*q/n,z*q/n);f=lambda q,y:(k(q)[0],yg+y,k(q)[1])
        pts=[(x*.45,yg-.43*W*.75,z*.45),f(n*.80,-1.25),f(n+.02,-.35),f(n+.10,.16),f(n-.18,.50),f(n-.62-.05*s,.66+.03*s)]
        # round the corner with a finer curve
        q=np.array(pts);tt=np.linspace(0,1,len(q));from scipy.interpolate import CubicSpline;cs=CubicSpline(tt,q);u=np.linspace(0,1,18);o+=curve([tuple(p) for p in cs(u)],[cr*(.78+.34*math.sin(math.pi*min(1,v*.62+.2))) for v in u])
    if stone:
        flip=-1 if shape in('pear','heart') else 1
        o.append('gem %s.pl 2.417 .050 %f 0 0 0 %f 0 0 0 %f 0 %f 0'%(shape,W*(1 if flip>0 else -1),W,W*flip,yg))
    return o,(L,W)
def render(name,shape,ct,g,spp=36,px=PX):
    o,d=scene(shape,ct,g);n=int(SPAN*px);open(name+'.sc','w').write('\n'.join(o)+'\n');subprocess.run(['./rt',name+'.sc',name+'.raw',str(n),str(n),str(spp)],check=True);return n
if __name__=='__main__':
    import time;t=time.time();n=render('t0',sys.argv[1],float(sys.argv[2]),sys.argv[3],int(sys.argv[4]) if len(sys.argv)>4 else 25);print(n,time.time()-t);a=dev('t0.raw',n,n,1.0,.5);np.save('t0.npy',a)
    bg=np.full((n,n,3),.72);bg[...]=np.array([.72,.6,.53]);Image.fromarray(((a[...,:3]*a[...,3:]+bg*(1-a[...,3:]))*255).astype('u1')).resize((864,864),Image.LANCZOS).save('t0.png')
