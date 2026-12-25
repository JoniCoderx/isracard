import sys;sys.path.insert(0,'.')
from comp import *
OUTD='/home/user/isracard/lumera/site/public/p74/h/';os.makedirs(OUTD,exist_ok=True)
CTS=[.5,.75,1,1.5,2,2.5,3,4,5]
part,of=int(sys.argv[1]),int(sys.argv[2]);k=0
for sh in ['oval','round','emerald','cushion','radiant','pear','marquise','princess','asscher','heart']:
    for ct in CTS:
        for g in 'wyr':
            k+=1;f=OUTD+f'v-{sh}-{int(ct*100)}-{g}.webp'
            if k%of!=part or os.path.exists(f): continue
            Image.fromarray((np.clip(ring_image(sh,ct,g),0,1)*255+.5).astype('u1'),'RGBA').save(f,quality=84,alpha_quality=88,method=5)
