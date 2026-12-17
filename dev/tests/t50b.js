const {chromium,devices}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();
const mk=async(seed,opts={})=>{const ctx=await b.newContext({...devices['iPhone 13']});const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/vibrate/.test(m.text())&&p.errs.push(m.text()));
 if(opts.clock)await p.clock.install();
 if(opts.rand)await p.addInitScript(()=>{Math.random=()=>0.001;});
 await p.addInitScript(s=>{if(!sessionStorage.x){sessionStorage.x=1;localStorage['chaudron-v2']=s;}},JSON.stringify(seed));
 await p.goto('file:///tmp/test.html');if(opts.clock)await p.clock.runFor(1500);else await p.waitForTimeout(1200);
 await p.evaluate(()=>{document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'))});p.ctx=ctx;return p;};
const LS=async p=>JSON.parse(await p.evaluate(()=>localStorage['chaudron-v2']));
const s10=JSON.parse(fs.readFileSync(require('path').resolve(__dirname,'../save10h.json'),'utf8'));
// 1 auto-buy
let p=await mk({...s10,n:1e10,auto:{buy:1},t:Date.now()});const lv0=s10.lv.reduce((a,b)=>a+b,0);await p.waitForTimeout(6000);let st=await LS(p);
console.log('autobuy levels',lv0,'->',st.lv.reduce((a,b)=>a+b,0),'n',st.n.toExponential(2),p.errs);
await p.evaluate(()=>document.querySelector('#t-renais').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})));await p.waitForTimeout(200);
await p.evaluate(()=>document.querySelectorAll('#rmodes button')[2].dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})));await p.waitForTimeout(300);await p.screenshot({path:'au1.png'});
await p.evaluate(()=>document.querySelectorAll('#rmodes button')[3].dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})));await p.waitForTimeout(300);await p.screenshot({path:'ch0.png'});
await p.ctx.close();
// 2 challenge flow with ascension
p=await mk({...s10,st:{...s10.st,asc:1},n:1e6,t:Date.now()});
await p.evaluate(()=>document.querySelector('#t-renais').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})));await p.waitForTimeout(200);
await p.evaluate(()=>document.querySelectorAll('#rmodes button')[3].dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})));await p.waitForTimeout(300);
await p.$eval('button[data-ch="3"]',b=>b.click());await p.waitForTimeout(200);await p.$eval('button[data-ch="3"]',b=>b.click());await p.waitForTimeout(600);
st=await LS(p);console.log('chl',st.chl,'reb',st.st.reb,'dia',st.dia,'run',st.run);await p.screenshot({path:'ch1.png'});
await p.evaluate(()=>document.querySelector('#t-labo').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})));await p.waitForTimeout(400);await p.screenshot({path:'ch2.png'});
console.log(p.errs);await p.ctx.close();
// 3 challenge completion
p=await mk({...s10,st:{...s10.st,asc:1},chl:0,run:9.9999e9,n:1e6,t:Date.now()});await p.waitForTimeout(6000);st=await LS(p);
console.log('complete dfi',st.dfi,'chl',st.chl,await p.$eval('#qmodal',e=>e.classList.contains('on')&&e.innerText.replace(/\n/g,' | ')),p.errs);await p.screenshot({path:'ch3.png'});await p.ctx.close();
// 4 tier cine
p=await mk({n:0,total:490,t:Date.now(),intro:1,st:{taps:200}});
const box=await p.$eval('#pot',e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});
for(let i=0;i<15;i++){await p.touchscreen.tap(box[0],box[1]);await p.waitForTimeout(30);}
await p.waitForTimeout(500);await p.screenshot({path:'tc.png'});console.log('tcine',await p.$eval('#tcine',e=>e.className+' '+e.innerText.replace(/\n/g,' | ')),p.errs);await p.ctx.close();
// 5 blood moon
p=await mk({...s10,t:Date.now()},{clock:true,rand:true});await p.clock.runFor(61000);
console.log('blood',await p.evaluate(()=>document.body.classList.contains('blood')),await p.$eval('#rate',e=>e.textContent));await p.screenshot({path:'bm.png'});await p.clock.runFor(62000);
console.log('blood after',await p.evaluate(()=>document.body.classList.contains('blood')),p.errs);await p.ctx.close();
await b.close();})();
