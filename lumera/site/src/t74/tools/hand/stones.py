import subprocess,sys,math
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0,'.');from ring import SZ
def one(k,N=520,spp=64):
    L,W=SZ[k];f=-1 if k=='pear' else 1;sp=1.06*max(L,W)
    open(f's-{k}.sc','w').write('\n'.join(['view 0 0 0 1 0 0 0 0 1 %f %f'%(sp,sp),'env %s .52 .40 .34'%('0 .3' if k=='princess' else '2 0'),'gem %s.pl 2.417 .030 %f 0 0 0 %f 0 0 0 %f 0 0 0'%(k,W*f,W,W*f)])+'\n');subprocess.run(['./rh',f's-{k}.sc',f's-{k}.raw',str(N),str(N),str(spp)],check=True);return k
if __name__=='__main__':
    ks=sys.argv[1:] or list(SZ)
    with ThreadPoolExecutor(4) as e: print(list(e.map(one,ks)))
