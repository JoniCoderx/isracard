# the pictures shown when a page's address is shared (public/p74/o/*.jpg, 1200 x 630): clean crops of the house's own campaign and worn
# photographs, no words on them. usage: python3 og.py            each line: name, picture, centre x, centre y, width (parts of the picture)
import cv2, os
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../public/p74/')
L = [('home', 'f/five-d-3840.webp', .5, .56, .74), ('jewellery', 'f/neck-d-3200.webp', .56, .5, .87), ('rings', 'z/duet-w-worn.webp', .5, .42, 1),
     ('bracelets', 'z/dbangle-w-worn.webp', .5, .6, 1), ('necklaces', 'z/dneck-w-worn.webp', .5, .62, 1), ('earrings', 'z/tear-w-worn.webp', .5, .3, 1),
     ('engagement', 'z/vow-w-worn.webp', .5, .55, 1), ('icon', 'z/icon-w-worn.webp', .5, .42, 1), ('duet', 'duet-d.webp', .5, .5, .952), ('tria', 'tria-d.webp', .5, .5, .952),
     ('sillage', 'sillage-d.webp', .5, .5, .952), ('eclipse', 'eclipse-d.webp', .4, .5, .952), ('guide', 'z/muse-w-worn.webp', .5, .5, 1)]
os.makedirs(P + 'o', exist_ok=True)
for n, f, cx, cy, w in L:
    i = cv2.imread(P + f); H, W = i.shape[:2]; cw = min(w * W, H * 1200 / 630); ch = cw * 630 / 1200
    x = min(max(cx * W - cw / 2, 0), W - cw); y = min(max(cy * H - ch / 2, 0), H - ch)
    o = cv2.resize(i[int(y):int(y + ch), int(x):int(x + cw)], (1200, 630), interpolation=cv2.INTER_AREA)
    cv2.imwrite(P + f'o/{n}.jpg', o, [cv2.IMWRITE_JPEG_QUALITY, 86, cv2.IMWRITE_JPEG_PROGRESSIVE, 1])
