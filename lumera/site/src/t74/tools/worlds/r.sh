# r.sh pct spp names...   two at a time
cd /tmp/claude-0/-home-user-isracard/cbce1d7f-fb80-59fc-b523-1be1a454b815/scratchpad; p=$1;s=$2;shift 2
printf '%s\n' "$@" | xargs -P2 -I{} sh -c "dive/bl/blender -b --python wd/w.py -- {} $p $s $PWD/wd/p-{}.png > wd/{}.log 2>&1"
grep -h "Error" wd/*.log | sort | uniq -c | head
up/v/bin/python - <<'P'
import cv2,numpy as np,os
r=[]
for k in('icon','duet','tria','sillage','eclipse'):
  i=cv2.imread(f'wd/p-{k}.png');r.append(cv2.resize(i,(540,650),interpolation=cv2.INTER_AREA) if i is not None else np.zeros((650,540,3),np.uint8))
cv2.imwrite('vt/v.jpg',np.hstack(r))
P
