/* the jewellery page, the rings page and the pieces' pages. Only transforms, opacity and the canvas move */
export const CSS_PAGES = `
.rg .in{padding-block:34px 14px}
.rg svg [pathLength]{stroke-dasharray:1}
/* the five symbols: a way to each collection */
.j74{display:flex;justify-content:center;gap:clamp(22px,4vw,64px);margin-block:4px 6px}.j74[hidden]{display:none}
.j74 a{display:flex;align-items:center;gap:11px;direction:ltr;min-height:52px;color:var(--ink);transition:opacity .15s ease}
.j74 span{display:grid;place-items:center;width:36px;height:36px}
.j74 svg,.ft74 svg{width:36px;height:36px;overflow:visible;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;display:block}
.j74 .k{width:24px;height:28px;fill:currentColor;stroke:none}.j74 .gem{fill:var(--bg)}
.j74 b{font:400 14px/1 Jost,sans-serif;letter-spacing:.14em}
@media(hover:hover) and (pointer:fine){.j74:hover a:not(:hover){opacity:.45}}
/* a collection's film. It has no clock of its own: the scroll moves it, down forward and up back */
html body .rg .f74{margin:26px 0 0;text-align:start}html body .rg .gr>.f74:first-of-type{margin-top:0}
.st74,.h74{position:relative;aspect-ratio:2400/640;border-radius:18px;overflow:hidden;overflow:clip;background:#07060a;color:#fff;isolation:isolate}.h74{margin-top:14px}.h74[hidden]{display:none!important}
.fr74{position:absolute;inset:0}.fr74 picture{display:block;position:absolute;inset:0}
.fr74 img,.fr74 canvas{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;display:block;border-radius:0;margin:0}
.fr74 canvas{visibility:hidden}.fr74.ok canvas{visibility:visible}
.fr74:after{content:"";position:absolute;inset:0;background:linear-gradient(to left,rgba(7,6,10,.8),rgba(7,6,10,.6) 24%,rgba(7,6,10,0) 54%)}
.ft74{position:absolute;z-index:1;right:5.5%;top:50%;transform:translate3d(0,-50%,0);max-width:44%;display:grid;justify-items:end;text-align:right}
[dir=rtl] .ft74{justify-items:start}
.ft74 svg{width:62px;height:62px;stroke-width:1.75;margin-bottom:10px}.ft74 .k{width:46px;height:53px;fill:currentColor;stroke:none;margin-bottom:16px}.ft74 .gem{fill:#0b0a0f}
/* the symbol is drawn by the same scroll */
.f74 .ft74 [pathLength]{stroke-dashoffset:calc(1 - var(--q,1))}.f74 .ft74 .k{clip-path:inset(calc(100% - 100%*var(--q,1)) 0 0 0)}
html body .rg .ft74>:is(h1,h2){font:300 clamp(38px,4.6vw,76px)/1 Jost,Assistant,sans-serif;letter-spacing:.12em;margin:0 -.12em 0 0;color:#fff;text-transform:none}
html[data-ns] body .rg .ft74>:is(h1,h2){margin:0}
html body .rg .ft74 p{font-weight:300;font-size:clamp(17px,1.55vw,24px);line-height:1.4;margin:10px 0 0;color:#fff;max-width:none}
.rg .ft74 a{display:inline-flex;align-items:center;min-height:46px;padding:8px 26px;margin-top:18px;border:1px solid rgba(255,255,255,.7);border-radius:14px;font-size:16px;color:#fff;transition:background-color .15s ease,color .15s ease,transform .15s ease-out}
.rg .ft74 a:active{transform:scale(.97)}.ft74 :focus-visible{outline:2px solid #fff;outline-offset:3px}
@media(hover:hover) and (pointer:fine){.rg .ft74 a:hover{background:#fff;color:#0b0a0d}}
@media(max-width:760px){
.rg .in{padding-block:22px 8px}
.j74{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0;padding-inline:8px;margin-block:0 4px}.j74 a{flex-direction:column;justify-content:center;gap:6px;min-height:74px}.j74 b{font-size:11px;letter-spacing:.06em}
/* the film fills the screen between the bars and stays there while it plays under the finger */
html body .rg .f74{--H:clamp(440px,calc(100svh - 193px),600px);height:calc(var(--H) + 62svh);margin:14px calc(50% - 50vw) 0}
.still74 .f74{height:var(--H)!important}
.st74{position:sticky;top:127px;height:var(--H);aspect-ratio:auto;border-radius:22px;background:#050407}
.h74{aspect-ratio:auto;height:clamp(440px,calc(100svh - 210px),560px);background:#050407}
.st74 .fr74,.h74 .fr74{inset:0 0 auto;aspect-ratio:1080/1036}
.fr74:after{background:linear-gradient(rgba(5,4,7,0) 46%,rgba(5,4,7,.7) 74%,#050407 98%)}
.ft74,[dir=rtl] .ft74{inset:auto 0 0;transform:none;max-width:none;justify-items:center;text-align:center;padding:0 16px 24px}
.ft74 svg{width:66px;height:66px;margin-bottom:4px}.ft74 .k{width:48px;height:55px;margin-bottom:12px}
html body .rg .ft74>:is(h1,h2){font-size:42px;margin:0;padding-left:.12em}html[data-ns] body .rg .ft74>:is(h1,h2){padding:0}
html body .rg .ft74 p{font-size:19px;margin-top:7px}.rg .ft74 a{min-height:48px;margin-top:15px;padding-inline:30px}}
/* hovers: the worn picture comes in calmly, and not for a mouse that is only passing */
.ph .on{transition:opacity .22s ease}
@media(hover:hover) and (pointer:fine){.c:hover .ph .on.ok{opacity:1;transition:opacity .38s ease .07s}}
@media(hover:none){.ph .on{display:none!important}}
@media(max-width:760px){
/* the pieces only rise a little as they arrive; no turning, no picture changing by itself */
:is(.gr,.mo ul)>.c[data-id] .ph img.on{display:none!important}
:is(.gr,.mo ul)>.c[data-id] .ph:after{content:none!important}
@supports (animation-timeline:view()){@media (prefers-reduced-motion:no-preference){
:is(.gr,.mo ul)>.c[data-id],:is(.gr,.mo ul)>.c[data-id].r2{animation:rise74 linear both!important;animation-timeline:view(block)!important;animation-range:entry 0% entry 45%!important}
.pg .gal,.sl :is(button,video),.sp div,.st p .lw{animation:none!important}.st p .lw{opacity:1!important}}}}
@keyframes rise74{from{transform:translate3d(0,22px,0);opacity:.25}to{transform:none;opacity:1}}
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
