# all sixteen TRIA photographs in white, yellow and the site's rose: tria_gold.sh <python with opencv> <work dir>
cd "$(dirname "$0")"; mkdir -p "$2"
for v in ring:34:-:jpg ring:top:-:jpg ring:side:-:jpg ring:macro:-:jpg ring:worn:-whitebg-:png bangle:34:-:jpg bangle:macro:-:jpg bangle:worn:-whitebg-:png necklace:front:-:jpg necklace:macro:-:jpg necklace:worn:-whitebg-:png earrings:front:-:jpg earrings:34:-:jpg earrings:side:-:jpg earrings:macro:-:jpg earrings:worn:-whitebg-:png; do echo $v | tr : ' '; done | \
 xargs -P4 -L1 sh -c "$1 rose2.py tria/tria-\$0-rg-\$1\$2""2048.\$3 $2 tria\$0 \$1 masks_tria.py"
