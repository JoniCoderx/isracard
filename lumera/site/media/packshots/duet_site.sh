# the DUET bracelet, earrings and necklace for the site: the paper made even (sets_duet.py's raw), then framed or left full frame
cd "$(dirname "$0")"; mkdir -p set flat
cv/bin/python - <<'P'
import re,cv2,numpy as np
s=open('sets_duet.py').read();exec(s[s.index('def raw(k):'):s.index('def src(k):')])
for n,v in(('dbangle','34'),('dear','front'),('dneck','front')):
    for g in('wg','yg','rg'):cv2.imwrite(f'flat/{n}-{g}-{v}.png',np.clip(raw(f'{n}-{g}-{v}')[0]+.5,0,255).astype(np.uint8))
P
for g in wg yg rg; do ( F(){ python3 -I frame2.py flat/$1-$g-$2.png set $1-$g-$2 $3 flat/$1-yg-$2.png >/dev/null; }; F dbangle 34 .78; F dear front .78; python3 -I level2.py flat/dneck-$g-front.png flat/dneck-wg-front.png set dneck-$g-front keep ) & done; wait
O=/home/user/isracard/lumera/site/public/p73/g
for p in dbangle dear dneck; do for g in w y r; do for f in set/$p-${g}g-*.webp; do b=$(basename $f); cp $f $O/${b/-${g}g-/-$g-}; done; done; done
for g in w y r; do for z in 900 1400 2000; do ffmpeg -v error -y -i clean-set-duet-$g-d.jpg -vf scale=$z:-2:flags=lanczos -c:v libwebp -quality 88 $O/set-duet-$g-d-$z.webp & done; for z in 640 1000 1400; do ffmpeg -v error -y -i clean-set-duet-$g-m.jpg -vf scale=$z:-2:flags=lanczos -c:v libwebp -quality 88 $O/set-duet-$g-m-$z.webp & done; done; wait
