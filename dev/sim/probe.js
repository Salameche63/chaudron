const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage();
await p.addInitScript(()=>{window.__off=0;window.__ns=1;});
await p.goto('file:///tmp/sim_m.html');await p.evaluate(s=>{localStorage.clear();localStorage.setItem('chaudron-sim',s);},fs.readFileSync(process.argv[2],'utf8'));
await p.reload();await p.waitForTimeout(800);
console.log(await p.evaluate(c=>window.__E(c),process.argv[3]));await b.close();})();
