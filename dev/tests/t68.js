const {chromium,devices}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const s10=JSON.parse(fs.readFileSync(require('path').resolve(__dirname,'../save10h.json'),'utf8'));
const ctx=await b.newContext({...devices['iPhone 13']});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
const st={...s10,st:{...s10.st,asc:12,reb:30},sh:200,pnv:61,t:Date.now(),pt:[6,4,3,2,5,3,2,1,3],pe:[7,8],ash:{col:1,exs:1,prl:1}};
await p.addInitScript(s=>{if(!sessionStorage.x){sessionStorage.x=1;localStorage['chaudron-v2']=s;}},JSON.stringify(st));
await p.goto('file:///tmp/test.html');await p.waitForTimeout(1200);
const E=c=>p.evaluate(c=>window.__E(c),c);
await E("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));document.querySelectorAll('.tst').forEach(t=>t.remove())");
// mole frame
await E("setView('plus');mgStart(3)");
for(let i=0;i<30;i++){await p.waitForTimeout(150);if(await E("document.querySelectorAll('.mo.up').length>=2"))break;}
await p.screenshot({path:'v61mole.png',clip:{x:0,y:100,width:390,height:500}});
await E("mgEnd();document.querySelector('#mgok').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");
// sac
await E("setView('labo');S.bag=[6,6,6,6,6,4,4,4,2,3,2,3,1,1,1];bagNew=true;bagTick()");await p.waitForTimeout(300);
await E("document.querySelectorAll('.tst').forEach(t=>t.remove())");
await E("document.querySelector('#bgb').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await p.waitForTimeout(600);
await E("document.querySelector('.bgi[data-i=\"9\"]').click()");await p.waitForTimeout(200);
await p.screenshot({path:'v61bag.png'});
await E("[...document.querySelectorAll('#bgmodes button')][1].dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await p.waitForTimeout(300);
const r0=await E("({gm:gm(),tap:perTap(),boost:boostM(),fz:fz(),ch:chance(),pg:pg(),gens:gens()})");
for(const id of ['vig','atl','luc','roy','bom','trb','dsr','enc','fam']){await E(`craft(RC.findIndex(r=>r.id==='${id}'))`);}
const r1=await E("({gm:gm(),tap:perTap(),boost:boostM(),fz:fz(),ch:chance(),pg:pg(),gens:gens()})");
console.log('avant',JSON.stringify(r0));console.log('après',JSON.stringify(r1));
console.log('pot',await E("JSON.stringify(Object.keys(S.pot))"),'bag',await E("JSON.stringify(S.bag)"));
await p.waitForTimeout(1200);await p.screenshot({path:'v61craft.png'});
// instants
const n0=await E("S.n");await E("S.bag[8]=1;S.bag[4]=2;craft(RC.findIndex(r=>r.id==='sab'))");console.log('sablier +',(await E("S.n"))-n0>0);
await E("S.bag[9]=1;S.bag[0]=2;craft(RC.findIndex(r=>r.id==='bou'))");console.log('boussole sans expé ->',await E("S.bag[9]"),'(doit rester 1)');
await E("document.querySelector('#bgx').click()");await p.waitForTimeout(300);
await E("document.querySelectorAll('.tst').forEach(t=>t.remove())");await p.screenshot({path:'v61labopot.png'});
// hors ligne : potions exclues
console.log('offline potOff test gm',await E("potOff=true;const g=gm();potOff=false;g"),'vs',await E("gm()"));
// ascension
await E("S.cn.dst=2;S.cn.ecl=1;cfRe();S.essA=2500");const sh0=await E("S.sh");
await E("setView('renais');[...document.querySelectorAll('#rmodes button')][1].dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await p.waitForTimeout(200);
await E("asb.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await E("asb.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await p.waitForTimeout(300);
console.log('asc: sh +',(await E("S.sh"))-sh0,'(attendu 10+1)','dia',await E("S.dia"),'(32)','lv',await E("JSON.stringify(S.lv.slice(0,5))"),'asc',await E("S.st.asc"));
console.log('story',await E("document.querySelector('#qr').innerHTML"));
await E("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'))");
// défi : réussite niveau 3
await E("S.dfi[0]=2;S.chl=0;S.run=1e23;chCheck()");console.log('défi',await E("document.querySelector('#qr').innerHTML"));
await b.close();console.log('errs',errs);})();
