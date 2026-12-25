# the wrist without its bracelet: unrolled along the bracelet's own line, the skin grown from one side of it to the other
import cv2,numpy as np
i=cv2.imread('/home/user/isracard/lumera/site/public/p74/z/cadence-w-worn.webp').astype(np.float32);A=np.array([980+112.,1380+150.]);B=np.array([980+712.,1380+562.])
d=B-A;n=float(np.hypot(*d));d/=n;q=np.array([d[1],-d[0]]);BOW=47.  # q: toward the hand
print('span',n,'angle',np.degrees(np.arctan2(d[1],d[0])))
E_=70;V=66;U=int(n)+2*E_
v,u=np.mgrid[-V-30:V+30,0:U].astype(np.float32);u-=E_;x=(u-n/2)/(n/2);bow=BOW*(1-np.clip(np.abs(x),0,1.25)**2)
def pos(u,w): return A[0]+d[0]*u-q[0]*w*-1,A[1]+d[1]*u-q[1]*w*-1
w=bow-v;mx,my=pos(u,w)              # v grows away from the hand
R=cv2.remap(i,mx.astype(np.float32),my.astype(np.float32),cv2.INTER_CUBIC);cv2.imwrite('wr.png',R)
lo=cv2.GaussianBlur(R,(0,0),5);H=2*V;top=lo[8:22].mean(0);bot=lo[H+30:H+46].mean(0)
def E2(row,a,b,s):
    g=np.abs(np.gradient(cv2.GaussianBlur(row.mean(-1)[None],(0,0),3)[0]));return a+int(np.argmax(g[a:b]))
et=[E2(top,4,E_+90,1),E2(top,U-E_-90,U-4,1)];eb=[E2(bot,4,E_+90,1),E2(bot,U-E_-90,U-4,1)];print(et,eb,U)
xs=np.arange(U,dtype=np.float32);G=np.zeros((H,U,3),np.float32);t=(np.arange(H)+.5)/H;t=t*t*(3-2*t)*.5+t*.5
for k in range(H):
    tl=(k-V+81)/(V+8+81.);e=[et[j]*(1-tl)+eb[j]*tl for j in (0,1)]
    def at(row,s): z=np.interp(xs,[0,e[0],e[1],U-1],[0,s[0],s[1],U-1]);return np.stack([np.interp(z,xs,row[:,c]) for c in range(3)],-1)
    out=1/(1+np.exp((xs-e[0]+2)/2.5));z=np.clip((t[k]-.72)/.28,0,1);w=(t[k]*(1-out)+z*z*(3-2*z)*out)[:,None];G[k]=at(top,et)*(1-w)+at(bot,eb)*w
hp=(R-lo)[H+30:H+58];hp=np.vstack([hp,hp[::-1]]*6)[:H];G+=hp*.8
o=R.copy();o[30:30+H]=G;h,wd=i.shape[:2];Y,X=np.mgrid[1300:2300,900:1900].astype(np.float32)
uu=(X-A[0])*d[0]+(Y-A[1])*d[1];ww=(X-A[0])*q[0]+(Y-A[1])*q[1];xx=(uu-n/2)/(n/2);vv=BOW*(1-np.clip(np.abs(xx),0,1.25)**2)-ww
bk=cv2.remap(o,(uu+E_).astype(np.float32),(vv+V+30).astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
m=((1-sm(V-6,V+16,np.abs(vv)))*sm(-34,-14,uu)*(1-sm(n+14,n+34,uu)))[...,None]
c=i[1300:2300,900:1900];i[1300:2300,900:1900]=c*(1-m)+bk*m;cv2.imwrite('wrist-clean.png',i.clip(0,255).astype(np.uint8));cv2.imwrite('w1.png',i[1380:2080,980:1780].clip(0,255).astype(np.uint8))
# the wrist's own outline, drawn again in one line where the two sides of the fill met
from scipy.interpolate import CubicSpline
from scipy.ndimage import gaussian_filter1d
f=cv2.imread('wrist-clean.png').astype(np.float32);X0,Y0=980,1380
def outline(P,inside,y0,y1,far=17):
    P=np.array(P,float);cs=CubicSpline(P[:,1],P[:,0]);Y,X=np.mgrid[y0:y1,-40:820].astype(np.float32);ex=cs(Y[:,0])[:,None];sl=cs(Y[:,0],1)[:,None];s=(X-ex)/np.sqrt(1+sl*sl)*inside
    nx,ny=inside/np.sqrt(1+sl*sl),-sl*inside/np.sqrt(1+sl*sl)
    def take(d): return cv2.remap(cv2.GaussianBlur(f,(0,0),1.2),(X+X0+(d-s)*nx).astype(np.float32),(Y+Y0+(d-s)*ny).astype(np.float32),cv2.INTER_CUBIC)
    a=take(np.maximum(s,far).astype(np.float32));b=take(np.minimum(s,-far).astype(np.float32));k=1/(1+np.exp(-s/1.3));q=a*k[...,None]+b*(1-k[...,None])
    y=Y[:,:1];m=(1-sm(far-6,far,np.abs(s)))*sm(y0,y0+16,y)*(1-sm(y1-16,y1,y));m=m[...,None];r=f[Y0+y0:Y0+y1,X0-40:X0+820];r[:]=r*(1-m)+q*m
outline([(245,0),(181,103),(122,182),(60,260),(0,345)],1,70,275)
outline([(800,376),(762,440),(722,508),(672,588),(605,700)],-1,440,560)
cv2.imwrite('wrist-clean.png',f.clip(0,255).astype(np.uint8));cv2.imwrite('w1.png',f[1380:2080,980:1780].clip(0,255).astype(np.uint8))
