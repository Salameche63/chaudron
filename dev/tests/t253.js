const {chromium,devices}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const sv=JSON.parse(fs.readFileSync(require('path').resolve(__dirname,'../beta_seed.json'),'utf8'));
const p=await (await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:844}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...sv,t:Date.now(),pnv:999,v1:1}));
await p.reload();await p.waitForTimeout(1200);const E=c=>p.evaluate(c=>window.__E(c),c);
await E("document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));S.wo.w=Math.max(1,S.wo.w);for(let i=0;i<13;i++)if(!S.pt[i])S.pt[i]=3;S.ch[0]=1;S.ch[3]=1;S.pl=S.pl.map(x=>x+500);S.dia=5000;render()");
await p.waitForTimeout(500);console.log('ul fus',await E("!!S.ul.fus+' '+getComputedStyle($('#pmodes').children[4]).display"));
await E("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));goTo('plus',4)");await p.waitForTimeout(400);
await p.screenshot({path:'/tmp/f1.png'});
// mauvaise paire
await E("fuSel=[1,2];fuKey='';render()");await p.waitForTimeout(200);await E("fuStart()");
console.log('mauvaise paire fu=',await E("JSON.stringify(S.fu)"));
// bonne paire chromatique
await E("fuSel=[1,3];fuBoost=2;fuKey='';render()");await p.waitForTimeout(300);await p.screenshot({path:'/tmp/f2.png'});
await E("fuStart()");await p.waitForTimeout(300);console.log('fu',await E("JSON.stringify(S.fu)+' pe:'+S.pe"));await p.screenshot({path:'/tmp/f3.png'});
await E("S.fu.e=Date.now()-1;S.fu.p=1;document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));render()");await p.waitForTimeout(1600);
console.log('après',await E("S.pt[13]+' rb '+S.rb[13]+' fud '+S.fud+' modal '+$('#qh').textContent"));await p.screenshot({path:'/tmp/f4.png'});
await E("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));S.pe=[13,1];petKey='';goTo('plus',0)");await p.waitForTimeout(500);await p.screenshot({path:'/tmp/f5.png'});
console.log('petB t',await E("petB('t').toFixed(3)+' o '+petB('o').toFixed(3)"));
await E("goTo('labo')");await p.waitForTimeout(600);await p.screenshot({path:'/tmp/f6.png'});
console.log(errs);await b.close();})();
