# the earlier worn photographs brought to the film look of the new ones; pose, person and jewel stay
import cv2,numpy as np,os
D='/home/user/isracard/lumera/site/public/p73/g/';N=1254
K='arc aura blush cadence duet icon-plain icon moment muse promise sillage soul vow'.split()
B=lambda i,s:cv2.GaussianBlur(i,(0,0),s);prev=[]
for k in K:
  im={v:cv2.imread(f'{D}{k}-{v}-worn-1254.webp') for v in 'wyr'};im={v:i for v,i in im.items() if i is not None}
  w=im['w'].astype(np.float32);m=np.zeros((N,N),np.uint8)
  for v in im:
    if v!='w':m|=(np.abs(im[v].astype(np.float32)-w).max(2)>14).astype(np.uint8)
  n,l,s,_=cv2.connectedComponentsWithStats(cv2.dilate(m,np.ones((5,5),np.uint8)))
  for i in range(1,n):
    if s[i,4]<90:m[l==i]=0
  J=B(cv2.dilate(cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((25,25),np.uint8)),np.ones((5,5),np.uint8)).astype(np.float32),2)[...,None]
  g=np.random.default_rng(5).normal(0,1,(N,N)).astype(np.float32);g=B(g,.75)[...,None]*3.6
  for v,i in im.items():
    a=i.astype(np.float32);L=cv2.cvtColor(i,cv2.COLOR_BGR2LAB).astype(np.float32);y=L[...,0]
    skin=B(((a[...,2]-a[...,0]>28)&(a[...,2]>85)).astype(np.float32),4)
    y=y-np.maximum(0,y-B(y,38)-5)*.5*skin-np.maximum(0,y-B(y,7)-3)*.35*skin      # the shine goes, the form stays
    t=y/255;t=.045+t*.93-.035*np.sin(2*np.pi*t)*-.6*0;t=np.where(t>.8,.8+(t-.8)*.72,t);L[...,0]=t*255   # softer blacks and whites
    for c,o in((1,128.2),(2,128.6)):L[...,c]=o+(L[...,c]-128)*(.86 if c==1 else .88)
    L[...,2]+=np.clip((t-.6)/.35,0,1)*3.2*(1-skin)       # whites a little warm, like the plaster wall
    o=cv2.cvtColor(np.clip(L,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR).astype(np.float32)
    o=o+g*(1.15-np.abs(o.mean(2,keepdims=True)/255-.5)*1.1);o=o*(1-J*.8)+(a*.975+4)*J*.8
    o=np.clip(o,0,255).astype(np.uint8);cv2.imwrite(f'vt/fin2/{k}-{v}.png' if '-' not in k else f'vt/fin2/P-{k}-{v}-worn.png',o,[16,1])
    if v=='w':prev.append(cv2.resize(o,(620,620),interpolation=cv2.INTER_AREA))
  print(k,list(im),int(m.sum()))
prev+=[prev[0]*0]*(-len(prev)%5);cv2.imwrite('vt/v.jpg',np.vstack([np.hstack(prev[i:i+5]) for i in range(0,len(prev),5)]))
