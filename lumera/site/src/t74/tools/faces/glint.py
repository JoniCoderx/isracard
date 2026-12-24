# the opening's pictures come alive, and nobody in them is moved: a soft light passes over the scene, and the diamonds (only they) answer it.
# facet by facet they brighten and go dark, and now and then one of them flashes. Eight seconds that close on themselves.
# usage: python glint.py <name-d|name-m> <out.mp4> [still: write four pictures instead]
import cv2,numpy as np,sys,subprocess
P='/home/user/isracard/lumera/site/public/p74/f/';n,out=sys.argv[1:3]
# where the diamonds lie: lines through them, in parts of the picture, and how wide (part of its height)
J={'roar-m':([[(.147,.60),(.16,.625),(.19,.655),(.24,.675),(.32,.687),(.39,.68),(.43,.66),(.46,.63),(.475,.605)]],.009,[[(.273,.556),(.283,.585)],[(.383,.558),(.381,.585)],[(.845,.468),(.846,.469)]],.008),
'roar-d':([[(.436,.56),(.445,.615),(.46,.665),(.485,.71),(.525,.737),(.56,.717),(.583,.67),(.597,.61)]],.014,[[(.497,.515),(.503,.555)],[(.556,.515),(.553,.555)],[(.785,.354),(.786,.355)]],.014),
'silk-m':([[(.36,.60),(.47,.562),(.57,.53)],[(.375,.615),(.5,.585),(.59,.55)],[(.40,.64),(.52,.61),(.62,.583)]],.008,[[(.755,.14),(.755,.218)]],.008),
'silk-d':([[(.58,.862),(.63,.815),(.668,.765)],[(.588,.887),(.63,.86),(.675,.80)],[(.595,.922),(.64,.89),(.687,.843)]],.013,[[(.742,.205),(.742,.315)]],.013),
'live-m':([[(.487,.727),(.57,.733)]],.010,[],.008),'live-d':([[(.718,.874),(.752,.879)]],.014,[],.01)}[n]
W,H=(900,1800) if n.endswith('m') else (1920,1080);g=cv2.resize(cv2.imread(P+n+'.webp'),(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)/255
m=np.zeros((H,W),np.uint8)
for lines,r in((J[0],J[1]),(J[2],J[3])):
  for l in lines:cv2.polylines(m,[np.int32([(x*W,y*H) for x,y in l])],False,255,int(2*r*H),cv2.LINE_AA)
v=g.max(2);sat=(v-g.min(2))/(v+.02);loc=cv2.GaussianBlur(v,(0,0),H*.006);hp=np.clip((v-loc*.8)*5,0,1)*np.clip((.24-cv2.GaussianBlur(sat,(0,0),H*.0009))/.08,0,1)*np.clip((v-.25)/.2,0,1)
M=cv2.GaussianBlur(m.astype(np.float32)/255*hp,(0,0),.8)
rng=np.random.default_rng(7);c=max(3,round(H*.0028));gh,gw=H//c+2,W//c+2
def cells(a):return cv2.resize(a.astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)
# no hard edges: the phase flows from facet to facet, and three of them move at their own pace
ph=[cells(rng.random((gh,gw))*13) for _ in range(3)]
# the places that may flash: the brightest points, kept apart
q=(M*v).copy();S=[]
for _ in range(34 if 'live' not in n else 7):
  y,x=np.unravel_index(q.argmax(),q.shape)
  if q[y,x]<.3:break
  S.append((x,y));cv2.circle(q,(int(x),int(y)),int(H*.012),0,-1)
FL=[(x,y,rng.random()*8,.38+rng.random()*.35,(.55+rng.random()*.6)) for x,y in S for _ in range(1 if rng.random()<.65 else 2)]
L=int(H*.030)|1;yy,xx=np.mgrid[-L:L+1,-L:L+1].astype(np.float32);rr=np.hypot(xx,yy);k=H/1800
star=np.exp(-np.abs(yy)/(.75*k))*np.exp(-np.abs(xx)/(L*.20))+np.exp(-np.abs(xx)/(.75*k))*np.exp(-np.abs(yy)/(L*.26))+.9*np.exp(-(rr/(2.6*k))**2)+.16*np.exp(-rr/(L*.16));star*=np.clip(1-rr/L,0,1)
star=np.dstack([star*1.0,star*.97,star*.93]);X=np.linspace(0,1,W,dtype=np.float32)[None];Y=np.linspace(0,1,H,dtype=np.float32)[:,None];amp=.05 if 'live' in n else .15
def frame(t):
  a=2*np.pi*t/8;d=np.cos(a)*.42+.5;e=np.sin(a)*.12+.45;li=1-amp*.55+amp*1.5*np.exp(-(((X-d)/.42)**2+((Y-e)/.55)**2))
  tw=sum(np.clip(np.sin(p+f_*a),0,1)**3 for p,f_ in zip(ph,(2,3,5)))/1.5;f=g*li[...,None];f=f*(1+(M*(tw*1.05-.30))[...,None]);f=f+(M*tw*.05)[...,None]
  for x,y,t0,du,s in FL:
    u=((t-t0)%8)/du
    if u<1:
      z=np.sin(np.pi*u)**2*s;y0,y1,x0,x1=max(0,y-L),min(H,y+L+1),max(0,x-L),min(W,x+L+1);p=f[y0:y1,x0:x1];p+=(1-np.clip(p,0,1))*np.clip(star[y0-y+L:y1-y+L,x0-x+L:x1-x+L]*z,0,1)
  return (f.clip(0,1)*255+rng.random((H,W,1))*.9).clip(0,255).astype(np.uint8)
if len(sys.argv)>3:
  cv2.imwrite(out,np.hstack([frame(t) for t in(0,1.3,2.9,5.1)]));sys.exit()
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-preset','slow','-crf','23','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709','-movflags','+faststart','-an',out],stdin=subprocess.PIPE)
for i in range(240):p.stdin.write(frame(i/30).tobytes())
p.stdin.close();p.wait()
