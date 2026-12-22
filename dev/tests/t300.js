// 3.0 lot 1 : gains hors ligne versés au clic, retour d'arrière-plan, ascension auto retirée, combo décimal, appui long sur un sortilège
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const sv=JSON.parse(fs.readFileSync('/home/claude/chaudron/dev/beta_seed.json','utf8'));
const p=await (await b.newContext({viewport:{width:360,height:697},hasTouch:true,isMobile:true})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');
await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...sv,t:Date.now()-3*3600e3,pnv:999,v1:1,auto:{buy:0,cast:1,reb:1,rebM:2}}));
await p.reload();await p.waitForTimeout(1500);const E=c=>p.evaluate(c=>window.__E(c),c);
const a=await E("[S.n,S.offP,$('#gzm').classList.contains('on'),$('.gzg').textContent]");/* 7.0 : au lancement, c’est la gazette */
console.log(a[2]?'gazette hors ligne':'KO gazette absente',a[2],'| en attente >0',a[1]>0,'|',a[3]);
const n1=await E("$('#splash')?.remove();document.querySelectorAll('#qmodal.on').forEach(o=>o.classList.remove('on'));$('#gzk').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));$('#gzk').dispatchEvent(new MouseEvent('click',{bubbles:true}));[S.n,S.offP,$('#gzm').classList.contains('on')]");
console.log('après Encaisser : versé',Math.abs(n1[0]-(a[0]+a[1]))<=a[1]*1e-6+1,'| reste',n1[1],'| modal',n1[2]);
console.log('ascension auto retirée',await E("JSON.stringify([AUTO.map(x=>x.k),S.auto.reb,S.auto.rebM,typeof autoReb])"),'| sorts auto migrés',await E("S.spa.join('')"));
// retour d'arrière-plan sans rechargement
const r=await E("S.hid=Date.now()-2*3600e3;const n0=S.n;offline(S.hid);[S.offP>0,$('#modal').classList.contains('on'),S.hid]");
console.log('retour arrière-plan : en attente',r[0],'modal',r[1],'hid remis à 0',r[2]===0);
await E("offPay();$('#modal').classList.remove('on')");
console.log('combo',await E("const c0=combo;const r=[1,5,10,50,99,100,500].map(c=>{combo=c;return cm()}).join(' ');combo=c0;r"),'| cap ×',await E("cmCap()"));
// appui court = lancer, appui long = auto
await E("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));S.cd=S.cd.map(()=>0);act.fill(0);S.spa=[0,0,0,0,0];S.sp[0]=Math.max(1,S.sp[0]);updSpellBar()");
const bx=await p.locator('#spellbar .spb').first().boundingBox();
await p.mouse.move(bx.x+bx.width/2,bx.y+bx.height/2);await p.mouse.down();await p.waitForTimeout(100);await p.mouse.up();
{const c=await E("S.cd[0]>Date.now()"),a=await E("S.spa[0]");console.log((c&&!a?'':'KO ')+'appui court : lancé',c,'auto',a);}
await p.waitForTimeout(1500);await E("checkQuests();S.cd[0]=0;act.fill(0);document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'))");await p.mouse.down();await p.waitForTimeout(950);await p.mouse.up();
console.log((await E("S.spa[0]")?'':'KO ')+'appui long : auto',await E("S.spa[0]"),'pas lancé',await E("S.cd[0]<=Date.now()"),'badge',await E("spbtn[0].el.classList.contains('au')"));
await E("S.spa[0]=0;S.cd[0]=0");await p.mouse.down();await p.waitForTimeout(200);await p.mouse.move(bx.x+bx.width/2+80,bx.y-60);await p.waitForTimeout(700);await p.mouse.up();
console.log("glissé hors du bouton : annulé",await E("S.spa[0]===0&&S.cd[0]<=Date.now()"));
console.log(errs);await b.close();})();
