const {chromium,devices}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const seed=JSON.parse(fs.readFileSync(require('path').resolve(__dirname,'../beta_seed.json'),'utf8'));
const p=await (await b.newContext(devices['iPhone 13'])).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...seed,t:Date.now(),sel:{bg:0,snd:0}}));
await p.reload();await p.waitForTimeout(1200);
const E=c=>p.evaluate(c=>window.__E(c),c);
await E("document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));document.querySelectorAll('.tst').forEach(t=>t.remove());S.q=QUESTS.length;dq.length=0;0");/* 7.0 : un message d’histoire ouvert retient la malédiction du siège */
await p.waitForTimeout(1200);await p.screenshot({path:'w_labo.png'});
console.log('bulle',await E("document.querySelector('#bsb .fzc').textContent"),'dps',await E("fmt(dpsNow())"));
await E("document.querySelector('#bsb').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await p.waitForTimeout(600);await p.screenshot({path:'w_map.png'});
// combat gardien 1
await E("document.querySelector('#wml button[data-f=\"0\"]').click()");await p.waitForTimeout(300);await E("bfGo()");await p.waitForTimeout(200);
await p.screenshot({path:'w_fight.png'});
for(let i=0;i<5;i++){await p.mouse.click(195,420);await p.waitForTimeout(60);}
await p.waitForTimeout(800);await p.screenshot({path:'w_win.png'});
console.log('g',await E("S.wo.g"),'gk',await E("S.wo.gk"));
await E("document.querySelector('#bfok').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");
// gardien 2 perdu : on réduit la puissance
await E("fightStart(WORLDS[0].en[1],1e40,'g');bfGo()");await p.waitForTimeout(300);await E("BF.t0-=46000");await p.waitForTimeout(400);await p.screenshot({path:'w_lose.png'});
console.log('cd',await E("S.wo.cd>Date.now()"));await E("document.querySelector('#bfok').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");
await E("S.wo.cd=0;fightStart(WORLDS[0].en[1],wReq(0,1),'g');bfGo()");await p.waitForTimeout(700);await E("document.querySelector('#bfok')&&document.querySelector('#bfok').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");
console.log('g après G2',await E("S.wo.g"));
await E("siegeStart()");console.log('siège',await E("[fmt(S.wo.bh.max),document.querySelector('#bsb .fzc').textContent]"));
await E("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));S.q=QUESTS.length;dq.length=0;curT=Date.now()-1");await p.waitForTimeout(1500);console.log('malédiction',await E("!!document.querySelector('.curse')"));await p.screenshot({path:'w_curse.png'});
await E("document.querySelector('.curse').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");
await E("addN(S.wo.bh.hp*1.01)");await p.waitForTimeout(400);await p.screenshot({path:'w_bossdown.png'});
console.log('beat',await E("[S.wo.beat,S.wo.rel]"));
await E("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));document.querySelector('#bsb').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await p.waitForTimeout(500);
await p.evaluate(()=>{const l=document.querySelector('#wml');l.scrollTop=l.scrollHeight});await p.screenshot({path:'w_map2.png'});
await E("document.querySelector('#wml button[data-tv]').click()");await p.waitForTimeout(200);await E("document.querySelector('#wml button[data-tv]').click()");await p.waitForTimeout(500);
console.log('voyage',await E("[S.wo.w,S.n,S.lv[0],S.sel.bg,bgK,fmt(worldM())]"));
await E("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'))");await p.waitForTimeout(500);await p.screenshot({path:'w_w1.png'});
// tour
await E("S.wo.w=6;S.wo.done=true;S.wo.rel=[0,1,2,3,4,5,6];document.querySelector('#bsb').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await p.waitForTimeout(500);
await p.evaluate(()=>{const l=document.querySelector('#wml');l.scrollTop=l.scrollHeight});await p.screenshot({path:'w_tower.png'});
await E("document.querySelector('#wml button[data-tw]').click()");await p.waitForTimeout(400);await p.screenshot({path:'w_twf.png'});
console.log(JSON.stringify(errs.filter(e=>!/vibrate/.test(e))));await b.close();})();
