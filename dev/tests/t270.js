// 2.0 : objets au-delà du plafond, marques de puissance, étoiles sans fin, heures d’alchimie
const {chromium,devices}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const sv=JSON.parse(fs.readFileSync('/home/claude/chaudron/dev/beta_seed.json','utf8'));
for(const [W,H,tag] of [[440,956,'ip'],[360,697,'an']]){
const p=await (await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:2,isMobile:true,hasTouch:true})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...sv,t:Date.now(),pnv:999,v1:1}));
await p.reload();await p.waitForTimeout(1200);const E=c=>p.evaluate(c=>window.__E(c),c);
for(let k=0;k<6;k++){const c=p.locator('button:visible',{hasText:/^(Continuer|Fermer|OK|Super.*)$/});if(await c.count())await c.first().click({timeout:800}).catch(()=>{});await p.waitForTimeout(200);}
await E("document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));S.gr=4;S.wo.w=1;S.wo.g=1;S.wo.mk=0;S.wo.beat=false;S.wo.bh=null;S.wo.done=false;S.lv=S.lv.map((x,i)=>G[i].max<100?G[i].max:400);S.n=1e40;S.dia=5e7;S.st.asc=Math.max(1,S.st.asc);render()");
const c0=await E("JSON.stringify([bulk(0,0),lvCap(0),lvMax(0)])");
await E("S.mode=3;buy(0);buy(1);render()");
console.log(tag,'achat au-delà',c0,'->',await E("S.lv[0]+' '+S.lv[1]+' sag '+Math.round(S.sag)"));
const CL="document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));document.querySelectorAll('#disc,.disc').forEach(d=>{d.classList.remove('on');d.style.display='none'});";await E(CL+"goTo('labo')");await p.waitForTimeout(400);await p.screenshot({path:'/tmp/t270_'+tag+'_labo.png'});
await E("bsTick()");console.log(tag,'marques',await E("S.wo.mk+' sh '+S.sh"));
await E("bsb.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");await p.waitForTimeout(500);await E("document.querySelectorAll('#disc,.disc').forEach(d=>d.style.display='none');document.querySelector('.mkr')?.scrollIntoView({block:'center'})");await p.waitForTimeout(200);await p.screenshot({path:'/tmp/t270_'+tag+'_map.png'});
await E("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));goTo('renais',0)");await p.waitForTimeout(500);
await E("$('#cinb').click()");await p.waitForTimeout(300);await E("$('#cinl button[data-ci=\"0\"]').click()");await p.waitForTimeout(300);
console.log(tag,'étoiles sans fin',await E("S.ci.join()+' dia '+fmt(S.dia)+' cibtn '+!$('#cinb').hidden"));
await E("document.querySelectorAll('#disc,.disc').forEach(d=>d.style.display='none')");await p.screenshot({path:'/tmp/t270_'+tag+'_ci.png'});
await E("$('#cinx').click();grOpen()");await p.waitForTimeout(400);await E("document.querySelectorAll('#disc,.disc').forEach(d=>d.style.display='none');[...document.querySelectorAll('.grr')].pop()?.scrollIntoView({block:'center'})");await p.screenshot({path:'/tmp/t270_'+tag+'_gr.png'});
await E("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));const u=asb;S.uaN=0;cnResetD();");console.log(tag,'reset ci',await E("S.ci.join()"));
console.log(errs);await p.context().close();}
await b.close();})();
