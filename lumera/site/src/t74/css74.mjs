/* the slider, on both the home and the jewellery page. Only transforms and opacity move */
export const CSS_D74 = `
.d74,.d74 *{box-sizing:border-box;min-width:0}
.d74{position:relative;display:grid;grid-template-columns:minmax(0,1fr);background:#07060a;color:#fff;border-radius:18px;overflow:hidden;overflow:clip;isolation:isolate}
.fi74{grid-area:1/1;position:relative;aspect-ratio:1920/512;overflow:hidden;overflow:clip}
.s74{position:absolute;inset:0;opacity:0;z-index:0}
.s74.was{opacity:1;z-index:1}.s74.on{opacity:1;z-index:2}.d74.rdy .s74.on{transition:opacity .5s ease-out}
.s74 picture{display:block;position:absolute;inset:0}.s74 img,.s74 video{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;display:block;border-radius:0;margin:0}
.s74 video{opacity:0}.s74 video.ok{opacity:1}
.fi74:after,.h74:after{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:linear-gradient(to left,rgba(7,6,10,.8),rgba(7,6,10,.62) 24%,rgba(7,6,10,0) 56%)}
.tx74{grid-area:1/1;z-index:4;display:grid;align-items:center;justify-items:end;padding-right:5.5%;pointer-events:none}
.tx74>div{grid-area:1/1;direction:inherit;text-align:right;max-width:44%;opacity:0;visibility:hidden;transform:translate3d(0,8px,0);transition:opacity .16s ease-out,transform .16s ease-out,visibility 0s .16s}
[dir=rtl] .tx74{justify-items:start}
.tx74>.on{opacity:1;visibility:visible;transform:none;pointer-events:auto;transition:opacity .3s ease-out .14s,transform .3s cubic-bezier(.2,.8,.2,1) .14s,visibility 0s}
html body .d74 .tx74>div>:is(h2,h3),html body .h74 .ht74>h1{font:300 clamp(38px,4.8vw,78px)/1 Jost,Assistant,sans-serif!important;letter-spacing:.12em!important;margin:0 -.12em 0 0;color:#fff!important;text-transform:none}
html[data-ns] body .d74 .tx74>div>:is(h2,h3),html[data-ns] body .h74 .ht74>h1{margin:0;padding-left:0}
.d74 .tx74 p,.h74 .ht74 p{font-weight:300;font-size:clamp(17px,1.6vw,24px);line-height:1.4;margin:12px 0 20px;color:#fff;letter-spacing:0;max-width:none}
.d74 .tx74 a{display:inline-flex;align-items:center;min-height:46px;padding:8px 26px;border:1px solid rgba(255,255,255,.7);border-radius:14px;font-size:16px;line-height:1.2;color:#fff;text-decoration:none;letter-spacing:0;transition:background-color .15s ease,color .15s ease,transform .15s ease-out}
.d74 .tx74 a:active{transform:scale(.97)}
.di74{grid-area:2/1;display:flex;justify-content:center;gap:0;height:72px;position:relative;z-index:4;padding-inline:3%}
.di74 button{flex:1 1 0;max-width:220px;height:100%;display:flex;align-items:center;justify-content:center;gap:12px;direction:ltr;background:none;border:0;padding:0;margin:0;color:#fff;cursor:pointer;position:relative;-webkit-tap-highlight-color:transparent}
.di74 span{display:grid;place-items:center;width:38px;height:38px;opacity:.78;transition:opacity .15s ease,transform .25s cubic-bezier(.2,.8,.2,1)}
.di74 b{font:400 14px/1 Jost,sans-serif;letter-spacing:.14em;color:#fff;opacity:.78;transition:opacity .15s ease}
.di74 svg{width:38px;height:38px;overflow:visible;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;display:block}.di74 .gem{fill:#07060a}
.di74 .k{width:25px;height:29px;fill:currentColor;stroke:none}
.di74 button:after{content:"";position:absolute;bottom:0;left:22%;right:22%;height:2px;background:#fff;transform:scaleX(0);transition:transform .25s cubic-bezier(.2,.8,.2,1)}
.di74 [aria-current] :is(span,b),.di74 [aria-current]:is(span,b){opacity:1}.di74 [aria-current]:after{transform:none}
.di74 [pathLength]{stroke-dasharray:1;stroke-dashoffset:0}
.rdy .di74 [aria-current] [pathLength]{animation:dr74 .8s cubic-bezier(.65,0,.2,1) both}.rdy .di74 [aria-current] .k{animation:up74 .6s cubic-bezier(.2,.8,.2,1) both}
@keyframes dr74{from{stroke-dashoffset:1}}@keyframes up74{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0)}}
.d74 :focus-visible{outline:2px solid #fff;outline-offset:3px}.di74 button:focus-visible{outline-offset:-8px;border-radius:14px}
.ho74.ho74{color:#fff}.ho74{position:absolute;z-index:5;left:10px;bottom:8px;width:44px;height:44px;padding:0;margin:0;border:0;background:none;color:#fff;opacity:.7;cursor:pointer;display:grid;place-items:center;transition:opacity .15s ease}.ho74[hidden]{display:none}
.ho74 svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linejoin:round}.ho74 .q,.ho74[aria-pressed=true] .p{display:none}.ho74[aria-pressed=true] .q{display:inline}
@media(hover:hover) and (pointer:fine){.di74 button:hover :is(span,b){opacity:1}.di74 button:not([aria-current]):hover span{transform:translate3d(0,-2px,0)}.ho74:hover{opacity:1}.d74 .tx74 a:hover{background:#fff;color:#0b0a0d}}
@media(max-width:760px){
.fi74{aspect-ratio:810/778}
.fi74:after{inset:auto 0 -1px;height:46%;background:linear-gradient(rgba(7,6,10,0),rgba(7,6,10,.68) 58%,#07060a)}
.di74{display:flex;justify-content:flex-start;height:104px;margin-top:-28%;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;padding-inline:calc(50% - 52px);touch-action:pan-x pan-y;-webkit-overflow-scrolling:touch}
.di74::-webkit-scrollbar{display:none}
.di74 button{flex:0 0 104px;max-width:none;scroll-snap-align:center}.di74 b,.di74 button:after{display:none}
.di74 span{width:84px;height:84px;opacity:calc(.75 + .25*var(--p,0))!important;transform:scale(calc(.52 + .48*var(--p,0)))!important;transition:none;will-change:transform}
.di74 svg{width:84px;height:84px;stroke-width:1.75}.di74 .k{width:62px;height:71px}
.tx74,[dir=rtl] .tx74{grid-area:3/1;justify-items:center;padding:0 16px 26px}
.tx74>div{max-width:none;text-align:center;align-self:start}
html body .d74 .tx74>div>:is(h2,h3),html body .h74 .ht74>h1{font-size:42px!important;margin:0;padding-left:.12em}
.d74 .tx74 p{font-size:19px;margin:8px 0 18px}
.d74 .tx74 a{min-height:48px;padding:8px 30px}
.ho74{left:8px;top:8px;bottom:auto}}
@media(prefers-reduced-motion:reduce){.d74 *,.d74 *:after{animation:none!important;transition:none!important}}
`;

/* the jewellery page, the rings page and the pieces' pages */
export const CSS_PAGES = `
.in:has(.h74:not([hidden])){padding-top:22px}
.h74{position:relative;aspect-ratio:1920/512;border-radius:18px;overflow:hidden;overflow:clip;background:#07060a;isolation:isolate;margin-top:14px}.h74[hidden]{display:none!important}
.h74 .ht74{position:absolute;z-index:4;right:5.5%;top:50%;transform:translate3d(0,-50%,0);max-width:46%;text-align:right}
.rg .h74 .ht74 p{margin:12px 0 0;color:#fff;font-size:clamp(17px,1.6vw,24px)}
.rg .in{padding-block:34px 24px}.rg .cats{margin-top:14px}
/* a collection begins with its own small sign */
.rg .c74{margin-top:10px;margin-bottom:-22px}.rg .c74:first-child{margin-top:0}
html body .rg .oth.c74>h2{font:400 21px/1 Jost,sans-serif;letter-spacing:0}
.rg .c74 a{display:inline-flex;align-items:center;gap:14px;min-height:44px;direction:ltr;letter-spacing:.16em;color:var(--ink);transition:opacity .15s ease}
.rg .c74 svg{width:36px;height:36px;overflow:visible;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.rg .c74 .k{width:23px;height:27px;fill:currentColor;stroke:none}.rg .c74 .gem{fill:var(--bg)}
/* hovers: the worn picture comes in calmly, and not for a mouse that is only passing */
.ph .on{transition:opacity .22s ease}
@media(hover:hover) and (pointer:fine){.rg .c74 a:hover{opacity:.6}.c:hover .ph .on.ok{opacity:1;transition:opacity .38s ease .07s}}
@media(hover:none){.ph .on{display:none!important}}
@media(max-width:760px){
.h74{aspect-ratio:810/778;border-radius:14px}.h74:after{inset:auto 0 0;height:62%;background:linear-gradient(rgba(7,6,10,0),rgba(7,6,10,.72) 62%,rgba(7,6,10,.86))}
.h74 .ht74{inset:auto 0 0;transform:none;max-width:none;text-align:center;padding:0 16px 26px}.rg .h74 .ht74 p{font-size:19px;margin-top:8px}
.rg .in{padding-block:24px 18px}.rg .c74{margin-top:6px}
/* the pieces only rise a little as they arrive; no turning, no picture changing by itself */
:is(.gr,.mo ul)>.c[data-id] .ph img.on{display:none!important}
:is(.gr,.mo ul)>.c[data-id] .ph:after{content:none!important}
@supports (animation-timeline:view()){@media (prefers-reduced-motion:no-preference){
:is(.gr,.mo ul)>.c[data-id],:is(.gr,.mo ul)>.c[data-id].r2{animation:rise74 linear both!important;animation-timeline:view(block)!important;animation-range:entry 0% entry 45%!important}
.pg .gal,.sl :is(button,video),.sp div,.st p .lw{animation:none!important}.st p .lw{opacity:1!important}}}}
@keyframes rise74{from{transform:translate3d(0,22px,0);opacity:.25}to{transform:none;opacity:1}}
`;

const C = "html body section#collection.c14col.c15";
export const CSS_HOME = `
${C} .w74{position:relative;z-index:1;width:min(1366px,100% - 74px);margin-inline:auto}
${C} .w74 .hh74{font:300 clamp(26px,2.9vw,42px)/1.15 Jost,Heebo,Assistant,sans-serif!important;letter-spacing:.02em!important;text-align:center!important;color:#f6f0e4!important;margin:0 0 24px!important;padding:0!important}
${C} .w74 .d74{background:#050407}
${C} .w74 .c16nav{display:flex!important;justify-content:center!important;flex-wrap:nowrap!important;gap:0 clamp(18px,3.2vw,46px)!important;width:auto!important;height:auto!important;min-height:0!important;margin:18px 0 0!important;padding:0!important;border:0!important;background:none!important}
${C} .w74 .c16nav .c16it{display:flex!important;flex-direction:row!important;align-items:center!important;gap:9px!important;width:auto!important;min-width:0!important;min-height:44px!important;height:44px!important;padding:0!important;margin:0!important;border:0!important;flex:none!important;transform:none!important;position:relative}
${C} .w74 .c16nav .c16it:before,${C} .w74 .c16nav .c16it:after{content:none!important}
${C} .w74 .c73iw{width:23px!important;height:23px!important;flex:none;transform:none!important}
${C} .w74 .c73ic{stroke:#fff;stroke-width:1.5;opacity:.85}
${C} .w74 .c73sh,${C} .w74 .c16nav .c16ln,${C} .w74 .c16nav .c16it.c16soon{display:none!important}
${C} .w74 .c16nav .c16w{font-size:15px!important;line-height:1.2!important;color:#fff!important;-webkit-text-fill-color:#fff!important;white-space:nowrap;margin:0!important;position:static!important}
${C} .w74 .c15all{display:flex!important;width:max-content!important;max-width:100%;min-height:44px!important;height:auto!important;margin:4px auto 0!important;align-items:center;gap:12px;position:relative!important;inset:auto!important;justify-self:auto!important}
@media(hover:hover) and (pointer:fine){${C} .w74 .c16nav .c16it{transition:opacity .15s ease}${C} .w74 .c16nav:has(a:hover) a:not(:hover){opacity:.5}}
@media(max-width:760px){${C} .w74{width:100%}${C} .w74 .hh74{margin:0 16px 6px!important;font-size:27px!important}
/* no box on phones: the film comes out of the page's own black and goes back into it */
${C} .w74 .d74{border-radius:0;background:none}
${C} .w74 .fi74:after{inset:0 0 -1px;height:auto;background:linear-gradient(#000,rgba(0,0,0,0) 16%,rgba(0,0,0,0) 50%,rgba(0,0,0,.72) 76%,#000 97%)}
${C} .w74 .tx74{padding-bottom:14px}
/* all five kinds in sight, none cut at the edge */
${C} .w74 .c16nav{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:0!important;padding-inline:8px!important;margin-top:8px!important}
${C} .w74 .c16nav .c16it{flex-direction:column!important;justify-content:center!important;gap:7px!important;height:66px!important}
${C} .w74 .c16nav .c16w{font-size:14px!important;letter-spacing:0!important;text-transform:none!important}
@media(max-width:374px){${C} .w74 .c16nav .c16w{font-size:12.5px!important}}
/* the box: its three dots sat under the floating button */
#pdots{display:none!important}}
`;
