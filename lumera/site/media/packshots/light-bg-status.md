# Worn photos on their own light backdrop (22 Dec 2026)
Owner's decision: the pure white cut-out background is out. Every worn photo keeps its own real wall, lifted to a light grey
close to the packshots. Use the -lightbg- files; the older -whitebg- files stay only as history. Originals are untouched.
- base photos: <piece>/<name>-lightbg-{2048,1254}.png + .webp 640/900/1254, made with light_bg.py and mattes/<name>.png
- metal colours: <set>-gold/<piece>-<wg|yg|rg>-worn-lightbg-2048.jpg + .webp, made with light_bg_gold.py
- ICON plain colours, and the BLUSH and ICON base photos, exist only at 1254
- TRIA earrings: crop 550,1296 size 2800 of the 4096 original
- SILLAGE ring: the photo was taken in a room with a window, so it is the cut-out on the house grey; a new model photo is the real fix
For new sets: run light_bg.py, not white_bg.py.
