// 3.3 : points d'alchimie (remplacent les heures) : quotas du jour, temps, placer, acheter, savoirs, conversion des heures
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const sv=JSON.parse(fs.readFileSync('/home/claude/chaudron/dev/beta_seed.json','utf8'));
const p=await (await b.newContext({viewport:{width:360,height:697},isMobile:true,hasTouch:true})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...sv,sag:250,t:Date.now(),pnv:999,v1:1}));
await p.reload();await p.waitForTimeout(1500);const E=c=>p.evaluate(c=>window.__E(c),c);
await E("$('#splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'))");
console.log('heures conservées comme points placés :',await E("Math.floor(S.sag)"),'| réserve',await E("(+S.pa).toFixed(2)"));
console.log('quotas : 25 expéditions →',await E("S.pa=0;S.pad=null;let g=0;for(let i=0;i<25;i++)g+=paGain('ex',1);g"),'| 30 étoiles →',await E("let a=S.pa;for(let i=0;i<30;i++)paStar();S.pa-a"),'| boss sans quota',await E("paGain('bo',60)+paGain('bo',60)"));
console.log('temps : 3 h de jeu',await E("const d=paDay();d.c.t=0;paGain('t',6)"),'| absence de 2 jours',await E("const a=S.pa;S.sagT=Date.now()-48*3600e3;sagTick(false);(S.pa-a).toFixed(1)"));
console.log('placer :',await E("const a=Math.floor(S.pa),s0=S.sag;const n=paPlace();n===a&&S.sag===s0+n&&S.pa<1"));
console.log('achat : prix',await E("S.dia=1e15;[paBuyC(),(paBuy(),paBuyC()),(paBuy(),paBuyC()),paBuy(),paBuy()].map(x=>typeof x==='number'?fmt(x):x).join(' ')"),'| achats du jour',await E("paDay().b"));
console.log('savoirs :',await E("S.pa=100;const g0=gm(),t0=perTap();savBuy(0);savBuy(1);savBuy(1);[savL(0),savL(1),(gm()/g0).toFixed(3),(perTap()/t0).toFixed(3),Math.floor(S.pa)].join(' ')"));
console.log('épreuve de grade :',await E("JSON.stringify(GR.filter(g=>g.tr&&g.tr.some(t=>t[0]==='pa')).map(g=>g.nm+' '+g.tr.find(t=>t[0]==='pa')[1]))"));
await E("grOpen()");await p.waitForTimeout(400);
console.log('panneau :',await E("!!$('#pab')+' lignes '+document.querySelectorAll('.par').length+' savoirs '+document.querySelectorAll('.psvc').length"));
await E("S.pa=12.7;grKey='';renderGr();$('#paP').click()");await p.waitForTimeout(200);console.log('bouton placer :',await E("Math.floor(S.pa)+' '+Math.floor(S.sag)"));
console.log('nouveau jour : quotas remis à zéro',await E("S.pad.k='hier';paGain('ex',1)+' '+JSON.stringify(paDay().c)"));
console.log(errs);await b.close();})();
