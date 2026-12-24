import cv2,numpy as np,json,sys
sys.path.insert(0,'wild');import v3
G=v3.G;W,H=1080,1500;C=json.load(open('wild/crops.json'))
def lay(n,ai,feather=.09):
    x,y,s=C[n];o,q,p,A,bx,k=v3.build(n);a=cv2.imread(ai).astype(np.float32);a=cv2.resize(a,(s,s),interpolation=cv2.INTER_AREA);b=q[y:y+s,x:x+s]
    e=np.minimum.outer(np.minimum(np.arange(s),np.arange(s)[::-1]),np.full(s,9999)).T;e=np.minimum(e,e.T).astype(np.float32)
    if x+s>=W-1:pass
    m=np.clip(e/(feather*s),0,1);m=m*m*(3-2*m)
    # tone match by the rim (wide blur of the ratio)
    rim=(e<.16*s).astype(np.float32);d=G((b-a)*rim[...,None],s*.09)/np.maximum(G(rim,s*.09),1e-3)[...,None];a2=a+d*np.clip(1-e/(.3*s),0,1)[...,None]
    out=o.copy();out[y:y+s,x:x+s]=o[y:y+s,x:x+s]*(1-m[...,None])+a2*m[...,None];return out,(o,q,p,A,bx)
if __name__=='__main__':
    r=[]
    for n,f in (('icon','ai-panther'),('tria','ai-falcon'),('duet','ai-duet')):
        o,_=lay(n,f'wild/{f}.jpg');cv2.imwrite(f'wild/l-{n}.png',o.clip(0,255).astype(np.uint8));r.append(cv2.resize(o,(720,1000)))
    cv2.imwrite('wild/cmp.jpg',np.hstack(r).clip(0,255))
