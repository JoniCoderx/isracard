cd $(dirname $0)
(timeout 58 node hz.mjs d icon:4,duet:5 "" 1920 980)& (timeout 58 node hz.mjs d tria:5,sillage:5,eclipse:5 "" 1920 980)& (timeout 58 node hz.mjs m icon:4,duet:5 "" 430 860 2)& (timeout 58 node hz.mjs m tria:5,sillage:5,eclipse:5 "" 430 860 2)& wait
(timeout 58 node hp.mjs d 9 1920 980)& (timeout 58 node hp.mjs m 9 430 860 2)& (timeout 58 node hz.mjs d icon:0 "" 1920 980)& (timeout 58 node hz.mjs m icon:0 "" 430 772 2)& wait
O=/home/user/isracard/lumera/site/public/p74/w; for z in d m; do for k in icon-4 duet-5 tria-5 sillage-5 eclipse-5; do convert z-$z-$k.jpg -quality 82 $O/s-${k%-*}-$z.webp; done; convert y-$z-9.jpg -quality 82 $O/s-vow-$z.webp; convert z-$z-icon-0.jpg -quality 74 $O/e-icon-$z.webp; done; ls -la $O/s-* $O/e-* | awk '{print $5,$9}'
