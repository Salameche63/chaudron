const {chromium,devices}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const s10=JSON.parse(fs.readFileSync(require('path').resolve(__dirname,'../save10h.json'),'utf8'));
const dev=process.argv[2]==='320'?{viewport:{width:320,height:640},deviceScaleFactor:2,isMobile:true,hasTouch:true}:devices['iPhone 13'];
const p=await (await b.newContext(dev)).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...s10,pnv:99,t:Date.now(),st:{...s10.st,asc:3,reb:20},sh:30,dia:200,bag:[3,2,1,0,4,1,0,0,0,1,0,0,0,0,0],...(process.argv[3]?JSON.parse(process.argv[3]):{})}));
await p.reload();await p.waitForTimeout(900);
const E=c=>p.evaluate(c=>window.__E(c),c);const pre=process.argv[2]||'n';
const clean=()=>E("document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));document.querySelectorAll('.tst').forEach(t=>t.remove())");
await clean();const shots=[];
const sh=async n=>{await p.waitForTimeout(250);await E("document.querySelectorAll('.tst').forEach(t=>t.remove())");await p.screenshot({path:'nu_'+pre+'_'+n+'.png'});shots.push(n);};
const sub=(id,k)=>E(`[...document.querySelectorAll('#${id} button')][${k}].dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))`);
await E("setView('spells')");for(let k=0;k<2;k++){await sub('smodes',k);await sh('mag'+k);}
await E("setView('renais')");for(let k=0;k<4;k++){await sub('rmodes',k);await sh('ren'+k);}
await p.evaluate(()=>{document.querySelector('#rasc').scrollTop=500});await sh('ren1b');
await E("setView('plus')");for(let k=0;k<4;k++){await sub('pmodes',k);await sh('fam'+k);}
await E("setView('gri')");for(let k=0;k<4;k++){await sub('gmodes',k);await sh('gri'+k);}
await sub('gmodes',2);await p.evaluate(()=>{const g=document.querySelector('#gapp');g.scrollTop=g.scrollHeight});await sh('gri2b');
await E("setView('labo')");await clean();
await E("document.querySelector('#chip').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await p.waitForTimeout(500);await sh('wal');
// bouton Voir -> éclats
await p.waitForTimeout(400);await E("document.querySelector('#wall button[data-w=\"2\"]').click()");await p.waitForTimeout(300);
console.log('après Voir éclats:',await E("[view,rsub]"));
await E("setView('labo')");await E("document.querySelector('#chip').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await p.waitForTimeout(500);await E("document.querySelector('#wall button[data-w=\"4\"]').click()");await p.waitForTimeout(300);
console.log('Voir sac ouvre le sac:',await E("document.querySelector('#bgm').classList.contains('on')"));
console.log(shots.join(' '),errs);await b.close();})();
