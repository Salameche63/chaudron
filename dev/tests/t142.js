const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();
const p=await (await b.newContext({...devices['iPhone 13'],viewport:{width:320,height:640}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');await p.evaluate(()=>{localStorage.clear();});await p.reload();await p.waitForTimeout(1200);
const E=c=>p.evaluate(c=>window.__E(c),c);
await E("document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'))");await p.waitForTimeout(300);
await E("for(let i=0;i<100;i++){lastAct=performance.now();lastTap=0;pot.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:200,clientY:300}))}");await p.waitForTimeout(500);
await E("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));document.querySelectorAll('.tst').forEach(t=>t.remove());render()");await p.waitForTimeout(900);await p.screenshot({path:'v4.png'});
await E("$('#dsx').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await p.waitForTimeout(900);
await E("S.n+=1e5;buy(1);for(let i=0;i<12;i++){S.n+=1e5;buy(0)}render();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));document.querySelectorAll('.tst').forEach(t=>t.remove())");await p.waitForTimeout(900);await p.screenshot({path:'v5.png'});
await E("S.total=5e6;S.run=2e7;S.st.taps=400;S.q=4;render();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'))");await p.waitForTimeout(600);
for(let k=0;k<8;k++){await E("if($('#disc').classList.contains('on'))$('#dsx').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));render()");await p.waitForTimeout(600);}
await E("document.querySelectorAll('.tst').forEach(t=>t.remove())");await p.screenshot({path:'v6.png'});
console.log(await E("JSON.stringify([S.ul,S.uln])"));
await E("setView('renais')");await p.waitForTimeout(400);await p.screenshot({path:'v7.png'});
console.log(errs);await b.close();})();
