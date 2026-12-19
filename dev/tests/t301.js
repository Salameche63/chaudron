// 3.0 lot 2 : niveaux > 1000, enchantements/sorts/familiers par monde, histoire à l'échelle, étoile astrale, roue en éclats
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const sv=JSON.parse(fs.readFileSync('/home/claude/chaudron/dev/beta_seed.json','utf8'));
const p=await (await b.newContext({viewport:{width:440,height:956}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...sv,t:Date.now(),pnv:999,v1:1}));
await p.reload();await p.waitForTimeout(1500);const E=c=>p.evaluate(c=>window.__E(c),c);
await E("$('#splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'))");
console.log('niv 1000/1250 : paliers',await E("const a=S.lv[1];S.lv[1]=1000;const x=msN(1);S.lv[1]=1250;const y=msN(1);const c=lvCost(G[1],1250);S.lv[1]=a;[x,y,isFinite(c),lvMax(1)].join(' ')"),'| plafond grade suprême',await E("const g=S.gr,t=S.wo.tw.best;S.gr=11;S.wo.tw.best=30;const c=grCap();S.gr=g;S.wo.tw.best=t;c"));
console.log('max par monde (ench, sorts, familiers)',await E("const w=S.wo.w;const r=[0,2,3,6].map(k=>{S.wo.w=k;return enMax()+'/'+spMax()+'/'+pMax()});S.wo.w=w;r.join(' ')"));
console.log('effet ench 6/9/18',await E("[6,9,18].map(enE).join(' ')"),'| sort niv eff 15/21/27',await E("[15,21,27].map(spEff).join(' ')"),'| familier 10/22',await E("[10,22].map(pLv).join(' ')"));
console.log('coûts : ench niv 7',await E("const a=S.en[1];S.en[1]=7;const c=enCost(1);S.en[1]=a;c"),'| sort 16',await E("const a=S.sp[0];S.sp[0]=16;const c=spCost(0);S.sp[0]=a;c"),'| familier niv 11',await E("petCost(11,2)"));
console.log('histoire Volcan après UA',await E("const w=S.wo.w,a=S.st.asc;S.wo.w=2;S.st.asc=1;const r=qRew({r:10});S.wo.w=w;S.st.asc=a;JSON.stringify(r)"));
console.log('étoile astrale : base',await E("astP()"),'| élixir',await E("S.pot.ast=Date.now()+60000;const x=astP();delete S.pot.ast;x"),'| familier Comète niv 10',await E("const pe=S.pe.slice();S.pt[21]=10;S.pe=[21];const x=astP();S.pe=pe;S.pt[21]=0;x.toFixed(3)"));
console.log('craft élixir astral',await E("S.bag[11]=2;S.bag[14]=1;S.bag[5]=3;craft(RC.findIndex(r=>r.id==='ast'));[potA('ast'),S.bag[11],S.bag[14],S.bag[5]].join(' ')"));
await E("S.wt=Date.now();S.wx=0;S.sh=1000;S.st.asc=Math.max(1,S.st.asc);S.wbd=null;renderW();wm.classList.add('on')");await p.waitForTimeout(600);
await p.$eval('#wbuy',b=>b.click());console.log('roue : tour acheté',await E("[S.wx,S.sh,wBuyN(),wBuyC()].join(' ')"));
await p.waitForTimeout(500);await p.$eval('#wgo',b=>b.click());await p.waitForTimeout(5300);console.log('roue : gain affiché',await E("$('#wpop').classList.contains('on')+' | '+$('#wpop .wpt').textContent"));
await p.screenshot({path:'w1.png'});
console.log(errs);await b.close();})();
