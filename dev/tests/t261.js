const {chromium,devices}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();
const p=await (await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:844}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');await p.evaluate(()=>{window.__ns=1;localStorage.clear();});await p.reload();await p.waitForTimeout(1200);const E=c=>p.evaluate(c=>window.__E(c),c);
await E("document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));S.gr=2;S.st.reb=10;S.dfi[0]=2;render();grOpen()");await p.waitForTimeout(500);
await E("$('#grb2').scrollTop=999;document.querySelector('#grd .grlt')?.scrollIntoView()");await p.waitForTimeout(200);
await p.screenshot({path:'/tmp/gr.png'});console.log(await E("!!document.querySelector('#grd .grlt')"),errs);await b.close();})();
