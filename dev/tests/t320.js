// 3.2 : combo jusqu'à ×5 (de plus en plus long), super étoile (3 étoiles différentes), 10 boss en furie qui terminent les heures d'alchimie
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const sv=JSON.parse(fs.readFileSync('/home/claude/chaudron/dev/beta_seed.json','utf8'));
const p=await (await b.newContext({viewport:{width:360,height:697},isMobile:true,hasTouch:true})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...sv,t:Date.now(),pnv:999,v1:1}));
await p.reload();await p.waitForTimeout(1500);const E=c=>p.evaluate(c=>window.__E(c),c);
await E("$('#splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));goTo('labo',0)");
console.log('combo (taps → ×)',await E("const c0=combo,u=S.ul&&S.ul.cmb;const r=[5,50,100,183,465,897,898,5000].map(c=>{combo=c;return c+'→'+cm().toFixed(1)}).join(' ');combo=c0;r"));
console.log('Maître du rythme : ×5 à',await E("[0,5].map(l=>'niv '+l+' : '+Math.ceil(CMS(40)*(1-.08*l))+' taps').join(' | ')"));
console.log('taps réels : combo après 60 taps rapides',await E("combo=0;lastTap=0;let r;for(let i=0;i<60;i++){lastTap=performance.now();combo++;}r=cmTx();combo=0;r"));
console.log('super étoile :',await E("evs.fill(0);sst=0;sstCd=0;evs[0]=20;evs[1]=20;evs[2]=20;evs[3]=20;const b4=evM();evs[4]=20;'4 étoiles : pas de super '+(b4===90)+' | 5 étoiles :'"),await E("new Promise(r=>setTimeout(()=>r(JSON.stringify({sst:Math.round(sst),evM:evM(),hud:!!document.querySelector('#hud .hss'),anim:!!document.querySelector('.sstar')})),1500))"));
console.log('super étoile : pas deux fois de suite',await E("sst=0;new Promise(r=>setTimeout(()=>r(Math.round(sst)+' (attente '+Math.round((sstCd-performance.now())/1000)+' s)'),1200))"));
await E("evs.fill(0);sst=0");
console.log('furie : PV des 10 niveaux (× boss)',await E("const o=S.wo;o.beat=true;o.done=false;o.bmx=1e30;o.fyN=0;o.fy=null;[1,2,5,10].map(n=>n+':'+(fyBase()*Math.pow(FYM,n)/1e30).toFixed(1)).join(' ')"));
console.log('furie : 10 victoires',await E("const o=S.wo;S.gr=5;S.sag=100;o.sgb=0;let k=0;for(let i=0;i<12;i++){fyStart();if(o.fy){o.fy.hp=0;fyDown();k++;}}const g=GR[S.gr+1];k+' vaincus, fyN '+o.fyN+' | heures '+Math.round(S.sag)+' / demandé '+(g.tr.find(t=>t[0]==='days')||[0,0])[1]*SAGD+' | 11e refusé '+!o.fy"));
await E("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));goTo('plus',0)");
console.log(errs);await b.close();})();
