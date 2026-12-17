const {chromium,devices}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();
for(const f of ['beta_seed.json','save10h.json'].map(x=>require('path').resolve(__dirname,'..',x))){
const sv=JSON.parse(fs.readFileSync(f,'utf8'));
const p=await (await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:844}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...sv,t:Date.now(),pnv:99}));
await p.reload();await p.waitForTimeout(1200);const E=c=>p.evaluate(c=>window.__E(c),c);
await E("document.getElementById('splash')?.remove()");
console.log(f,'q',await E("S.q+'/'+QUESTS.length+' qv '+S.qv+' modal: '+$('#qmodal').classList.contains('on')+' '+$('#qh').textContent+' | '+QUESTS[S.q]?.t"));
await E("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));goTo('gri',0)");await p.waitForTimeout(400);
await E("document.querySelectorAll('.tst').forEach(t=>t.remove())");await p.screenshot({path:'h_'+f.slice(0,4)+'.png'});
console.log(errs);await p.close();}
await b.close();})();
