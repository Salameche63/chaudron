// 3.1 : évolution visuelle des familiers, nouvelle roue, messages du labo sur la barre d'objectif, HUD sur une ligne
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const sv=JSON.parse(fs.readFileSync('/home/claude/chaudron/dev/beta_seed.json','utf8'));
for(const [W,H] of [[440,956],[360,697]]){
const p=await (await b.newContext({viewport:{width:W,height:H},isMobile:true,hasTouch:true})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...sv,t:Date.now(),pnv:999,v1:1}));
await p.reload();await p.waitForTimeout(1500);const E=c=>p.evaluate(c=>window.__E(c),c);
await E("$('#splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));goTo('labo',0)");
console.log(W,'dessins familiers 22×4 :',await E("pvInit();let ok=0;P.forEach((x,i)=>[0,1,2,3].forEach(k=>{const h=petSVG(i,k);if(h.includes('#i-'+x.ic)&&(k<3||h.includes('pvcg'))&&(k<2||h.includes('pvwr')))ok++;}));ok+' masques '+document.querySelectorAll('#pvdefs mask').length"));
console.log(W,'labo : familier ★3 dessiné',await E("S.pt[8]=Math.max(10,S.pt[8]||0);S.ps[8]=3;S.pe=[8];petKey='';renderPets();!!document.querySelector('#pets .pet svg.pv3')+' plus d’anneau '+!document.querySelector('#pets .awx')"));
console.log(W,'message du labo :',await E("say('Message de test');const t=$('#tlab'),g=$('#goal'),r=t.getBoundingClientRect();(t.querySelectorAll('.tst:not(.out)').length===1)+' posé sur la barre '+(g.classList.contains('hide')||Math.abs(r.top-g.getBoundingClientRect().top)<2)"));
console.log(W,'HUD :',await E("evs[0]=20;evs[2]=15;evs[4]=10;render();const h=$('#hud');h.children.length+' pastille(s), hauteur '+Math.round(h.getBoundingClientRect().height)"));
await E("S.wt=0;renderW();wm.classList.add('on')");await p.waitForTimeout(600);
console.log(W,'roue : légende',await E("document.querySelectorAll('.wch').length"),'| hub',await E("$('#wgo').textContent"),'| roue dans l’écran',await E("const r=$('#wheel').getBoundingClientRect();r.left>=0&&r.right<=innerWidth"));
await p.$eval('#wgo',b=>b.click());await p.waitForTimeout(5300);
console.log(W,'roue : gain',await E("$('#wpop').classList.contains('on')+' | '+$('#wpop .wpt').textContent.slice(0,40)"));
await p.$eval('#wok',b=>b.click());await p.waitForTimeout(300);console.log(W,'après :',await E("!$('#wpop').classList.contains('on')+' | '+$('#wgo').textContent"));
console.log(errs);await p.context().close();}
await b.close();})();
