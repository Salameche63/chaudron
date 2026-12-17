const {chromium,devices}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const sv=JSON.parse(fs.readFileSync(require('path').resolve(__dirname,'../beta_seed.json'),'utf8'));delete sv.w1;
const p=await (await b.newContext({...devices['iPhone 13'],viewport:{width:390,height:844}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/testw.html');await p.evaluate(s=>{window.__ns=1;localStorage.clear();localStorage['chaudron-v2']=s;},JSON.stringify({...sv,t:Date.now()}));
await p.reload();await p.waitForTimeout(1500);const E=c=>p.evaluate(c=>window.__E(c),c);
console.log('après chargement', await E("JSON.stringify({total:S.total,taps:S.st.taps,w1:S.w1,lv0:S.lv[0],dia:S.dia,bk:!!localStorage['chaudron-v2-avant-1.0'],bkTotal:JSON.parse(localStorage['chaudron-v2-avant-1.0']).total,saved:JSON.parse(localStorage['chaudron-v2']).w1})"));
await E("document.getElementById('splash')?.remove()");await p.waitForTimeout(600);
console.log('modal', await E("$('#qmodal').classList.contains('on')+' | '+$('#qc').textContent+' | '+$('#qh').textContent+' | '+$('#qs').textContent"));
await p.screenshot({path:'/tmp/w1.png'});
// on joue un peu puis on recharge : pas de nouvelle remise à zéro
await E("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'))");
const pot=await p.locator('#pot').boundingBox();for(let i=0;i<30;i++){await p.mouse.click(pot.x+pot.width/2,pot.y+pot.height/2);await p.waitForTimeout(60);}
await E("save()");const t1=await E("S.st.taps");await E("window.__ns=1");await p.reload();await p.waitForTimeout(1500);
console.log('après rechargement', t1, await E("JSON.stringify({taps:S.st.taps,w1:S.w1,intro:S.intro})"), 'modal', await E("$('#qmodal').classList.contains('on')"));
// import d'une vieille sauvegarde -> refusée
const oldCode=Buffer.from(unescape(encodeURIComponent(JSON.stringify(sv)))).toString('base64');
await E("document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'))");
const r=await E("(()=>{exa.value='CHD1:"+oldCode+"';const b=[...document.querySelectorAll('button')].find(x=>/Importer|Charger/.test(x.textContent)&&x.closest('#exm,.ov'));return b?b.id||b.textContent:'?';})()");
console.log('bouton',r);
console.log(errs);await b.close();})();
