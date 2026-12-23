// 8.2 : musique de l’écran titre (boîte à musique). Démarre au toucher, s’arrête avec « Entrer », muette si le son est coupé, pas de rafale au retour dans le jeu, morceau entier sans trou ni saturation. node t900.js
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch();const s0=JSON.parse(fs.readFileSync(path.resolve(__dirname,'../beta_seed.json'),'utf8'));let ko=0;const ok=(n,v,d)=>{if(!v)ko++;console.log((v?'ok  ':'KO  ')+n+(d!==undefined?' : '+d:''));};
const compte=()=>{window.__n=0;window.__o=[];const S=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(...a){window.__n++;return S.apply(this,a);};const O=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(...a){window.__o.push(this.type);return O.apply(this,a);};};
const E=(p,c)=>p.evaluate(c=>window.__E(c),c);
for(const [w,h,mute] of [[440,796,false],[360,697,false],[440,796,true]]){
 const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,hasTouch:true,isMobile:true}),p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(compte);
 console.log('=====',w,h,mute?'son coupé':'son actif');
 await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage.clear();localStorage['chaudron-v2']=s;},JSON.stringify({...s0,pnv:9999,v1:1,offP:0,hid:0,t:Date.now(),chl:-1,mute}));await p.reload();await p.waitForSelector('#splash.rdy');await p.waitForTimeout(400);
 ok('silence avant le premier toucher',await p.evaluate(()=>window.__n===0)&&!(await E(p,'MUS.on()')));
 await p.touchscreen.tap(w/2,60);await p.waitForTimeout(900);
 const on=await E(p,'MUS.on()'),n=await p.evaluate(()=>window.__n);
 if(mute){ok('son coupé : rien ne joue',!on&&n===0,n);}
 else{ok('un toucher lance la musique',on&&n>=8,n+' notes');ok('l’invitation à toucher disparaît',await p.evaluate(()=>document.querySelector('.sskip').classList.contains('hid')));
  await p.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});});await p.waitForTimeout(700);const a=await p.evaluate(()=>window.__n);await p.waitForTimeout(3500);const c=await p.evaluate(()=>window.__n);ok('appli en arrière-plan : la musique se tait',c===a,c-a);
  await p.evaluate(()=>{delete document.hidden;});await p.waitForTimeout(700);const d=await p.evaluate(()=>window.__n);ok('retour : elle reprend, sans rafale de notes',d>c&&d-c<=30,d-c);
  ok('plus aucun son de vieille console',await p.evaluate(()=>!window.__o.some(t=>t==='square'||t==='sawtooth')));}
 const g=await p.evaluate(()=>{const r=document.querySelector('.sgo').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2];});const n0=await p.evaluate(()=>window.__n);await p.touchscreen.tap(...g);await p.waitForTimeout(2300);
 const n1=await p.evaluate(()=>window.__n);ok(mute?'« Entrer » : silencieux aussi':'« Entrer » : petite gamme et accord',mute?n1===n0:n1-n0>=19,n1-n0);
 await p.waitForTimeout(2500);ok('jeu ouvert, plus de musique ensuite',await p.evaluate(()=>!document.getElementById('splash'))&&!(await E(p,'MUS.on()'))&&(await p.evaluate(()=>window.__n))===n1);
 console.log(JSON.stringify(errs));await ctx.close();}
/* le morceau entier (54 s) puis le début du second tour, calculés hors temps réel avec le code du jeu */
{const D=64,p=await (await b.newContext({viewport:{width:440,height:796}})).newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));console.log('===== morceau entier');
 await p.addInitScript(D=>{window.__ns=1;window.__t=0;const si=window.setInterval;window.setInterval=(f,d,...a)=>{if(d===100&&!window.__sch)window.__sch=f;return si(f,d,...a);};window.AudioContext=function(){const c=new OfflineAudioContext(1,44100*D,44100);Object.defineProperty(c,'state',{get:()=>'running'});Object.defineProperty(c,'currentTime',{get:()=>window.__t});window.__c=c;return c;};},D);
 await p.goto('file:///tmp/test.html');await p.waitForTimeout(1500);
 const r=await p.evaluate(async D=>{const t0=performance.now();while(window.__t<D-4){window.__t+=.4;window.__sch();}const ms=performance.now()-t0,B=await window.__c.startRendering(),a=B.getChannelData(0),S=44100;let mx=0,nan=0,trou=0;for(let i=0;i<S*(D-4);i++){const v=Math.abs(a[i]);if(!(v<9))nan++;if(v>mx)mx=v;}for(let i=0;i<(D-5)*2;i++){let e=0;for(let j=0;j<S/2;j++)e=Math.max(e,Math.abs(a[i*S/2+j]));if(e<.01)trou++;}return{ms:Math.round(ms),mx:+mx.toFixed(2),nan,trou};},D);
 ok('niveau doux, jamais saturé',!r.nan&&r.mx>.08&&r.mx<.35,r.mx);ok('aucun trou, le second tour s’enchaîne',r.trou===0,r.trou);ok('préparation légère (60 s de musique)',r.ms<1500,r.ms+' ms');console.log(JSON.stringify(errs));}
console.log('échecs',ko);await b.close();})();
