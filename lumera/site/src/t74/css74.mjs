/* the jewellery page, the rings page and the pieces' pages. Only transforms, opacity and the canvas move */
export const CSS_PAGES = `
.rg .in{padding-block:34px 14px}
.rg svg [pathLength]{stroke-dasharray:1}
/* the bar that stays: five symbols, the collection on the screen lit, and under it a line that fills as its film plays */
.fbar>div:has(.j74){display:grid;grid-template-columns:1fr auto 1fr}.fbar>div:has(.j74) .fb{justify-self:start}.fbar>div:has(.j74) .be{justify-self:end}
/* one order in every language, ICON first, from left to right */
.j74{direction:ltr;display:flex;align-self:stretch;gap:clamp(4px,1.2vw,22px)}
.j74 a{position:relative;display:flex;align-items:center;justify-content:center;gap:9px;direction:ltr;min-height:56px;padding-inline:10px;color:var(--ink);opacity:.5;transition:opacity .2s ease}
.j74 span{display:grid;place-items:center;width:32px;height:32px}
.j74 svg{width:32px;height:32px;overflow:visible;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;display:block}
.j74 .k{width:21px;height:24px;fill:currentColor;stroke:none}.j74 .gem{fill:var(--bg)}
.j74 b{font:400 13px/1 Jost,sans-serif;letter-spacing:.12em}
.j74 i{position:absolute;left:8px;right:8px;bottom:-1px;height:2px;background:currentColor;transform:scaleX(0);transform-origin:0 50%}
.j74 [aria-current]{opacity:1}.j74 [aria-current] i{transform:scaleX(var(--w,0))}
@media(hover:hover) and (pointer:fine){.j74 a:hover{opacity:1}}
@media(max-width:1000px) and (min-width:761px){.j74 b{display:none}}
/* a collection's film. It has no clock of its own: the scroll moves it, down forward and up back */
html body .rg .f74{margin:26px calc(-1*var(--gut)) 0;text-align:start}html body .rg .gr>.f74:first-of-type{margin-top:0}
.f74{--H:max(420px,calc((100svh - 142px)*.92));height:calc(var(--H) + 165svh)}.f74[data-k=duet]{height:calc(var(--H) + 265svh)}.f74:is([data-k=tria],[data-k=icon]){height:calc(var(--H) + 215svh)}.still74 .f74{height:var(--H)}
.st74,.h74{position:relative;border-radius:18px;overflow:hidden;overflow:clip;background:#07060a;color:#fff;isolation:isolate}.st74{position:sticky;top:142px;height:var(--H);border-radius:0}.h74{margin-top:14px;height:clamp(400px,64svh,820px)}.h74[hidden]{display:none!important}
.fr74{position:absolute;inset:0}.fr74 picture{display:block;position:absolute;inset:0}
.fr74 img,.fr74 canvas{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;display:block;border-radius:0;margin:0}
.fr74 canvas{opacity:0;transition:opacity .35s ease-out}.fr74.ok canvas{opacity:1}
.fr74:after{content:"";position:absolute;inset:0;background:linear-gradient(to left,rgba(7,6,10,.5),rgba(7,6,10,.34) 22%,rgba(7,6,10,0) 46%)}
.ft74{position:absolute;z-index:1;right:5.5%;top:50%;transform:translate3d(0,-50%,0);max-width:44%;display:grid;justify-items:end;text-align:right}
[dir=rtl] .ft74{justify-items:start}
.ft74 svg{overflow:visible;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;display:block}
.ft74 svg{width:clamp(62px,3.8vw,112px);height:clamp(62px,3.8vw,112px);stroke-width:1.75;margin-bottom:10px}.ft74 .k{width:clamp(46px,2.8vw,82px);height:clamp(53px,3.2vw,94px);fill:currentColor;stroke:none;margin-bottom:16px}.ft74 .gem{fill:#0b0a0f}
/* the name is written once the piece has been seen whole: the symbol draws itself, the letters arrive one after the other, the line is
   uncovered in the direction it is read. The scroll only says when; the browser's own compositor does the moving */
.go74 .ft74 [pathLength]{stroke-dashoffset:1;transition:stroke-dashoffset .3s ease}.go74 .on74 .ft74 [pathLength]{stroke-dashoffset:0;transition:stroke-dashoffset 1.5s cubic-bezier(.3,.6,.2,1) .05s}
.go74 .ft74>svg{opacity:0;transform:scale(1.12);transition:opacity .25s ease,transform .25s ease}.go74 .on74 .ft74>svg{opacity:1;transform:none;transition:opacity .7s ease,transform 1.3s cubic-bezier(.2,.8,.2,1)}
.go74 .ft74>.k{clip-path:circle(0% at 50% 46%)}.go74 .on74 .ft74>.k{clip-path:circle(80% at 50% 46%);transition:opacity .5s ease,transform 1.3s cubic-bezier(.2,.8,.2,1),clip-path 1.2s cubic-bezier(.4,.1,.2,1)}
.ft74>:is(h1,h2) span{display:inline-block}
/* the shade behind the words comes with the words: until then the scene has the whole card */
.go74 .fr74:after{opacity:0;transition:opacity .5s ease}.go74 .on74 .fr74:after{opacity:1;transition:opacity 1s ease}
.go74 .ft74>:is(h1,h2) span{opacity:0;transform:translate3d(0,.32em,0);transition:opacity .2s ease,transform .2s ease}.go74 .on74 .ft74>:is(h1,h2) span{opacity:1;transform:none;transition:opacity .5s ease calc(.35s + var(--i)*85ms),transform .8s cubic-bezier(.2,.8,.2,1) calc(.35s + var(--i)*85ms)}
.go74 .ft74>p{opacity:0;clip-path:inset(-10% 100% -10% 0);transition:opacity .2s ease,clip-path 0s .2s}[dir=rtl] .ft74>p{--x:1}.go74[dir=rtl] .ft74>p,.go74 [dir=rtl] .ft74>p{clip-path:inset(-10% 0 -10% 100%)}.go74 .on74 .ft74>p,.go74[dir=rtl] .on74 .ft74>p,.go74 [dir=rtl] .on74 .ft74>p{opacity:1;clip-path:inset(-10% 0 -10% 0);transition:opacity .3s ease .85s,clip-path 1.1s cubic-bezier(.4,.1,.2,1) .85s}
.go74 .ft74>a{opacity:0;pointer-events:none;transform:translate3d(0,14px,0)}.go74 .ft74>a:focus-visible,.go74 .on74 .ft74>a{opacity:1;pointer-events:auto;transform:none}.go74 .on74 .ft74>a{transition:opacity .5s ease 1.35s,transform .7s cubic-bezier(.2,.8,.2,1) 1.35s,background-color .15s ease,color .15s ease}
/* the button that ends the scroll scenes */
.rg .q74{position:absolute;z-index:2;left:22px;bottom:20px;display:inline-flex;align-items:center;gap:9px;min-height:44px;min-width:44px;padding:0 16px 0 11px;border:1px solid rgba(255,255,255,.42);border-radius:14px;background:rgba(8,7,11,.34);color:#fff;font:400 14px/1 Jost,Assistant,sans-serif;cursor:pointer;transition:background-color .15s ease,transform .15s ease-out;-webkit-tap-highlight-color:transparent}
.q74 svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;flex:none}.q74 .p2,.quiet74 .q74 .p1{display:none}.quiet74 .q74 .p2{display:block}
.rg .q74:active{transform:scale(.96)}.q74:focus-visible{outline:2px solid #fff;outline-offset:3px}@media(hover:hover) and (pointer:fine){.rg .q74:hover{background:rgba(8,7,11,.66)}}
.still74 .q74{display:none!important}
html.quiet74 body .rg .f74{height:var(--H)!important;margin-bottom:0}
.st74,.h74{touch-action:pan-y;-webkit-tap-highlight-color:transparent}
html body .rg .ft74>:is(h1,h2){font:300 clamp(38px,4.4vw,124px)/1 Jost,Assistant,sans-serif;letter-spacing:.12em;margin:0 -.12em 0 0;color:#fff;text-transform:none}
html[data-ns] body .rg .ft74>:is(h1,h2){margin:0}
html body .rg .ft74 p{font-weight:300;font-size:clamp(17px,1.5vw,34px);line-height:1.4;margin:10px 0 0;color:#fff;max-width:none}
.rg .ft74 a{display:inline-flex;align-items:center;min-height:46px;padding:8px 26px;margin-top:18px;border:1px solid rgba(255,255,255,.7);border-radius:14px;font-size:16px;color:#fff;transition:background-color .15s ease,color .15s ease,transform .15s ease-out}
.rg .ft74 a:active{transform:scale(.97)}.ft74 :focus-visible{outline:2px solid #fff;outline-offset:3px}
@media(hover:hover) and (pointer:fine){.rg .ft74 a:hover{background:#fff;color:#0b0a0d}}
@media(max-width:760px){
.rg .in{padding-block:22px 8px}
.fbar:has(.j74){box-shadow:0 -7px 0 var(--bg)}
/* the bar on phones: symbols, and the name of the one you are in */
.fbar>div:has(.j74){grid-template-columns:44px minmax(0,1fr) 44px;gap:0}.fbar>div:has(.j74) :is(.ct,.th .tb,.th .tw,.fb>span){position:absolute!important;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.fbar>div:has(.j74) :is(.fb,.th){min-width:44px;justify-content:center}.fbar>div:has(.j74) .be{gap:0}
.j74{gap:0;width:100%;justify-content:center}.j74 a{flex:1 1 0;max-width:58px;min-width:0;flex-direction:column;gap:3px;padding:0;min-height:56px;opacity:.55}.j74 span{width:28px;height:28px}.j74 svg{width:28px;height:28px}.j74 .k{width:19px;height:22px}
.j74 b{font-size:9.5px;letter-spacing:.05em}.j74 i{left:6px;right:6px}
/* the film fills the screen between the bars and stays there while it plays under the finger */
html body .rg .f74{--H:clamp(430px,calc(50svh + 50lvh - 222px),640px);height:calc(var(--H) + var(--pin,145svh));margin:14px calc(50% - 50vw) 0}
html body .rg .f74[data-k=duet]{--pin:230svh}html body .rg .f74:is([data-k=tria],[data-k=icon]){--pin:190svh}.still74 .f74{height:var(--H)!important}
/* on a phone a stage is a card, like the photographs under it: the same margin, the same corners */
.st74{top:131px;margin-inline:16px;border-radius:16px;background:#050407}.h74{border-radius:16px}
.rg .q74{left:12px;bottom:26px;width:44px;height:44px;padding:0;justify-content:center;border-radius:50%}.q74 span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.h74{height:clamp(440px,calc(100svh - 210px),560px);background:#050407}
.fr74:after{background:linear-gradient(rgba(5,4,7,0) 40%,rgba(5,4,7,.50) 66%,rgba(5,4,7,.78) 100%)}
.ft74,[dir=rtl] .ft74{inset:auto 0 0;transform:none;max-width:none;justify-items:center;text-align:center;padding:0 16px 24px}
.ft74 svg{width:66px;height:66px;margin-bottom:4px}.ft74 .k{width:48px;height:55px;margin-bottom:12px}
html body .rg .ft74>:is(h1,h2){font-size:42px;margin:0;padding-left:.12em}html[data-ns] body .rg .ft74>:is(h1,h2){padding:0}
html body .rg .ft74 p{font-size:19px;margin-top:7px}.rg .ft74 a{min-height:48px;margin-top:15px;padding-inline:30px}}
/* a tablet held upright has a phone's proportions: the words go under the piece */
@media(min-width:761px) and (max-width:1100px) and (orientation:portrait){
.fr74:after{background:linear-gradient(rgba(5,4,7,0) 46%,rgba(5,4,7,.45) 70%,rgba(5,4,7,.76) 100%)}
.ft74,[dir=rtl] .ft74{inset:auto 0 0;transform:none;max-width:none;justify-items:center;text-align:center;padding:0 24px 44px}
.ft74 svg{width:88px;height:88px}.ft74 .k{width:66px;height:75px}html body .rg .ft74>:is(h1,h2){font-size:64px;margin:0;padding-left:.12em}html body .rg .ft74 p{font-size:24px}.rg .ft74 a{margin-top:20px}.rg .q74{bottom:44px}}
/* a phone on its side: the whole stage fits, the words stand beside the piece */
@media(max-height:520px) and (orientation:landscape){html body .rg .f74{--H:max(190px,calc(100svh - 152px))}
.fr74:after{background:linear-gradient(to left,rgba(7,6,10,.5),rgba(7,6,10,.3) 24%,rgba(7,6,10,0) 48%)}
.ft74,[dir=rtl] .ft74{inset:50% 6% auto auto;transform:translate3d(0,-50%,0);max-width:46%;justify-items:end;text-align:right;padding:0}[dir=rtl] .ft74{justify-items:start}
.ft74>svg{display:none!important}html body .rg .ft74>:is(h1,h2){font-size:34px}html body .rg .ft74 p{font-size:16px;margin-top:4px}.rg .ft74 a{margin-top:8px;min-height:44px}.rg .q74{bottom:12px}}
@media(max-height:520px) and (max-width:760px) and (orientation:landscape){html body .rg .f74{--H:max(180px,calc(100svh - 204px))}}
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
