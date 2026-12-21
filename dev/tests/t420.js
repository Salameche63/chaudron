// 4.1 : écran « redresse ton téléphone » (téléphones couchés seulement, pas avec le clavier ouvert)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const on=p=>p.evaluate(()=>getComputedStyle(document.getElementById('rot')).display!=='none');
for(const [w,h] of [[440,956],[360,697]]){const ctx=await b.newContext({viewport:{width:w,height:h},screen:{width:w,height:h},isMobile:true,hasTouch:true,deviceScaleFactor:2});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');await p.waitForTimeout(1200);await p.evaluate(()=>document.getElementById('splash')?.remove());await p.waitForTimeout(500);
const box=()=>p.evaluate(()=>{const r=document.getElementById('pot').getBoundingClientRect();return [r.x,r.y,r.width].map(Math.round).join()});
const c=await ctx.newCDPSession(p),set=(W,H,t,a)=>c.send('Emulation.setDeviceMetricsOverride',{width:W,height:H,screenWidth:W>H&&t[0]==='l'?h:w,screenHeight:W>H&&t[0]==='l'?w:h,deviceScaleFactor:2,mobile:true,screenOrientation:{type:t,angle:a}});
const b0=await box(),r=[await on(p)];await set(h,w,'landscapePrimary',90);await p.waitForTimeout(500);r.push(await on(p));await p.screenshot({path:'/tmp/rot_'+w+'.png'});
await set(w,300,'portraitPrimary',0);await p.waitForTimeout(400);r.push(await on(p));await set(w,h,'portraitPrimary',0);await p.waitForTimeout(900);r.push(await on(p));
console.log(w,'droit / couché / clavier / redressé :',r.join(' / '),'(false / true / false / false) | chaudron à la même place',b0===await box());console.log(errs);await ctx.close();}
const p=await b.newPage({viewport:{width:1280,height:700}});await p.goto('file:///tmp/test.html');await p.waitForTimeout(800);console.log('ordinateur',await on(p));console.log([]);
await b.close();})();
