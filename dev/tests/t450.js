// 4.3 : page de fin de monde (trophée, exploits, monde suivant). node t450.js [sauvegarde.json]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch();const raw=JSON.parse(fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../beta_seed.json'),'utf8')),sv=raw.s||raw;
for(const [w,h] of [[360,697],[440,894]]){const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,hasTouch:true,isMobile:true});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...sv,w1:1,pnv:9999,v1:1,offP:0,t:Date.now(),chl:-1}));await p.reload();await p.waitForTimeout(1300);
const E=c=>p.evaluate(c=>window.__E(c),c),cl="document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));UL.forEach(u=>{if(!/^(ygg|it1[5-9])$/.test(u.k))S.ul[u.k]=1});S.uln=[];ulApply();S.pvR=null;";
await E(cl+"S.gr=11;S.wo.w=1;S.wo.g=2;S.wo.beat=true;S.wo.s0=undefined;S.dfi=S.dfi.map((x,i)=>i<4?3:0);S.wo.fyN=10;delete S.ul.it15;travel();0");await p.waitForTimeout(1100);await E("$('#qmodal').classList.remove('on');0");
const T=()=>p.evaluate(()=>document.querySelector('#wpm').innerText.replace(/\n+/g,' | '));
console.log(w,await T());await p.screenshot({path:'/tmp/wp1_'+w+'.png'});await p.evaluate(()=>document.querySelector('.wmq').scrollTop=9999);await p.waitForTimeout(200);await p.screenshot({path:'/tmp/wp2_'+w+'.png'});
console.log('déborde',await p.evaluate(()=>[...document.querySelectorAll('#wpm *')].some(x=>{const r=x.getBoundingClientRect();return r.width&&(r.right>innerWidth||r.left<0)})),'| petite carte en double',await E("dq.some(u=>u.k==='it15')||!S.ul.it15"));
await p.evaluate(()=>document.querySelector('#wpk').click());console.log('fermée',await E("!$('#wpm').classList.contains('on')"));
// monde suivant : compteurs comptés depuis l'arrivée, défis Hardcore pas faits
await E("S.st.taps+=1234;S.st.gold+=56;S.st.time+=7300;S.wo.g=2;S.wo.beat=true;S.wo.fyN=3;travel();0");await p.waitForTimeout(500);console.log(await T());await E(cl+'0');
await p.evaluate(()=>document.querySelector('#bsb').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})));await p.waitForTimeout(400);await p.evaluate(()=>{document.querySelector('#wml').scrollTop=9999});await p.screenshot({path:'/tmp/wp3_'+w+'.png'});await p.locator('[data-tr="1"]').click();await p.waitForTimeout(300);console.log('souvenir :',(await T()).slice(0,70),'…',(await T()).slice(-8));await E(cl+'0');
await E("S.wo.w=6;S.wo.g=2;S.wo.beat=false;S.wo.bh={hp:1,max:1};bossDown();0");await p.waitForTimeout(300);await p.evaluate(()=>document.querySelector('#qok').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})));await p.waitForTimeout(1200);console.log('Néant :',(await T()).slice(0,110));
console.log(errs);await ctx.close();}
await b.close();})();
