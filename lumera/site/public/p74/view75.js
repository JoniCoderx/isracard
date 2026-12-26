/* SILAVU: the enlarged view of a piece (full screen, zoom, drag, swipe, pinch) and the sharing of it.
   Runs on every page of a piece. It listens before the page's own scripts, so the older window and menu never open. */
/* the size one has measured before stands in the line of the size; the way there takes the gold along, so the way back finds it */
(function(){"use strict";var a=document.querySelector(".sz75");if(!a)return;var ring=a.getAttribute("data-k")==="ring",z=null,l=(document.documentElement.lang||"en").slice(0,2);
function say(){try{z=JSON.parse(localStorage.getItem(ring?"silavu.size75.ring":"silavu.size75.wrist")||"null")}catch(e){}if(!z)return;var v=ring?(l==="he"?z.il+" \u00b7 EU "+z.eu:l==="ar"?"EU "+z.eu:"US "+z.us+" \u00b7 EU "+z.eu):z.w>=12&&z.w<=24?(+z.w).toFixed(1)+" "+a.getAttribute("data-cm"):"";if(!v||/undefined|NaN/.test(v))return;var s=a.querySelector("small"),d=document.createElement("bdi");s.textContent=a.getAttribute("data-has")+": ";d.textContent=v;s.appendChild(d)}say();addEventListener("pageshow",say);
a.addEventListener("click",function(){var g=document.querySelector(".g3 [aria-pressed=true]"),m=g&&{y:"#yellow",r:"#rose"}[g.getAttribute("data-m")];a.href=a.href.split("#")[0]+(m||"")})})();
(function(){"use strict";
var D=document,H=D.documentElement,M=D.querySelector(".rg[data-p]"),gal=M&&M.querySelector(".gal");if(!gal)return;
var LANG=(H.lang||"en").slice(0,2),RTL=H.dir==="rtl",reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var T={en:{view:"Enlarged view",close:"Close",prev:"Previous picture",next:"Next picture",zoom:"Zoom",zin:"Zoom in",zout:"Zoom out",hint:"Pinch or double-tap to zoom",gold:"Gold",w:"White gold",y:"Yellow gold",r:"Rose gold",film:"Film",share:"Share",copy:"Copy link",done:"Copied",mail:"Email",more:"More",save:"Save picture",fail:"Press and hold to copy",x:"X"},
he:{view:"תצוגה מוגדלת",close:"סגירה",prev:"התמונה הקודמת",next:"התמונה הבאה",zoom:"הגדלה",zin:"להגדיל",zout:"להקטין",hint:"צביטה או הקשה כפולה להגדלה",gold:"זהב",w:"זהב לבן",y:"זהב צהוב",r:"זהב ורוד",film:"סרט",share:"שיתוף",copy:"העתקת קישור",done:"הועתק",mail:"אימייל",more:"עוד",save:"שמירת תמונה",fail:"לחצו לחיצה ארוכה להעתקה",x:"X"},
ar:{view:"عرض مكبّر",close:"إغلاق",prev:"الصورة السابقة",next:"الصورة التالية",zoom:"التكبير",zin:"تكبير",zout:"تصغير",hint:"قرّبوا بإصبعين أو انقروا مرتين للتكبير",gold:"الذهب",w:"ذهب أبيض",y:"ذهب أصفر",r:"ذهب وردي",film:"فيلم",share:"مشاركة",copy:"نسخ الرابط",done:"تم النسخ",mail:"البريد",more:"المزيد",save:"حفظ الصورة",fail:"اضغطوا مطولًا للنسخ",x:"X"}}[LANG]||0;
if(!T)return;
var GOLD={w:"white",y:"yellow",r:"rose"},gold=function(){return M.getAttribute("data-g")||"w"},NAME=(M.querySelector("h1")||{}).innerHTML||"";
var svg=function(p,c){return'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"'+(c?' class="fl"':"")+">"+p+"</svg>"},X='<path d="M5 5l14 14M19 5 5 19"/>';
var el=function(t,c,h){var e=D.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
var golds=function(){return'<div class="gs" role="group" aria-label="'+T.gold+'">'+["w","y","r"].map(function(g){return'<button type="button" data-g="'+g+'" aria-label="'+T[g]+'" title="'+T[g]+'"><i class="'+g+'"></i></button>'}).join("")+"</div>"};
var press=function(box){[].forEach.call(box.querySelectorAll(".gs button"),function(b){b.setAttribute("aria-pressed",b.getAttribute("data-g")===gold())})};
/* the page's own button changes the gold: the gallery, the address and the inquiry follow it */
var turn=function(g){var b=M.querySelector('.g3 button[data-m="'+g+'"]');if(b&&g!==gold())b.click()};
/* focus stays inside whatever is open */
function trap(box,e){if(e.key!=="Tab")return;var f=[].filter.call(box.querySelectorAll("button,a[href],input"),function(n){return n.offsetParent!==null&&n.tabIndex>=0});if(!f.length)return;var a=f[0],z=f[f.length-1];if(!box.contains(D.activeElement)){e.preventDefault();a.focus()}else if(e.shiftKey&&D.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&D.activeElement===z){e.preventDefault();a.focus()}}
/* the phone's back button closes what is open instead of leaving the page */
var pushed=null;
function push(shut){pushed=shut;try{history.pushState({sv75:1},"",location.href)}catch(e){}}
function pop(){if(!pushed)return;pushed=null;var u=location.href;try{if(history.state&&history.state.sv75){keep=u;history.back()}}catch(e){}}
var keep=null;
addEventListener("popstate",function(){var u=keep||(pushed?here:null);keep=null;if(u&&u!==location.href)try{history.replaceState(history.state,"",u)}catch(e){}if(pushed){var f=pushed;pushed=null;f(true)}});
var here=location.href;setInterval(function(){if(pushed)here=location.href},400);

/* ---------- the enlarged view ---------- */
var V=null,Q=[],st,tr,thumbs,rng,hint,cur=0,W=0,HH=0,B=0,cx=0,cy=0,GAP=28,back=null,open=false,MAX=4,K=2;
/* s: scale of the picture, x y: where its centre is drawn away from the stage's centre; t*: where it is going */
var s=1,x=0,y=0,ts=1,tx=0,ty=0,tk=0,ttk=0,dy0=0,tdy=0,raf=0,last=0,held=false,vx=0,vy=0;
function build(){V=el("div","ev75");V.hidden=true;V.setAttribute("role","dialog");V.setAttribute("aria-modal","true");V.setAttribute("aria-label",T.view);
V.innerHTML='<div class="st" tabindex="-1"><div class="tr"></div></div><div class="hd"><b>'+NAME+"</b>"+golds()+'</div><button type="button" class="x" aria-label="'+T.close+'">'+svg(X)+'</button><button type="button" class="ar p" aria-label="'+(RTL?T.next:T.prev)+'">'+svg('<path d="M15 4 7 12l8 8"/>')+'</button><button type="button" class="ar n" aria-label="'+(RTL?T.prev:T.next)+'">'+svg('<path d="m9 4 8 8-8 8"/>')+'</button><div class="zm"><button type="button" data-z="1" aria-label="'+T.zin+'">'+svg('<path d="M12 5v14M5 12h14"/>')+'</button><div class="rl"><input type="range" min="0" max="100" step="1" value="0" aria-label="'+T.zoom+'"></div><button type="button" data-z="-1" aria-label="'+T.zout+'">'+svg('<path d="M5 12h14"/>')+'</button></div><p class="ht" aria-hidden="true">'+T.hint+'</p><div class="th"></div>';
D.body.appendChild(V);st=V.querySelector(".st");tr=V.querySelector(".tr");thumbs=V.querySelector(".th");rng=V.querySelector("input");hint=V.querySelector(".ht");
V.querySelector(".x").addEventListener("click",function(){shut()});
V.querySelector(".ar.p").addEventListener("click",function(){go(RTL?1:-1)});V.querySelector(".ar.n").addEventListener("click",function(){go(RTL?-1:1)});
V.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(b.hasAttribute("data-z"))zoom(ts*(b.getAttribute("data-z")>0?1.5:1/1.5),cx,cy);else if(b.hasAttribute("data-i"))to(+b.getAttribute("data-i"));else if(b.hasAttribute("data-g"))turn(b.getAttribute("data-g"))});
rng.addEventListener("input",function(){zoom(Math.pow(MAX,rng.value/100),cx,cy,true)});
st.addEventListener("pointerdown",down);st.addEventListener("pointermove",move);st.addEventListener("pointerup",up);st.addEventListener("pointercancel",up);st.addEventListener("lostpointercapture",up);
st.addEventListener("wheel",wheel,{passive:false});V.addEventListener("touchmove",function(e){if(!e.target.closest(".th,.zm"))e.preventDefault()},{passive:false});
["gesturestart","gesturechange"].forEach(function(n){V.addEventListener(n,function(e){e.preventDefault()},{passive:false})});
new MutationObserver(function(){press(V);if(open)fresh()}).observe(M,{attributes:true,attributeFilter:["data-g","data-s"]});
addEventListener("resize",function(){if(open){size();settle(true)}});
D.addEventListener("keydown",keys,true)}
function slides(){return[].filter.call(gal.querySelectorAll(".sl"),function(q){return q.offsetParent!==null})}
/* the name of the photograph now shown on the page, without its width */
function stem(sl){var im=[].filter.call(sl.querySelectorAll("img"),function(i){return i.getAttribute("src")}).pop();var u=im.src,g=gold();return u.replace(/-(?:640|900|1254)\.webp.*$/,"").replace(/-[wyr]-([a-z0-9]+)$/,"-"+g+"-$1")}
function sharp(u){return u.replace(/\/p7[34]\/g\//,"/p74/z/")+".webp"}
function fill(){tr.textContent="";thumbs.textContent="";Q=slides().map(function(sl,i){var v=sl.querySelector("video"),box=el("div","im"),q={sl:sl,box:box,film:!!v,ok:false,hi:null,u:""},b=el("button",v?"fl":"");b.type="button";b.setAttribute("data-i",i);
var im=el("img");im.alt="";im.decoding="async";
if(v){im.src=v.poster;b.setAttribute("aria-label",T.film)}else{q.u=stem(sl);im.src=q.u+"-640.webp";b.setAttribute("aria-label",(sl.querySelector("img")||{}).alt||String(i+1))}
b.appendChild(im);thumbs.appendChild(b);q.th=im;tr.appendChild(box);return q})}
/* another gold: every picture is changed where it stands, the reader's zoom stays */
function fresh(){Q.forEach(function(q,i){if(q.film)return;var u=stem(q.sl);if(u===q.u)return;q.u=u;q.th.src=u+"-640.webp";if(q.ok){q.ok=false;q.hi=null;put(i,true)}})}
function put(i,over){var q=Q[i];if(!q||q.ok)return;q.ok=true;
if(q.film){var v=el("video"),o=q.sl.querySelector("video");v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute("playsinline","");v.poster=o.poster;v.src=o.getAttribute(innerWidth<900?"data-src-sm":"data-src")||o.src;v.setAttribute("aria-label",o.getAttribute("aria-label")||"");q.box.appendChild(v);return}
var a=el("img"),old=[].slice.call(q.box.children),u=q.u;a.alt=(q.sl.querySelector("img")||{}).alt||"";a.draggable=false;a.src=u+"-1254.webp";
var ready=function(){if(q.u!==u)return;q.box.appendChild(a);old.forEach(function(o){o.remove()});if(i===cur)crisp(i)};
if(over&&a.decode)a.decode().then(ready,ready);else{q.box.appendChild(a);if(i===cur)crisp(i)}}
/* the sharper photograph comes in over the first once it is ready */
function crisp(i){var q=Q[i];if(!q||q.film||q.hi===q.u)return;var u=q.hi=q.u,h=el("img","hi");h.alt="";h.draggable=false;h.src=sharp(u);(h.decode?h.decode():Promise.resolve()).then(function(){if(q.u!==u||!q.box.isConnected)return;q.box.appendChild(h);h.offsetWidth;h.classList.add("on")},function(){})}
function size(){W=st.clientWidth;HH=st.clientHeight;var small=matchMedia("(max-width:860px),(pointer:coarse)").matches,low=thumbs.offsetHeight+(small?32:36),top=small?(HH<430?0:60):0;B=Math.round(Math.min(W,HH-low-top));cx=W/2;cy=top+(HH-low-top)/2;
Q.forEach(function(q){var w=B,h=B;if(q.film){w=Math.min(W-(small?0:220),(HH-low-top)*16/9);h=Math.min(HH-low-top,w)}q.w=w;q.h=h;q.box.style.width=w*K+"px";q.box.style.height=h*K+"px"})}
function lim(z){var m=Math.max(0,(B*z-W)/2),a=B*z>HH?(B*z-HH)/2:0;return[m,a]}
function draw(){tr.style.transform="translate3d("+tk+"px,0,0)";Q.forEach(function(q,i){var o=(RTL?cur-i:i-cur)*(W+GAP),me=i===cur,z=me?s:1;q.box.style.visibility=Math.abs(i-cur)<2?"visible":"hidden";
q.box.style.transform="translate("+(cx+o+(me?x:0)-q.w*z/2)+"px,"+(cy+(me?y+dy0:0)-q.h*z/2)+"px) scale("+z/K+")"});
var p=Math.min(1,Math.abs(dy0)/320);V.style.backgroundColor=p?"rgba(246,246,246,"+(1-p*.75)+")":"";
V.classList.toggle("deep",ts>1.04);st.classList.toggle("z",ts>1.04);if(D.activeElement!==rng||!held)rng.value=100*Math.log(Math.max(1,ts))/Math.log(MAX)}
function step(t){raf=0;var d=Math.min(40,t-last||16);last=t;var k=reduce?1:1-Math.exp(-d/62),mv=0;
if(!held&&(Math.abs(vx)>.01||Math.abs(vy)>.01)&&ts>1){tx+=vx*d;ty+=vy*d;var f=Math.exp(-d/260);vx*=f;vy*=f;if(Math.abs(vx)<.01)vx=0;if(Math.abs(vy)<.01)vy=0;clamp();mv=1}
var e=[ts-s,tx-x,ty-y,ttk-tk,tdy-dy0];s+=e[0]*k;x+=e[1]*k;y+=e[2]*k;tk+=e[3]*(reduce?1:1-Math.exp(-d/80));dy0+=e[4]*k;
if(Math.abs(e[0])<.0008&&Math.abs(e[1])<.15&&Math.abs(e[2])<.15&&Math.abs(e[3])<.3&&Math.abs(e[4])<.3){s=ts;x=tx;y=ty;tk=ttk;dy0=tdy}else mv=1;
draw();if(mv||held)run()}
function run(){if(!raf){raf=requestAnimationFrame(function(t){if(!last||t-last>100)last=t-16;step(t)})}}
function clamp(){var l=lim(ts);if(Math.abs(tx)>l[0]){tx=Math.sign(tx)*l[0];vx=0}if(Math.abs(ty)>l[1]){ty=Math.sign(ty)*l[1];vy=0}}
function settle(now){ts=Math.min(MAX,Math.max(1,ts));if(ts<1.02){ts=1;tx=ty=0}clamp();ttk=0;tdy=0;if(now){s=ts;x=tx;y=ty;tk=0;dy0=0;draw()}else run()}
/* closer around one point: what is under the finger stays under it */
function zoom(z,px,py,now){if(Q[cur].film)return;z=Math.min(MAX,Math.max(1,z));var r=z/ts,ox=px-cx,oy=py-cy;tx=ox-(ox-tx)*r;ty=oy-(oy-ty)*r;ts=z;vx=vy=0;if(z<=1.001)tx=ty=0;clamp();seen();run()}
function seen(){hint.classList.remove("on")}
function mark(){[].forEach.call(thumbs.children,function(b,i){b.setAttribute("aria-current",i===cur);if(i===cur&&thumbs.scrollWidth>thumbs.clientWidth){var l=b.offsetLeft-(thumbs.clientWidth-b.offsetWidth)/2;thumbs.scrollTo({left:l,behavior:reduce?"auto":"smooth"})}});V.classList.toggle("flm",Q[cur].film);st.classList.toggle("f",Q[cur].film);
Q.forEach(function(q,i){var v=q.box.querySelector("video");if(!v)return;if(i===cur){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})}
function to(i,from){i=(i+Q.length)%Q.length;if(i===cur&&from==null){settle();return}var d=i-cur;if(Q.length>2&&Math.abs(d)===Q.length-1)d=-Math.sign(d);
/* the new picture enters from its own side, wherever the reader's finger left the row */
cur=i;ts=s=1;tx=ty=x=y=vx=vy=0;tdy=dy0=0;var side=(RTL?-1:1)*Math.sign(d)*(W+GAP);tk=(from||0)+side;ttk=0;
if(Math.abs(d)>1||(cur===0&&d>0)||(cur===Q.length-1&&d<0))tk=(from||0)+Math.sign(side)*Math.min(140,Math.abs(side));
put(cur);put((cur+1)%Q.length);put((cur-1+Q.length)%Q.length);crisp(cur);mark();draw();run()}
function go(d){to(cur+d)}
/* hands */
var P=new Map(),g0=null,tapT=0,tapX=0,tapY=0,one=0;
function mid(){var a=[].concat(Array.from(P.values()));return a.length<2?{x:a[0].x,y:a[0].y,d:0}:{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2,d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}}
function start(){var m=mid();g0={x:m.x,y:m.y,d:m.d,s:s,ox:x,oy:y,mode:P.size>1?"pinch":ts>1.02?"pan":"?",tk:tk,moved:g0&&g0.moved||P.size>1,t:performance.now()};ts=s;tx=x;ty=y;vx=vy=0}
function down(e){if(e.button)return;st.setPointerCapture&&st.setPointerCapture(e.pointerId);if(!P.size)g0=null;P.set(e.pointerId,{x:e.clientX,y:e.clientY,t:e.timeStamp});held=true;clearTimeout(one);start();if(ts>1.02)st.classList.add("g");e.preventDefault()}
function move(e){var p=P.get(e.pointerId);if(!p)return;var dt=Math.max(1,e.timeStamp-p.t),dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;p.t=e.timeStamp;var m=mid(),ax=m.x-g0.x,ay=m.y-g0.y,film=Q[cur].film;
if(!g0.moved&&Math.hypot(ax,ay)<(e.pointerType==="mouse"?4:8))return;if(!g0.moved){g0.moved=true;seen()}
if(g0.mode==="?")g0.mode=Math.abs(ax)>=Math.abs(ay)?"row":"off";
if(g0.mode==="pinch"){if(film||!g0.d)return;var z=g0.s*m.d/g0.d;if(z<1)z=1-(1-z)*.45;if(z>MAX)z=MAX+(z-MAX)*.25;var r=z/g0.s,ox=g0.x-cx,oy=g0.y-cy;s=ts=z;x=tx=m.x-cx-(ox-g0.ox)*r;y=ty=m.y-cy-(oy-g0.oy)*r}
else if(g0.mode==="pan"){var l=lim(s),nx=g0.ox+ax,ny=g0.oy+ay,soft=function(v,m){return Math.abs(v)>m?Math.sign(v)*(m+(Math.abs(v)-m)*.32):v};x=tx=soft(nx,l[0]);y=ty=soft(ny,l[1]);vx=vx*.6+dx/dt*.4;vy=vy*.6+dy/dt*.4}
else if(g0.mode==="row"){tk=ttk=g0.tk+ax;vx=vx*.6+dx/dt*.4}
else if(g0.mode==="off"&&e.pointerType!=="mouse"){dy0=tdy=ay;vy=vy*.6+dy/dt*.4}
run()}
function up(e){if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(P.size){start();return}held=false;st.classList.remove("g");var g=g0,m=g.mode;if(!g.moved&&e.type==="pointerup"){tap(e);return}
if(e.type==="pointercancel"){vx=vy=0;settle();return}
if(m==="row"){var far=tk,q=Math.abs(vx)>.35||Math.abs(far)>W*.22,d=q&&(Math.sign(vx||far)===Math.sign(far)||Math.abs(vx)<.35)?-Math.sign(far)*(RTL?-1:1):0;vx=vy=0;if(d&&Q.length>1)to(cur+d,far);else settle();return}
if(m==="off"){var f=Math.abs(dy0)>110||Math.abs(vy)>.6;vx=vy=0;if(f&&e.pointerType!=="mouse")shut();else settle();return}
if(m==="pinch"){vx=vy=0}
if(m==="pan"&&reduce)vx=vy=0;
var ov=ts;if(ts<1||ts>MAX){ts=Math.min(MAX,Math.max(1,ts))}settle()}
/* one press with a mouse goes closer to that point, another goes back; on a phone two quick touches do */
function tap(e){settle();if(Q[cur].film)return;var px=e.clientX,py=e.clientY;if(e.pointerType==="mouse"){if(e.target.closest&&true)ts>1.04?zoom(1,cx,cy):zoom(2.4,px,py);return}
var n=performance.now();if(n-tapT<320&&Math.hypot(px-tapX,py-tapY)<44){tapT=0;ts>1.04?zoom(1,cx,cy):zoom(2.6,px,py)}else{tapT=n;tapX=px;tapY=py}}
var swp=0;
function wheel(e){e.preventDefault();if(held)return;var k=e.deltaMode===1?18:1,dx=e.deltaX*k,dy=e.deltaY*k;
if(!e.ctrlKey&&ts<=1.02&&Math.abs(dx)>Math.abs(dy)*1.4){var n=performance.now();if(Math.abs(dx)>14&&n-swp>620){swp=n;go((dx>0?1:-1)*(RTL?-1:1))}return}
if(!e.ctrlKey&&ts>1.02&&Math.abs(dx)>Math.abs(dy)*1.4){tx-=dx;clamp();run();return}
zoom(ts*Math.exp(-Math.max(-90,Math.min(90,dy))*(e.ctrlKey?.012:.0034)),e.clientX,e.clientY)}
function keys(e){if(!open)return;var k=e.key;trap(V,e);if(k==="Escape"){e.preventDefault();e.stopPropagation();shut()}else if((k==="ArrowRight"||k==="ArrowLeft")&&e.target!==rng){e.preventDefault();e.stopPropagation();if(ts>1.04){tx+=k==="ArrowRight"?-120:120;clamp();run()}else go((k==="ArrowRight"?1:-1)*(RTL?-1:1))}else if((k==="ArrowUp"||k==="ArrowDown")&&ts>1.04&&e.target!==rng){e.preventDefault();ty+=k==="ArrowDown"?-120:120;clamp();run()}else if(k==="+"||k==="="){zoom(ts*1.5,cx,cy)}else if(k==="-"){zoom(ts/1.5,cx,cy)}else if(k==="0")zoom(1,cx,cy)}
function show(sl){if(!V)build();clearTimeout(closing);var img=sl.querySelector("img"),r=(img||sl).getBoundingClientRect();back=sl.querySelector("button")||D.activeElement;fill();cur=Math.max(0,Q.findIndex(function(q){return q.sl===sl}));V.hidden=false;H.classList.add("vwon");open=true;press(V);size();ts=1;tx=ty=tk=ttk=dy0=tdy=vx=vy=0;
put(cur);
/* it opens out of the picture that was pressed */
if(!reduce&&!Q[cur].film&&r.width){s=r.width/B;x=r.left+r.width/2-cx;y=r.top+r.height/2-cy}else{s=1;x=y=0}
draw();mark();V.offsetWidth;V.classList.add("in");last=0;run();st.focus({preventScroll:true});
setTimeout(function(){if(!open)return;put((cur+1)%Q.length);put((cur-1+Q.length)%Q.length)},260);
if(matchMedia("(pointer:coarse)").matches&&!Q[cur].film){var known=0;try{known=sessionStorage.getItem("sv75hint");sessionStorage.setItem("sv75hint","1")}catch(e){}if(!known){setTimeout(function(){if(open&&ts===1)hint.classList.add("on")},500);setTimeout(seen,3600)}}
push(shut)}
var closing=0;
function shut(popped){if(!open)return;open=false;var i=cur;if(!popped)pop();else pushed=null;H.classList.remove("vwon");V.classList.remove("in");P.clear();held=false;
/* on a phone the row on the page stands on the same picture */
if(gal.scrollWidth>gal.clientWidth+4)gal.scrollBy({left:Q[i].sl.getBoundingClientRect().left-gal.getBoundingClientRect().left,behavior:"instant"});
Q.forEach(function(q){var v=q.box.querySelector("video");if(v)v.pause()});if(back)back.focus({preventScroll:true});closing=setTimeout(function(){if(open)return;V.hidden=true;tr.textContent="";V.style.backgroundColor=""},reduce?0:230)}

/* ---------- sharing ---------- */
var Z=null,zb=null,zo=false,zt=0,nice=function(){var d=el("div","",NAME);return d.textContent.replace(/\s+/g," ").trim().replace(/^SILAVU\s+/,"")};
var SL=(location.pathname.match(/\/jewellery\/([^\/]+)\/?/)||[])[1]||"";
/* every link leads to the page of this piece, in this gold, that shows its own picture in the message (…/s/<piece>-<gold>/), and says where it was sent from */
function link(way){var plain=M.getAttribute("data-s")==="p",u=new URL(location.pathname.replace(/\/jewellery\/[^\/]+\/?.*$/,"/s/"+SL+(plain?"-plain":"")+"-"+GOLD[gold()]+"/"),location.origin);if(way)u.search="?utm_source="+way+"&utm_medium=share&utm_campaign="+SL;return u.href}
function pic(){var f=slides()[0];return stem(f)}
function big(){return pic()+"-1254.webp"}
function text(){return"SILAVU "+nice()+", "+T[gold()]}
var WA='<path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 1.8a8.2 8.2 0 017 12.5l-.2.3.7 2.7-2.8-.7-.3.2A8.2 8.2 0 1112 3.8zm-3 4.4c-.2 0-.5 0-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.2 5 4.4 2.5 1 3 .8 3.5.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3l-2-1c-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.2-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5L9.8 8.6c-.2-.4-.4-.4-.5-.4H9z"/>',FB='<path d="M13.5 21.5v-8h2.7l.4-3.2h-3.1V8.3c0-.9.3-1.5 1.6-1.5h1.7V4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.3H7.7v3.2h2.7v8h3.1z"/>',PI='<path d="M12 2a10 10 0 00-3.6 19.3c-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.6 1.3 1.4 0 .9-.5 2.1-.8 3.3-.2 1 .5 1.8 1.5 1.8 1.8 0 3.1-1.9 3.1-4.6 0-2.4-1.7-4.1-4.2-4.1-2.9 0-4.5 2.1-4.5 4.4 0 .9.3 1.8.8 2.3.1.1.1.2.1.3l-.3 1.2c0 .2-.2.2-.4.1-1.2-.6-2-2.4-2-3.9 0-3.2 2.3-6.1 6.6-6.1 3.5 0 6.2 2.5 6.2 5.8 0 3.4-2.2 6.2-5.2 6.2-1 0-2-.5-2.3-1.2l-.6 2.4c-.2.9-.8 2-1.2 2.7A10 10 0 1012 2z"/>',XX='<path d="M17.6 3.5h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3-5.6 6.3H2.100l7.200-8.200L1.700 3.500H8l4.400 5.800zm-1.100 16.200h1.700L7.200 5.200H5.400z"/>',ML='<path d="M3.500 6h17v12.500h-17zM3.500 6.500l8.500 6.500 8.500-6.500"/>',MO='<path d="M12 3v12M7.500 7.500 12 3l4.500 4.500M5 13v7h14v-7"/>';
var NAT=!!navigator.share;
function mk(){Z=el("div","sh75");Z.hidden=true;Z.setAttribute("role","dialog");Z.setAttribute("aria-modal","true");Z.setAttribute("aria-label",T.share);
var li=function(k,n,p,f){return'<li><a data-w="'+k+'" href="#" target="_blank" rel="noopener noreferrer"><span>'+svg(p,f)+"</span>"+n+"</a></li>"};
Z.innerHTML='<div class="bk"></div><div class="cd"><div class="pc"></div><div class="bd"><div class="rw"><div><h2>'+NAME+'</h2></div></div><p aria-live="polite"></p><ul>'+li("whatsapp","WhatsApp",WA,1)+li("facebook","Facebook",FB,1)+li("pinterest","Pinterest",PI,1)+li("x",T.x,XX,1)+li("email",T.mail,ML)+(NAT?'<li><button type="button" data-w="native"><span>'+svg(MO)+"</span>"+T.more+"</button></li>":'<li><a data-w="save" download><span>'+svg('<path d="M12 4v11M7.500 10.500 12 15l4.500-4.500M5 19.500h14"/>')+"</span>"+T.save+"</a></li>")+'</ul><div class="cp"><output></output><button type="button" data-w="copy">'+T.copy+'</button></div></div><button type="button" class="x" aria-label="'+T.close+'">'+svg(X)+"</button></div>";
var rw=Z.querySelector(".rw");rw.insertAdjacentHTML("beforeend",golds());D.body.appendChild(Z);
Z.addEventListener("click",function(e){if(e.target.closest(".x,.bk")){hide();return}var g=e.target.closest("[data-g]");if(g){turn(g.getAttribute("data-g"));return}var w=e.target.closest("[data-w]");if(!w)return;var k=w.getAttribute("data-w");if(k==="native"){native();return}if(k==="copy"){copy();return}if(k==="email")w.removeAttribute("target");note(k)});
new MutationObserver(function(){if(zo)sync()}).observe(M,{attributes:true,attributeFilter:["data-g","data-s"]});
D.addEventListener("keydown",function(e){if(!zo)return;trap(Z,e);if(e.key==="Escape"){e.preventDefault();e.stopPropagation();hide()}},true)}
/* kept where the house's measuring tool, once there is one, reads it */
function note(k){(window.dataLayer=window.dataLayer||[]).push({event:"share",method:k,content_type:"product",item_id:SL,item_variant:GOLD[gold()]});}
function sync(){press(Z);var t=text(),q=encodeURIComponent,W_={whatsapp:"https://api.whatsapp.com/send?text="+q(t+"\n"+link("whatsapp")),facebook:"https://www.facebook.com/sharer/sharer.php?u="+q(link("facebook")),pinterest:"https://www.pinterest.com/pin/create/button/?url="+q(link("pinterest"))+"&media="+q(big())+"&description="+q(t),x:"https://twitter.com/intent/tweet?text="+q(t)+"&url="+q(link("x")),email:"mailto:?subject="+q(t)+"&body="+q(t+"\n"+link("email")),save:card()};
[].forEach.call(Z.querySelectorAll("a[data-w]"),function(a){a.href=W_[a.getAttribute("data-w")]});Z.querySelector(".bd>p").textContent=T[gold()];Z.querySelector("output").textContent=link().replace(/^https?:\/\//,"");
var pc=Z.querySelector(".pc"),n=el("img","go"),u=pic();n.alt=text();n.src=u+"-900.webp";var set=function(){var o=[].slice.call(pc.children);if(o.length&&o[o.length-1].src===n.src)return;pc.appendChild(n);n.offsetWidth;n.classList.remove("go");setTimeout(function(){o.forEach(function(i){i.remove()})},320)};n.decode?n.decode().then(set,set):set();file()}
/* the photograph itself goes with the message where the phone allows it */
var F=null,Fu="";
function file(){if(!NAT||!navigator.canShare)return;var u=card();if(u===Fu)return;Fu=u;F=null;fetch(u).then(function(r){return r.ok?r.blob():null}).then(function(b){if(b&&Fu===u){var f=new File([b],"silavu-"+SL+".jpg",{type:"image/jpeg"});if(navigator.canShare({files:[f]}))F=f}}).catch(function(){})}
function card(){return pic().replace(/\/p7[34]\/g\/.*$/,"/p74/s/")+SL+(M.getAttribute("data-s")==="p"?"-plain":"")+"-"+GOLD[gold()]+".jpg"}
function native(){var o={title:text(),text:text(),url:link("share")};if(F)o={files:[F],title:text(),text:text()+"\n"+link("share")};note("native");navigator.share(o).catch(function(){})}
function copy(){var b=Z.querySelector('[data-w="copy"]'),done=function(){b.textContent=T.done;clearTimeout(zt);zt=setTimeout(function(){b.textContent=T.copy},1900)},u=link("link");note("copy");
var old=function(){var i=el("textarea");i.value=u;i.setAttribute("readonly","");i.style.cssText="position:fixed;top:0;opacity:0";Z.appendChild(i);i.select();i.setSelectionRange(0,9999);var k=false;try{k=D.execCommand("copy")}catch(e){}i.remove();b.focus({preventScroll:true});if(k)done()};
if(navigator.clipboard&&isSecureContext)navigator.clipboard.writeText(u).then(done,old);else old()}
function ask(b){if(!Z)mk();zb=b;Z.hidden=false;zo=true;H.classList.add("vwon");Z.querySelector(".cd").scrollTop=0;sync();Z.offsetWidth;Z.classList.add("in");Z.querySelector(".x").focus({preventScroll:true});push(hide)}
function hide(popped){if(!zo)return;zo=false;if(popped!==true)pop();H.classList.remove("vwon");Z.classList.remove("in");if(zb)zb.focus({preventScroll:true});setTimeout(function(){if(!zo)Z.hidden=true},280)}

window.addEventListener("click",function(e){var t=e.target;if(!t.closest)return;var b=t.closest(".rg .sl button"),h=!b&&t.closest(".sh69b"),f=!b&&!h&&t.closest(".rg .sl.film");if(!b&&!h&&!f)return;e.preventDefault();e.stopImmediatePropagation();if(h)ask(h);else show((b||f).closest(".sl"))},true);
/* a ring size measured in the guide is remembered here */
var rs=M.querySelector(".rs73");if(rs)try{var z=JSON.parse(localStorage.getItem("silavu.size75.ring")||"null");if(z&&z.eu)rs.textContent={en:"Your size: US "+z.us,he:"המידה שלכם: "+z.il,ar:"مقاسكم: "+z.eu+" (EU)"}[LANG]}catch(e){}
/* what the enlarged view will need first is fetched when the hand comes near */
gal.addEventListener("pointerover",function(e){var q=e.target.closest(".sl");if(!q||q.film75||!q.querySelector("button"))return;q.film75=1;var i=new Image;i.src=stem(q)+"-1254.webp"},{passive:true});
})();
