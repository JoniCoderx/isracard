/* the DUET necklace, to play with. It is the photograph itself, taken apart (src/t74/tools/necklace.py): two chains and a pendant.
   Each chain is a row of small weights a fixed distance apart, held behind the neck and by the pendant. A hand takes the pendant: pulled down,
   the chain comes from behind the neck and draws straight; pushed up, it goes slack and hangs; let go, it runs back, jumps a little and rests.
   Units are 1/1254 of the photograph's side. Nothing runs while it rests. */
(function(){"use strict";
var LINE={"l":{"end":12.84,"len":772.0,"five":240.5,"line":[[425.07,668.33],[401.47,629.02],[378.27,589.7],[355.45,550.39],[333.0,511.08],[310.88,471.76],[289.1,432.45],[267.61,393.14],[246.42,353.82],[225.49,314.51],[204.81,275.19],[184.35,235.88],[164.11,196.57],[144.06,157.25],[124.18,117.94],[104.45,78.63],[84.85,39.31],[65.37,0.0]]},"r":{"end":13.09,"len":806.5,"five":243.0,"line":[[831.06,695.0],[857.38,654.12],[883.13,613.24],[908.31,572.35],[932.96,531.47],[957.08,490.59],[980.7,449.71],[1003.83,408.82],[1026.5,367.94],[1048.71,327.06],[1070.5,286.18],[1091.87,245.29],[1112.85,204.41],[1133.45,163.53],[1153.7,122.65],[1173.61,81.76],[1193.2,40.88],[1212.49,0.0]]}};
window.__neck75=function(rg,o){o=o||{};var hold=o.hold||rg,base=o.base||"p74/n/",cv=document.createElement("canvas"),hit=document.createElement("i"),c=cv.getContext("2d"),TOP=0,BOT=o.bot||1500,U=1254;cv.className="nc75";cv.setAttribute("aria-hidden","true");hit.className="nh75";
var IM={},names=["chain-l","chain-r","pendant","shadow"],fire=[1,2,3].map(function(i){return"p74/f/sw-f"+i}),ready=false,vis=false,raf=0,last=0,acc=0,K=1,D=1,still=0;
/* points: x, y, where they were, and how light they are */
var Q=[],SG=[],A={},P={};
function pt(x,y,w){Q.push({x:x,y:y,a:x,b:y,w:w});return Q.length-1}
["l","r"].forEach(function(k,s){var L=LINE[k].line,n=L.length,t=L[n-1],q=L[n-2],dx=(t[0]-q[0]),dy=(t[1]-q[1]),m=Math.hypot(dx,dy),pts=L.concat([1,2,3,4,5,6].map(function(i){return[t[0]+dx/m*46*i*.9,t[1]+dy/m*46*i]})),ids=pts.map(function(p,i){return pt(p[0],p[1],i===pts.length-1?0:i===0?1/9:1)});P[k]=ids[0];A[k]=ids;for(var i=0;i<ids.length-1;i++)SG.push({p:ids[i],q:ids[i+1],l:Math.hypot(pts[i][0]-pts[i+1][0],pts[i][1]-pts[i+1][1]),s:k,z:i===ids.length-2})});
var pl=Q[P.l],pr=Q[P.r],L0=[pl.x,pl.y],R0=[pr.x,pr.y],BAR=Math.hypot(R0[0]-L0[0],R0[1]-L0[1]),AN=Math.atan2(R0[1]-L0[1],R0[0]-L0[0]),len={};["l","r"].forEach(function(k){len[k]=SG.reduce(function(a,g){return a+(g.s===k?g.l:0)},0)});
var feed=0,fv=0,held=false,tx=0,ty=0,ga=.5,gn=0,lean=0,ang=0,G=5200;
function reset(){}
/* ---- time ---- */
function step(h){var i,j,q,g=G*h*h,gx=Math.sin(lean)*g,gy=Math.cos(lean)*g,d1=Math.exp(-2.2*h),d2=Math.exp(-1.15*h);
for(i=0;i<Q.length;i++){q=Q[i];if(!q.w)continue;var d=q.w<1?d2:d1,vx=(q.x-q.a)*d,vy=(q.y-q.b)*d;if(q.w<1&&!held){/* it jumps, it does not fly */vy=Math.max(vy,-880*h);vx=Math.max(-1100*h,Math.min(1100*h,vx))}q.a=q.x;q.b=q.y;q.x+=vx+gx;q.y+=vy+gy}
if(held){ /* the chain gives as much as the hand asks */
var need=0;["l","r"].forEach(function(k){var a=Q[A[k][A[k].length-1]],p=Q[P[k]];need=Math.max(need,Math.hypot(p.x-a.x,p.y-a.y)-len[k])});var f=Math.max(0,need);fv=0;feed+=(f-feed)*Math.min(1,h*60)}
else if(feed>0||fv){fv+=(-50*feed-8.4*fv)*h;feed+=fv*h;if(feed<0){feed=0;fv=0}}
for(j=0;j<14;j++){if(held)grab();
for(i=0;i<SG.length;i++)link(SG[i]);for(i=SG.length-1;i>=0;i--)link(SG[i]);bar()}bend("l");bend("r")}
/* links do not fold sharply */
function bend(k){var d=A[k];for(var i=1;i<d.length-1;i++){var a=Q[d[i-1]],b=Q[d[i]],e=Q[d[i+1]],x=(a.x+e.x)/2-b.x,y=(a.y+e.y)/2-b.y,z=Math.hypot(x,y);if(z>9){z=(z-9)/z*.22;b.x+=x*z;b.y+=y*z}}}
function link(s){var a=Q[s.p],b=Q[s.q],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1e-6,l=s.l+(s.z?feed:0),w=a.w+b.w;if(!w||s.z&&d<l)return;var e=(d-l)/d/w;a.x+=dx*e*a.w;a.y+=dy*e*a.w;b.x-=dx*e*b.w;b.y-=dy*e*b.w}
function bar(){var dx=pr.x-pl.x,dy=pr.y-pl.y,d=Math.hypot(dx,dy)||1e-6,e=(d-BAR)/d*.5;pl.x+=dx*e;pl.y+=dy*e;pr.x-=dx*e;pr.y-=dy*e}
/* the place on the pendant that is held follows the finger */
function grab(){var dx=(pr.x-pl.x)/BAR,dy=(pr.y-pl.y)/BAR,x=pl.x+dx*ga*BAR-dy*gn,y=pl.y+dy*ga*BAR+dx*gn,ex=tx-x,ey=ty-y,wa=2*(1-ga),wb=2*ga,s=(1-ga)*wa+ga*wb;wa/=s;wb/=s;var k=.55;pl.x+=ex*wa*k;pl.y+=ey*wa*k;pr.x+=ex*wb*k;pr.y+=ey*wb*k}
/* ---- picture ---- */
function curve(k){var ids=A[k],o=[],n=ids.length,i,t;for(i=0;i<n-1;i++){var a=Q[ids[Math.max(0,i-1)]],b=Q[ids[i]],d=Q[ids[i+1]],e=Q[ids[Math.min(n-1,i+2)]];for(t=0;t<4;t++){var u=t/4,u2=u*u,u3=u2*u;o.push([.5*(2*b.x+(d.x-a.x)*u+(2*a.x-5*b.x+4*d.x-e.x)*u2+(3*b.x-a.x-3*d.x+e.x)*u3),.5*(2*b.y+(d.y-a.y)*u+(2*a.y-5*b.y+4*d.y-e.y)*u2+(3*b.y-a.y-3*d.y+e.y)*u3)])}if(b.y<-60&&d.y<-60&&i>6)break}
var f=o[1],g=o[0],m=Math.hypot(f[0]-g[0],f[1]-g[1])||1,E=LINE[k].end;o.unshift([g[0]-(f[0]-g[0])/m*E,g[1]-(f[1]-g[1])/m*E]);return o}
function chain(k){var im=IM["chain-"+k],C=curve(k),T=LINE[k].len,F=LINE[k].five,H=im.naturalHeight,S=11.25,i=0,acc_=0,p=C[0],s=0,q;
for(;;){ /* the next place S further along */var need=S,x=p[0],y=p[1];q=null;while(i<C.length-1){var b=C[i+1],d=Math.hypot(b[0]-x,b[1]-y);if(d>=need){q=[x+(b[0]-x)*need/d,y+(b[1]-y)*need/d];break}need-=d;x=b[0];y=b[1];i++}if(!q)return;
var a=s;while(a+S>T)a-=F;if(q[1]>-30||p[1]>-30){var an=Math.atan2(p[0]-q[0],p[1]-q[1]),sy=(T-a-S)*2;c.save();c.translate((p[0]+q[0])/2,(p[1]+q[1])/2);c.rotate(-an);var up=Math.min(1,sy),dn=Math.min(1,H-sy-S*2);c.drawImage(im,0,sy-up,100,S*2+up+dn,-25,-S/2-up/2,50,S+up/2+dn/2);c.restore()}
p=q;s+=S;if(s>4000)return}}
function draw(){var W=cv.width;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,cv.height);c.setTransform(K*D,0,0,K*D,0,0);c.imageSmoothingQuality="high";
var a=Math.atan2(pr.y-pl.y,pr.x-pl.x)-AN,lift=Math.min(1,feed/420);ang=a;
c.save();c.translate(pl.x+2+lift*5,pl.y+15+lift*10);c.rotate(a);c.globalAlpha=1-lift*.35;var z=1+lift*.03;c.drawImage(IM.shadow,340-L0[0],585-L0[1],575*z,345*z);c.restore();
chain("l");chain("r");
c.save();c.translate(pl.x,pl.y);c.rotate(a);c.drawImage(IM.pendant,400-L0[0],645-L0[1],455,225);
/* the stones answer to every move: three states of their facets, each lit from its own side */
var v=Math.hypot(pl.x-pl.a,pl.y-pl.b)*60,lit=Math.min(1,v/26+Math.abs(a)*5+feed/260);if(lit>.02&&IM[fire[0]])for(var i=0;i<3;i++){var w=Math.max(0,Math.sin(a*44+(pl.y-L0[1])*.030+(pl.x-L0[0])*.022+i*2.094));w=w*w*lit;if(w>.01){c.globalCompositeOperation="screen";c.globalAlpha=w*.5;c.drawImage(IM[fire[i]],436.67-L0[0],686.67-L0[1],383.33,160)}}c.restore();
var X=(pl.x+pr.x)/2,Y=(pl.y+pr.y)/2+58;hit.style.transform="translate3d("+((X-U/2)*K).toFixed(1)+"px,"+(Y*K).toFixed(1)+"px,0) translate(-50%,-50%) rotate("+(a+AN).toFixed(3)+"rad)"}
function tick(n){raf=0;if(!vis||document.hidden)return;var dt=Math.min(.034,(n-last)/1000||.016);last=n;acc+=dt;var h=1/360,k=0;while(acc>=h&&k<14){step(h);acc-=h;k++}if(k===14)acc=0;draw();
var e=0;for(var i=0;i<Q.length;i++)e=Math.max(e,Math.abs(Q[i].x-Q[i].a)+Math.abs(Q[i].y-Q[i].b));still=!held&&e<.0035&&feed<.05?still+1:0;if(still<24)raf=requestAnimationFrame(tick);else acc=0}
function wake(){still=0;if(!raf&&ready&&vis&&!document.hidden){last=performance.now();raf=requestAnimationFrame(tick)}}
function size(){var w=rg.offsetWidth;if(!w)return;K=w/U;D=Math.min(devicePixelRatio||1,w<560?3:2,2200/w);var a=Math.round(w*D),b=Math.round(BOT*K*D);if(cv.width!==a||cv.height!==b){cv.width=a;cv.height=b;cv.style.width=w+"px";cv.style.height=BOT*K+"px"}hit.style.width=Math.max(150,520*K)+"px";hit.style.height=Math.max(92,265*K)+"px";if(ready)draw()}
function load(){if(rg.dataset.on)return;rg.dataset.on=1;Promise.all(names.map(function(n){return get(n,base+n)})).then(function(){var n=1500; /* it finds its own rest before it is seen, a few milliseconds at a time: the page scrolls on */
return new Promise(function(ok){(function some(){var t=performance.now();while(n>0&&performance.now()-t<4){step(1/360);step(1/360);n-=2}n>0?setTimeout(some,8):ok()})()})}).then(function(){var i;
var ex=L0[0]-pl.x,ey=(L0[1]+R0[1]-pl.y-pr.y)/2;for(i=0;i<Q.length;i++){Q[i].x+=ex;Q[i].y+=ey;Q[i].a=Q[i].x;Q[i].b=Q[i].y}rg.appendChild(cv);rg.appendChild(hit);ready=true;size();rg.classList.add("go","np75");hold.classList.add("live");if(wait_){var w=wait_;wait_=0;api.nudge(w)}fire.forEach(function(n){get(n,n)})},function(){hold.classList.add("live","flat")})}
function get(k,u){return new Promise(function(r,j){var i=new Image;i.decoding="async";i.onload=function(){IM[k]=i;i.decode?i.decode().then(r,r):r()};i.onerror=j;i.src=u+".webp"})}
var wait_=0,api={nudge:function(k){if(!ready){wait_=k;return}/* it arrives, and settles */pl.a-=k*2.2;pr.a-=k*2.2;pl.b-=k*3.4;pr.b-=k*2.6;wake()},load:load,wake:wake,size:size,q:Q,at:function(){return{x:(pl.x+pr.x)/2,y:(pl.y+pr.y)/2,a:ang,feed:feed}},rest:{x:(L0[0]+R0[0])/2,y:(L0[1]+R0[1])/2}};
/* ---- hand ---- */
var id=null,sx=0,sy=0,ox=0,oy=0,moved=false,soft=function(v,m){return m*Math.tanh(v/m)};
function units(e){var r=rg.getBoundingClientRect(),k=r.width/U;return[(e.clientX-r.left)/k,(e.clientY-r.top)/k]}
hit.addEventListener("pointerdown",function(e){if(!ready||e.button||id!==null)return;id=e.pointerId;try{hit.setPointerCapture(id)}catch(x){}var u=units(e),dx=(pr.x-pl.x)/BAR,dy=(pr.y-pl.y)/BAR,rx=u[0]-pl.x,ry=u[1]-pl.y;ga=Math.max(.08,Math.min(.92,(rx*dx+ry*dy)/BAR));gn=Math.max(-40,Math.min(130,ry*dx-rx*dy));sx=u[0];sy=u[1];ox=pl.x+dx*ga*BAR-dy*gn;oy=pl.y+dy*ga*BAR+dx*gn;tx=ox;ty=oy;moved=false});
hit.addEventListener("pointermove",function(e){if(e.pointerId!==id)return;var u=units(e),dx=u[0]-sx,dy=u[1]-sy;if(!moved){if(Math.hypot(dx,dy)*K<4)return;moved=true;held=true;hold.classList.add("held");if(o.on)o.on()}var mx=api.rest.x,my=api.rest.y,wx=ox+dx-mx,wy=oy+dy-my;tx=mx+soft(wx,300);ty=my+(wy>0?soft(wy,o.down||620):soft(wy,270));wake()});
function off(e){if(id===null||e.pointerId!==id)return;id=null;if(held){held=false;hold.classList.remove("held");wake()}}
["pointerup","pointercancel","lostpointercapture"].forEach(function(n){hit.addEventListener(n,off)});hold.draggable=false;hold.addEventListener("dragstart",function(e){e.preventDefault()});hold.addEventListener("click",function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
/* a mouse passing over it brushes it */
hit.addEventListener("pointermove",function(e){if(id!==null||e.pointerType!=="mouse"||Math.abs(e.movementX)+Math.abs(e.movementY)<2)return;var k=Math.max(-14,Math.min(14,e.movementX))*.05,y=Math.max(-14,Math.min(14,e.movementY))*.05;pl.a-=k;pr.a-=k;pl.b-=y;pr.b-=y;wake()});
if(matchMedia("(pointer:coarse)").matches)addEventListener("deviceorientation",function(e){if(!vis||!ready||e.gamma===null)return;var g=Math.max(-.16,Math.min(.16,-e.gamma/210));if(Math.abs(g-lean)>.006){lean=g;wake()}},{passive:true});
addEventListener("resize",size);document.addEventListener("visibilitychange",wake);
if(window.IntersectionObserver){new IntersectionObserver(function(e,b){if(e[e.length-1].isIntersecting){b.disconnect();load()}},{rootMargin:"150% 0px"}).observe(hold);new IntersectionObserver(function(e){vis=e[e.length-1].isIntersecting;if(vis){size();wake()}}).observe(rg)}
return api}})();
