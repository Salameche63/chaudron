// Écran titre : fabrique la scène (décor, logo, créatures) et la remplace dans dev/master.txt entre <!--TITRE--> et <!--/TITRE-->.
// node dev/titre.js            → écrit /tmp/titre.html pour regarder
// node dev/titre.js --ecrire   → remplace la scène dans le master
// Lettres du logo : contours de la police Galindo (Astigmatic, licence OFL 1.1), rangés dans titre-lettres.json. Rien n’est chargé par le jeu.
// Repère : cadre 440×956 (iPhone de l’utilisateur), calé en bas ; le décor déborde de chaque côté pour les autres écrans.
const fs=require('fs');
const K='#160a30';let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;},R=(a,b)=>a+rnd()*(b-a),r1=v=>Math.round(v*10)/10;
const n=t=>t.replace(/-?\d+\.\d+/g,m=>String(r1(+m)));
const lg=(id,s,o='x1="0" y1="0" x2="0" y2="1"')=>'<linearGradient id="'+id+'" '+o+'>'+s.map(([p,c,a])=>'<stop offset="'+p+'" '+(c.startsWith('var')?'style="stop-color:'+c+'"':'stop-color="'+c+'"')+(a!=null?' stop-opacity="'+a+'"':'')+'/>').join('')+'</linearGradient>';
const rg=(id,s,o='')=>lg(id,s,o).replace(/linearGradient/g,'radialGradient');
const P=(d,f,o='')=>'<path d="'+d+'" fill="'+f+'" '+o+'/>',S=(d,c,w,o='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+o+'/>';
const E=(x,y,a,b,f,o='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" '+o+'/>',C=(x,y,r,f,o='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+o+'/>';
const G=(t,c,o='')=>'<g transform="'+t+'" '+o+'>'+c+'</g>',mir=(x,c)=>c+G('translate('+2*x+' 0) scale(-1 1)',c);
const O=(w=2.4)=>'stroke="'+K+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"';
const dots=(a,c,w,o=1)=>S(a.map(p=>'M'+r1(p[0])+' '+r1(p[1])+'h.01').join(''),c,w,'opacity="'+o+'"');
const star4=(x,y,r,c='#fff',o=1)=>P('M'+x+' '+(y-r)+'Q'+x+' '+y+' '+(x+r)+' '+y+'Q'+x+' '+y+' '+x+' '+(y+r)+'Q'+x+' '+y+' '+(x-r)+' '+y+'Q'+x+' '+y+' '+x+' '+(y-r)+'Z',c,o<1?'opacity="'+o+'"':'');
/* couche fixe : occupe exactement l’écran (ce qui dépasse n’est pas gardé en mémoire), même échelle que le cadre */
const layer=(cls,defs,body)=>'<svg class="sl '+cls+'" viewBox="0 0 440 956" preserveAspectRatio="xMidYMax meet">'+(defs?'<defs>'+defs+'</defs>':'')+body+'</svg>';
/* petit élément animé : placé en % du cadre, dessiné dans ses propres unités */
const bit=(cls,x,y,w,h,body,st='',defs='',vb)=>'<svg class="'+cls+'" viewBox="'+(vb||'0 0 '+w+' '+h)+'" style="left:'+r1(x/4.4)+'%;top:'+r1(y/9.56)+'%;width:'+r1(w/4.4)+'%;'+st+'">'+(defs?'<defs>'+defs+'</defs>':'')+body+'</svg>';
const ridge=(x0,x1,step,lo,hi,base)=>{let d='M'+x0+' '+base,up=1;for(let x=x0;x<=x1;x+=step*R(.6,1.3)){d+='L'+r1(x)+' '+r1(up?R(lo,(lo+hi)/2):R((lo+hi)/2,hi));up^=1;}return d+'L'+x1+' '+base+'Z';};
const pine=(x,y,h)=>{const w=h*.3;return 'M'+r1(x)+' '+r1(y-h)+'L'+r1(x+w*.45)+' '+r1(y-h*.62)+'L'+r1(x+w*.25)+' '+r1(y-h*.64)+'L'+r1(x+w*.75)+' '+r1(y-h*.3)+'L'+r1(x+w*.4)+' '+r1(y-h*.33)+'L'+r1(x+w)+' '+r1(y)+'H'+r1(x-w)+'L'+r1(x-w*.4)+' '+r1(y-h*.33)+'L'+r1(x-w*.75)+' '+r1(y-h*.3)+'L'+r1(x-w*.25)+' '+r1(y-h*.64)+'L'+r1(x-w*.45)+' '+r1(y-h*.62)+'Z';};

/* ---------- 1. ciel, lune, lointain ---------- */
const sky=()=>{
  const d=lg('tkA',[[0,'#070316'],[.42,'#1b0f4d'],[.68,'#47237f'],[.86,'#97409c'],[.95,'#ee7f72'],[1,'#ffc887']],'gradientUnits="userSpaceOnUse" x1="0" y1="-60" x2="0" y2="585"')
   +rg('tkN',[[0,'#8a4cff',.55],[1,'#8a4cff',0]])+rg('tkP',[[0,'#ff6ab8',.4],[1,'#ff6ab8',0]])+rg('tkC',[[0,'#3fb8ff',.38],[1,'#3fb8ff',0]])
   +rg('tkH',[[0,'#fff1c4',.85],[.42,'#ffd59a',.38],[1,'#ff9ad0',0]])+rg('tkM',[[0,'#fffef4'],[.6,'#ffefc4'],[1,'#f3cf97']],'cx=".42" cy=".36" r=".72"')
   +lg('tkR',[[0,'var(--sb)',0],[.45,'var(--sb)',.5],[1,'var(--sb)',0]])+lg('tkF',[[0,'#6a3590'],[1,'#c25a96']])+lg('tkL',[[0,'#8f4aa6'],[1,'#d8709a']])
   +'<radialGradient id="tkY" gradientUnits="userSpaceOnUse" cx="220" cy="398" r="400"><stop offset=".2" stop-color="#ffe6b0" stop-opacity=".5"/><stop offset="1" stop-color="#ffb0e0" stop-opacity="0"/></radialGradient>'+rg('tkV',[[0,'#ffb04a',.95],[.4,'#ff5a2a',.5],[1,'#ff3a1a',0]])+lg('tkS',[[0,'#3a1d6a'],[1,'#6a2f7c']])+lg('tkI',[[0,'#4c2a86'],[1,'#2a1458']]);
  let h=P('M-900-400H1340V640H-900Z','url(#tkA)')+E(90,210,210,150,'url(#tkN)')+E(380,130,200,150,'url(#tkP)')+E(330,330,190,120,'url(#tkC)')+E(-250,200,260,200,'url(#tkP)')+E(720,240,300,220,'url(#tkN)');
  /* aurore */
  h+=P('M-1500 330C-1100 180-800 340-420 260C-260 170-120 330 40 235C160 165 250 260 360 190C500 105 640 230 860 150C1100 90 1400 240 1800 160V350C1400 400 1100 280 860 330C640 380 520 270 380 345C260 405 170 320 50 385C-110 470-260 330-420 400C-800 480-1100 330-1500 450Z','url(#tkR)','opacity=".5"')
    +P('M-1500 220C-1100 100-800 270-420 180C-220 90-90 230 70 150C210 85 300 175 430 100C560 40 700 120 860 60C1100 10 1400 160 1800 70V230C1400 300 1100 150 860 190C690 250 560 160 440 230C310 300 210 210 80 275C-80 350-220 220-420 300C-800 380-1100 220-1500 330Z','url(#tkR)','opacity=".35"');
  const st=[[],[],[]];for(let i=0;i<130;i++){const x=R(-20,460),y=R(-60,430);st[i%3].push([x,y]);}
  h+='<g id="tkE">'+dots(st[0],'#fff',1.1,.75)+dots(st[1],'#d8ccff',1.7,.8)+dots(st[2].filter((_,i)=>i%2),'#fff',2.4,.85)+'</g><use href="#tkE" x="-470"/><use href="#tkE" x="470"/>'+[[34,300,7],[408,262,8],[24,96,6],[420,60,6],[-60,150,8],[520,180,8]].map(p=>star4(p[0],p[1],p[2],'#fff',.9)).join('');
  /* lune et rayons */
  h+='<g opacity=".55">'+Array.from({length:18},(_,i)=>G('rotate('+(i*20+7)+' 220 398)',P('M220 398L'+(i%2?192:204)+' '+(i%3?20:-60)+'H'+(i%2?248:236)+'Z','url(#tkY)'))).join('')+'</g>';
  h+=C(220,398,250,'url(#tkH)')+C(220,398,116,'url(#tkM)')+[[172,352,17],[262,330,10],[286,404,22],[196,446,13],[236,476,8],[142,410,9],[230,372,7],[262,452,10]].map(p=>C(p[0],p[1],p[2],'#e2bd86','opacity=".42"')+C(p[0]+p[2]*.14,p[1]+p[2]*.16,p[2]*.8,'#fff3d2','opacity=".35"')).join('');
  /* montagnes, volcan */
  h+=P(ridge(-900,60,46,470,560,640),'url(#tkF)')+P(ridge(400,1340,46,470,560,640),'url(#tkF)');
  h+=P('M-20 640V545L18 508L40 530L78 482L104 520L128 500L168 548L206 528L240 556L278 534L320 560L460 548V640Z','url(#tkF)')+P('M78 482L104 520L92 526L84 512L70 530L62 500ZM18 508L40 530L28 536L20 524L8 536ZM128 500L168 548L146 540L134 524L124 536L116 512Z','#f3c3d6','opacity=".6"');
  h+=C(372,466,92,'url(#tkV)')+P('M276 640C304 590 326 524 346 478Q356 468 366 474Q374 466 384 473Q394 468 402 480C420 524 446 588 478 640Z','url(#tkS)')+P('M346 478Q356 468 366 474Q374 466 384 473Q394 468 402 480L396 487L386 481L376 489L364 481L354 488Z','#ff8a3a')+S('M372 484C366 506 382 520 374 544C368 560 380 574 376 592M388 482C396 502 390 514 402 534M360 484C354 500 358 512 348 530','#ff7a2e',3)+S('M372 484C366 506 382 520 374 544','#ffe07a',1.4);
  h+=P('M374 470C352 452 362 430 346 414C336 402 346 384 362 388C362 370 388 366 394 382C412 380 418 398 408 410C420 424 402 436 400 448C398 458 388 462 374 470Z','#3a1d5c','opacity=".72"')+P('M374 470C360 456 368 440 360 428C372 432 384 428 392 436C396 450 386 462 374 470Z','#ff7a4a','opacity=".45"');
  /* îles volantes */
  const isle=(x,y,k,b)=>G('translate('+x+' '+y+') scale('+k+')',b+P('M-46 0C-30-8 30-8 46 0C40 12 30 14 24 28C18 34 14 30 8 48C4 56-4 54-8 40C-14 30-20 34-26 20C-34 16-42 10-46 0Z','url(#tkI)',O(1.6/k))+P('M-46 0C-30-8 30-8 46 0C38 7 28 3 18 8C8 3-4 10-14 5C-26 10-38 8-46 0Z','#5f9a86',O(1.4/k))+S('M-10 14L-6 30M10 16L8 32','#7a55b8',1.6,'opacity=".7"'));
  h+=isle(52,352,.86,P('M-24-4V-30L-18-26V-34H-12V-26H-8V-48L0-66L8-48V-26H12V-34H18V-26L24-30V-4Z','#45267c',O(2))+P('M-8-48L0-66L8-48Z','#d8638f',O(1.6))+[[-16,-16],[0,-36],[0,-16],[15,-16]].map(p=>P('M'+(p[0]-2.4)+' '+p[1]+'v-5a2.400 2.400 0 0 1 4.800 0v5Z','#ffdf8a')).join('')+S('M-32 8C-34 24-30 40-33 62','#bfe9ff',3.4,'opacity=".75"'));
  h+=isle(398,318,.56,P('M-4-4C-6-18-2-24-4-34H6C4-22 6-16 8-4Z','#6a4030',O(2.4))+P('M-24-34C-34-46-24-60-12-58C-8-72 14-74 18-60C32-60 34-42 22-34C10-26-12-26-24-34Z','#ff8fc0',O(2.4)));
  return layer('s1',d,h);};

/* ---------- 2. créature devant la lune : ombre chinoise, ailes séparées pour battre ---------- */
const beast=()=>{const F='url(#tbF)',ed='#ffe9b0';
  const w='M6 74C16 48 38 24 74 6L78-8L85 7C112 14 140 40 152 84C134 70 120 72 110 90C100 76 88 78 80 98C70 84 58 88 50 106C40 94 22 92 6 104Z';
  const wing=P(w,F)+S('M6 74C16 48 38 24 74 6M85 7C112 14 140 40 152 84',ed,1.6,'opacity=".8"')+S('M80 8C98 36 108 62 110 88M79 8C84 40 84 70 80 96M77 8C66 40 56 74 50 104','#3a1f70',2,'opacity=".9"');
  const df=lg('tbF',[[0,'#2a1560'],[1,'#120728']]);
  const body=P('M50 150C54 176 74 184 72 206C70 222 52 224 48 212C60 214 62 204 52 196C38 186 34 170 36 150Z','#160a34')+P('M47 214L36 222L40 206L52 204Z','#160a34')
   +P('M44 56C60 56 80 70 77 96C75 118 62 130 58 150C54 162 34 162 30 150C26 130 13 118 11 96C8 70 28 56 44 56Z','url(#tbB)')+S('M66 66C78 74 80 92 75 106M22 66C10 74 8 92 13 106',ed,1.5,'opacity=".6"')+S('M34 92Q44 97 54 92M33 104Q44 110 55 104M35 116Q44 121 53 116M37 128Q44 132 51 128','#5a34a0',2,'opacity=".8"')+mir(44,P('M60 132C70 136 74 150 68 164L74 170L66 169L62 175L58 168L51 169L57 163C52 154 52 140 60 132Z','#160a34'))
   +mir(44,P('M52 34C58 22 70 18 76 4C82 22 76 40 58 46Z','#160a34')+S('M58 26C66 20 72 14 76 5',ed,1.4,'opacity=".7"')+P('M60 44L76 42L68 50L74 58L58 56Z','#160a34'))
   +P('M44 26C58 26 64 36 63 48C62 56 56 60 53 68C50 75 38 75 35 68C32 60 26 56 25 48C24 36 30 26 44 26Z','#160a34')+P('M39 28L44 12L49 28Z','#160a34');
  const eyes=mir(44,P('M48 50C52 44 58 44 60 45C59 51 54 54 48 50Z','#ffb52e')+C(54,48,1.7,'#fff6c8'));
  return '<div class="ttb">'+bit('ttw',234,304,158,112,wing,'',df)+'<div class="flp">'+bit('ttw',234,304,158,112,wing)+'</div>'+bit('ttbd',176,318,88,226,body,'',rg('tbB',[[0,'#3a1f70'],[1,'#160a34']],'cx=".5" cy=".3" r=".7"'))+bit('tteye',176,318,88,226,eyes)+'</div>';};

/* ---------- 3. lac, maison de grand-mère, forêt ---------- */
const mid=()=>{
  const d=lg('tmL',[[0,'#f59a86'],[.25,'#8a4aa0'],[1,'#1c1350']])+lg('tmH',[[0,'#3c2070'],[1,'#180b36']])+lg('tmG',[[0,'#4a2a80'],[1,'#1a0c3a']])+lg('tmW',[[0,'#7463a8'],[1,'#332158']],'x1="0" y1="0" x2="1" y2=".6"')+lg('tmR',[[0,'#a04cc8'],[1,'#3c1a72']],'x1="0" y1="0" x2="1" y2="1"')+rg('tmY',[[0,'#fff3b0'],[.6,'#ffc24d'],[1,'#ff8a2e']])+rg('tmO',[[0,'#ffc24d',.6],[1,'#ffc24d',0]])+lg('tmT',[[0,'#5a35a8'],[1,'#1c0f48']])+lg('tmF',[[0,'#2c1660'],[1,'#120828']]);
  let h=P('M-900 586H1340V760H-900Z','url(#tmL)')+S('M176 600h88M190 611h62M168 622h100M196 634h50M184 646h74M202 658h38','#ffe9b8',3.2,'opacity=".75"')+S('M300 604h40M60 602h50M360 622h60M330 642h44M20 624h34','#ffc2b0',1.8,'opacity=".5"');
  /* tentacules : quelque chose dort dans le lac */
  const ten=(p,sx)=>G('translate('+p[0]+' '+p[1]+') scale('+(p[2]*sx)+' '+p[2]+')',P('M-9 60C-12 36 2 26-2 8C-5-8-20-10-22 0C-23 7-14 9-13 3C-6 10-20 20-30 10C-42-4-22-30 0-20C22-10 14 16 10 30C8 42 12 52 12 60Z','url(#tmT)',O(2))+[[4,-8],[7,6],[5,20],[3,34]].map(q=>C(q[0],q[1],2.2,'#c9a4ff','opacity=".8"')).join(''));
  h+=ten([322,600,.92],1)+ten([414,606,.8],-1)+ten([288,622,.55],1)+S('M296 640q14-6 30 0M262 646q10-5 22 0M392 646q12-6 28 0','#ffd8c8',2.2,'opacity=".7"');
  h+=P('M340 640C340 620 354 610 368 610C382 610 396 620 396 640Z','#24114e',O(2))+S('M330 641q38-8 76 0','#ffd8c8',2.2,'opacity=".6"');
  /* forêt à droite et à gauche */
  let a='',b2='';for(let x=0;x<230;x+=R(15,26))a+=pine(x,0,R(76,160));
  for(let x=-6;x<60;x+=R(12,20))b2+=pine(x,668,R(46,84));
  h+='<path id="tmB" d="'+a+'" fill="#1d0f45" transform="translate(426 692)"/>'+[230,460,690].map(x=>'<use href="#tmB" x="'+x+'"/>').join('')+[-690,-920,-1150,-1330].map((x,i)=>'<use href="#tmB" x="'+(x+20)+'" y="-8"/>').join('')+P(b2,'url(#tmF)','opacity=".95"');
  /* colline et maison */
  h+=P('M-900 720V676C-300 676-60 640-10 616C30 598 70 604 104 606C142 608 168 624 188 646C206 664 230 672 250 680V760H-900Z','url(#tmH)')+S('M-10 616C30 598 70 604 104 606C142 608 168 624 188 646C206 664 230 672 250 680','#8a5cc8',2,'opacity=".7"');
  h+=C(94,560,96,'url(#tmO)');
  h+=P('M112 610V560L156 554L158 616Z','url(#tmW)',O())+P('M102 566C112 552 122 536 130 520C140 534 154 548 170 556C150 566 124 570 102 566Z','url(#tmR)',O())+P('M144 536V514H156V544Z','#4a3878',O(2))+P('M141 510h18v6h-18Z','#6a58a0',O(1.8));
  h+=P('M52 612C56 576 50 548 56 508L104 502C104 540 112 576 114 612Z','url(#tmW)',O())+S('M62 530h10M88 524h9M60 584h9M96 590h10M70 556h8M94 556h8','#2a1a50',2,'opacity=".6"')
    +P('M38 516C56 502 64 470 70 440C76 414 88 400 108 404C116 406 118 414 112 418C104 412 96 420 96 436C98 466 106 490 122 500C102 514 66 522 38 516Z','url(#tmR)',O())+P('M61 488C76 492 92 490 105 482L108 490C94 500 74 502 58 498Z','#ffc24d',O(1.8))+S('M74 462Q82 440 86 424M50 510Q76 512 104 502','#d89aff',2,'opacity=".6"')+star4(112,410,9,'#ffe9a0');
  const wi=(x,y,r)=>C(x,y,r,'url(#tmY)',O(2.2))+S('M'+(x-r)+' '+y+'h'+2*r+'M'+x+' '+(y-r)+'v'+2*r,K,1.6);
  h+=wi(80,538,10.5)+wi(84,472,5.5)+P('M126 596V580Q134 570 142 580V596Z','url(#tmY)',O(2.2))+S('M134 574V596M126 586H142',K,1.6)+P('M72 612V590Q82 576 92 590V612Z','#7a3f24',O(2.2))+C(88,602,1.6,'#ffd76a');
  h+=S('M46 566H56M46 566V574','#2a1a50',2.6)+P('M38 574h16v10q-8 6-16 0Z','#3a2268',O(1.6))+C(46,581,2.4,'#ffd76a');
  /* chemin éclairé */
  h+=P('M74 614H92C104 640 150 640 168 664C182 684 176 700 190 716H140C140 690 120 672 100 654C84 642 74 630 74 614Z','#5c3f8a','opacity=".75"')+[[104,634],[146,650],[118,668],[180,684]].map(p=>C(p[0],p[1]-9,11,'url(#tmO)')+S('M'+p[0]+' '+p[1]+'v-7',K,2)+C(p[0],p[1]-9,2.8,'#ffe9a0',O(1.2))).join('');
  h+=E(220,700,700,34,'#ffb0d8','opacity=".10"');
  return layer('s2',d,h);};

/* ---------- 4. premier plan : corniche, chaudron, poteau, objets ---------- */
const front=()=>{
  const d=lg('tfG',[[0,'#5f4aa6'],[.2,'#3d2a78'],[.5,'#1e1046'],[1,'#080314']])+lg('tfT',[[0,'#6fae7a'],[1,'#2f6a5a']])+lg('tfC',[[0,'#5a4a86'],[.35,'#33225e'],[1,'#120828']],'x1=".1" y1="0" x2=".9" y2="1"')+lg('tfB',[[0,'#7a6ab0'],[1,'#33225e']])+lg('tfO',[[0,'#fff3b0'],[.5,'#ffc24d'],[1,'#b8701a']])+lg('tfW',[[0,'#a8703c'],[1,'#5a3018']])+rg('tfU',[[0,'#ff9a3d',.85],[1,'#ff5a1a',0]])+rg('tfM',[[0,'#8ff0ff',.8],[1,'#3fb8ff',0]])+lg('tfX',[[0,'#e6fcff'],[.5,'#7fd7ff'],[1,'#5a4cf0']])+lg('tfK',[[0,'#ff9ad0'],[1,'#c0408a']])+rg('tfZ',[[0,'#ff8ad0',.6],[1,'#ff5ab8',0]])+rg('tfS',[[0,'#000',.55],[1,'#000',0]])+rg('tfL',[[0,'var(--sb)',.75],[1,'var(--sb)',0]])+lg('tfI',[[0,'#6ff7e4'],[.26,'#86bdff'],[.5,'#c79bff'],[.72,'#ff9adf'],[1,'#ffdf8c']],'x1="0" y1="0" x2="1" y2=".25"');
  let h=P('M-900 960V742C-500 730-200 742-60 734C10 730 60 722 120 728C190 734 250 730 320 726C390 722 440 732 500 734C700 742 1000 730 1340 742V960Z','url(#tfG)',O(3))+P('M-900 742C-500 730-200 742-60 734C10 730 60 722 120 728C190 734 250 730 320 726C390 722 440 732 500 734C700 742 1000 730 1340 742V754L1300 750L1250 760L1180 750L1090 758L1000 748L900 758L800 748L700 760L600 748L520 756L470 744L440 752L404 742L372 750L338 740L300 748L262 742L214 750L168 742L126 750L88 740L46 750L10 742L-30 752L-80 744L-160 756L-260 746L-360 758L-460 746L-600 758L-760 748L-900 756Z','url(#tfT)',O(2.4));
  /* touffes, fleurs, feuillages du bord */
  const tuf=(x,y,k,c='#4f9a78')=>G('translate('+x+' '+y+') scale('+k+')',P('M-10 2C-12-6-14-10-18-13C-11-12-8-9-6-5C-6-12-7-17-4-23C-1-17 0-12 0-6C2-11 6-14 12-15C8-10 7-5 8 2Z',c,O(1.8/k)));const flo=(x,y,c)=>S('M'+x+' '+y+'v-9','#2f6a5a',2)+[0,72,144,216,288].map(a=>G('rotate('+a+' '+x+' '+(y-12)+')',E(x,y-15.500,2.300,3,c,O(1)))).join('')+C(x,y-12,1.900,'#ffe07a');
  h+=[[18,752,.9],[132,744,.7],[330,742,.8],[436,748,1],[-90,752,1],[-210,756,.8],[530,752,1],[660,756,.8]].map(p=>tuf(...p)).join('')+flo(110,748,'#ff9ad0')+flo(100,753,'#fff')+flo(346,750,'#8fd8ff')+flo(424,756,'#ff9ad0')+flo(8,762,'#ffd76a')+flo(-40,762,'#ff9ad0')+flo(480,764,'#8fd8ff');
  /* dalles */
  h+=E(220,800,164,30,'url(#tfS)')+[[96,772,30,7],[150,764,24,6],[300,766,28,6],[352,776,28,7],[120,806,34,8],[322,808,34,8],[60,800,26,7],[388,802,28,7],[220,818,44,9]].map(p=>E(p[0],p[1],p[2],p[3],'#4c3a80','opacity=".8" stroke="#160a30" stroke-width="2"')+E(p[0]-3,p[1]-2,p[2]*.7,p[3]*.5,'#7a64b8','opacity=".45"')).join('');
  h+=E(220,784,130,40,'url(#tfU)');
  /* bûches */
  h+=G('rotate(9 220 792)',P('M146 784H294Q302 792 294 800H146Q138 792 146 784Z','url(#tfW)',O(2.6))+E(294,792,6,8,'#e8b878',O(2.2))+S('M160 790h40M220 795h46','#4a2410',2,'opacity=".6"'))+G('rotate(-9 220 794)',P('M146 786H294Q302 794 294 802H146Q138 794 146 786Z','url(#tfW)',O(2.6))+E(146,794,6,8,'#e8b878',O(2.2))+S('M174 792h34M232 797h40','#4a2410',2,'opacity=".6"'));
  h+='<!--FEU-->';
  /* chaudron */
  h+=mir(220,P('M150 752C144 770 140 782 146 796H162C164 782 170 772 176 762Z','#1c0f3c',O(3)))+C(220,640,150,'url(#tfL)','opacity=".55"');
  h+=P('M128 654C108 706 128 772 184 782H256C312 772 332 706 312 654Z','url(#tfC)',O(4))+S('M138 676C130 712 144 752 176 768','#a08ae0',6,'opacity=".5"')+S('M304 690C304 722 292 748 270 764','#0c0520',7,'opacity=".45"');
  h+=P('M121 690C150 706 290 706 319 690L317 716C290 732 150 732 123 716Z','url(#tfO)',O(2.4))+P('M122 697C150 712 290 712 318 697L317 710C290 726 150 726 123 710Z','#2a1650');
  const ru=['M0-6V6M0-6L5-1L0 2','M-4-6L4 6M4-6L-4 6','M0-6V6M-4-2L0-6L4-2','M-4-6V6M-4 0H4M4-6V6','M-4 6V-6L4 2V-6'];
  h+='<g style="stroke:var(--sb)">'+[[142,708,0],[166,714,1],[192,717,2],[248,717,3],[274,714,4],[298,708,0]].map(p=>G('translate('+p[0]+' '+p[1]+')','<path d="'+ru[p[2]]+'" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>')).join('')+'</g>';
  h+=C(220,722,19,'url(#tfO)',O(2.6))+C(220,722,13.5,'#2a1650',O(1.8))+P('M225 713A10 10 0 1 0 229 728A8.500 8.500 0 0 1 225 713Z','#fff3b0')+star4(228,718,4.5,'#fff');
  h+=mir(220,S('M126 672C104 668 98 690 112 700',K,10)+S('M126 672C104 668 98 690 112 700','#ffc24d',5)+C(127,674,7,'url(#tfO)',O(2.2)));
  h+=E(220,650,104,25,'url(#tfB)',O(4))+E(220,646,90,18,'#120828',O(2.4))+'<ellipse cx="220" cy="647" rx="88" ry="16" style="fill:var(--sf)"/>'+E(204,642,44,5,'#fff','opacity=".5"');
  h+='<path d="M124 652C130 640 142 646 146 652C152 644 164 648 168 656C176 650 188 654 192 660C200 655 214 656 220 661C228 655 240 656 248 660C254 653 266 651 272 656C278 648 290 646 294 652C300 645 312 642 316 652C318 662 310 668 303 667C303 676 305 684 302 690C299 696 291 695 290 688C290 681 292 674 288 672C282 676 274 676 270 674C264 681 256 680 251 677C250 687 254 697 250 705C246 713 236 711 235 703C235 694 238 685 233 679C226 683 216 682 210 678C204 683 195 682 190 678C186 681 180 681 176 678C176 688 180 696 176 702C172 708 163 706 162 699C162 690 165 681 160 675C154 676 148 675 145 671C143 678 145 683 141 687C137 690 131 687 132 681C132 675 134 671 131 667C125 665 121 659 124 652Z" style="fill:var(--sf)" stroke="'+K+'" stroke-width="2.600" stroke-linejoin="round"/>'+[[137,653,5],[158,656,4],[204,663,5],[262,661,5],[284,655,4],[306,653,4],[236,664,3]].map(p=>C(p[0],p[1],p[2],'#fff','opacity=".6"')).join('')+S('M169 684V694M242 686V698M296 676V685','#fff',2.6,'opacity=".7"');
  h+=S('M118 645C124 632 160 626 196 624','#cdbcff',2.6,'opacity=".7"');
  h+=[[76,828,46],[352,830,50],[34,750,24]].map(p=>E(p[0],p[1],p[2],p[2]*.16,'#05020f','opacity=".45"')).join('');
  /* poteau du hibou */
  h+=P('M392 806C396 760 390 720 394 664H408C408 720 412 760 416 806Z','url(#tfW)',O(2.8))+S('M400 684v30M404 740v34','#4a2410',2,'opacity=".6"')+P('M384 664Q401 654 418 664V670H384Z','#8a5a30',O(2.4))+S('M394 700C380 696 372 700 370 712',K,5)+S('M394 700C380 696 372 700 370 712','#8a7ab8',2.4)+C(370,730,26,'url(#tfU)')+P('M361 720H379L382 742H358Z','#ffd76a',O(2.4))+P('M359 720Q370 706 381 720Z','#4a3878',O(2.2))+P('M356 742H384V747H356Z','#4a3878',O(2.2))+P('M370 738C365 734 367 728 370 724C373 728 375 734 370 738Z','#ff7a2e');
  /* grimoire ouvert */
  h+=G('translate(96 858) rotate(-6) scale(1.15)',P('M-34 2C-22-8-8-6 0 0C8-6 22-8 34 2V14C22 6 8 8 0 14C-8 8-22 6-34 14Z','#7a2f4a',O(2.4))+P('M-30-2C-20-11-8-9 0-3C8-9 20-11 30-2V9C20 1 8 3 0 9C-8 3-20 1-30 9Z','#fff0cf',O(2))+S('M0-3V9M-22-1Q-14-5-6-2M-22 4Q-14 0-6 3M22-1Q14-5 6-2M22 4Q14 0 6 3','#b08a5a',1.4));
  /* champignons lumineux, cristaux, fioles */
  const mu=(x,y,k)=>C(x,y-12*k,26*k,'url(#tfM)')+G('translate('+x+' '+y+') scale('+k+')',P('M-4 0C-6-8-4-12-3-16H4C5-12 6-8 5 0Z','#fff0e0',O(2/k))+P('M-15-13C-14-26-6-30 1-30C9-30 16-24 16-13C6-9-6-9-15-13Z','url(#tfX)',O(2.2/k))+C(-5,-20,2.6,'#fff')+C(6,-18,2,'#fff')+C(1,-25,1.6,'#fff'));
  h+=mu(18,862,1.35)+mu(44,878,.9)+mu(-4,884,1)+mu(-60,830,1.1)+mu(-150,836,.9)+mu(520,832,1.1)+mu(640,836,.9);
  const cr=(x,y,k,a)=>G('translate('+x+' '+y+') rotate('+a+') scale('+k+')',P('M-7 0L-9-22L0-36L9-22L7 0Z','url(#tfK)',O(2.2/k))+P('M-9-22L0-18L0-36Z','#ffd8ee','opacity=".8"')+P('M0-18L0 0L7 0L9-22Z','#8a2a6a','opacity=".4"'));
  h+=C(421,848,64,'url(#tfZ)')+cr(436,868,1.2,14)+cr(406,866,.95,-16)+cr(421,874,1.45,0)+cr(-110,842,1,-8)+cr(580,842,1.1,8);
  const fi=(x,y,c)=>G('translate('+x+' '+y+')',P('M-4-26H4V-17C12-13 14-6 12 0H-12C-14-6-12-13-4-17Z','#dfeeff',O(2)+' fill-opacity=".55"')+P('M-12-7C-6-10 6-4 12-7C13-4 13-2 12 0H-12C-13-2-13-4-12-7Z',c)+P('M-5-30H5V-25H-5Z','#a8703c',O(1.8))+S('M-7-12Q-9-8-8-4','#fff',1.8,'opacity=".8"'));
  h+=fi(352,862,'#ff6f9c')+fi(376,872,'#5fd0ff');
  return [layer('s3',d,h.split('<!--FEU-->')[0]),'<!--feu-->',h.split('<!--FEU-->')[1]].length&&{d,back:h.split('<!--FEU-->')[0],fr:h.split('<!--FEU-->')[1]};};
const flame=(c,x,w,dl)=>bit('ttf',x,742,40,56,P('M20 56C4 54-2 42 4 28C6 34 10 34 11 28C12 18 10 10 20 0C20 14 32 18 35 32C38 46 32 55 20 56Z','url(#tyA)')+P('M20 54C10 52 8 42 13 34C15 38 18 36 19 30C24 36 30 40 28 46C27 52 24 54 20 54Z','url(#tyB)'),'width:'+r1(w/4.4)+'%;animation-delay:'+dl+'s');

/* ---------- 5. vapeur ---------- */
const steam=()=>{const d=lg('tvA',[[0,'var(--sb)',0],[.25,'var(--sb)',.55],[1,'var(--sb)',.75]])+lg('tvB',[[0,'#fff',0],[1,'#fff',.6]]);
  const a='M104 330C60 290 150 262 118 214C92 176 40 178 56 128C66 96 118 104 112 64C108 36 78 34 70 6C100 24 134 28 138 66C142 112 88 116 88 142C90 170 150 176 152 226C154 274 116 290 132 330Z',b='M84 330C44 300 34 262 66 236C96 212 130 214 122 182C116 156 76 150 78 118C80 92 104 86 104 60C116 86 100 98 102 120C106 146 152 152 150 190C148 230 100 236 92 262C86 284 104 306 108 330Z';
  return bit('ttv a',148,436,144,216,P(a,'url(#tvA)')+S('M118 326C84 290 164 262 134 214C110 180 60 176 72 132','url(#tvB)',3),'',d,'0 0 192 336')+bit('ttv b',148,436,144,216,P(b,'url(#tvA)')+S('M96 326C60 296 60 262 84 244','url(#tvB)',2.6),'','','0 0 192 336');};

/* ---------- 6. logo ---------- */
const logo=()=>{const GL=GLYPHS;
  const d=lg('tlF',[[0,'#fffce6'],[.38,'#ffe58a'],[.5,'#ffcf4d'],[.52,'#ff9f1f'],[.8,'#f0790f'],[1,'#ffb84a']])+lg('tlX',[[0,'#8a3f10'],[1,'#3a1408']])+lg('tlR',[[0,'#a03ac0'],[.5,'#7424a0'],[1,'#4a1478']])+rg('tlG',[[0,'var(--sb)',.55],[.6,'var(--sb)',.16],[1,'var(--sb)',0]])+rg('tlB',[[0,'#ffffff'],[.3,'var(--sb)'],[1,'#0c4a4a']],'cx=".38" cy=".3" r=".85"');
  /* place les lettres : [car., échelle, dy, rot] ; O = fiole ronde remplie de potion */
  const row=(L,cx,base,gap,arc)=>{let w=0;const W=L.map(t=>GL[t[0]].w*t[1]);w=W.reduce((a,b)=>a+b,0)+gap.reduce((a,b)=>a+b,0);let x=cx-w/2;return L.map((t,i)=>{const X=x,c=x+W[i]/2-cx;x+=W[i]+(gap[i]||0);return {c:t[0],k:t[1],x:X,w:W[i],y:base+arc*c*c+(t[2]||0),r:c*arc*90+(t[3]||0)};});};
  const A=row([['Ç',.58],['A',.58]],216,80,[2],0).concat(row([['M',.75],['I',.68],['J',.7],['O',.77],['T',.7],['E',.72],['!',.82,2,7]],218,180,[-1,-1,-1,-1,0,4],.00036));
  const T=(q,b)=>G('translate('+r1(q.x)+' '+r1(q.y)+') rotate('+r1(q.r)+' '+r1(q.w/2)+' '+r1(-50*q.k)+') scale('+q.k+')',b);
  const pass=(f)=>A.map((q,i)=>'<g class="ttl" style="animation-delay:'+(0.15+i*.06).toFixed(2)+'s">'+T(q,f(q))+'</g>').join('');
  const id=c=>'tL'+c.charCodeAt(0),U=(q,o)=>'<use href="#'+id(q.c)+'" '+o+'/>',gdef=Object.keys(GL).map(c=>'<path id="'+id(c)+'" stroke-linejoin="round" d="'+GL[c].d+'"/>').join('');
  let h=E(220,130,230,130,'url(#tlG)');
  /* ornements derrière */
  h+='<g class="ttl" style="animation-delay:.1s">'+mir(220,S('M284 52C312 40 338 46 348 60C354 70 342 78 336 70M306 46C322 26 352 24 366 34M348 60C362 56 376 60 384 70','#160a30',7)+S('M284 52C312 40 338 46 348 60C354 70 342 78 336 70M306 46C322 26 352 24 366 34M348 60C362 56 376 60 384 70','#ffc24d',3)+star4(376,34,7,'#ffe9a0')+C(388,72,3,'#ffe9a0'))+'</g>';
  h+=pass(q=>U(q,'fill="#160a30" stroke="#160a30" stroke-width="'+r1(19/q.k)+'"')+U(q,'y="'+r1(9/q.k)+'" fill="#160a30" stroke="#160a30" stroke-width="'+r1(15/q.k)+'"'));
  h+=pass(q=>[8,5.5,3].map(y=>U(q,'y="'+r1(y/q.k)+'" fill="#7a3410" stroke="#7a3410" stroke-width="'+r1(4.4/q.k)+'"')).join('')+U(q,'fill="#fff6cf" stroke="#fff6cf" stroke-width="'+r1(4.4/q.k)+'"')+U(q,'fill="url(#tlF)"'));
  const o=A.find(q=>q.c==='O');
  h+='<g class="ttl" style="animation-delay:.51s">'+G('translate('+r1(o.x+o.w/2)+' '+r1(o.y-50*o.k)+')','<ellipse rx="17" ry="21" fill="#1d0f45" stroke="#160a30" stroke-width="3"/><path d="M-16-2Q-8-8 0-3Q8 2 16-4C18 10 10 20 0 20C-10 20-18 10-16-2Z" style="fill:var(--sf)"/><path d="M-16-2Q-8-8 0-3Q8 2 16-4" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/><circle cx="5" cy="8" r="3" fill="#fff" opacity=".6"/><circle cx="-5" cy="11" r="2" fill="#fff" opacity=".55"/><circle cx="4" cy="-9" r="2.200" fill="#fff" opacity=".5"/><path d="M-11-8Q-8-15-2-16" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/>')+'</g>';
  /* ruban */
  h+='<g class="ttl" style="animation-delay:.72s">'+mir(220,P('M330 204L394 194L380 213L398 229L330 233Z','#3a1060',O(3)))+P('M88 202C170 216 270 216 352 202L356 232C270 247 170 247 84 232Z','url(#tlR)',O(3.4))+S('M94 207C172 220 268 220 346 207M91 228C172 242 268 242 349 228','#ffc24d',1.8,'opacity=".9"')
    +'<path id="ttp" d="M84 226C170 239 270 239 356 226" fill="none"/><text fill="#fff3d0" font-size="14.500" font-weight="800" letter-spacing="1.900" text-anchor="middle"><textPath href="#ttp" startOffset="50%">L’ALCHIMIE DE GRAND-MÈRE</textPath></text></g>';
  return '<h1 class="stit" aria-label="Ça mijote !"><svg viewBox="0 0 440 256" class="ttlg"><defs>'+d+gdef+'</defs>'+h+'</svg></h1>';};
const GLYPHS=JSON.parse(fs.readFileSync(__dirname+'/titre-lettres.json','utf8'));

const build=()=>{const f=front(),fd=lg('tyA',[[0,'#ffb52e'],[.5,'#ff7a1f'],[1,'#e0361a']])+lg('tyB',[[0,'#fff7c0'],[1,'#ffc23d']]);
  const pet=(ic,st,x,y,w,dl,c='')=>'<i class="spt'+c+'" data-p="'+ic+','+st+'" style="left:'+r1((x-w/2)/4.4)+'%;top:'+r1((y-w)/9.56)+'%;width:'+r1(w/4.4)+'%;--dl:'+dl+'s"></i>';
  const cl=(k,y,o,pts)=>bit('ttc '+k,0,y,440,60,pts.map(p=>E(p[0],p[1]-y,p[2],p[3],'url(#tc'+k+')')).join(''),'','<radialGradient id="tc'+k+'"><stop offset="0" stop-color="#ffd8ec" stop-opacity="'+o+'"/><stop offset="1" stop-color="#ffc0e0" stop-opacity="0"/></radialGradient>');
  let sp='';for(const [x,y,s,dl] of [[60,150,15,0],[392,226,18,.7],[24,250,13,1.4],[330,276,12,2],[118,300,14,2.6],[418,420,14,1.1]])sp+=bit('ttt',x-s/2,y-s/2,20,20,star4(10,10,10,'#fff'),'width:'+r1(s/4.4)+'%;animation-delay:-'+dl+'s');
  let em='';for(let i=0;i<16;i++)em+='<i style="left:'+r1(R(18,82))+'%;--d:'+R(3.4,6).toFixed(1)+'s;--w:'+Math.round(R(-60,60))+'px;animation-delay:-'+R(0,6).toFixed(1)+'s;width:'+r1(R(2.4,4.8))+'px"></i>';
  let bb='';for(const [x,s,dl] of [[176,13,0],[204,18,.5],[236,12,1],[258,16,1.5],[190,9,1.9],[222,14,2.3]])bb+='<i class="sbb" style="left:'+r1((x-s/2)/4.4)+'%;top:'+r1((640-s)/9.56)+'%;width:'+r1(s/4.4)+'%;animation-delay:-'+dl+'s"></i>';
  return '<div class="scn">'+sky()+sp+'<i class="ttx"></i>'+beast()+cl('a',525,.5,[[60,560,150,22],[330,548,170,20],[-300,556,260,30],[760,556,280,30]])+mid()+cl('b',640,.34,[[120,668,190,22],[390,660,170,20],[-300,680,260,30],[780,680,280,30]])
   +'<i class="ttg"></i>'+steam()+layer('s3',f.d+fd,f.back)+flame('',146,46,-.1)+flame('',192,58,-.3)+flame('',248,46,-.2)+layer('s3b','',f.fr)+bb+'<i class="sbm"></i>'
   +pet('pimp',1,34,752,74,.7)+pet('powl',1,401,668,76,.75)+pet('pfairy',1,300,592,66,1.15,' fly')+pet('pkit',1,76,832,124,.85)+pet('pdrake',1,352,834,134,.95)+'<div class="sring"></div>'+logo()+'</div><div class="semb">'+em+'</div>';};
const html=n(build()).replace(/ \/>/g,'/>').replace(/ >/g,'>').replace(/<i class="spt"[^>]*width:0%[^>]*><\/i>/,'');
module.exports=html;
if(require.main===module){const F=__dirname+'/master.txt';if(process.argv.includes('--ecrire')){let s=fs.readFileSync(F,'utf8');const a=s.indexOf('<!--TITRE-->'),b=s.indexOf('<!--/TITRE-->');if(a<0||b<0)throw Error('repères introuvables');fs.writeFileSync(F,s.slice(0,a+12)+html+s.slice(b));console.log('scène remplacée',html.length);}else{fs.writeFileSync('/tmp/titre.html',html);console.log(html.length);}}
