import numpy as np,sys,onnxruntime as o
from PIL import Image
P='/home/user/isracard/lumera/site/media/packshots/'
F=dict(tria='tria/original/tria-necklace-rg-macro.jpg',sillage='sillage/original/sillage-necklace-rg-macro.jpg',eclipse='eclipse/original/eclipse-rg-necklace-macro.jpg',duet='duet-necklace/original/duet-necklace-wg-macro.png')
so=o.SessionOptions();so.enable_cpu_mem_arena=False;so.intra_op_num_threads=4
s=o.InferenceSession('/root/.rembg/models/birefnet-general-lite/birefnet-general-lite.onnx',so,providers=['CPUExecutionProvider'])
n=sys.argv[1];im=Image.open(P+F[n]).convert('RGB');a=np.array(im.resize((1024,1024),Image.LANCZOS)).astype(np.float32)/255
x=((a-[.485,.456,.406])/[.229,.224,.225]).transpose(2,0,1)[None].astype(np.float32);y=s.run(None,{s.get_inputs()[0].name:x})[0][0,0];y=1/(1+np.exp(-y)) if y.min()<0 else y
m=Image.fromarray((y*255).astype('uint8'));m.save(f'gl/hi/{n}-m.png');k=y[...,None];Image.fromarray(((a*k+np.array([.08,.1,.3])*(1-k))*255).astype('uint8')).resize((900,900)).save(f'gl/hi/{n}-p.png');print(n,y.min(),y.max())
