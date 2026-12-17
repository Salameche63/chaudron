const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({...devices['iPhone 13']})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../../beta/index.html')+'');await p.waitForTimeout(2500);
console.log(await p.evaluate(()=>document.title+' | '+!!localStorage.getItem('chaudron-beta')+' | '+!!localStorage.getItem('chaudron-v2')),errs);await b.close();})();
