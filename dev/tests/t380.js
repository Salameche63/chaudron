// 3.8 : enchantements des objets de monde (index 14 à 19)
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch();const sv=JSON.parse(fs.readFileSync(path.resolve(__dirname,'../beta_seed.json'),'utf8'));
for(const [w,h] of [[360,697],[440,956]]){
const p=await (await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...sv,t:Date.now(),pnv:999,v1:1}));
await p.reload();await p.waitForTimeout(1200);const E=c=>p.evaluate(c=>window.__E(c),c);
const cl="document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));";
await E(cl+"S.wo.w=1;S.dfi=S.dfi.map(()=>0);S.en=S.en.map(()=>0);goTo('spells',1);render()");
console.log(w,'Forêt sans Hardcore : objet 14 caché',await E("enR[14].el.style.display==='none'"),await E("$('#mq').textContent"));
await E("S.dfi=S.dfi.map((x,i)=>i<2?3:0);S.total=1e40;render()");
console.log('après Hardcore du Labo : visible',await E("enR[14].el.style.display!=='none'&&enR[15].el.style.display==='none'"),await E("$('#mq').textContent"));
await E("S.wo.w=6;S.dfi=S.dfi.map(()=>3);S.dia=1e15;S.sh=1e9;S.lv=S.lv.map((x,i)=>i>13?2000:x);S.petsOff=1;render()");
const m="[exDur(1),bsDm(),cdSec(0),astP(),gm()].map(x=>+x.toPrecision(5)).join(' ')";const v0=await E(m);
const seen=await E("ENO.slice(13).map(i=>enCost(i)).join(' ')");
for(let i=14;i<20;i++)for(let k=0;k<18;k++)await p.evaluate(i=>document.querySelector('[data-en="'+i+'"]').click(),i);
console.log('coûts 1re étoile',seen);console.log('niveaux',await E("S.en.slice(14).join()"),'|',v0,'->',await E(m));
console.log((await E("[14,15,16,17,18,19].map(i=>ENC[i].f(enL(i))).join(' | ')")));
await E("S.en=S.en.map((x,i)=>i>13?i-13:x);S.wo.w=6;render();"+cl+"enR[14].el.scrollIntoView()");await p.waitForTimeout(5000);await E(cl+"0");await p.screenshot({path:'/tmp/en_'+w+'.png'});
// dégâts au boss : 5 % × en(15)
console.log('siège',await E("S.en[15]=6;S.wo.beat=false;S.wo.fy=null;S.wo.bh={hp:1e60,max:1e60};siegeHit(1e59);(1e60-S.wo.bh.hp)/1e59"));
console.log(errs);}
await b.close();})();
