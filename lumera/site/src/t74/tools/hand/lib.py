import numpy as np, math, subprocess, os
from PIL import Image
GOLD={'w':(.95,.945,.935),'y':(1.0,.80,.50),'r':(1.0,.77,.64)}
def dev(raw,W,H,gain=1.12,k=.5,sat=1.0,lift=0):
    a=np.fromfile(raw,'f4').reshape(H,W,4);c=a[...,:3]*gain;c=c*(1+c/9)/(1+c*.62);l=c.mean(-1,keepdims=True);c=np.clip(l+(c-l)*sat,0,1)**(1/2.2);s=c*c*(3-2*c);c=c*(1-k)+s*k;return np.dstack([np.clip(c+lift,0,1),a[...,3]])
def img(a): return Image.fromarray((np.clip(a,0,1)*255+.5).astype('u1'),'RGBA')
def cap(a,b,r): return 'cap %.5f %.5f %.5f %.5f %.5f %.5f %.5f'%(*a,*b,r)
def curve(pts,r):  # r: number or list
    o=[]
    for i in range(len(pts)-1): o.append(cap(pts[i],pts[i+1],r if np.isscalar(r) else (r[i]+r[i+1])/2))
    return o+['end']
def run(name,lines,W,H,spp):
    open(name+'.sc','w').write('\n'.join(lines)+'\n');subprocess.run(['./rt',name+'.sc',name+'.raw',str(W),str(H),str(spp)],check=True)
