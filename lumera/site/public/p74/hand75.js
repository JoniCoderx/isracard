/* on her hand, on her wrist: which ring, which bracelet. Every picture is ready before it is shown, and gives way to the next */
(function(){"use strict";
var J=document.getElementById("hd75");if(!J)return;var D=JSON.parse(J.textContent),A=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* one carat of each shape: length and width in millimetres */
var MM={round:[6.5,6.5],oval:[7.7,5.7],emerald:[7,5],radiant:[6.5,5.2],cushion:[5.7,5.5],princess:[5.5,5.5],pear:[8.5,5.5],marquise:[10,5],asscher:[5.5,5.5],heart:[6.5,6.5]};
var num=function(v){return(Math.round(v*10)/10).toLocaleString("en",{maximumFractionDigits:1})};
function num2(v){return(Math.round(v*100)/100).toLocaleString("en",{maximumFractionDigits:2})}
A(".hx75").forEach(function(X){
var k=X.getAttribute("data-k"),V=k==="vow",S=(V?D.V:D.T).s,Q=function(s){return X.querySelector(s)},box=Q(".hj75"),cam=Q(".hc75"),zb=Q(".hz75"),R=Q("input"),say=Q("[role=status]"),big=Q("[data-o=size]"),mm=Q("[data-o=mm]"),go=Q("[data-go]"),turn=0,live=false,had={},st={c:X.getAttribute("data-c"),s:+X.getAttribute("data-s"),g:X.getAttribute("data-g")};
var url=function(c,s,g){return"p74/h/"+(V?"v-":"t-")+c+"-"+Math.round(s*(V?100:10))+"-"+g+".webp"};
function fetch_(u){if(had[u])return had[u];var i=new Image;i.decoding="async";i.src=u;return had[u]=(i.decode?i.decode():new Promise(function(y){i.onload=i.onerror=y})).then(function(){return i},function(){return i})}
/* what one is likely to touch next is fetched while nothing else happens */
function near(){var i=S.indexOf(st.s),L=["w","y","r"].map(function(g){return url(st.c,st.s,g)});[i+1,i-1,i+2].forEach(function(j){if(S[j])L.push(url(st.c,S[j],st.g))});var go_=function(){if(!L.length)return;fetch_(L.shift()).then(function(){setTimeout(go_,30)})};(window.requestIdleCallback||setTimeout)(go_,{timeout:900})}
function words(){var z=Math.cbrt(st.s),d=MM[st.c];big.textContent=(V?num2(st.s):num(st.s))+" "+(V?D.u.ct:D.u.mm);mm.textContent=V&&d?(d[0]===d[1]?num(d[0]*z):num(d[0]*z)+" × "+num(d[1]*z))+" "+D.u.mm:"";R.setAttribute("aria-valuetext",big.textContent);R.style.setProperty("--p",S.indexOf(st.s)/(S.length-1));A("[data-c]",X).forEach(function(b){if(b.tagName==="BUTTON")b.setAttribute("aria-pressed",b.getAttribute("data-c")===st.c)});A("button[data-g]",X).forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-g")===st.g)});X.setAttribute("data-g",st.g);
var h=go.getAttribute("data-h")||go.getAttribute("href");go.setAttribute("data-h",h);var p=h.split("#");go.href=V?p[0]+"&vd="+st.c+"-"+Math.round(st.s*100)+"-"+st.g+"#"+p[1]:p[0]+"?d="+st.c+"-M_"+st.s+"_0_"+{w:"white",y:"yellow",r:"rose"}[st.g]+"#"+p[1]}
function text(){return[say.getAttribute("data-n"),D.cut[st.c],big.textContent,D.gold[st.g]].join(D.u.c)}
function show(quiet){var me=++turn;words();X.classList.add("wait");fetch_(url(st.c,st.s,st.g)).then(function(i){if(me!==turn)return;X.classList.remove("wait");var o=A("img",box),n=i.cloneNode();n.alt="";n.className="new";box.appendChild(n);n.offsetWidth;n.className="";setTimeout(function(){o.forEach(function(q){q.remove()})},calm?0:260);near()});if(!quiet)say.textContent=text()}
/* the camera: the whole photograph first, then close to the jewel; the small glass goes back and forth */
function come(v,quick){cam.classList.toggle("now",!!quick);X.classList.toggle("close",v);zb.setAttribute("aria-label",zb.getAttribute(v?"data-b":"data-a"));zb.setAttribute("aria-pressed",v)}
var asked=false;zb.addEventListener("click",function(){asked=true;come(!X.classList.contains("close"))});cam.addEventListener("click",function(){asked=true;come(!X.classList.contains("close"))});
function touch(){if(!X.classList.contains("close")){asked=true;come(true)}}
X.addEventListener("click",function(e){var b=e.target.closest("button[data-c],button[data-g]");if(!b)return;var c=b.getAttribute("data-c"),g=b.getAttribute("data-g");if(c)st.c=c;if(g)st.g=g;touch();show();if(c){var r=b.parentNode;if(r.scrollWidth>r.clientWidth+4)r.scrollBy({left:b.getBoundingClientRect().left+b.offsetWidth/2-r.getBoundingClientRect().left-r.clientWidth/2,behavior:calm?"auto":"smooth"})}});
R.addEventListener("input",function(){st.s=S[+R.value];touch();show(true)});R.addEventListener("change",function(){say.textContent=text()});
words();
/* nothing is fetched before the reader is a screen away */
function wake(){if(live)return;live=true;A("[data-l]",X).forEach(function(i){i.src=i.getAttribute("data-l");i.removeAttribute("data-l")});show(true)}
if(!("IntersectionObserver"in window)){wake();come(true,true);return}
new IntersectionObserver(function(es,o){if(es[es.length-1].isIntersecting){o.disconnect();wake()}},{rootMargin:"90% 0px"}).observe(X);
new IntersectionObserver(function(es,o){if(es[es.length-1].intersectionRatio<.6)return;o.disconnect();var n=Q(".hn75"),r=function(){setTimeout(function(){if(!asked)come(true,calm)},calm?0:650)};wake();(n.decode?n.decode():Promise.resolve()).then(r,r)},{threshold:[0,.6]}).observe(Q(".hs75"))});
/* the ring one built is written into the inquiry it leads to */
try{var nv=performance.getEntriesByType("navigation")[0]/* the form tidies the address as it opens: this is the one the page was asked for */,q=new URL(nv&&nv.name||location.href).searchParams.get("vd"),m=q&&q.match(/^([a-z]+)-(\d+)-([wyr])$/);if(m&&D.cut[m[1]]){var line=["VOW",D.cut[m[1]],num2(m[2]/100)+" "+D.u.ct,D.gold[m[3]]+D.k18].join(D.u.c),k=0,t=setInterval(function(){var f=document.getElementById("fMsg"),c=document.getElementById("cselTxt");if(f&&/VOW/.test(f.value)){clearInterval(t);var a=f.value.split("\n");if(a.length>1)a[1]=line;else a.push(line);f.value=a.join("\n");f.dispatchEvent(new Event("input",{bubbles:true}));if(c&&c.textContent)c.textContent=line}else if(++k>8&&f&&!f.value||k>60){clearInterval(t);if(f&&!f.value){f.value=line;f.dispatchEvent(new Event("input",{bubbles:true}))}}},150)}}catch(e){}
})();
