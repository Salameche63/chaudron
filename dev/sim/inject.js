/* ===== SIMULATEUR (test uniquement) ===== */
function gmParts(){return {tier:(1+(.05+.01*up('cha'))*Math.min(tier,8)+.02*Math.max(0,tier-8)).toFixed(2),ess:'x',q:(1+.004*S.q*(1+.125*up('etu'))).toFixed(2),stars:starsM().toFixed(1),ult:((1+.06*up('ult'))*(1+.15*up('ul2'))*(1+.02*(up('al1')+up('al2')+up('al3')+up('se1')+up('se2')))).toFixed(2),ach:(1+ACN*.003).toFixed(2),pet:(1+petB('g')).toFixed(2),en:(1+.05*en(12)).toFixed(2),pow:(1+.25*ash('pow')).toFixed(2),w:worldM().toFixed(1),gr:grBon().toFixed(2),tap:fmt(perTap()),gens:fmt(gens()),ms0:ms(0),gpm:gpm().toFixed(1)};}
window.__simRun=function(cfg){
  const L=[],log=(t)=>L.push([+(simT/3600).toFixed(2),t]);
  let simT=cfg.t0||0;
  render=function(){};renderPets=function(){};evolveFx=function(){};duoTick=function(){};save=function(){};say=function(){};blip=function(){};jingle=function(){};flash=function(){};spawn=function(){};drops=function(){};pulse=function(){};centerBurst=function(){};splash=function(){};speak=function(){};showStory=function(){};
  const adv=dt=>{window.__off+=dt*1000;simT+=dt;};
  const tps=cfg.tps||6;
  let lastTow=-1e9,pk=0,bestRate=0,sessEnd=0,peakRun=0,chT=0,dfiS=0;
  let lastReb=simT,lastAsc=simT,lastGold=simT,lastFight=simT,lastSample=-1e9,nReb=S.st.reb,nAsc=S.st.asc,gr0=S.gr,w0=S.wo.w,g0=S.wo.g,beat0=S.wo.beat;
  function buyAll(){S.mode=3;for(let pass=0;pass<2;pass++)for(let i=G.length-1;i>=0;i--){const g=G[i];if(g.dead)continue;if(!(S.lv[i]>0||i<2||S.total>=g.base*.5))continue;if(S.lv[i]>=lvMax(i))continue;const r=bulk(i,3);if(r[0]>0&&S.n>=r[1]){buy(i);}}}
  function step(dt,active){
    // production
    addN(auto()*dt*mult()*warpM());
    if(active){
      combo=200;lastTap=performance.now();if(S.st.combo<200)S.st.combo=200;
      const c=chance(),E=(1-c)+c*critM(),n=tps*dt;
      addN(perTap()*E*mult()*cmR()*n*(chX('t')?0:1));S.st.taps+=Math.round(n);S.st.crits+=Math.round(n*c);
      if(act[0]>0)addN((typeof torS==='function'?torS():6+spl(0)*2/3)*dt*perTap()*mult()*ragM());
    }
    for(let k=0;k<5;k++)if(act[k]>0)act[k]=Math.max(0,act[k]-dt);
    for(let k=0;k<5;k++)if(evs[k]>0)evs[k]=Math.max(0,evs[k]-dt);
    if(S.boost>0){S.boost=Math.max(0,S.boost-dt);if(S.boost===0)S.bcd=cd();}else if(S.bcd>0)S.bcd=Math.max(0,S.bcd-dt*(potA('trb')?2:1));
    {const pr=auto()*gm();if(pr>pk)pk=pr;if(window.__pkD){const b=dpsNow();if(b>(S.wo.pk||0))S.wo.pk=b;}}S.st.time+=dt;if(active)bTrack(dt);adv(dt);paGain('t',dt/3600*(active?2:1));S.sagT=Date.now();
  }
  function bot(active){
    const now=Date.now();try{mkCheck(wStage());}catch(e){}paPlace();
    if(active){
      if(S.boost<=0&&S.bcd<=0&&ulOn('fz'))ignite();
      SP.forEach((s,i)=>{if(typeof spSet==='function'&&spR(i)>=SPMAX&&!S.spv[i]&&cfg.spv!==0)spSet(i,cfg.spv||1+(i%2));if(spl(i)>0&&S.cd[i]<=now)cast(i);});
      if(simT-lastGold>(cfg.goldEvery||45)&&ulOn('fz')){lastGold=simT;spawnGold();const g=[...document.querySelectorAll('.gstar')].pop();if(g){g.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:150,clientY:200}));}document.querySelectorAll('.gstar').forEach(x=>x.remove());}
      SP.forEach((s,i)=>{if(spl(i)>0&&spl(i)<SPMAX&&(spEcl(i)?spCost(i)<S.sh*.3:spCost(i)<S.n*.25))buySp(i);});
    }
    buyAll();
    // expéditions
    if(ulOn('exp'))for(let sl=0;sl<exSlots();sl++){const x=S.ex[sl];
      if(x&&now>=x.e){const d=exD(x.d),r=exRew(d);addN(r.el);S.pl[d]+=r.pl;S.dia+=r.dia;S.st.exp=(S.st.exp||0)+1;paGain('ex',1);S.ex[sl]=null;if(S.eggs<5&&Math.random()<[.04,.07,.11,.16,.25,.3][d])S.eggs++;bagGive([[d,0]].concat(d>=2?[[d,1]]:[],d>=4?[[4,3]]:[]),null,true);}
      if(!S.ex[sl]){let d=0;for(let k=5;k>=0;k--)if(exOk(k)){d=k;break;}if(active&&cfg.shortEx)d=Math.min(d,1);if(typeof exLeft==='function'){if(exLeft()<1)continue;const k=todayK();if(!S.exd||S.exd.d!==k)S.exd={d:k,n:0};S.exd.n++;}S.ex[sl]={s:now,e:now+exDur(d),d};}}
    // familiers
    P.forEach((p,i)=>{let l=S.pt[i];while(l>0&&l<10&&S.pl[p.r]>=petCost(l,p.r)){S.pl[p.r]-=petCost(l,p.r);S.pt[i]=++l;}});
    if(S.eggs>0&&!S.inc){S.eggs--;S.inc={s:now,e:now+2*3600000};}
    if(S.inc&&now>=S.inc.e){S.inc=null;hatchEgg();}
    // artisanat (le joueur assidu fabrique tout ce qu’il peut)
    if(cfg.craft!==0&&ulOn('bgb'))RC.forEach((r,k)=>{if(r.id==='bou'||r.id==='oeu'&&S.eggs>=5||r.id==='tik'&&(S.mgx||0)>=20)return;if(!r.inst&&(S.pot[r.id]||0)>now+600000)return;if(rcOk(r))craft(k);});
    // enchantements
    if(ulOn('en'))G.forEach((g,i)=>{if(g.dead||ENO.indexOf(i)<0)return;const l=enL(i);if(l>=ENMAX||S.lv[i]<ENR[l]||(l>=3&&!enFlOpen()))return;const c=enCost(i);if(enEcl(i)){if(S.sh>=c*3){S.sh-=c;S.en[i]=l+1;}}else if(S.dia>=c*2){S.dia-=c;S.en[i]=l+1;}});
    // défis
    if(S.chl<0&&S.st.asc>=1&&active&&sessEnd-simT>(cfg.chlLead||600)){let best=-1;for(let c=0;c<CHL.length;c++)if(S.dfi[c]<3&&chOpen(c,S.dfi[c])&&chGoal(c)*(cfg.chlK||20)<=peakRun&&(best<0||chGoal(c)<chGoal(best)))best=c;if(best>=0){chStart(best);chT=simT;if(cfg.chlog)log('DÉFI lancé '+best+' niv '+S.dfi[best]+' but '+fmt(S.chG)+' pic '+fmt(peakRun));}}
    chCheck();
    if(S.chl>=0&&simT-chT>(cfg.chlMax||2400)){if(cfg.chlog)log('DÉFI abandonné '+S.chl+' run '+fmt(S.run)+' / '+fmt(S.chG));S.chl=-1;}
    // grades, objectifs, déblocages
    checkQuests();checkUnlocks();plusTick();{const b=Object.keys(S.ul).length;ulCheck(true);const k=Object.keys(S.ul);if(k.length!==b)log('DÉBLOQUÉ '+k.slice(b).join(','));}
    document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));
    if(grReady()){grUp();log('GRADE '+(S.gr+1)+' '+GR[S.gr].nm);}
    // renaissance
    if(S.chl<0&&S.run>peakRun)peakRun=S.run;if(sumA(S.dfi)!==dfiS){if(dfiS)log('DÉFI réussi ('+sumA(S.dfi)+')');dfiS=sumA(S.dfi);}
    const pgv=pg(),rt=Math.max(1,simT-lastReb),rate=pgv/rt;if(rate>bestRate)bestRate=rate;
    if(active&&pgv>=1&&!(S.gr===0&&S.lv[0]<100&&lvCap(0)>=100&&S.n<1e9)&&simT-lastReb>(cfg.rebMin||60)&&sessEnd-simT>600&&(rate<bestRate*(cfg.rebDrop||.8)||rt>(cfg.rebMax||5400))){doRebirth(false);lastReb=simT;bestRate=0;}
    if(S.st.reb!==nReb){nReb=S.st.reb;if(nReb<=5||nReb%10===0)log('reb '+nReb+' dia '+fmt(S.dia));cnBuyAll();}
    // étoiles dorées : la moins chère
    for(let g=0;g<20;g++){let b=null;for(const n of CN)if(n.cu==='s'&&cnCan(n)&&(!b||cnCost(n)<cnCost(b)))b=n;if(!b)break;cnBuy(b,true);}
    if(S.dia>0)cnBuyAll();
    // ascension
    const ag=ascGain();
    if(active&&sessEnd-simT>900&&ulOn('asc')&&ag>=Math.max(cfg.ascMinG||2,(cfg.ascK||.5)*S.stars)&&simT-lastAsc>(cfg.ascMin||900)){bestRate=0;asb.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));asb.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));lastAsc=simT;lastReb=simT;}
    if(S.st.asc!==nAsc){nAsc=S.st.asc;if(nAsc<=5||nAsc%5===0)log('ASC '+nAsc+' stars '+S.stars);}
    // rencontres d’expédition (7.0) : le compagnon s’en charge, sinon le choix prudent
    if(active&&typeof exAsk==='function')S.ex.forEach((x,k)=>{if(exAsk(x))exChoose(k,x.f>=0?2:0);});
    // maison (7.0) : le premier chantier possible, les trouvailles du jour
    if(typeof maGo==='function'&&ulOn('mai')&&!cfg.noMai){if(maRdy()){const i=maFin();if(S.mai.l.every(v=>v>=3))S.mai.z=1;log('MAISON '+S.mai.l.join('')+' ('+MA[i].n+')');}if(!S.mai.b)for(let i=0;i<8;i++){if(cfg.maiFree&&S.mai.l[i]<3&&maOpen(i))maNeed(i,S.mai.l[i]).forEach(([k,n])=>{S.bag[k]=Math.max(S.bag[k]|0,n);});if(maCan(i)){maGo(i);break;}}maTr().forEach(i=>{maDay().t[i]=1;MAT[i]();});}
    // herbier (8.0) : cfg.hbN découvertes par jour (3 par défaut), puis la meilleure infusion possible ; cfg.noHb pour s'en passer
    if(typeof hbMix==='function'&&ulOn('hb')&&!cfg.noHb&&active){const k=todayK();if(window.__hk!==k){window.__hk=k;window.__hn=cfg.hbN||3;}
      while(window.__hn>0){const i=HB.findIndex((h,j)=>!S.hb.d[j]&&h.m.every(q=>(S.bag[q]||0)>=3));if(i<0)break;const r=hbMix(HB[i].m);window.__hn--;if(!r)break;if(hbN()%6===0)log('HERBIER '+hbN()+'/24');}
      if(hbAct().length<hbCups()){const A=HB.map((h,i)=>i).filter(i=>S.hb.d[i]&&hbCan(i)&&!hbAct().some(x=>x.i===i)).sort((x,y)=>HB[y].v*({p:1,t:1,g:3,d:.8,f:.8,r:.5,s:.5,b:.6,o:.4}[HB[y].k])-HB[x].v*({p:1,t:1,g:3,d:.8,f:.8,r:.5,s:.5,b:.6,o:.4}[HB[x].k]));if(A.length)hbBrew(A[0]);}}
    // mondes
    if(ulOn('bsb')&&active&&simT-lastFight>30){const o=S.wo,st=wStage();lastFight=simT;
      if(st==='g'&&!BF&&(o.cd||0)<=now){const req=wReq(o.w,o.g),e=WORLDS[o.w].en[o.g];const c=chance(),E=(1-c)+c*critM();
        const dmg=dpsNow()*45+tps*45*(typeof PWR!=='undefined'&&S.pe.length?1.2:1)*(perTap()*mult()*cmR()*E*8+dpsNow()*.15);
        if(dmg>=req*45){fightStart(e,req,'g');BF.hp=0;fightEnd(true);BF=null;document.querySelectorAll('.ov.on').forEach(x=>x.classList.remove('on'));log('gardien '+(o.g)+' monde '+(o.w+1));}}
      else if(st==='boss'&&!o.bh){siegeStart();log('siège monde '+(o.w+1));}
      else if(st==='travel'&&!o.fy&&!(S.gr>=WGR[o.w+1])&&typeof fyStart==='function'){fyStart();log('furie niveau '+((o.fyN|0)+2)+' monde '+(o.w+1));}
      else if(st==='travel'&&S.gr>=WGR[o.w+1]){log('AVANT '+JSON.stringify(Object.assign(gmParts(),{prod:fmt(auto()*gm()),boost:fmt(boostM()),stars:S.stars,lv:Math.max(...S.lv)})));travel();log('VOYAGE monde '+(S.wo.w+1));document.querySelectorAll('.ov.on').forEach(x=>x.classList.remove('on'));}}
    if(ulOn('bsb')&&active&&wStage()==='tower'&&!BF&&simT-lastTow>60){lastTow=simT;const o=S.wo;for(let k=0;k<5;k++){if((o.tw.cd||0)>Date.now())break;const f=o.tw.f,req=towReq(f);const c=chance(),E=(1-c)+c*critM();const dmg=dpsNow()*45+tps*45*(typeof PWR!=='undefined'&&S.pe.length?1.2:1)*(perTap()*mult()*cmR()*E*8+dpsNow()*.15);if(dmg<req*45)break;fightStart(towEnemy(f),req,'t');BF.hp=0;fightEnd(true);BF=null;document.querySelectorAll('.ov.on').forEach(x=>x.classList.remove('on'));if(f%10===0)log('TOUR étage '+f);}}
    if(S.wo.beat&&!beat0){beat0=true;log('BOSS vaincu monde '+(S.wo.w+1));}if(!S.wo.beat)beat0=false;
    if(simT-lastSample>=(cfg.sample||3600)){lastSample=simT;if(cfg.diag)log('DIAG '+JSON.stringify(Object.assign(gmParts(),{prod:fmt(auto()*gm()),boost:fmt(boostM()),stars:S.stars,lv:Math.max(...S.lv)})));log('· prod '+fmt(auto()*gm())+'/s tap '+fmt(perTap()*gm())+' lv '+Math.max(...S.lv)+' dia '+fmt(S.dia)+' sh '+fmt(S.sh)+' stars '+S.stars+' gr '+S.gr+' w '+S.wo.w+' reb '+S.st.reb+' asc '+S.st.asc+' cn '+Object.keys(S.cn).length+' q '+S.q+' pets '+nPets()+' pa '+Math.round((S.sag||0)+(S.pa||0))+' | gm '+fmt(gm())+' boost '+fmt(boostM())+' pg '+fmt(pg())+' ag '+fmt(ascGain())+' pow '+ash('pow')+' ess '+gmParts().ess+' starsF '+gmParts().stars+' obj: '+(QUESTS[S.q]?QUESTS[S.q].d||QUESTS[S.q].t:''));}
  }
  if(cfg.measure){const res=[];for(const c of cfg.measure.cs){
      const keep=JSON.stringify(S);
      S.n=0;S.run=0;S.boost=0;evs.fill(0);S.lv=G.map(()=>0);startLv();S.chl=c;S.chG=1e300;peakRun=0;
      const dt=cfg.dt||2;let t=cfg.measure.secs,k=0;sessEnd=simT+t+1e9;
      while(t>0){step(dt,true);if(++k%(cfg.botEvery||5)===0)bot(true);t-=dt;}
      res.push([c,S.run]);S=JSON.parse(keep);S.chl=-1;}
    return res;}
  const days=cfg.days||1,sess=cfg.sessions||[[8,12],[18,22]];
  for(let d=0;d<days;d++){
    let h=0;
    for(const [a,b] of sess){
      if(a>h){S.t=Date.now();adv((a-h)*3600);S.sagT=Date.now()-(a-h)*3600000;sagTick(false);offline();offPay();document.querySelectorAll('.ov.on').forEach(x=>x.classList.remove('on'));h=a;bot(false);}
      const dt=cfg.dt||2;let t=(b-a)*3600,k=0;sessEnd=simT+t;
      while(t>0){step(dt,true);if(++k%(cfg.botEvery||5)===0)bot(true);t-=dt;}
      h=b;grDay();if(ulOn('mg')){S.st.mgp=(S.st.mgp|0)+1;paGain('jx',2);}
    }
    if(h<24){S.t=Date.now();adv((24-h)*3600);S.sagT=Date.now()-(24-h)*3600000;sagTick(false);offline();offPay();document.querySelectorAll('.ov.on').forEach(x=>x.classList.remove('on'));bot(false);}
    grDay();
    {const n=grNext();log('== fin jour : boost moyen '+bAvg().toFixed(0)+' gr '+(S.gr+1)+' '+GR[S.gr].nm+' monde '+(S.wo.w+1)+' jours '+S.days+' pic '+fmt(pk)+' TOT '+S.total.toExponential(2)+(S.wo.bh?' SIEGE '+Math.round((1-S.wo.bh.hp/S.wo.bh.max)*100)+'% hp '+fmt(S.wo.bh.max):'')+' exp '+(S.st.exp|0)+(n?' | '+n.T.map(t=>t.t.slice(0,18)+' '+fmt(Math.min(t.g,t.cur()))+'/'+fmt(t.g)).join(' ; '):''));}
  }
  return L;
};
