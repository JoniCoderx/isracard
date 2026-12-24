import onnxruntime as o,cv2,numpy as np
s=o.InferenceSession('dep/depth.onnx',providers=['CPUExecutionProvider']);n=s.get_inputs()[0].name;r=[]
for k in('panther','swans','falcon','boa','stallion'):
  a=cv2.imread(f'wild/{k}.jpg');g=(np.clip((a/255.)**.6,0,1)*255).astype(np.uint8)
  x=cv2.resize(g,(518,644),interpolation=cv2.INTER_AREA)[...,::-1]/255.;x=((x-[.485,.456,.406])/[.229,.224,.225]).transpose(2,0,1)[None].astype(np.float32)
  d=np.squeeze(s.run(None,{n:x})[0]);d=(d-d.min())/(np.ptp(d));cv2.imwrite(f'dep/{k}.png',(cv2.resize(d,(896,1120),interpolation=cv2.INTER_CUBIC).clip(0,1)*255).astype(np.uint8));r.append((d*255).astype(np.uint8))
cv2.imwrite('dep/all.jpg',np.hstack(r))
