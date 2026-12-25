const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({...devices['iPhone 13']})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const u='file://'+require('path').resolve(__dirname,'../../beta/index.html')+'';
await p.goto(u);await p.waitForTimeout(1500);
const tot=()=>p.evaluate(()=>JSON.parse(localStorage['chaudron-beta']).total);console.log('seed',await tot());
await p.goto(u+'?wipe');await p.waitForTimeout(1500);console.log('wipe',await tot(),p.url().includes('wipe'),!!(await p.evaluate(()=>localStorage['chaudron-beta-avant-1.0'])));
await p.goto(u+'?seed');await p.waitForTimeout(1500);console.log('seed again',await tot());
{await p.goto(u+'?nouveau');await p.waitForTimeout(800);/* la page d’avant enregistre en partant : on compare une fois sur place */const a=await p.evaluate(()=>localStorage['chaudron-beta']);await p.goto(u+'?nouveau');await p.waitForTimeout(1500);const n=await p.evaluate(()=>JSON.parse(localStorage['chaudron-beta-nouveau']));console.log(n.total===0&&n.st.reb===0&&a===await p.evaluate(()=>localStorage['chaudron-beta'])&&JSON.parse(a).total>1e30?'ok':'KO','?nouveau : partie neuve, rangée à part, partie de la bêta intacte');}
console.log(errs);await b.close();})();
