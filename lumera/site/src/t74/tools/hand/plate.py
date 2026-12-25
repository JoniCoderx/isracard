# the hand without its ring: the finger is unrolled along its own axis, and what the ring covered is grown from the skin above it to the skin below
import cv2,numpy as np
P='/home/user/isracard/lumera/site/public/p74/z/'
i=cv2.imread(P+'vow-w-worn.webp');ox,oy=1100,1050
c=i[oy:oy+800,ox:ox+800].astype(np.float32)
A,B=(349.,268.),(316.,478.)           # the axis: a point above the ring, a point below it
n=int(np.hypot(B[0]-A[0],B[1]-A[1]));U=170
ax=np.array([(B[0]-A[0])/n,(B[1]-A[1])/n]);pr=np.array([ax[1],-ax[0]])
v,u=np.mgrid[-40:n+40,-U:U].astype(np.float32)
# sides open a little toward the hand: rows are kept straight across
mx=A[0]+ax[0]*v+pr[0]*u;my=A[1]+ax[1]*v+pr[1]*u
R=cv2.remap(c,mx.astype(np.float32),my.astype(np.float32),cv2.INTER_CUBIC)
lo=cv2.GaussianBlur(R,(0,0),4)
top=lo[28:40].mean(0);bot=lo[n+44:n+56].mean(0)
t=np.clip((np.arange(n)+.5)/n,0,1);t=(t*t*(3-2*t))*.6+t*.4;q=np.clip((t-.585)/.05,0,1);tg=q*q*(3-2*q);q=np.clip((t-.30)/.16,0,1);tr=q*q*(3-2*q)
F=top[None]*(1-t[:,None,None])+bot[None]*t[:,None,None]
# the edges of the finger move from one place to the other instead of fading: match dark gaps by warping u
def edges(row):
    l=row.mean(-1);g=np.gradient(cv2.GaussianBlur(l[None],(0,0),2)[0]);L=np.argmax(g[40:U-40])+40;Rr=np.argmin(g[U+40:2*U-40])+U+40;return L,Rr
et,eb=edges(top),edges(bot);print(et,eb)
gb=np.gradient(cv2.GaussianBlur(bot.mean(-1)[None],(0,0),2)[0]);oL=int(np.argmin(gb[eb[0]-60:eb[0]-4]))+eb[0]-60;oR=int(np.argmax(gb[eb[1]+4:eb[1]+60]))+eb[1]+4;print('gap',oL,oR)
G=np.zeros_like(F);xs=np.arange(2*U,dtype=np.float32)
for k in range(n):
    e=[et[j]*(1-t[k])+eb[j]*t[k] for j in (0,1)]
    def at(row,ed):
        q=np.interp(xs,[0,e[0],e[1],2*U-1],[0,ed[0],ed[1],2*U-1]);return np.stack([np.interp(q,xs,row[:,ch]) for ch in range(3)],-1)
    z=np.clip((t[k]-.60)/.40,0,1);wl=9+(eb[0]-oL-9)*z;wr=17+(oR-eb[1]-17)*z
    def low():
        q=np.interp(xs,[0,e[0]-wl-22,e[0]-wl,e[0],e[1],e[1]+wr,e[1]+wr+22,2*U-1],[0,oL-22,oL,eb[0],eb[1],oR,oR+22,2*U-1]);return np.stack([np.interp(q,xs,bot[:,ch]) for ch in range(3)],-1)
    inn=1/(1+np.exp(-(xs-e[0]-3)/3))*1/(1+np.exp((xs-e[1]+3)/3));w=(t[k]*inn+np.where(xs<U,tg[k],tr[k])*(1-inn))[:,None];G[k]=at(top,et)*(1-w)+low()*w
# the skin's grain, from the finger below
hp=(R-lo)[n+50:n+78];hp=np.vstack([hp,hp[::-1]]*6)[:n];hp[:,:100]=0;hp[:,255:]=0;G+=hp*.8
out=R.copy();out[40:40+n]=G
# back into the photograph, only where the ring and its shadow were
h,w=c.shape[:2];Y,X=np.mgrid[0:h,0:w].astype(np.float32);du=(X-A[0])*pr[0]+(Y-A[1])*pr[1]+U;dv=(X-A[0])*ax[0]+(Y-A[1])*ax[1]+40
back=cv2.remap(out.astype(np.float32),du.astype(np.float32),dv.astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
m=np.zeros((h,w),np.uint8);cv2.ellipse(m,(341,382),(66,100),7,0,360,255,-1)
cv2.fillPoly(m,[np.array([(222,356),(262,350),(300,336),(384,336),(424,366),(458,394),(458,444),(420,442),(384,440),(300,440),(222,414)])],255)
m=cv2.GaussianBlur(cv2.dilate(m,np.ones((5,5),np.uint8)),(0,0),6).astype(np.float32)[...,None]/255
o=c*(1-m)+back*m
np.save('pl.npy',o);f=i.astype(np.float32);f[oy:oy+800,ox:ox+800]=o;cv2.imwrite('hand-clean.png',np.clip(f,0,255).astype(np.uint8))
cv2.imwrite('pl-a.png',np.hstack([c[150:600,150:550],o[150:600,150:550],cv2.resize(o[230:480,220:470],(450,450))[:, :]]).clip(0,255))
