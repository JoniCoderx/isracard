import numpy as np,cv2,torch
from spandrel import ModelLoader
from scipy.ndimage import distance_transform_edt as D
from PIL import Image
torch.set_num_threads(4);M=None
def sr(g):
    global M
    if M is None:M=ModelLoader('cpu').load_from_file('up/x2.pth').model.eval().to(torch.bfloat16)
    with torch.inference_mode():y=M(torch.from_numpy(g[...,::-1].copy()/255.).permute(2,0,1)[None].to(torch.bfloat16)).float()[0].permute(1,2,0).numpy()[...,::-1]
    return (y*255).clip(0,255)
C=dict(duet=('d',None),eclipse=('e',None),icon=('i',None),sillage=('s',(512,600,1024)),tria=('t',(518,600,1024)))
for n,(k,b) in C.items():
    z=np.load(f'wt/ai/cut{k}.npz');im=z['im'].astype(np.float32).clip(0,255);a=np.squeeze(z['a']).astype(np.float32);a=a/255 if a.max()>2 else a
    # the colour of the edge is carried outwards, so no line of the old background is left around the piece
    ix=D(a<.97,return_indices=True)[1];im=np.where(a[...,None]>=.97,im,im[ix[0],ix[1]])
    if b:
        x,y,w=b;im=im[y:y+w,x:x+w];a=a[y:y+w,x:x+w];im=sr(np.ascontiguousarray(im.astype(np.uint8)));a=cv2.resize(a,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC);a=np.clip((cv2.GaussianBlur(a,(0,0),1.1)-.5)*1.9+.5,0,1)
    a=np.clip((a-.04)/.92,0,1);o=np.dstack([im[...,::-1],a*255]).clip(0,255).astype(np.uint8);Image.fromarray(o).save(f'gl/{n}.webp',quality=90,alpha_quality=95,method=6);ys,xs=np.where(a>.5);print(n,o.shape,xs.min(),xs.max(),ys.max(),__import__('os').path.getsize(f'gl/{n}.webp')//1000,'KB')
    bg=np.float32((14,15,20));cv2.imwrite(f'gl/{n}.jpg',cv2.resize((o[...,2::-1]*(a[...,None])+bg*(1-a[...,None])).astype(np.uint8),(900,900),interpolation=3))
