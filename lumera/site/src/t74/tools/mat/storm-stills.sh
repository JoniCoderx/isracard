# the last moment of each jewel as a picture, for a device that cannot draw the storm
cd $(dirname $0); (timeout 58 node st.mjs d icon@7,duet@7,tria@7 1920 968)& (timeout 58 node st.mjs d sillage@7,eclipse@7 1920 968)& (timeout 58 node st.mjs m icon@7,duet@7,tria@7 430 780 2)& (timeout 58 node st.mjs m sillage@7,eclipse@7 430 780 2)& wait
O=/home/user/isracard/lumera/site/public/p74/w; for z in d m; do for k in icon duet tria sillage eclipse; do convert x-$z-$k@7.jpg -quality 82 $O/h-$k-$z.webp; done; done
