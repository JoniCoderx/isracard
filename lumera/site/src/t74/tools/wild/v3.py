# the jewel set down in the picture: something carries it, something covers a part of it, and the light and the shadow are the picture's
import cv2,numpy as np,json,sys
G=lambda a,s,t=None:cv2.GaussianBlur(a.astype(np.float32),(0,0),s,sigmaY=t or s)
W,H=1080,1500
S=dict(
 icon=dict(p='panther',j='wd/icon.png',h=292,rot=13,at=(541,872),lit=(1.,-.55,-.25),tint=(.70,.88,1.02),over=[],sh=[(-.02,-8,.30,10,.95),(.25,-24,.35,20,.5)],crop=(300,560,470)),
 duet=dict(p='swans',z=1.17,ox=448,oy=70,j='wd/duet2.png',w=352,rot=0,at=(457,575),lit=(.86,0,-.25),tint=(1.12,.98,.88),over=[],sh=[(0,-4,.46,12,.95),(0,-24,.5,26,.6)],crop=(200,300,500)),
 tria=dict(p='falcon',j='wild/tring.png',h=300,rot=183,at=(594,612),lit=(.55,.62,.12),tint=(.70,.78,1.0),over=[[(500,250),(560,215),(610,230),(650,268),(666,312),(664,350),(654,374),(642,391),(638,372),(637,350),(628,333),(606,325),(560,318),(500,322)]],sh=[],crop=(360,215,470)),
 sillage=dict(p='boa',j='wild/sring.png',h=300,rot=2,at=(607,828),lit=(1.02,-.5,-.2),tint=(.74,.95,1.0),over=[],sh=[(-.2,-3,.3,10,.9),(.38,-150,.10,60,.55),(-.05,-10,.5,22,.45)],crop=(380,440,460)),
 eclipse=dict(p='stallion',j='wild/epend.png',h=318,rot=0,top=(449,250),lit=(.80,0,-.12),tint=(.92,.84,1.0),over=[],sh=[],crop=(230,190,440)))
def build(n):
    c=S[n];k=1080/896*c.get('z',1.);b=cv2.imread(f"wild/{c['p']}.jpg");M=np.float32([[k,0,540-k*c['ox']] if 'ox' in c else [k,0,0],[0,k,c.get('oy',0)]]);X=lambda x,y:(float(M[0,0]*x+M[0,2]),float(k*y+M[1,2]))
    o=cv2.warpAffine(b,M,(W,H),flags=cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REFLECT).astype(np.float32);o+=(o-G(o,1.1))*.2
    j=cv2.imread(c['j'],-1).astype(np.float32);j[...,:3]*=j[...,3:]/255
    w=c.get('w') or c['h']*j.shape[1]/j.shape[0];s=w/j.shape[1];jh,jw=j.shape[:2]
    a=np.deg2rad(c['rot']);R=np.float64([[np.cos(a),-np.sin(a)],[np.sin(a),np.cos(a)]])*s
    ys,xs=np.where(j[...,3]>128);P=R@np.stack([xs,ys]).astype(float)
    if 'at' in c:q=np.array([X(*c['at'])[0]-(P[0].min()+P[0].max())/2,X(*c['at'])[1]-P[1].max()])
    else:q=np.array([X(*c['top'])[0]-(P[0].min()+P[0].max())/2,X(*c['top'])[1]-P[1].min()])
    T=np.hstack([R,q[:,None]]);L=cv2.warpAffine(G(j,.36/s) if s<.8 else j,T,(W,H),flags=cv2.INTER_AREA if s<.5 else cv2.INTER_CUBIC);A=(L[...,3]/255).clip(0,1);p=L[...,:3]/np.maximum(A,.02)[...,None]
    x0,x1,y0,y1=P[0].min()+q[0],P[0].max()+q[0],P[1].min()+q[1],P[1].max()+q[1];u=(np.arange(W)[None,:,None]-x0)/(x1-x0);v=(np.arange(H)[:,None,None]-y0)/(y1-y0)
    if n=='eclipse':
        lim=X(0,303)[1];A=A*np.clip((np.arange(H)[:,None]-lim+14)/24,0,1)
    for pg in c['over']:m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.int32([X(*z) for z in pg])],1);A=A*(1-G(m,.9))
    t=p.clip(0,255)/255;sat=np.clip((36-(p.max(2)-p.min(2)))/18,0,1)[...,None];sat=G(sat[...,0],.8)[...,None]*(n!='duet')
    amb=G(o,40)/255;amb=amb/amb.mean(2,keepdims=True).clip(.02)           # the colour around it lies on the metal
    lit=np.clip(c['lit'][0]+c['lit'][1]*u+c['lit'][2]*v,.12,1.25)
    m=(t**2.15*1.02*np.float32(c['tint'])*(.86+.14*amb))*(1-sat)+(t**1.7*np.float32([1.02,1.,.99]))*sat;m*=lit;m+=np.clip(t.mean(2,keepdims=True)-.88,0,1)*2.*lit;p=(m*255).clip(0,250)
    sh=np.zeros((H,W),np.float32)
    for dx,dy,rw,rh,st in c['sh']:
        e=np.zeros((H,W),np.float32);cv2.ellipse(e,(int((x0+x1)/2+dx*(x1-x0)),int(y1+dy+4)),(int(rw*(x1-x0)),int(rh)),0,0,360,1,-1);sh=1-(1-sh)*(1-G(e,max(3,rh*.45))*st)
    off={'icon':(9,8),'duet':(0,9),'tria':(-10,7),'sillage':(10,8),'eclipse':(0,9)}[n];cs=G(np.roll(A,(off[1],off[0]),(0,1)),4.5)*.8;sh=1-(1-sh)*(1-cs);plate=o*(1-sh[...,None])
    q_=plate*(1-A[...,None])+p*A[...,None]
    return o,q_,p,A,[x0,y0,x1,y1],k
if __name__=='__main__':
    r=[]
    for n in S:
        o,q,p,A,bx,k=build(n);cv2.imwrite(f'wild/c-{n}.png',q.clip(0,255).astype(np.uint8));x,y,s=S[n]['crop'];x,y,s=int(x*1080/896),int(y*1080/896),int(s*1080/896)
        if n=='duet':x,y=250,440;s=600
        x=min(x,W-s);cr=q[y:y+s,x:x+s].clip(0,255).astype(np.uint8);S[n]['c']=[x,y,s];cv2.imwrite(f'wild/in-{n}.jpg',cv2.resize(cr,(1000,1000),interpolation=cv2.INTER_LANCZOS4),[1,96]);r.append(cv2.resize(cr,(520,520)))
    json.dump({n:S[n]['c'] for n in S},open('wild/crops.json','w'));cv2.imwrite('vt/v.jpg',np.hstack(r))
