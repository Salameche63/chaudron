// 6.1 : étoiles du labo sans flou recalculé, attrapées au doigt, retirées à la fin de leur traversée. node t611.js [sauvegarde.json]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch();const raw=JSON.parse(fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../beta_seed.json'),'utf8')),sv=typeof raw.s==='string'?JSON.parse(raw.s):raw.s||raw;let ko=0;const ok=(n,v,d)=>{if(!v)ko++;console.log((v?'ok  ':'KO  ')+n+(d!==undefined?' : '+d:''));};
for(const [w,h,lite] of [[360,697,true],[440,894,false]]){const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,hasTouch:true,isMobile:true});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));console.log('=====',w,lite?'effets réduits':'effets complets');
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...sv,pnv:9999,v1:1,offP:0,hid:0,t:Date.now(),chl:-1,lite}));await p.reload();await p.waitForTimeout(1300);
const E=c=>p.evaluate(c=>window.__E(c),c),c=await ctx.newCDPSession(p);
await E("document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));UL.forEach(u=>S.ul[u.k]=1);S.uln=[];ulApply();dq.length=0;goTo('labo',0);0");await p.waitForTimeout(2200);/* le message d’accueil de la partie de démo s’ouvre ici */
/* une seule étoile à la fois, sans l’attrape automatique de la constellation */
const one=k=>E("(()=>{document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));dq.length=0;document.querySelectorAll('.gstar').forEach(x=>x.remove());spawnGold("+k+");const g=document.querySelector('.gstar.gs"+k+"');g.dispatchEvent=()=>true;return 0})()");
for(const k of [0,1,2,3,4]){await one(k);
 ok('étoile '+k+' : dessin présent, aucun filtre',await E("(()=>{const g=document.querySelector('.gstar.gs"+k+"');return [g,...g.querySelectorAll('*')].every(x=>getComputedStyle(x).filter==='none')&&[...g.querySelectorAll('use')].every(u=>document.getElementById(u.getAttribute('href').slice(1)))})()"));
 let got=false,n0=await E("S.st.gold");for(let t=0;t<20&&!got;t++){await p.waitForTimeout(250);const r=await E("(()=>{const g=document.querySelector('.gstar.gs"+k+"');if(!g)return null;const r=g.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,e=document.elementFromPoint(x,y);return[x,y,!!e&&g.contains(e)]})()");/* au bord, l’étoile passe derrière les boutons */if(!r||!r[2])continue;await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r[0],y:r[1]}]});await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});got=await E("!document.querySelector('.gstar.gs"+k+"')&&evs["+k+"]>0");}
 ok('étoile '+k+' : attrapée au doigt',got&&await E("S.st.gold")>n0);}
await one(4);await p.waitForTimeout(9400);ok('étoile non touchée : retirée après sa traversée',await E("!document.querySelector('.gstar.gs4')"));
console.log(errs);if(errs.length)ko++;await ctx.close();}
console.log('échecs',ko);await b.close();})();
