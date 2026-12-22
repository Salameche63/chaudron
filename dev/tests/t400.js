// 4.0 : branche « Merveilles » de la Constellation. node t400.js [sauvegarde.json]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch();const raw=JSON.parse(fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../beta_seed.json'),'utf8')),sv=raw.s||raw;
for(const [w,h] of [[360,697],[440,956]]){
const p=await (await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...sv,pnv:999,v1:1,offP:0,t:Date.now()}));
await p.reload();await p.waitForTimeout(3000);/* la partie de démo montre un message 2,5 s après l’ouverture */const E=c=>p.evaluate(c=>window.__E(c),c);
const cl="document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));UL.forEach(u=>S.ul[u.k]=1);S.uln=[];";
await E(cl+"S.q=QUESTS.length;S.chl=-1;/* pas de message d’histoire par-dessus */S.st.reb=50;S.st.asc=5;S.wo.w=3;S.wo.beat=false;S.wo.bh=null;S.sh=1e7;S.wo.w=1;0");
console.log('Forêt : fermée',await E("['mv1','mv2','mv3','mv4','mv5'].every(id=>!cnBuy(CNI[id],true))"));await E('S.wo.w=2;0');console.log('Volcan',await E("['mv1','mv2','mv3','mv4','mv5'].map(id=>cnBuy(CNI[id],true)).join()+' reste '+S.sh+(delete S.cn.mv1,delete S.cn.mv2,delete S.cn.mv3,delete S.cn.mv4,cfRe(),S.sh=1e7,S.wo.w=3,'')"));
const m0=await E("[nKs(),Math.round(1e6*(gm()/gm()))].join()");
console.log(w,'achat dans l’ordre',await E("['mv2','mv1','mv2','mv3','mv4','mv5'].map(id=>cnBuy(CNI[id],true)).join()"),'| étoiles majeures inchangées',await E("nKs()")===+m0.split(',')[0]);
console.log('œufs : 5 h d’absence',await E("(()=>{const n=Date.now(),h0=S.st.hat|0;S.eggs=5;S.inc={s:n-5*36e5,e:n-3*36e5};mvTick();return 'éclos '+((S.st.hat|0)-h0)+', en attente '+S.eggs+', prochain dans '+Math.round((S.inc.e-n)/6e4)+' min'})()"));
console.log('expéditions',await E("(()=>{const n=Date.now(),k=todayK(),e0=S.st.exp|0;S.exd={d:k,n:0};S.exa=null;S.exl=null;S.ex=[0,1,2,3,4].map(i=>i<exSlots()?{s:n-1e7,e:n-9e6,d:0}:null);mvTick();const r='récupérées '+((S.st.exp|0)-e0)+', départs '+S.exd.n+' (max 20), en cours '+S.ex.filter(Boolean).length+'/'+exSlots();S.exd={d:k,n:20};S.ex=S.ex.map(x=>x&&{...x,e:n-1});mvTick();return r+' | quota plein : en cours '+S.ex.filter(Boolean).length})()"));
await E("S.exd={d:todayK(),n:0};mvTick();goTo('plus',1);render()");await p.waitForTimeout(400);await E(cl+'0');await p.screenshot({path:'/tmp/x4_'+w+'.png'});
await p.locator('.xau:visible').first().click();console.log('bouton',await p.locator('.xau:visible').first().innerText(),'| arrêté :',await E("(()=>{S.ex[0]={...S.ex[0],e:Date.now()-1};mvTick();return S.ex[0]===null&&S.ex[1]!==null})()"));
console.log('gardien',await E("(()=>{S.wo.g=0;S.wo.cd=0;fightStart(WORLDS[3].en[0],1e99,'g');fightEnd(false);const a=S.wo.cd;BF=null;delete S.cn.mv2;cfRe();fightStart(WORLDS[3].en[0],1e99,'g');fightEnd(false);const c=S.wo.cd;S.cn.mv2=1;cfRe();BF=null;return 'repos avec '+a+' / sans '+Math.round((c-Date.now())/1000)+' s'})()"));await E(cl+"0");
console.log('étoile → sort',await E("(()=>{goTo('labo');S.sp=SP.map(()=>10);S.cd=SP.map(()=>Date.now()+1e6);kseT=0;const f=()=>{spawnGold();const g=[...document.querySelectorAll('.gstar')].pop();g.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:150,clientY:200}));return S.cd.filter(x=>x<=Date.now()).length};const a=f(),c=f();return a+' puis '+c+' (1 et 1 attendu), Pluie jamais '+(S.cd[3]>Date.now())})()"));
await E("S.ci=[21,10,3];S.essA=1e30;S.uaK='';S.uaN=0;0");await E("asb.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));asb.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));0");
console.log('étoiles sans fin après UA',await E("S.ci.join()+' | pouvoirs gardés '+['mv1','mv2','mv3','mv4','mv5'].every(k=>S.cn[k])"));
await E(cl+"goTo('renais',0);render()");await p.waitForTimeout(400);await E(cl+"0");await p.screenshot({path:'/tmp/m4_'+w+'.png'});
await E("cvw.s=.55;cvw.x=cmap.clientWidth/2+300*.55;cvw.y=cmap.clientHeight/2-480*.55;cvApply()");await p.waitForTimeout(300);await p.screenshot({path:'/tmp/n4_'+w+'.png'});
await E("cnPop(CNI.mv3)");await p.waitForTimeout(400);await p.screenshot({path:'/tmp/o4_'+w+'.png'});
console.log(errs);}
await b.close();})();
