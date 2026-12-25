// 8.3 : début plus doux (une annonce à la fois, un seul signal, première ascension expliquée) et décalage des objectifs. node t920.js
const {chromium}=require('playwright');const fs=require('fs');let ko=0;const ok=(n,c,d)=>{console.log(c?'ok ':'KO ',n,c?'':JSON.stringify(d));if(!c)ko++;};
(async()=>{const b=await chromium.launch();
const ouvre=async(w,h,save)=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true,timezoneId:'Europe/Paris'}),p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));if(save)await p.addInitScript(x=>{if(!sessionStorage.pose){sessionStorage.pose=1;localStorage.setItem('chaudron-v2',x);}},JSON.stringify(save));
 await p.goto('file:///tmp/test.html');await p.waitForTimeout(500);await p.evaluate(()=>document.getElementById('splash')?.remove());const E=x=>p.evaluate(c=>__E(c),x);return{c,p,E,errs};};
const ferme="document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));";
const vus=E=>E("[...document.querySelectorAll('nav button,.scol>*,#bgb,#gear,#hb,#modes')].filter(e=>e.offsetParent).filter(e=>{const s=getComputedStyle(e,'::after');const q=e.querySelector(':scope>.qd');return (e.matches('.dot')&&s.display!=='none'&&s.content!=='none')||(q&&getComputedStyle(q).display!=='none');}).map(e=>e.id)");
for(const [w,h] of [[440,796],[360,697]]){console.log('===== '+w+'×'+h);
 const {c,p,E,errs}=await ouvre(w,h);await p.waitForTimeout(700);
 ok('nouveau joueur reconnu',await E("deb()&&nouv()&&S.pnv===VER&&document.body.classList.contains('deb')"));
 ok('pas de pastille sur les réglages, pas de bouton Noël',(await vus(E)).length===0&&await E("getComputedStyle($('#nxb')).display")==='none',await vus(E));
 ok('prologue affiché',await E("$('#qmodal').classList.contains('on')"));await E(ferme+"S.mute=true;0");
 // premier objectif : le grimoire s’ouvre avec l’histoire, sans carte en plus
 await E("S.st.time=30;S.st.taps=120;lastTap=-9999;render();0");await p.waitForTimeout(900);
 ok('100 taps : l’histoire et le grimoire ensemble',await E("$('#qmodal').classList.contains('on')&&!!S.ul.gri&&/grimoire/.test($('#qr').textContent)&&!dShow&&!dq.length"));
 ok('pas de points d’alchimie avant les grades',!(await E("$('#qr').textContent")).includes('alchimie'));await E(ferme+"0");
 // tout devient possible d’un coup : une seule nouveauté à la fois, espacée d’une minute de jeu
 await E("S.sp[0]=1;S.lv[0]=40;S.lv[1]=30;S.pt[0]=1;S.bag[0]=3;S.eggs=1;S.run=2e7;S.total=3e7;S.st.buys=300;S.q=12;S.nb.p['0-0']=1;S.st.casts=1;S.st.fl=0;0");
 const ordre=[],quand=[await E("S.ann")];for(let k=0;k<46;k++){await E("S.st.time+=14;render();0");const z=await E("Object.keys(S.ul)"),neuf=z.filter(x=>!ordre.includes(x)&&x!=='suc'&&x!=='gri');if(neuf.length){ordre.push(...neuf);quand.push(await E("S.st.time"));}await p.waitForTimeout(40);await E(ferme+"if(dShow)discHide();0");await p.waitForTimeout(neuf.length?560:20);}
 const ec=quand.slice(1).map((x,i)=>Math.round(x-quand[i]));ok('jamais deux nouveautés dans la même minute (35 s pour la magie)',ec.length===ordre.length&&ec[0]>=34&&ec.slice(1).every(x=>x>=59),[ordre,ec]);
 ok('la magie d’abord, le sac et les achats groupés après',ordre[0]==='spells'&&ordre.indexOf('renais')===1&&ordre.indexOf('bgb')>ordre.indexOf('plus')&&ordre.indexOf('modes')>ordre.indexOf('fz'),ordre);
 ok('le carnet attend la première ascension',!ordre.includes('nb')&&!await E("!!S.ul.nb"));
 // un seul signal, même quand tout réclame
 await E("spNew=plNew=skNew=qnew=true;S.boost=0;S.bcd=0;S.uln=['plus','bgb'];ulApply();render();0");ok('un seul signal à la fois',(await vus(E)).length<=1&&await E("document.querySelectorAll('.sg').length===1"),await vus(E));
 ok('l’objectif « turbo » éclaire le piment',await E("(S.q=QUESTS.findIndex(q=>q.t==='Plein gaz'),render(),$('.sg').id)")==='fz');
 // rechargement : rien ne s’ouvre en cachette
 await E("delete S.ul.my;S.ann=S.st.time;save();0");const n0=await E("Object.keys(S.ul).length");await p.reload();await p.waitForTimeout(900);ok('rechargement : les nouveautés en attente le restent',await E("Object.keys(S.ul).length")===n0,[n0,await E("Object.keys(S.ul).length")]);
 await p.evaluate(()=>document.getElementById('splash')?.remove());await E(ferme+"dq.length=0;discHide();S.q=QUESTS.length;S.mute=true;0");await p.waitForTimeout(500);
 // première ascension : fenêtre, cadeau, puis plus jamais
 await E("S.run=1e7;S.dia=5;S.ul.renais=1;ulApply();goTo('renais',0);render();0");await p.waitForTimeout(500);await E("$('#reborn').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));0");await p.waitForTimeout(500);
 const r=await E("(()=>{const m=$('#rb1 .card'),q=m.getBoundingClientRect(),g=m.querySelector('.gold').getBoundingClientRect();return [$('#rb1').classList.contains('on'),q.top>=0,q.bottom<=innerHeight,g.bottom<=innerHeight,m.scrollHeight-m.clientHeight,S.st.reb];})()");ok('première ascension : expliquée avant d’agir',r[0]&&r[1]&&r[2]&&r[3]&&r[4]<=1&&r[5]===0,r);
 if(process.env.CAP)await p.screenshot({path:process.env.CAP+'/rb1_'+w+'.png'});
 const bt=await p.locator('#rb1 .gold').boundingBox();await p.touchscreen.tap(bt.x+bt.width/2,bt.y+bt.height/2);await p.waitForTimeout(500);ok('11 diamants (1 + 10 offerts), une ascension, fenêtre fermée',await E("S.dia===16&&S.st.reb===1&&S.lv[2]===0&&!$('#rb1').classList.contains('on')&&view==='renais'"),await E("[S.dia,S.st.reb]"));
 await E("S.run=1e7;render();const x=()=>$('#reborn').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));x();x();0");await p.waitForTimeout(200);ok('la suivante : comme avant, sans cadeau',await E("S.st.reb===2&&S.dia===17&&!$('#rb1').classList.contains('on')"),await E("[S.dia,S.st.reb]"));
 // Noël arrive après
 await E("S.nx&&(S.nx.v=0);nxDot();0");ok('après la première ascension : Noël n’est plus en attente',await E("!document.body.classList.contains('nxat')"));
 console.log(JSON.stringify(errs));await c.close();}
/* un joueur avancé : rien ne change pour lui, et ses objectifs se décalent sans rien refaire */
{console.log('===== joueur avancé et décalage');const {c,p,E,errs}=await ouvre(360,697);await p.waitForTimeout(500);
 const base=await E("JSON.stringify(S)");const T=await E("QUESTS.map(q=>q.t)"),anc=T.filter((_,i)=>i!==4&&i!==8);ok('deux objectifs ajoutés, à leur place',T[4]==='Premier sortilège'&&T[8]==='Un premier compagnon'&&T.length===anc.length+2);
 const faux=[];for(const v of [0,1,3,4,5,6,7,8,9,20,27,40,anc.length]){const s=JSON.parse(base);s.q=v;s.qv=2;s.intro=1;s.v1=1;s.st.asc=v>=9?3:0;s.st.reb=v>=9?3:0;s.t=Date.now();const o=await ouvre(360,697,s);const q=await o.E("S.q");/* rien ne doit être refait : tout ce qui était réussi le reste */const e=v+(v>=8?2:v>=5?1:0),fait=T.slice(0,q),av=anc.slice(0,v);if(q<e||!av.every(x=>fait.includes(x))||!await o.E('QUESTS.slice('+e+',S.q).every(q=>q.cur()>=q.g)'))faux.push([v,q]);
  if(v>=9&&await o.E("deb()||document.body.classList.contains('deb')"))faux.push([v,'deb']);if(v===20){await p.waitForTimeout(100);await o.E(ferme+"S.ul={};S.uln=[];dq.length=0;S.gr=0;S.nx&&(S.nx.v=1);render();0");const k=await o.E("Object.keys(S.ul).length");ok('joueur avancé : les nouveautés s’ouvrent toutes, comme avant',k>=6,k);}
  if(o.errs.length)faux.push([v,o.errs]);await o.c.close();}
 ok('objectifs décalés sans perte',faux.length===0,faux);console.log(JSON.stringify(errs));await c.close();}
console.log('échecs',ko);await b.close();})();
