// 2.3 : Hardcore ouvert dès le boss du monde vaincu ; PV du siège ≥ 6 h de production de pointe
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const sv=JSON.parse(fs.readFileSync('/home/claude/chaudron/dev/beta_seed.json','utf8'));
const p=await (await b.newContext({viewport:{width:360,height:697}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...sv,t:Date.now(),pnv:999,v1:1}));
await p.reload();await p.waitForTimeout(1200);const E=c=>p.evaluate(c=>window.__E(c),c);
console.log('Forêt, boss non vaincu : HC Forêt',await E("S.wo.w=1;S.wo.beat=false;chOpen(2,2)"),'| HC Labo',await E("chOpen(0,2)"));
console.log('Forêt, boss vaincu : HC Forêt',await E("S.wo.beat=true;chOpen(2,2)"),'| HC Volcan',await E("chOpen(4,2)"));
console.log('siège ≥ 6 h de pointe',await E("S.wo.beat=false;S.wo.g=2;S.wo.bh=null;S.wo.pk=1e40;siegeStart();S.wo.bh&&S.wo.bh.max===1e40*3600*6"));
console.log('Terminer ×1,5/jour',await E("S.skd=null;const a=skipCost(600000);skUse();const b=skipCost(600000);skUse();const c=skipCost(600000);S.skd.d='x';const d=skipCost(600000);[a,b,c,d].join(' ')"));
console.log(errs);await b.close();})();
