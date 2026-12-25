# the menu's small photographs: the worn picture of a piece, cut close to the jewel (centre x, centre y, side as parts of the picture)
import sys, glob
from PIL import Image
P = "/home/user/isracard/lumera/site/public/"
C = {"tria": (.53, .60, .60), "dbangle": (.55, .60, .60), "tear": (.40, .31, .60), "dneck": (.50, .58, .74), "vow": (.52, .52, .66), "cadence": (.55, .68, .60),
     "icon": (.36, .47, .62), "moment": (.50, .50, .62), "aura": (.52, .40, .58), "soul": (.50, .62, .72), "duet": (.52, .46, .62), "dear": (.44, .24, .48),
     "tbangle": (.46, .66, .62), "tneck": (.48, .56, .74), "sillage": (.55, .66, .60), "lbangle": (.62, .60, .62), "lear": (.42, .42, .56), "lneck": (.44, .44, .72),
     "eclipse": (.50, .56, .62), "ebrac": (.48, .50, .62), "eear": (.36, .32, .48), "eneck": (.48, .72, .56)}
for k, (x, y, s) in C.items():
    f = sorted(glob.glob(f"{P}p74/z/{k}-w-worn*.webp")) or sorted(glob.glob(f"{P}p74/g/{k}-w-worn-1254.webp"))
    im = Image.open(f[-1]).convert("RGB"); W = im.width; a = s * W; l = min(max(x * W - a / 2, 0), W - a); t = min(max(y * W - a / 2, 0), W - a)
    im.crop((int(l), int(t), int(l + a), int(t + a))).resize((520, 520), Image.LANCZOS).save(f"{P}p74/mn/{k}.webp", quality=80, method=6)
