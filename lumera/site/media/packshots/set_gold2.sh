mkdir -p set; F(){ python3 -I frame2.py gold/$1-$3-$2.png set $1-$3-$2 $4 gold/$1-yg-$2.png >/dev/null; }; L(){ python3 -I level2.py gold/$1-$3-$2.png gold/$1-wg-$2.png set $1-$3-$2 "$4"; }
g=$1
F plain 34 $g .52 & F plain top $g .52 & F plain side $g .52 & L plain macro $g "100,100;100,1900" & L plain worn $g keep & wait
F moment flat $g .8 & F moment full $g .8 & L moment clasp $g "1500,300;400,1500" & L moment macro $g "300,100;1700,200" & L moment worn $g keep & wait
L soul front $g "1000,300;300,1700" & L soul detail $g "1000,300;300,1700" & L soul macro $g "300,1100;1800,1200" & L soul worn $g keep & F cadence front $g .82 & wait
F cadence side $g .82 & L cadence macro $g "1000,400;1000,1700" & L cadence worn $g keep & F aura pair $g .74 & L aura side $g "150,150;1800,150" & wait
L aura macro $g "120,150;1900,150" & L aura signed $g "200,200;1800,200" & L aura worn $g keep & wait
