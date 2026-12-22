// page développeur : geste, dons, temps, actions, visite, retour à la vraie partie. node t410.js [sauvegarde.json]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch();const raw=JSON.parse(fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../beta_seed.json'),'utf8')),sv={...(raw.s||raw)};delete sv.did;
for(const [w,h] of [[360,697],[440,956]]){
const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,hasTouch:true,isMobile:true});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage.clear();localStorage['chaudron-v2']=s;},JSON.stringify({...sv,pnv:999,v1:1,w1:1,offP:0,t:Date.now(),chl:-1}));
const E=c=>p.evaluate(c=>window.__E(c),c),ready=async()=>{await p.waitForLoadState();await p.waitForTimeout(1300);await E("document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));UL.forEach(u=>S.ul[u.k]=1);S.uln=[];ulApply();0");};
const tap=async(id,n)=>{for(let i=0;i<n;i++)await p.evaluate(id=>document.getElementById(id).dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})),id);},shown=()=>p.evaluate(()=>!!document.querySelector('#dvp.on'));
const open=async()=>{await tap('t-gri',10);await tap('t-labo',2);await p.waitForTimeout(150);},cl=v=>p.evaluate(v=>document.querySelector('#dvp button[data-v="'+v+'"]').click(),v);
const re=async v=>{await Promise.all([p.waitForNavigation(),cl(v)]);await p.waitForTimeout(900);};
await p.reload();await ready();
await tap('t-gri',9);await tap('t-labo',2);await p.waitForTimeout(120);const a=await shown();await tap('t-gri',10);await tap('t-labo',1);await tap('t-spells',1);await p.waitForTimeout(120);const c=await shown();
await E("S.did='scx8xito';0");await open();const f=await shown();await E("S.did='zzz';0");await open();
console.log(w,'9+2 :',a,'| 10+1 :',c,'| ami :',f,'| 10+2 :',await shown());await p.screenshot({path:'/tmp/d1_'+w+'.png'});
const st="[S.pa|0,S.dia,S.sh,S.pl[0],S.dev?S.dev.n:0].join()";const s0=await E(st);await cl('m10');for(const k of ['pa','dia','sh','pl','n','bag','tk'])await cl('d-'+k);console.log('dons ×10',s0,'->',await E(st));
await re('undo');console.log('annuler : triches',await E("S.dev&&S.dev.n"));await ready();await open();
await E("S.ex[0]={s:Date.now(),e:Date.now()+3*36e5,d:0};S.n=1;save();0");const pa0=await E('S.pa');await re('f4');console.log('+4 h : expédition finie',await E("!S.ex[0]||Date.now()>=S.ex[0].e"),'| gains hors ligne',await E("S.offP>0||S.n>1e3"),'| points +',(await E('S.pa')-pa0).toFixed(1));await ready();await open();
await E("S.uaK=todayK();S.uaN=5;save();0");await re('day');console.log('jour suivant : Ultra restantes',await E('uaLeft()'),'expéditions',await E('exLeft()'));await ready();await open();
await p.evaluate(()=>{const k='chaudron-dev-h:chaudron-v2',a=JSON.parse(localStorage[k]),o=JSON.parse(a[0][1]);o.dia=4242;const t=Date.now()-11*60000;o.t=t;o.inc={s:t,e:t+36e5};localStorage[k]=JSON.stringify([[t,JSON.stringify(o)]]);});
await re('b10');console.log('−10 min : diamants',await E('S.dia'),'| œuf dans',await E('Math.round((S.inc.e-Date.now())/6e4)'),'min (60 attendu) | hors ligne',await E('S.offP|0'));await ready();await open();
await cl('s0');await cl('d-dia');await re('l0');console.log('emplacement 1 : diamants',await E('S.dia'));await ready();
for(const k of ['cd','fin','ev','gs','bl','qd','egg','pet','cn','gr','win','win','win','wo']){await open();await cl('a-'+k);const m=await p.evaluate(()=>document.querySelector('.dvm')?.textContent||'');if(/Erreur/.test(m))console.log(k,m);await E("BF=null;document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));0");}
console.log('actions : monde',await E('S.wo.w+1'),'grade',await E('S.gr+1'),'œufs',await E('S.eggs'));
await open();await cl('tour');await p.waitForFunction(()=>document.querySelector('#dvp.on pre'),null,{timeout:30000});console.log(await p.evaluate(()=>document.querySelector('#dvp pre').textContent));
await p.evaluate(()=>{const x=document.querySelector('.dvb');x.scrollTop=520});await p.screenshot({path:'/tmp/d2_'+w+'.png'});await p.evaluate(()=>{const x=document.querySelector('.dvb');x.scrollTop=9999});await p.screenshot({path:'/tmp/d3_'+w+'.png'});
await cl('real');await re('real');console.log('vraie partie : triches',await E("S.dev||'aucune'"),'| départ',s0,'| retrouvé',await E(st));
console.log(errs);await ctx.close();}
await b.close();})();
