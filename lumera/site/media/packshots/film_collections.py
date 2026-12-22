"""The collection artworks, moving: a seamless loop. The piece stands still, its dust streams without end and a light passes over
the diamonds. usage: python film.py <d|m> [ids]"""
import sys,cv2,subprocess,numpy as np,concurrent.futures as F
A=sys.argv[1:];sys.argv=['x','.','.']
import art_collections as art;from art_collections import G,noise,cut,P
P['eclipse']=("eneck","rg","macro",(1040,1120),(.35,.42,.86),(.5,.315,.80),(17,15,25))
FPS,SEC=60,8;NF=FPS*SEC;CRF='28'
def film(j):
    n,k=j;p,g,v,(ax,ay),D,M,gr=P[n];W,H=(2400,1080) if k=='d' else (1080,1296);cx,cy,s=D if k=='d' else M;im,a=cut(p,g,v)
    q=s*(H if k=='d' else W)/2048;T=np.float32([[q,0,cx*W-q*ax],[0,q,cy*H-q*ay]]);sm=lambda z:cv2.warpAffine(G(z,.42/q) if q<1 else z,T,(W,H),flags=cv2.INTER_CUBIC);o=sm(im).clip(0,255);a=sm(a).clip(0,1);R=H/1080 if k=='d' else W/1200
    x=(o/255)**2.05*1.02;L=x.mean(2);yy,xx=np.mgrid[0:H,0:W].astype(np.float32);u=(xx/W-(cx-.02))/.30 if k=='d' else (yy/H-(cy+.02))/.26
    dis=np.clip((noise(H,W,7,90*R)*.9+.35-u*.95)*3.2,0,1);dis=np.maximum(dis,np.clip(-u*4,0,1));keep=a*dis;lig=np.exp(-(((xx/W-cx)/.42)**2+((yy/H-cy)/.75)**2)*1.6);bg=np.array(gr,np.float32)/255*lig[...,None]*1.7+np.array((7,7,8))/255;base=bg*(1-keep[...,None])+x*keep[...,None]
    r=np.random.default_rng(11);w=(a*(1-dis)*(.25+L)*np.where(yy>(cy*H-.17*H),1,.22)+a*.05*np.clip(u+.6,0,1)).ravel();w=np.clip(w,0,None);N=200000 if k=='d' else 128000;ix=r.choice(w.size,N,p=w/w.sum());px=(ix%W).astype(np.float32);py=(ix//W).astype(np.float32)
    col=x.reshape(-1,3)[ix];col=.55*col/(col.max(1,keepdims=True)+.05)+.45*np.array({'yg':(.42,.72,1.),'wg':(1.,.95,.9),'rg':(.52,.66,1.)}[g]);f1=noise(H,W,21,420*R)*2-1;f2=noise(H,W,22,420*R)*2-1;fine=noise(H,W,23,120*R)*2-1
    ST=105;TR=np.zeros((ST+1,N,2),np.float32);TR[0]=np.stack([px,py],1)   # every grain's whole road, once
    for i in range(ST):
        X=np.clip(px,0,W-1).astype(int);Y=np.clip(py,0,H-1).astype(int);a1,b1,c1=f1[Y,X],f2[Y,X],fine[Y,X]
        if k=='d':px=px+(8+6*a1)*R;py=py+(5.5*b1+4*c1-1.2)*R
        else:py=py+(6+5*a1)*R;px=px+(4.5*b1+3.4*c1)*R
        TR[i+1]=np.stack([px,py],1)
    life=np.minimum(r.gamma(1.2,.27,N),r.uniform(.75,1.5,N))*1.9;life=np.clip(life,.12,1);ph=r.random(N);pw=(r.pareto(2.2,N)*.22+.10)*(1.6 if g=='wg' else 2.1);big=np.zeros(N,bool);big[r.choice(N,220,replace=False)]=1;tw=r.random(N)
    stone=np.clip((L-.45)*2.4,0,1)*keep;out=f'dg/film-{n}-{k}.mp4'
    o=f'dg/v3/{n}-{k}';pr=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr48le','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-map','0','-c:v','libx265','-preset','medium','-crf','23','-x265-params','log-level=error:aq-mode=3:pools=1','-pix_fmt','yuv420p10le','-tag:v','hvc1','-movflags','+faststart',o+'-hevc.mp4','-map','0','-c:v','libx264','-preset','medium','-threads','1','-crf','25','-x264-params','aq-mode=3','-pix_fmt','yuv420p','-movflags','+faststart',o+'.mp4'],stdin=subprocess.PIPE);rn=np.random.default_rng(3);gn=rn.normal(0,.004,(H,W,1)).astype(np.float32)
    for fr in range(NF):
        t=((fr/NF+ph)%1);s_=t*life;i=s_*ST;i0=np.minimum(i.astype(int),ST-1);fa=(i-i0)[:,None];pos=TR[i0,np.arange(N)]*(1-fa)+TR[i0+1,np.arange(N)]*fa   # one loop = one life: the end meets the beginning
        fade=np.clip(t/.05,0,1)*np.clip((1-t)/.35,0,1);b=pw*np.exp(-s_*1.5)*fade;X,Y=pos[:,0],pos[:,1];ok=(X>=0)&(X<W-2)&(Y>=0)&(Y<H-2);acc=np.zeros((H,W,3),np.float32);Xo=X[ok];Yo=Y[ok];xi=Xo.astype(int);yi=Yo.astype(int);fx=Xo-xi;fy=Yo-yi;cb=col[ok]*b[ok][:,None]
        # a grain is shared between its four pixels, so it glides and does not step
        ix4=np.concatenate([yi*W+xi,yi*W+xi+1,(yi+1)*W+xi,(yi+1)*W+xi+1]);w4=np.concatenate([(1-fx)*(1-fy),fx*(1-fy),(1-fx)*fy,fx*fy])
        for ch in range(3):acc[...,ch]=np.bincount(ix4,w4*np.tile(cb[:,ch],4),H*W).reshape(H,W)
        sp=np.zeros_like(acc)
        for q_ in np.where(big&ok)[0]:
            e=fade[q_]*(.55+.45*np.sin(2*np.pi*(3*fr/NF+tw[q_])));cv2.circle(sp,(int(X[q_]*16),int(Y[q_]*16)),20,(col[q_]*1.3*e).tolist(),-1,cv2.LINE_AA,4)
        d=G(acc,.55)*1.5+G(acc,2.2*R)*2.2+cv2.resize(G(cv2.resize(acc,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),3.5*R),(W,H))*3.2+sp+G(sp,4*R)*2
        z=((fr/NF)*1.0);band=np.exp(-(((xx/W*.8+yy/H*.35)-(-.3+z*1.9))/.055)**2);c=base*(1+band[...,None]*keep[...,None]*.20);fl=stone*band;hi=np.clip(c-.78,0,1)*keep[...,None]+fl[...,None]*.10;c=c+G(hi,6*R)*.9+cv2.resize(G(cv2.resize(hi,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),8*R),(W,H))*.9
        c=1-(1-np.clip(c,0,1))*np.exp(-d*1.15);c=(c**(1/1.05)+gn).clip(0,1)*255;f=c.astype(np.uint8);pr.stdin.write((c*257).astype(np.uint16).tobytes())
        if fr==0:cv2.imwrite(f'dg/v3/{n}-{k}.png',f)
    pr.stdin.close();pr.wait();return out
if __name__=='__main__':
    cv2.setNumThreads(1)
    ids=A[1:] or list(P)
    with F.ProcessPoolExecutor(4) as e:print(*e.map(film,[(n,A[0]) for n in ids]))
