const pw=require('playwright');const L=process.argv[2]!=='local',U=L?'https://jonicoderx.github.io/isracard/test74/':'http://localhost:8931/test74/',X=L?{proxy:{server:process.env.HTTPS_PROXY}}:{};const ip=pw.devices['iPhone 15 Pro'],GL={args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']};
const to=(p,k,q)=>p.evaluate(([k,q])=>{const l=document.querySelector(`.f74[data-k=${k}]`),s=l.querySelector('.st74');scrollTo(0,l.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle(s).top)+(l.offsetHeight-s.offsetHeight)*q)},[k,q]);
const J=[
['dark','webkit',ip,'he/jewellery/',async p=>{await p.locator('.fbar .th button, .fbar .th').first().click();await to(p,'duet',.9);await p.waitForTimeout(6000)}],
['filter','webkit',ip,'he/jewellery/',async p=>{await p.locator('.fbar .fb').click();await p.waitForTimeout(1200)}],
['menu','webkit',ip,'ar/jewellery/',async p=>{await p.locator('.mb a,.mb button').first().click();await p.waitForTimeout(1200)}],
['rotate','webkit',ip,'jewellery/',async p=>{await to(p,'tria',.5);await p.waitForTimeout(2500);await p.setViewportSize({width:740,height:360});await p.waitForTimeout(1200);await to(p,'tria',.9);await p.waitForTimeout(5000)}],
['tablet','webkit',{...pw.devices['iPad (gen 7)']},'he/jewellery/',async p=>{await to(p,'sillage',.9);await p.waitForTimeout(6000)}],
['small','chromium',{viewport:{width:360,height:640},isMobile:true,hasTouch:true,deviceScaleFactor:2},'ar/jewellery/',async p=>{await to(p,'eclipse',.92);await p.waitForTimeout(6000)}],
['back','webkit',ip,'he/jewellery/',async p=>{await to(p,'icon',.95);await p.waitForTimeout(4000);await p.locator('.f74[data-k=icon] .ft74 a').tap();await p.waitForTimeout(3500);await p.goBack();await p.waitForTimeout(5000)}],
['home','webkit',ip,'he/',async p=>{await p.waitForTimeout(3000)}],
['rings','webkit',ip,'he/jewellery/rings/',async p=>{await p.waitForTimeout(2000)}],
['piece','webkit',ip,'he/jewellery/duet-diamond-necklace/',async p=>{await p.waitForTimeout(2000)}],
['tablink','webkit',ip,'he/jewellery/',async p=>{await p.locator('.j74 a[data-j=sillage]').tap();await p.waitForTimeout(14000)}],
['landscape','webkit',{...pw.devices['iPhone 15 Pro landscape']},'he/jewellery/',async p=>{await to(p,'duet',.92);await p.waitForTimeout(6000)}],
['tabletmid','webkit',{...pw.devices['iPad (gen 7)']},'he/jewellery/',async p=>{await to(p,'duet',.36);await p.waitForTimeout(8000)}],
['homeemb','webkit',ip,'he/',async p=>{for(let i=0;i<14;i++){await p.mouse.wheel(0,700);await p.waitForTimeout(500)}await p.waitForTimeout(3000)}],
['wide','chromium',{viewport:{width:2560,height:1080}},'jewellery/',async p=>{await to(p,'eclipse',.9);await p.waitForTimeout(12000)}]];
(async()=>{const only=(process.argv[3]||'').split(',').filter(Boolean),Q=J.filter(j=>!only.length||only.includes(j[0]));const run=async([n,b,o,u,f])=>{const B=await pw[b].launch({...X,...(b=='chromium'?GL:{})}),p=await (await B.newContext(o)).newPage(),e=[];p.on('pageerror',x=>e.push('ERR '+x.message));p.on('console',x=>(x.type()=='error'||/stage/.test(x.text()))&&!/ReadPixels/.test(x.text())&&e.push(x.text().slice(0,160)));p.on('response',r=>r.status()>=400&&e.push(r.status()+' '+r.url().slice(-50)));try{await p.goto(U+u,{waitUntil:'domcontentloaded'});await p.waitForTimeout(3500);await f(p)}catch(x){e.push('TEST '+x.message.slice(0,200))}await p.screenshot({path:`t74/qa-${n}.png`});console.log(n,await p.evaluate(()=>location.pathname.split('test74')[1]+location.search+' ov'+(document.documentElement.scrollWidth-innerWidth)).catch(()=>''),[...new Set(e)].slice(0,4));await B.close()};const W=[0,1,2,3].map(async i=>{for(let k=i;k<Q.length;k+=4)await run(Q[k])});await Promise.all(W)})()
