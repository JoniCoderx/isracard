/* the two measuring tools of the guide: one step at a time */
(function(){"use strict";
var M=document.querySelector(".g75[data-tool]");if(!M)return;var A=function(s,r){return[].slice.call((r||M).querySelectorAll(s))},Q=function(s){return M.querySelector(s)};
var ring=M.getAttribute("data-tool")==="ring",KEY=ring?"silavu.size75.ring":"silavu.size75.wrist",way=[],now="0",C=54.3,W=16,SC=A(".sc"),bar=A(".pr i"),bk=Q(".bk button:not(.tn)"),ba=Q(".bk a"),qs=new URLSearchParams(location.search);
var get=function(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}},put=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
var DEPTH={"0":1,card:2,lay:3,how:2,mm:3,end:9};
function show(n,back){if(!back)way.push(now);now=n;SC.forEach(function(s){s.hidden=s.getAttribute("data-s")!==n});bar.forEach(function(i,k){i.classList.toggle("on",k<DEPTH[n])});bk.hidden=n==="0";ba.hidden=n!=="0";scrollTo({top:0,behavior:"instant"});paint();var h=SC.filter(function(s){return!s.hidden})[0].querySelector("h1,h2");if(way.length||back)h.focus({preventScroll:true});h.style.outline="none"}
function go(n){if(n==="0"){way=[];show("0",true);return}show(n);try{history.pushState({g75:n},"")}catch(e){}}
bk.addEventListener("click",function(){history.state&&history.state.g75?history.back():show(way.pop()||"0",true)});
addEventListener("popstate",function(e){show(e.state&&e.state.g75||"0",true)});
M.addEventListener("click",function(e){var b=e.target.closest("[data-to]");if(b)go(b.getAttribute("data-to"))});
/* the sliders, their two buttons (held, they keep going) */
A(".sl input").forEach(function(i){i.addEventListener("input",function(){take(i);paint()})});
A(".sl button").forEach(function(b){var i=document.getElementById(b.getAttribute("data-for")),t=0,d=+b.getAttribute("data-by"),step=function(){i.value=(+i.value+d*(i.id==="k"?2:+i.step)).toFixed(2);take(i);paint()},stop=function(){clearTimeout(t)};
b.addEventListener("pointerdown",function(e){if(e.button)return;step();stop();var f=function(){step();t=setTimeout(f,55)};t=setTimeout(f,420)});["pointerup","pointerleave","pointercancel"].forEach(function(n){b.addEventListener(n,stop)});b.addEventListener("click",function(e){if(!e.detail)step()});b.addEventListener("contextmenu",function(e){e.preventDefault()})});
var I=function(k){return document.getElementById(k)};
/* how many CSS pixels one millimeter takes on this screen: a fair first guess, then what the card says */
var tall=innerWidth<700,ua=navigator.userAgent,guess=/iPad/.test(ua)?5.2:tall?6.05:/Mac/.test(ua)?5.02:3.78,cal=get("silavu.size75.px"),P=cal&&cal.w===screen.width&&cal.r===devicePixelRatio?cal.p:guess,CW=tall?53.98:85.6,CH=tall?85.6:53.98,PX0=3,PX1=8.4;
if(tall)PX1=Math.min(8.4,(innerWidth-8)/CW);
function take(i){if(i.id==="k"){P=PX0+(PX1-PX0)*i.value/1000;put("silavu.size75.px",{p:P,w:screen.width,r:devicePixelRatio})}else if(i.id==="d")C=i.value*Math.PI;else if(i.id==="c")C=+i.value;else if(i.id==="w")W=+i.value}
function frac(s){if(s<0)return"–";var w=Math.floor(s),r=s-w;return(w||(r?"":"0"))+(r===.25?"¼":r===.5?"½":r===.75?"¾":"")}
function uk(i){if(i<0)return"–";var w=Math.floor(i),h=i-w?"½":"";return w<=25?String.fromCharCode(65+w)+h:"Z+"+(w-25)+h}
function sizes(c){var eu=Math.round(c);return{eu:eu,il:eu-40,us:frac(Math.round((c/Math.PI-11.63)/.8128*4)/4),uk:uk(Math.round((c-37.5)/1.25*2)/2)}}
function fill(i){i.style.setProperty("--v",((i.value-i.min)/(i.max-i.min)*100).toFixed(2)+"%")}
/* the strip on its ruler: what is under the thumb and what is read agree */
function ruler(){var s=Q(".ru"),x0=26,k=8.2,h="",i;for(i=0;i<=80;i++){h+='<path class="'+(i%5?"t":"")+'" d="M'+(x0+i*k).toFixed(1)+" 86v"+(i%10?i%5?11:17:25)+'"/>'+(i%10?"":'<text x="'+(x0+i*k)+'" y="134" text-anchor="middle" style="font:300 17px Jost,sans-serif;fill:currentColor;stroke:none">'+i+"</text>")}
var e=x0+C*k;s.innerHTML='<rect class="w" x="6" y="86" width="688" height="60" rx="2"/>'+h+'<rect class="p" x="'+x0+'" y="46" width="'+Math.min(660,C*k+46)+'" height="32"/><path d="M'+x0+" 46v32M"+x0+" 46H"+Math.min(686,e+46)+"M"+x0+" 78H"+Math.min(686,e+46)+'"/><path d="M'+e+' 36v52" stroke-width="3"/><path class="g" d="M'+x0+" 24H"+e+"M"+x0+" 17v14M"+e+' 17v14"/>'}
function paint(){A(".sl input").forEach(function(i){var v=i.id==="k"?(P-PX0)/(PX1-PX0)*1000:i.id==="d"?C/Math.PI:i.id==="c"?C:W;if(document.activeElement!==i||Math.abs(i.value-v)>+i.step)i.value=v;fill(i)});
if(ring){if(now==="card"){var c=Q(".cd"),w=Q(".cw");c.style.width=CW*P+"px";c.style.height=CH*P+"px";w.classList.toggle("pt",CH*P>w.clientHeight)}
if(now==="lay"){var o=Q(".rw i"),d=C/Math.PI*P;o.style.width=o.style.height=d.toFixed(2)+"px"}
if(now==="mm"){ruler();Q("output[for=c]").textContent=(Math.round(C*2)/2).toFixed(C%1?1:0).replace(/\.0$/,"")}
if(now==="end"){var z=sizes(C);A("[data-o]").forEach(function(e){e.textContent=z[e.getAttribute("data-o")]});var m=Q(".an").getAttribute("data-o"),a=Q("[data-wa]");a.href="https://wa.me/972534308866?text="+encodeURIComponent(a.getAttribute("data-wa").replace("%s",z[m])+(m==="eu"?"":" · EU "+z.eu));put(KEY,{c:Math.round(C*10)/10,eu:z.eu,il:z.il,us:z.us,uk:z.uk})}}
else{if(now==="0")Q("output").textContent=W.toFixed(1);else{A("[data-o]").forEach(function(e){var k=e.getAttribute("data-o");e.textContent=k==="w"?W.toFixed(1):(W+(k==="ch"?1.8:1.3)).toFixed(1)});put(KEY,{w:W});
/* back to the designer it came from, with the same design and this wrist */
var b=Q("[data-des]"),n=Math.min(20,Math.max(15,Math.round(W))),r=qs.get("ret")||"",g=qs.get("d")||"",u=/^test\d{2,3}\/((?:he|ar)\/)?$/.test(r)?b.getAttribute("data-des")+r:b.href.split(/[?#]/)[0];b.href=u+"?"+(/^[\w.\-]{1,200}$/.test(g)?"d="+g+"&":"")+(W>=14.5&&W<20.5?"wrist="+n+"&wx="+W.toFixed(1):"wx="+W.toFixed(1)+"&custom=1")+"#build"}}}
/* the circle and the ruler can be pulled themselves */
A(".rw,.ru").forEach(function(e){var x=null,v=0,ru=e.classList.contains("ru");e.addEventListener("pointerdown",function(q){x=q.clientX;v=C;e.setPointerCapture(q.pointerId)});e.addEventListener("pointermove",function(q){if(x===null)return;var k=ru?(q.clientX-x)/(e.clientWidth/700*8.2):(q.clientX-x)/P*2*Math.PI*.5;C=Math.min(78,Math.max(40,v+k));if(!ru)C=Math.min(25.4*Math.PI,Math.max(12.1*Math.PI,v+k));else C=Math.round(C*2)/2;paint()});["pointerup","pointercancel"].forEach(function(n){e.addEventListener(n,function(){x=null})})});
var old=get(KEY);if(old){if(ring&&old.c>=38&&old.c<=80)C=old.c;if(!ring&&old.w>=12&&old.w<=24)W=old.w}
var w0=+qs.get("w");if(!ring&&w0>=12&&w0<=24)W=w0;addEventListener("resize",paint);show("0",true);
})();
