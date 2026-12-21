// 3.9 : défis/boss à la hauteur des boosts, coffres multiplicateurs, spécialités des mini-jeux, combo × Rage
// node t390.js [sauvegarde.json] (sinon graine de la bêta)
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch();const raw=JSON.parse(fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../beta_seed.json'),'utf8')),sv=raw.s||raw;
for(const [w,h] of [[360,697],[440,956]]){
const p=await (await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...sv,pnv:999,v1:1,offP:0,t:Date.now(),bA:1,bAt:0}));
await p.reload();await p.waitForTimeout(1200);const E=c=>p.evaluate(c=>window.__E(c),c);
const cl="document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));UL.forEach(u=>S.ul[u.k]=1);S.uln=[];dShow=false;";
await E(cl+"S.st.asc=Math.max(3,S.st.asc);S.chl=-1;S.ugl=1e6;S.bA=100;S.bAt=3600;0");
const g=await E("[chGoalAt(4,2),chGoalAt(2,2)]");await E("S.bA=3200;0");const g2=await E("[chGoalAt(4,2),chGoalAt(2,2)]");
console.log(w,'défi ×',(g2[0]/g[0]).toFixed(1),'(32 attendu) | défi sans boost ×',(g2[1]/g[1]).toFixed(1),'(1 attendu)');
console.log('siège ×',await E("(()=>{const k=JSON.stringify(S.wo);S.bA=100;S.wo.beat=false;S.wo.bh=null;S.wo.g=2;S.wo.pk=1e40;siegeStart();const a=S.wo.bh.max;S.wo.bh=null;S.bA=3200;siegeStart();const r=[S.wo.bh.max/a,fyBase()<=a];S.wo=JSON.parse(k);return r.join(' · furie inchangée ')})()"));
console.log('coffres ×',await E("(()=>{S.cbS=S.cbG=0;evs.fill(0);evs[1]=30;const a=mult();S.cbS=S.cbG=Date.now()+1e5;const r=mult()/a;S.cbS=S.cbG=0;evs.fill(0);return r})()"),'(3 attendu) | combo pendant la Rage',await E("(()=>{combo=5000;act[2]=5;const r=cmR()/ragM();act[2]=0;combo=0;return r})()"),'(3 attendu)');
await E("S.dq=null;S.wq=null;S.gr=6;qdCheck();S.dq.q.forEach(q=>q.b=-1e99);0");const sh=await E('S.sh');
await p.evaluate(()=>document.querySelector('#qb').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})));await p.waitForTimeout(600);await p.screenshot({path:'/tmp/q9_'+w+'.png'});
await p.click('#qdc button[data-k="d"]');console.log('coffre ouvert : éclats +',await E('S.sh')-sh,'actif',await E('S.cbS>Date.now()+29*60000'));await E(cl+"qdm.classList.remove('on');0");
await E("S.pt=S.pt.map(x=>x||1);S.mg={d:todayK(),n:0};S.mgx=9;goTo('plus',2);render()");await p.waitForTimeout(500);await E(cl+'0');await p.screenshot({path:'/tmp/g9_'+w+'.png'});
for(const k of [0,1,2,3]){await E('mgStart('+k+')');await p.waitForTimeout(150);await E('MG.s=60;S.eggs=5;mgEnd()');console.log(await E("$('#mgr').innerText.replace(/\\n/g,' ')"));await E("$('#mgok').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");}
console.log(errs);}
await b.close();})();
