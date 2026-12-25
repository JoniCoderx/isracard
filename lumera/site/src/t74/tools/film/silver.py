# the five stills as silver prints: deep blacks, open lights, a breath of warmth. q-<world>.webp -> q-<world>-bw.webp
import numpy as np,os
from PIL import Image,ImageFilter
P='/home/user/isracard/lumera/site/public/p74/f/q-'
for k in('icon','duet','tria','sillage','eclipse'):
  g=np.asarray(Image.open(P+k+'.webp').convert('RGB')).astype(np.float32)/255
  w={'icon':(.25,.55,.20),'duet':(.50,.35,.15),'tria':(.20,.45,.35),'sillage':(.45,.25,.30),'eclipse':(.35,.45,.20)}[k];v=(g*np.float32(w)).sum(2)
  lo,hi=np.percentile(v,.5),np.percentile(v,99.7);v=np.clip((v-lo)/(hi-lo),0,1);v=v**{'icon':1.45}.get(k,1.12);v=v*.86+.14*(v*v*(3-2*v))
  o=np.dstack([v*1.0,v*.985,v*.965]);Image.fromarray((o.clip(0,1)*255).astype(np.uint8)).save(P+k+'-bw.webp',quality=52 if k=='icon' else 80,method=6);print(k,os.path.getsize(P+k+'-bw.webp')//1024)
