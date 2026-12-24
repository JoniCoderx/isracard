# each animal's photograph, and the real jewel (from its product photograph) lit by that picture's own light.
# out: plate (with the jewel's shadow, reflection and glow), jewel layer, both together, depth
import cv2,numpy as np,json
G=lambda a,s,t=None:cv2.GaussianBlur(a.astype(np.float32),(0,0),s,sigmaY=t or s)
W,H=1080,1500
S=dict(
 icon=dict(p='panther',z=1.,ox=0,oy=0,j='wd/icon.png',h=345,at=(452,846),lx=(1.16,-.62),tint=(.80,.93,1.07),st=(.93,.98,1.04),refl=.72,ink=-.42,eyes=[(361,235),(543,235)],sp=[(.44,.13),(.36,.47),(.62,.04)],glow=(5,13,21)),
 duet=dict(p='swans',z=1.17,ox=448,oy=70,j='wd/duet2.png',w=430,at=(457,566),lx=(.98,.0),tint=(1.10,.98,.90),st=(1.12,1.0,.93),refl=.5,ink=.0,eyes=[],sp=[(.36,.62),(.62,.80),(.2,.2)],glow=(22,14,7)),
 tria=dict(p='falcon',z=1.,ox=0,oy=0,j='wd/tria.png',cut=(0,.292),h=400,top=(639,358),lx=(.78,.42),tint=(.66,.72,1.04),st=(.90,.90,1.06),refl=0,ink=0,eyes=[(405,235)],sp=[(.5,.10),(.45,.46),(.5,.85)],glow=(8,9,26)),
 sillage=dict(p='boa',z=1.,ox=0,oy=0,j='wild/sring.png',h=330,at=(452,846),lx=(1.12,-.45),tint=(.84,.93,1.04),st=(1.0,1.03,1.0),refl=.3,ink=-.3,eyes=[(333,200)],sp=[(.5,.25),(.33,.43),(.2,.55)],glow=(5,20,10)),
 eclipse=dict(p='stallion',z=1.,ox=0,oy=0,j='wild/epend.png',h=330,top=(449,248),lx=(.95,0),tint=(.88,.84,1.0),st=(1.08,.98,1.02),refl=0,ink=0,eyes=[(329,480),(580,477)],sp=[(.60,.885),(.25,.70),(.30,.93)],glow=(20,9,14)))
info={}
for n,c in S.items():
    k=1080/896*c['z'];b=cv2.imread(f"wild/{c['p']}.jpg");d=cv2.imread(f"dep/{c['p']}.png",0)
    M=np.float32([[k,0,540-k*c['ox']] if c['ox'] else [k,0,0],[0,k,c['oy']]]);X=lambda x,y:(float(M[0,0]*x+M[0,2]),float(k*y+c['oy']))
    o=cv2.warpAffine(b,M,(W,H),flags=cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REFLECT).astype(np.float32);o+=(o-G(o,1.1))*.22
    y=np.arange(H)[:,None,None];o*=1-np.clip((y-(1130 if n!='duet' else 1000))/320,0,1)**1.1*.95
    dep=cv2.warpAffine(d,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    clean=o.copy()
    j=cv2.imread(c['j'],-1).astype(np.float32)
    if 'cut' in c:j=j[:,int(c['cut'][0]*j.shape[1]):int(c['cut'][1]*j.shape[1])]
    w=c.get('w') or round(c['h']*j.shape[1]/j.shape[0]);h=round(w*j.shape[0]/j.shape[1]);s=h/j.shape[0];al=j[...,3:]/255
    A=cv2.resize(j[...,3]/255,(w,h),interpolation=cv2.INTER_AREA)[...,None];p=cv2.resize(j[...,:3]*al,(w,h),interpolation=cv2.INTER_AREA)/np.maximum(A,.02)
    x=np.linspace(0,1,w)[None,:,None];yy=np.linspace(0,1,h)[:,None,None];t=p.clip(0,255)/255;L=t.mean(2,keepdims=True);sat=G(np.clip((34-(p.max(2)-p.min(2)))/18,0,1),.8)[...,None]
    lit=c['lx'][0]+c['lx'][1]*x-.12*yy
    if n=='duet':m=t**1.7*1.04*lit*np.float32(c['tint'])
    else:m=t**1.75*1.06*lit*np.float32(c['tint'])
    m=m*(1-sat*(n!='duet'))+(t**1.3*np.clip(lit+.05,.75,1.2)*np.float32(c['st']))*sat*(n!='duet');m=m+np.clip(L-.86,0,1)*2.*np.float32(c['st'])*np.clip(lit,0,1.1);p=(m*255).clip(0,255)
    if 'at' in c:cx,by=X(*c['at']);x0,y0=int(cx-w/2),int(by-h)
    else:cx,ty=X(*c['top']);x0,y0=int(cx-w/2),int(ty)
    by=y0+h;cx=x0+w//2
    if n=='eclipse':   # the chain goes up behind the ears
        lim=int(X(0,303)[1])-y0;A=A*np.clip((np.arange(h)[:,None,None]-lim+16)/26,0,1)
    full=np.zeros((H,W),np.float32);full[y0:y0+h,x0:x0+w]=A[...,0]
    if n=='tria':      # the hook of the beak stays in front
        hk=np.zeros((H,W),np.uint8);cv2.fillPoly(hk,[np.int32([X(*q) for q in [(520,300),(560,215),(610,230),(650,268),(666,312),(664,350),(654,374),(642,391),(638,372),(637,350),(628,333),(606,325),(580,318)]])],1);hk=G(hk,.9);full*=1-hk;A=A*(1-hk[y0:y0+h,x0:x0+w,None])
    if 'at' in c:
        sh=cv2.warpAffine(full,np.float32([[1,c['ink'],-c['ink']*by],[0,.30,.70*by]]),(W,H));sh=np.maximum(G(sh,9)*.6,G(np.roll(sh,3,0),3)*.35);f=np.zeros((H,W),np.float32);fx=dict(icon=-.13,duet=.02,sillage=-.26)[n];fw=dict(icon=.27,duet=.40,sillage=.26)[n]
        cv2.ellipse(f,(int(cx+w*fx),by-3),(int(w*fw),9),0,0,360,1,-1);o*=1-np.maximum(sh,G(f,7)*.9)[...,None]
    else:               # the shadow falls on what is right behind it
        sh=G(np.roll(full,(7,6 if n=='eclipse' else -7),(0,1)),6)*.55;o*=1-sh[...,None]
    if c['refl']:
        q=np.zeros((H,W,3),np.float32);qa=np.zeros((H,W),np.float32);r=min(h,H-by+4);q[by-4:by-4+r,x0:x0+w]=(p*A)[::-1][:r];qa[by-4:by-4+r,x0:x0+w]=A[::-1][:r,:,0]
        dx=(3.5*np.sin(np.arange(H)/9.)+2*np.sin(np.arange(H)/3.7)).astype(np.float32);mx=np.tile(np.arange(W,dtype=np.float32),(H,1))+dx[:,None];my=np.tile(np.arange(H,dtype=np.float32)[:,None],(1,W));q=G(cv2.remap(q,mx,my,1),1.4,3.4);qa=G(cv2.remap(qa,mx,my,1),1.4,3.4)[...,None]
        wet=np.clip((26-G(clean.mean(2),7))/16,0,1)[...,None];wet=np.clip(.22+.62*wet,0,1)*np.clip(1-(y-by)/(h*1.),0,1)**.8;wet[:by-4]=0
        if n=='sillage':wet*=np.clip(1-(y-by)/90.,0,1)
        o=o*(1-qa*wet*c['refl'])+q*wet*c['refl']
    g=np.zeros((H,W),np.float32);cv2.ellipse(g,(cx,by-int(h*.4)),(int(w*.8),int(h*.55)),0,0,360,1,-1);o+=G(g,55)[...,None]*np.float32(c['glow'])
    o=o.clip(0,255);cv2.imwrite(f'wild/o/{n}-plate.png',o.astype(np.uint8))
    pad=6;J=np.zeros((h+2*pad,w+2*pad,4),np.float32);J[pad:-pad,pad:-pad,:3]=p;J[pad:-pad,pad:-pad,3:]=A*255;cv2.imwrite(f'wild/o/{n}-jewel.png',J.clip(0,255).astype(np.uint8))
    cm=o*(1-full[...,None])
    cm[y0:y0+h,x0:x0+w]+=p*A;hi=np.clip(cm-205,0,50)*full[...,None];cm+=G(hi,3)*.5+G(hi,14)*.8;cm+=np.random.default_rng(1).normal(0,2,(H,W,1));cv2.imwrite(f'wild/o/{n}.png',cm.clip(0,255).astype(np.uint8))
    dep=cv2.GaussianBlur(cv2.dilate(dep,np.ones((9,9),np.uint8)),(0,0),4)
    if n in('icon','duet'):dep=np.minimum(dep,np.float32(150))
    dep=(dep-dep.min())/np.ptp(dep)*255;cv2.imwrite(f'wild/o/{n}-depth.png',cv2.resize(dep,(270,375),interpolation=cv2.INTER_AREA).astype(np.uint8))
    info[n]=dict(box=[round((x0-pad)/W,4),round((y0-pad)/H,4),round((w+2*pad)/W,4),round((h+2*pad)/H,4)],eyes=[[round(v/q,4) for v,q in zip(X(*e),(W,H))] for e in c['eyes']],sp=[[round((x0+u*w)/W,4),round((y0+v*h)/H,4)] for u,v in c['sp']],jd=round(float(np.median(dep[y0:y0+h,x0:x0+w][A[...,0]>.5]))/255,3))
json.dump(info,open('wild/o/info.json','w'));print(json.dumps(info))
cv2.imwrite('vt/v.jpg',np.hstack([cv2.resize(cv2.imread(f'wild/o/{n}.png'),(500,694),interpolation=cv2.INTER_AREA) for n in S]))
