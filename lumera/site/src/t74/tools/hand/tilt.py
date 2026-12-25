# the bracelet's stones at every lean they have on the wrist
import subprocess,sys,math,os
sys.path.insert(0,'.')
CT=dict(round=(1,1),oval=(1.38,1),cushion=(1.05,1),princess=(1,1),emerald=(1.42,1),marquise=(2,1),pear=(1.6,1),baguette=(2.4,1))
# along the bracelet lies the width of these; the marquise lies lengthwise
LYING=('marquise',)
N=112
def one(k,deg,spp=36):
    f=f't-{k}-{deg}'
    if os.path.exists(f+'.raw'): return
    L,W=CT[k];th=math.radians(deg);t=(math.cos(th),-math.sin(th),0);n=(math.sin(th),math.cos(th),0);z=(0,0,1);sp=1.08*max(L,W)
    X,Z=(t,z) if k not in LYING else (tuple(-q for q in z),t)          # the stone's width and length, as laid
    flip=-1 if k=='pear' else 1;X=tuple(q*flip for q in X);Z=tuple(q*flip for q in Z)
    open(f+'.sc','w').write('\n'.join(['view 0 0 0 1 0 0 0 0 1 %f %f'%(sp,sp),'env %s .55 .42 .35'%('0 .3' if k=='princess' else '2 .6'),'gem %s.pl 2.417 .030 %f %f %f %f %f %f %f %f %f 0 0 0'%((k,)+X+n+Z)])+'\n');subprocess.run(['./rh',f+'.sc',f+'.raw.p',str(N),str(N),str(spp)],check=True);os.rename(f+'.raw.p',f+'.raw')
if __name__=='__main__':
    for k in (sys.argv[1:] or CT):
        for d in range(-84,85,7): one(k,d)
