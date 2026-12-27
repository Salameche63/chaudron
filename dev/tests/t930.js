// 8.5 : l'objectif d'un défi suit la vraie perte du joueur sous la contrainte (« Exil » était hors d'atteinte au Palais et bloquait le voyage). node t930.js
const {chromium}=require('playwright');let ko=0;const ok=(n,c,d)=>{console.log(c?'ok ':'KO ',n,c?'':JSON.stringify(d));if(!c)ko++;};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:697}}),errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file:///tmp/test.html');await p.waitForTimeout(700);const E=x=>p.evaluate(c=>__E(c),x);
// joueur avancé au Palais : Constellation bien remplie, familiers de haut niveau
await E("document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));S.mute=true;S.st.asc=130;S.st.reb=600;S.gr=8;S.wo.w=5;S.wo.beat=true;S.dfi=CHL.map((c,i)=>i<10?3:0);for(const id in CNI)if(id!=='cor')S.cn[id]=CNI[id].cu==='s'?1:CNI[id].max||1;P.forEach((q,i)=>{if(i<19)S.pt[i]=18;});S.pe=[];S.lv=G.map(()=>900);S.bAt=0;cfRe();0");
await E("S.pe=[11,18,13,15];S.wo.pk=auto()*gm();S.pe=[6,14];0");/* pic fait avec une bonne équipe, puis équipe « boost » */
const g=async(c,l)=>E('chGoalAt('+c+','+l+')');
const avant=await E("JSON.stringify([S.pe,S.lv,S.chl])"),t=await E("CHL.map((c,i)=>[chLoss(i),Math.log10(chSev(i,5))])");
ok('la mesure ne change rien à la partie (équipe, niveaux, défi)',avant===await E("JSON.stringify([S.pe,S.lv,S.chl])"));
ok('les pertes sont des nombres négatifs ou nuls',t.every(x=>isFinite(x[0])&&x[0]<=0),t);
ok('l’objectif ne monte jamais au-dessus de la table',await E("CHL.every((c,i)=>{const pk=Math.max(S.wo.pk,auto()*gm());return i===1||chGoalAt(i,0)<=Math.max(1e8,pk*3600*20*.05*chSev(i,5)*(c.x.includes('b')?1:bF())*1.0001);})"));
ok('sans familiers utiles dans l’équipe, « Solitude » est mesuré avec la meilleure équipe',t[3][0]<-.3,t[3]);
// au Palais, l'objectif d'Exil doit rester à portée : au plus ~1 h 30 de production sous contrainte, avec un boost de 100
const r=await E("(()=>{const o=S.chl;const G0=[0,1,2].map(l=>chGoalAt(11,l));S.chl=11;const v=auto()*gm();S.chl=o;return G0.map(x=>x/v/100);})()");ok('« Exil » : quelques minutes à une heure de production sous contrainte',r[0]<900&&r[2]<9000&&r[0]>5,r);
ok('avant le Palais, rien ne change (table seule)',await E("(()=>{S.wo.w=4;const pk=Math.max(S.wo.pk,auto()*gm()),z=[3,5,8,9].every(i=>Math.abs(chGoalAt(i,1)/(pk*3600*20*.3*chSev(i,4)*(CHL[i].x.includes('b')?1:bF()))-1)<1e-6);S.wo.w=5;return z;})()"));
// défi déjà lancé avec l'ancien objectif : corrigé au chargement, et réussi si le compte y est
await E("S.chl=11;S.chG=1e300;S.run=1e8;save();0");await p.reload();await p.waitForTimeout(900);
ok('un défi en cours reprend avec l’objectif corrigé',await E("S.chl===11?S.chG<1e200:S.dfi[11]===1"),await E("[S.chl,S.chG,S.dfi[11]]"));
await E("S.chl=11;S.dfi[11]=0;S.chG=chGoalAt(11,0);S.run=S.chG*1.01;chCheck();0");ok('l’objectif atteint valide le défi',await E("S.dfi[11]===1&&S.chl===-1"));
console.log(JSON.stringify(errs));console.log('échecs',ko);await b.close();})();
