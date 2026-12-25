import sys,time;sys.path.insert(0,'.')
from wrist import *
import wrist
O='/home/user/isracard/lumera/site/public/p74/h/'
for k in sys.argv[1:]:
    while not all(os.path.exists(f't-{k}-{d}.raw') for d in range(-63,64,7)): time.sleep(3)
    for z in (2.5,3,3.5,4):
        for g in 'wyr':
            f=O+f't-{k}-{int(z*10)}-{g}.webp'
            wrist.G_[0]=g;Image.fromarray((np.clip(bracelet(k,z,g),0,1)*255+.5).astype('u1'),'RGBA').save(f,quality=84,alpha_quality=88,method=5)
print('done')
