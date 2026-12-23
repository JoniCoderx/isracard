import cv2,glob,os
O='/home/user/isracard/lumera/site/public/p74/g/';os.makedirs(O,exist_ok=True);t=0
for f in sorted(glob.glob('vt/fin2/*.png')):
  k,v=os.path.basename(f)[:-4],None
  if k.startswith('P-'):n=k[2:]
  else:
    k,v=k.rsplit('-',1);id,_,w=k.partition('-');n=f'{id}-{v}-{w or "worn"}'
  a=cv2.imread(f)
  for s in(640,900,1254):
    b=a if s==1254 else cv2.resize(a,(s,s),interpolation=cv2.INTER_AREA);cv2.imwrite(f'{O}{n}-{s}.webp',b,[cv2.IMWRITE_WEBP_QUALITY,(90 if "macro" in n or "eear" in n and "worn" not in n else {640:78,900:76,1254:74}[s])]);t+=os.path.getsize(f'{O}{n}-{s}.webp')
print(len(os.listdir(O)),round(t/1e6,1),'MB')
