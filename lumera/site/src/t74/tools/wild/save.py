import cv2,os
O='/home/user/isracard/lumera/site/public/p74/h/';t=0
for k in('icon','duet','tria','sillage','eclipse'):
  a=cv2.imread(f'wild/o/{k}.png')
  for w in(720,1080):cv2.imwrite(f'{O}{k}-{w}.webp',a if w==1080 else cv2.resize(a,(720,1000),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,82])
  cv2.imwrite(f'{O}{k}-plate.webp',cv2.imread(f'wild/o/{k}-plate.png'),[cv2.IMWRITE_WEBP_QUALITY,84]);cv2.imwrite(f'{O}{k}-jewel.webp',cv2.imread(f'wild/o/{k}-jewel.png',-1),[cv2.IMWRITE_WEBP_QUALITY,92]);cv2.imwrite(f'{O}{k}-depth.webp',cv2.imread(f'wild/o/{k}-depth.png'),[cv2.IMWRITE_WEBP_QUALITY,90])
for f in sorted(os.listdir(O)):
  s=os.path.getsize(O+f);t+=s;print(f,s//1024,end=' | ')
print(t//1024,'KB')
