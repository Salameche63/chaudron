// 2.1 : nouvel objet (index 14) visible seulement à partir du monde 2, affiché après la Singularité
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const sv=JSON.parse(fs.readFileSync('/home/claude/chaudron/dev/beta_seed.json','utf8'));
const p=await (await b.newContext({viewport:{width:360,height:697},deviceScaleFactor:2,isMobile:true,hasTouch:true})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...sv,t:Date.now(),pnv:999,v1:1}));
await p.reload();await p.waitForTimeout(1200);const E=c=>p.evaluate(c=>window.__E(c),c);
const CL="document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));document.querySelectorAll('#disc').forEach(d=>d.style.display='none');";
await E(CL+"S.wo.w=0;S.total=1e30;render()");
console.log('monde 1 : visible',await E("rows[14].el.style.display!=='none'"),'achat',await E("S.n=1e20;buy(14);S.lv[14]"));
await E(CL+"S.wo.w=1;S.lv[12]=300;S.dfi[0]=3;S.dfi[1]=2;render();goTo('labo')");await p.waitForTimeout(300);
console.log('verrouillée',await E("rows[14].el.style.display!=='none'"),await E("rows[14].lv.textContent"),'achat',await E("S.n=1e20;buy(14);S.lv[14]"));
await E(CL+"rows[14].el.scrollIntoView({block:'center'})");await p.waitForTimeout(300);await p.screenshot({path:'/tmp/t271a.png'});
await E("S.dfi[1]=3;render()");
console.log('monde 2 : visible',await E("rows[14].el.style.display!=='none'"),'après Singularité',await E("rows[14].el.previousElementSibling===rows[12].el"),'achat',await E("S.n=1e20;buy(14);S.lv[14]+' '+G[14].names[tierItem(14)]"));
await E(CL+"rows[14].el.scrollIntoView({block:'center'})");await p.waitForTimeout(300);await p.screenshot({path:'/tmp/t271.png'});
console.log(errs);await b.close();})();
