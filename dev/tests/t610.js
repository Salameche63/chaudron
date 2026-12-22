// 6.1 : familiers redessinés (22 dessins, 4 formes chacun), carte avec silhouettes, page d’évolution au doigt. node t610.js [sauvegarde.json]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch();const raw=JSON.parse(fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../beta_seed.json'),'utf8')),sv=typeof raw.s==='string'?JSON.parse(raw.s):raw.s||raw;let ko=0;const ok=(n,v,d)=>{if(!v)ko++;console.log((v?'ok  ':'KO  ')+n+(d!==undefined?' : '+d:''));};
for(const [w,h] of [[360,697],[440,894]]){const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,hasTouch:true,isMobile:true});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));console.log('=====',w);
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...sv,pnv:9999,v1:1,offP:0,hid:0,t:Date.now(),chl:-1}));await p.reload();await p.waitForTimeout(1300);
const E=c=>p.evaluate(c=>window.__E(c),c),cl="document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));UL.forEach(u=>S.ul[u.k]=1);S.uln=[];ulApply();dq.length=0;";
const c=await ctx.newCDPSession(p),tap=async s=>{const r=await p.evaluate(s=>{const e=document.querySelector(s);if(!e||!e.offsetParent)return null;e.scrollIntoView({block:'nearest'});const q=e.getBoundingClientRect();return[q.left+q.width/2,q.top+q.height/2];},s);if(!r)return false;await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r[0],y:r[1]}]});await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(120);return true;};
const out=s=>p.evaluate(s=>{const r=document.querySelector(s);if(!r)return'absent';const bad=[];r.querySelectorAll('button,b,small,span,em').forEach(x=>{if(!x.offsetParent||x.closest('svg'))return;const q=x.getBoundingClientRect();if(q.width&&(q.right>innerWidth+1||q.left<-1))bad.push(x.textContent.slice(0,20));});return bad.join('|');},s);
await E(cl+"S.lite=true;document.body.classList.add('lite');0");
/* dessins */
const n0=await E("document.querySelectorAll('#pvdefs symbol').length"),t=await E("(()=>{const t=performance.now();P.forEach((x,i)=>[0,1,2,3].forEach(k=>petSVG(i,k)));return performance.now()-t})()");
ok('au démarrage, on ne dessine que l’utile',n0>=22&&n0<88,n0);ok('toutes les formes se dessinent vite',t<400,Math.round(t)+' ms');
ok('une forme par stade',await E("P.every((x,i)=>x.ret?PFN[i].length===1:PFN[i].length===4&&new Set([0,1,2,3].map(k=>document.getElementById('i-'+x.ic+(k?'-'+k:'')).innerHTML)).size===4)"));
ok('aucun nom de forme en double',await E("(()=>{const a=PFN.flat();return new Set(a).size===a.length&&PFN.length===P.length&&PCH.length===P.length})()"));
ok('aucun nombre invalide',!(await E("/NaN|undefined|null|Infinity/.test(document.getElementById('pvdefs').innerHTML)")));
ok('aucun identifiant en double',await E("(()=>{const a=[...document.querySelectorAll('#pvdefs [id]')].map(x=>x.id);return new Set(a).size===a.length})()"));
ok('tous les liens existent',(await E("[...new Set([...document.querySelectorAll('use')].map(u=>u.getAttribute('href')).concat((document.getElementById('pvdefs').innerHTML.match(/url\\((?:&quot;)?#[\\w-]+/g)||[]).map(x=>'#'+x.split('#')[1])))].filter(h=>h&&!document.getElementById(h.slice(1))).join()"))==='');
/* labo : 4 familiers, dans l’écran */
await E("S.spc={on:[2],xp:[0,0,0,0],free:0,l:null};S.pt=S.pt.map((x,i)=>P[i].ret?0:Math.max(1,x));S.pe=[7,10,19,21];S.ps[7]=S.ps[10]=S.ps[19]=S.ps[21]=3;petKey='';goTo('labo',0);renderPets();0");await p.waitForTimeout(400);
ok('au labo, la forme évoluée est affichée',await E("[...document.querySelectorAll('#pets .pet use')].every(u=>/-3$/.test(u.getAttribute('href')))"),await E("document.querySelectorAll('#pets .pet').length"));
ok('au labo, personne ne sort de l’écran',await E("[...document.querySelectorAll('#pets .pet')].every(x=>{const r=x.getBoundingClientRect();return r.left>=-6&&r.right<=innerWidth+6})"),await E("[...document.querySelectorAll('#pets .pet')].map(x=>{const r=x.getBoundingClientRect();return Math.round(r.left)+'→'+Math.round(r.right)}).join(' ')"));
/* carte + éveil au doigt */
await E("S.pt[11]=10;S.ps[11]=1;S.pl=S.pl.map(()=>9e3);S.ch[11]=0;S.rb[11]=0;goTo('plus',0);render();petCard(11);0");await p.waitForTimeout(450);
ok('carte : formes futures cachées',await E("(()=>{const s=[...document.querySelectorAll('#pcmc .pvst small')].map(x=>x.textContent);return s[0]===PFN[11][0]&&s[1]===PFN[11][1]&&s[2]==='? ? ?'&&s[3]==='? ? ?'})()"));ok('carte ne déborde pas',(await out('#pcmc'))==='',await out('#pcmc'));
ok('bouton d’éveil touché',await tap('#pcmc [data-pa="up"]'));ok('éveil enregistré tout de suite',await E("S.ps[11]")===2);ok('page d’évolution ouverte',await E("$('#evm').classList.contains('on')&&!$('#evm').classList.contains('b')"));
await tap('#evm .evs');await tap('#evok');ok('rien ne se ferme avant la fin',await E("$('#evm').classList.contains('on')"));await p.waitForTimeout(1500);
ok('nouvelle forme et son nom',await E("$('#evm').classList.contains('b')&&$('#evm .evt b').textContent===PFN[11][2]&&getComputedStyle($('#evm .ev1')).opacity==='1'&&/-2$/.test($('#evm .ev1 use').getAttribute('href'))"));ok('page d’évolution ne déborde pas',(await out('#evm'))==='',await out('#evm'));
ok('bouton visible',await E("(()=>{const r=$('#evok').getBoundingClientRect();return r.bottom<=innerHeight&&r.top>0})()"));await tap('#evok');await p.waitForTimeout(350);ok('Continuer ferme la page',await E("!$('#evm').classList.contains('on')"));
ok('carte à jour derrière',await E("$('#pcmc .pfn').textContent===PFN[11][2]"));
await E("pcd2.classList.remove('on');0");ok('un familier non éveillable ne change pas',await E("(()=>{S.pt[1]=9;S.ps[1]=0;const a=S.ps[1];try{awaken(1)}catch(e){}const r=S.ps[1];$('#evm').classList.remove('on');return r===a||r===1})()"));
ok('durée d’expédition affichée sans dépasser le plafond',await E("(()=>{S.ps[19]=3;return / −60 % de durée \\(max\\)/.test(petTotI(19,16))&&!/max/.test(petTotI(19,1))})()"),await E("petTotI(19,16)"));
ok('familier retraité dessiné',await E("/#i-pcat\"/.test(petSVG(0,3))"));
console.log(errs);if(errs.length)ko++;await ctx.close();}
console.log('échecs',ko);await b.close();})();
