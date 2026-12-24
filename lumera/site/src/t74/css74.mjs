/* the jewellery page, the rings page and the pieces' pages. Only transforms, opacity and the canvas move */
export const CSS_PAGES = `
/* the phone's own bar takes its colour from here: black, as the head of the page. The pages lie on their own ground (main) */
html body.rgp{background:#000!important}html body.rgp main.rg{background:var(--bg,#fff)}
html body:before{content:"";position:fixed;z-index:99;top:0;left:0;right:0;height:6px;background:#000;pointer-events:none}
@media(max-width:1000px){html body header#header.sh,html body header#header#header.sh.scrolled{background:#000!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}}
.rg .in{padding-block:34px 14px}
.rg svg [pathLength]{stroke-dasharray:1}
/* one shape for every button of the house: a clean capsule, its ends true half circles, as on the home page */
html body.rgp main :is(.bt,.sw1,.pp69a a,.pp69alt a,.lnk[class],.sh69b,.pp69bar a.btn):is(a,button){border-radius:999px!important}
html body#top#top#top.rgp :is(.sw1,.pp69bar a.btn,.pp69a a.btn,.pp69a .btn,.sh69b.btn){border-radius:999px!important}
/* the bar that stays: five symbols, the collection on the screen lit, and under it a line that fills as its film plays */
.fbar>div:has(.j74){display:grid;grid-template-columns:1fr auto 1fr}.fbar>div:has(.j74) .fb{justify-self:start}.fbar>div:has(.j74) .be{justify-self:end}
/* one order in every language, ICON first, from left to right */
.j74{direction:ltr;display:flex;align-self:stretch;gap:clamp(4px,1.2vw,22px)}
.j74 a{position:relative;display:flex;align-items:center;justify-content:center;gap:11px;direction:ltr;min-height:56px;padding-inline:10px;color:var(--ink);opacity:.62;transition:opacity .2s ease}
.j74 span{display:grid;place-items:center;height:32px}
.j74 svg{overflow:visible;fill:none;stroke:currentColor;stroke-width:1.35px;stroke-linecap:round;stroke-linejoin:round;display:block}
.j74 [data-j=duet] svg{width:37px;height:23.21px}.j74 [data-j=tria] svg{width:43px;height:14.31px}.j74 [data-j=sillage] svg{width:43px;height:16.10px}.j74 [data-j=eclipse] svg{width:27px;height:27.00px}.j74 .k{width:25px;height:28.57px;fill:currentColor;stroke:none}.j74 .gem{fill:var(--bg)}
.j74 b{font:400 13px/1 Jost,sans-serif;letter-spacing:.12em}
.j74 i{position:absolute;left:8px;right:8px;bottom:-1px;height:2px;background:currentColor;transform:scaleX(0);transform-origin:0 50%}
.j74 [aria-current]{opacity:1}.j74 [aria-current] i{transform:scaleX(var(--w,0))}
@media(hover:hover) and (pointer:fine){.j74 a:hover{opacity:1}}
@media(max-width:1000px) and (min-width:761px){.j74 b{display:none}}
/* Chrome leaves out of a drawing what an opaque bar covers, and counts it from the wrong end: a strip at its foot was missing. A bar
   that is not wholly opaque is never counted. Safari has no such fault, and takes its own bar's colour from here, so it is left alone */
@supports not (-webkit-touch-callout:none){.fbar:has(.j74),html body:before{opacity:.999}html body.rgp header#header#header.sh,html body.rgp header#header#header.sh.scrolled{background:rgba(0,0,0,.996)!important}}
/* a collection's film. It has no clock of its own: the scroll moves it, down forward and up back */
html body .rg .f74{margin-top:26px;margin-inline:calc(-1*var(--gut));text-align:start}html body .rg .gr>.f74:first-of-type{margin-top:0}
.f74{--H:clamp(400px,calc((100svh - 142px)*.77),800px);--pk:max(0px,calc(100svh - 142px - var(--H)));--pin:150svh;height:calc(var(--H) + var(--pk) + var(--pin))}.f74[data-k=duet]{--pin:240svh}.f74:is([data-k=tria],[data-k=icon]){--pin:195svh}
/* under the film the collection's first pieces are already seen. They are a likeness, held with the film (.pk74); when it ends the
   true ones have arrived at exactly the same place */
html body .rg .f74{margin-bottom:calc(-1*var(--pk))}.sk74{position:sticky;z-index:2;top:142px;height:calc(var(--H) + var(--pk))}.pk74{position:absolute;background:var(--bg,#fff);inset:var(--H) 0 0;overflow:hidden;overflow:clip;padding:44px var(--gut) 0;cursor:pointer}.pk74>div{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}.pk74 *{pointer-events:none}.pk74.off{visibility:hidden}
html:is(.still74,.quiet74) body .rg .f74{height:var(--H)!important;margin-bottom:0!important}html:is(.still74,.quiet74) .sk74{height:var(--H)}html:is(.still74,.quiet74) .pk74{display:none}
.st74,.h74{position:relative;border-radius:var(--rd);overflow:hidden;overflow:clip;background:#07060a;color:#fff;isolation:isolate}.st74{height:var(--H);border-radius:0}
/* on a computer the film rests as a card, on the line of the pieces under it, with the same round corners. The scroll opens it to the whole
   width as it takes its place, and closes it again before the pieces come (js74: s.o). Only the clip moves, never the layout */
@media(min-width:761px){.st74{clip-path:inset(0 var(--gut) round var(--rd))}}.h74{--H:clamp(400px,64svh,820px);margin-top:14px;height:var(--H)}.h74[hidden]{display:none!important}
.fr74{position:absolute;inset:0 0 -1px}.fr74 picture{display:block;position:absolute;inset:0}
.fr74 img,.fr74 canvas{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;display:block;border-radius:0;margin:0}
.fr74 canvas{opacity:0;transition:opacity .35s ease-out}.fr74.ok canvas{opacity:1}
.fr74:after{content:"";position:absolute;inset:0;background:linear-gradient(to left,rgba(7,6,10,.5),rgba(7,6,10,.5) calc(var(--rx) + 2%),rgba(7,6,10,.34) calc(var(--rx) + var(--H)*.36),rgba(7,6,10,0) calc(var(--rx) + var(--H)*.85))}
/* the words stand by the piece, not by the edge: on a wide screen both stay together around the middle */
.st74,.h74{--rd:clamp(40px,3vw,84px);--rx:max(5.5%,calc(50% - var(--H)*1.2));--ax:max(calc(5.5% + 2.8vw + min(11.8vw,330px)),calc(50% - var(--H)*1.02))}
/* symbol, name, line and button on one axis, the same axis in all five */
.ft74{position:absolute;z-index:1;right:var(--ax);top:50%;width:max-content;transform:translate3d(50%,-50%,0);max-width:44%;display:grid;justify-items:center;text-align:center}
.ft74 svg{overflow:visible;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;display:block}
.ft74 svg{width:clamp(62px,3.8vw,112px);height:clamp(62px,3.8vw,112px);stroke-width:1.75;margin-bottom:10px}.ft74 .k{width:clamp(46px,2.8vw,82px);height:clamp(53px,3.2vw,94px);fill:currentColor;stroke:none;margin-bottom:16px}.ft74 .gem{fill:#0b0a0f}
/* the name is written once the piece has been seen whole: the symbol draws itself, the letters arrive one after the other, the line is
   uncovered in the direction it is read. The scroll only says when; the browser's own compositor does the moving */
.go74 .ft74 [pathLength]{stroke-dashoffset:1;transition:stroke-dashoffset .3s ease}.go74 .on74 .ft74 [pathLength]{stroke-dashoffset:0;transition:stroke-dashoffset 1.5s cubic-bezier(.3,.6,.2,1) .05s}
.go74 .ft74>svg{opacity:0;transform:scale(1.12);transition:opacity .25s ease,transform .25s ease}.go74 .on74 .ft74>svg{opacity:1;transform:none;transition:opacity .7s ease,transform 1.3s cubic-bezier(.2,.8,.2,1)}
.go74 .ft74>.k{clip-path:circle(0% at 50% 46%)}.go74 .on74 .ft74>.k{clip-path:circle(80% at 50% 46%);transition:opacity .5s ease,transform 1.3s cubic-bezier(.2,.8,.2,1),clip-path 1.2s cubic-bezier(.4,.1,.2,1)}
.ft74>:is(h1,h2) span{display:inline-block}
.go74 .ft74 .gem{fill-opacity:0;transition:stroke-dashoffset .3s ease,fill-opacity .2s ease}.go74 .on74 .ft74 .gem{fill-opacity:1;transition:stroke-dashoffset 1.5s cubic-bezier(.3,.6,.2,1) .05s,fill-opacity .5s ease 1.1s}
/* the shade behind the words comes with the words: until then the scene has the whole card */
.go74 .fr74:after{opacity:0;transition:opacity .5s ease}.go74 .on74 .fr74:after{opacity:1;transition:opacity 1s ease}
.go74 .ft74>:is(h1,h2) span{opacity:0;transform:translate3d(0,.32em,0);transition:opacity .2s ease,transform .2s ease}.go74 .on74 .ft74>:is(h1,h2) span{opacity:1;transform:none;transition:opacity .5s ease calc(.35s + var(--i)*85ms),transform .8s cubic-bezier(.2,.8,.2,1) calc(.35s + var(--i)*85ms)}
.go74 .ft74>p{opacity:0;clip-path:inset(-10% 100% -10% 0);transition:opacity .2s ease,clip-path 0s .2s}[dir=rtl] .ft74>p{--x:1}.go74[dir=rtl] .ft74>p,.go74 [dir=rtl] .ft74>p{clip-path:inset(-10% 0 -10% 100%)}.go74 .on74 .ft74>p,.go74[dir=rtl] .on74 .ft74>p,.go74 [dir=rtl] .on74 .ft74>p{opacity:1;clip-path:inset(-10% 0 -10% 0);transition:opacity .3s ease .85s,clip-path 1.1s cubic-bezier(.4,.1,.2,1) .85s}
.go74 .ft74>a{opacity:0;pointer-events:none;transform:translate3d(0,14px,0)}.go74 .ft74>a:focus-visible,.go74 .on74 .ft74>a{opacity:1;pointer-events:auto;transform:none}.go74 .on74 .ft74>a{transition:opacity .5s ease 1.35s,transform .7s cubic-bezier(.2,.8,.2,1) 1.35s,background-color .15s ease,color .15s ease}
/* the button that ends the scroll scenes. Its round end and the card's round corner share one centre */
.rg .q74{position:absolute;z-index:2;left:calc(var(--gut) + var(--rd) - 22px);bottom:calc(var(--rd) - 22px);display:inline-flex;align-items:center;gap:9px;min-height:44px;min-width:44px;padding:0 19px 0 13px;border:1px solid rgba(255,255,255,.42);border-radius:999px;background:rgba(8,7,11,.34);color:#fff;font:400 14px/1 Jost,Assistant,sans-serif;cursor:pointer;transition:background-color .15s ease,transform .15s ease-out;-webkit-tap-highlight-color:transparent}
.q74 svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;flex:none}.q74 .p2,.quiet74 .q74 .p1{display:none}.quiet74 .q74 .p2{display:block}
.rg .q74:active{scale:.96}.q74:focus-visible{outline:2px solid #fff;outline-offset:3px}@media(hover:hover) and (pointer:fine){.rg .q74:hover{background:rgba(8,7,11,.66)}}
.still74 .q74{display:none!important}
/* where the browser knows it, the corner of a resting header is the same continuous curve that js74 draws for the films */
@supports(corner-shape:superellipse(1.5)){.h74,.st74,.st74 .fr74,.h74 .fr74{corner-shape:superellipse(1.5)}@media(max-width:760px){.st74,.h74,.st74 .fr74,.h74 .fr74{border-radius:38px}}}
/* the hand that comes once, for whoever does not know yet that the picture answers a touch (js74: hint) */
.hn74{position:absolute;z-index:3;width:0;height:0;pointer-events:none}.hn74 svg{position:absolute;left:-21.2px;top:-4.3px;width:48px;height:60px;overflow:visible;transform-origin:21.2px 4.3px;opacity:0;filter:drop-shadow(0 6px 10px rgba(0,0,0,.42))}.hn74 i{position:absolute;left:-34px;top:-34px;width:68px;height:68px;border:1.5px solid #fff;border-radius:50%;opacity:0}
@media(min-width:761px){.hn74{scale:1.2}}
.st74,.h74{touch-action:pan-y;-webkit-tap-highlight-color:transparent}
html body .rg .ft74>:is(h1,h2){font:300 clamp(38px,4.4vw,124px)/1 Jost,Assistant,sans-serif;letter-spacing:.12em;margin:0;padding-left:.12em;color:#fff;text-transform:none}
html[data-ns] body .rg .ft74>:is(h1,h2){margin:0;padding:0}html[data-ns] .rg .ft74 a{letter-spacing:0}
html body .rg .ft74 p{font-weight:300;font-size:clamp(17px,1.5vw,34px);line-height:1.4;margin:10px 0 0;color:#fff;max-width:none}
.rg .ft74 a{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:6px 34px;margin-top:20px;border:1px solid rgba(255,255,255,.82);border-radius:999px;background:rgba(255,255,255,.07);box-shadow:inset 0 1px 0 rgba(255,255,255,.16);font-size:16px;letter-spacing:.02em;white-space:nowrap;color:#fff;transition:background-color .15s ease,color .15s ease,transform .15s ease-out}
.rg .ft74 a:active{transform:scale(.97)}.ft74 :focus-visible{outline:2px solid #fff;outline-offset:3px}
.f74[data-k=icon]{--lt:#fbeccb}.f74[data-k=duet]{--lt:#e3f1fc}.f74[data-k=tria]{--lt:#fde3da}.f74[data-k=sillage]{--lt:#e9f5e3}.f74[data-k=eclipse]{--lt:#fbe8da}
/* under the pointer the button fills with the light of its own world, from the very point where the pointer came in, and the light goes
   out where it leaves (--mx, --my: js74). The lit button is a second face over the first, uncovered by a circle, so that every letter turns
   dark exactly on the edge of the light and none is ever lost in it */
@media(hover:hover) and (pointer:fine){.rg .ft74 a{position:relative}
.rg .ft74 a[data-t]:after{content:attr(data-t)/"";position:absolute;inset:-1px;display:grid;place-items:center;border-radius:inherit;color:#14100b;background:radial-gradient(circle calc(var(--md,300px)*.62) at var(--mx,50%) var(--my,50%),#fff 14%,var(--lt,#fff) 100%);clip-path:circle(0px at var(--mx,50%) var(--my,50%));transition:clip-path .42s cubic-bezier(.4,0,.2,1)}
.rg .ft74 a.z74:after{transition:none!important}.rg .ft74 a[data-t]:is(.lit,:focus-visible):after{clip-path:circle(var(--md,300px) at var(--mx,50%) var(--my,50%));transition:clip-path .78s cubic-bezier(.33,.6,.2,1)}
.go74 .on74 .ft74>a:is(:hover,:focus-visible),.rg .ft74 a:is(:hover,:focus-visible){box-shadow:0 12px 36px -14px var(--lt,#fff);transition:box-shadow .6s ease,transform .15s ease-out}}
@media(prefers-reduced-motion:reduce){.rg .ft74 a[data-t]:after{transition:none!important}}
@media(max-width:760px){
.rg .in{padding-block:22px 8px}
.fbar:has(.j74){box-shadow:0 -7px 0 var(--bg)}
/* the bar on phones: symbols, and the name of the one you are in */
.fbar>div:has(.j74){grid-template-columns:44px minmax(0,1fr) 44px;gap:0}.fbar>div:has(.j74) :is(.ct,.th .tb,.th .tw,.fb>span){position:absolute!important;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.fbar>div:has(.j74) :is(.fb,.th){min-width:44px;justify-content:center}.fbar>div:has(.j74) .be{gap:0}
.j74{gap:0;width:100%;justify-content:center}.j74 a{flex:1 1 0;max-width:58px;min-width:0;flex-direction:column;gap:3px;padding:0;min-height:56px;opacity:.62}.j74 span{height:28px}.j74 svg{stroke-width:1.25px}.j74 [data-j=duet] svg{width:31px;height:19.44px}.j74 [data-j=tria] svg{width:36px;height:11.98px}.j74 [data-j=sillage] svg{width:36px;height:13.48px}.j74 [data-j=eclipse] svg{width:23.5px;height:23.50px}.j74 .k{width:22px;height:25.14px}
.j74 b{font-size:9.5px;letter-spacing:.05em}.j74 i{left:6px;right:6px}
/* the film fills the screen between the bars and stays there while it plays under the finger */
html body .rg .f74{--H:clamp(369px,calc(50svh + 50lvh - 320px),560px);--pk:max(0px,calc(100lvh - 131px - var(--H)));--pin:145svh;margin-top:14px;margin-inline:calc(50% - 50vw)}
html body .rg .f74[data-k=duet]{--pin:230svh}html body .rg .f74:is([data-k=tria],[data-k=icon]){--pin:190svh}.pk74{padding:32px 16px 0}.pk74>div{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
/* on a phone a stage is a card, like the photographs under it: the same margin, the same corners */
.sk74{top:131px}.st74{margin-inline:16px;background:#050407}.st74,.h74{--e:clamp(0px,calc((var(--H) - 369px)*.5),70px);--fb:calc(20px + var(--e)*.16)}
/* symbol, name, line and button are one group that sits low, close together; on a taller card the group grows, not the gaps */
.st74,.h74,.st74 .fr74,.h74 .fr74{--rd:30px;border-radius:30px;overflow:hidden;overflow:clip}
/* on a phone it is a pair with the button beside it: one height, one line, centred together. Until the words come it waits in the middle */
.rg .q74{left:calc(50% - 24px);bottom:var(--fb);width:48px;height:48px;padding:0;justify-content:center;border-color:rgba(255,255,255,.62);transition:transform .8s cubic-bezier(.3,.7,.2,1),background-color .15s ease}.on74 .q74{transform:translate3d(calc(var(--cw,214px)/-2 - 5px),0,0)}.st74 .ft74>a{position:relative;left:29px}.q74 span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.h74{--H:clamp(380px,calc(100svh - 270px),520px);background:#050407}
.fr74:after{background:linear-gradient(rgba(5,4,7,0) 34%,rgba(5,4,7,.46) 60%,rgba(5,4,7,.78) 100%)}
.ft74,[dir=rtl] .ft74{inset:auto 0 0;width:auto;transform:none;max-width:none;justify-items:center;text-align:center;padding:0 16px var(--fb)}
.ft74 svg{width:calc(46px + var(--e)*.24);height:calc(46px + var(--e)*.24);margin-bottom:0}.ft74 .k{width:calc(33px + var(--e)*.17);height:calc(37.7px + var(--e)*.194);margin-bottom:calc(8px + var(--e)*.06)}
html body .rg .ft74>:is(h1,h2){font-size:calc(37px + var(--e)*.12);margin:0;padding-left:.12em}html[data-ns] body .rg .ft74>:is(h1,h2){padding:0}
html body .rg .ft74 p{font-size:calc(17.5px + var(--e)*.035);margin-top:calc(4px + var(--e)*.04)}.rg .ft74 a{min-height:48px;margin-top:calc(12px + var(--e)*.08);font-size:16.5px;padding-inline:clamp(18px,6.2vw,30px)}}
/* a tablet held upright has a phone's proportions: the words go under the piece */
@media(min-width:761px) and (max-width:1100px) and (orientation:portrait){
.fr74:after{background:linear-gradient(rgba(5,4,7,0) 46%,rgba(5,4,7,.45) 70%,rgba(5,4,7,.76) 100%)}
.ft74,[dir=rtl] .ft74{inset:auto 0 0;width:auto;transform:none;max-width:none;justify-items:center;text-align:center;padding:0 24px 44px}
.ft74 svg{width:88px;height:88px}.ft74 .k{width:66px;height:75px}html body .rg .ft74>:is(h1,h2){font-size:64px;margin:0;padding-left:.12em}html body .rg .ft74 p{font-size:24px}.rg .ft74 a{margin-top:20px}}
/* a phone on its side: the whole stage fits, the words stand beside the piece */
@media(max-height:520px) and (orientation:landscape){html body .rg .f74,.h74{--H:max(190px,calc(100svh - 152px))}
.fr74:after{background:linear-gradient(to left,rgba(7,6,10,.5),rgba(7,6,10,.3) 24%,rgba(7,6,10,0) 48%)}
.ft74,[dir=rtl] .ft74{inset:50% 9.5% auto auto;transform:translate3d(0,-50%,0);width:max-content;max-width:46%;justify-items:center;text-align:center;padding:0}
.ft74>svg{display:none!important}html body .rg .ft74>:is(h1,h2){font-size:34px;margin:0}html body .rg .ft74 p{font-size:16px;margin-top:4px}.rg .ft74 a{margin-top:8px;min-height:44px;padding-inline:26px}}
@media(max-height:520px) and (max-width:760px) and (orientation:landscape){.rg .q74,.on74 .q74{left:14px;bottom:14px;width:44px;height:44px;transform:none}.st74 .ft74>a{left:0}html body .rg .f74{--H:max(180px,calc(100svh - 204px))}}
/* hovers: the worn picture comes in calmly, and not for a mouse that is only passing */
.ph .on{transition:opacity .22s ease}
@media(hover:hover) and (pointer:fine){.c:hover .ph .on.ok{opacity:1;transition:opacity .38s ease .07s}}
@media(hover:none){.ph .on{display:none!important}}
@media(max-width:760px){
/* the pieces only rise a little as they arrive; no turning, no picture changing by itself */
:is(.gr,.mo ul)>.c[data-id] .ph img.on{display:none!important}
:is(.gr,.mo ul)>.c[data-id] .ph:after{content:none!important}
:is(.gr,.mo ul)>.c[data-id],:is(.gr,.mo ul)>.c[data-id].r2,.pg .gal,.sl :is(button,video),.sp div,.st p .lw{animation:none!important}.st p .lw{opacity:1!important}}
`;

const C = "html body section#collection#collection.c14col.c15";
/* the home's Collections section as it was, its category strip smaller and lighter */
export const CSS_HOME = `
${C} .c16nav .c73iw{width:26px!important;height:26px!important}${C} .c16nav .c73ic:not(.c73sh){stroke:#fff;stroke-width:1.35}
${C} .c16nav .c16w{font-size:14.5px!important;color:#fff!important;-webkit-text-fill-color:#fff!important}
${C} .c16nav .c16it.c16soon{display:none!important}
@media(min-width:1100px){${C} .c16nav{min-height:70px!important;grid-template-columns:repeat(5,minmax(0,1fr))!important}${C} .c16nav .c16it{gap:8px!important}}
@media(max-width:1099px){${C} .c16nav{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:0!important;margin-inline:-12px!important;padding:0!important}
${C} .c16nav .c16it{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:7px!important;height:70px!important;min-height:0!important;width:auto!important;min-width:0!important;padding:0!important;margin:0!important;border:0!important}
${C} .c16nav .c16it:before,${C} .c16nav .c16it:after,${C} .c16nav .c16ln{content:none!important;display:none!important}
${C} .c16nav .c16w{letter-spacing:0!important;text-transform:none!important;white-space:nowrap}}
@media(max-width:374px){${C} .c16nav .c16w{font-size:12.5px!important}}
/* the box: on phones its three dots sat under the floating button */
@media(max-width:760px){#pdots{display:none!important}}
`;
