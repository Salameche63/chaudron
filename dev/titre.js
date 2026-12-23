// Écran titre (8.0) : pendant le chargement, le grand grimoire fermé ; puis il s’ouvre et la maison de grand-mère se dresse au-dessus des pages, comme dans un livre animé en papier.
// Choisi par l’utilisateur : mélange de ses versions B (grimoire) et C (maison). Le O du titre est une lettre normale (il n’aimait pas la bulle).
// node dev/titre.js            → écrit /tmp/titre.html pour regarder
// node dev/titre.js --ecrire   → remplace la scène dans dev/master.txt, entre <!--TITRE--> et <!--/TITRE-->
// Lettres du logo : contours de la police Galindo (Astigmatic, licence OFL 1.1), rangés dans titre-lettres.json. Rien n’est chargé par le jeu.
// Repère : cadre 440×956 (iPhone de l’utilisateur), calé en bas ; le décor déborde de chaque côté pour les autres écrans. Les 62 points du haut sont réservés en appli.
// Le chaudron vient du jeu : il est posé au lancement dans #tvP .tvb (voir la fin du master). Mêmes familiers : seulement des premières formes, pas de spoiler.
const fs=require('fs');
const K='#2d1506';let sd=7;const seed=v=>{sd=v;},rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;},R=(a,b)=>a+rnd()*(b-a),r1=v=>Math.round(v*10)/10;
const lg=(id,s,o='x1="0" y1="0" x2="0" y2="1"')=>'<linearGradient id="'+id+'" '+o+'>'+s.map(([p,c,a])=>'<stop offset="'+p+'" '+(c.startsWith('var')?'style="stop-color:'+c+'"':'stop-color="'+c+'"')+(a!=null?' stop-opacity="'+a+'"':'')+'/>').join('')+'</linearGradient>';
const rg=(id,s,o='')=>lg(id,s,o).replace(/linearGradient/g,'radialGradient');
const P=(d,f,o='')=>'<path d="'+d+'" fill="'+f+'" '+o+'/>',S=(d,c,w,o='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+o+'/>';
const E=(x,y,a,b,f,o='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" '+o+'/>',C=(x,y,r,f,o='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+o+'/>';
const Rr=(x,y,w,h,r,f,o='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" '+o+'/>';
const G=(t,c,o='')=>'<g transform="'+t+'" '+o+'>'+c+'</g>',mir=(x,c)=>c+G('translate('+2*x+' 0) scale(-1 1)',c);
const O=(w=2.4,k=K)=>'stroke="'+k+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"';
const star4=(x,y,r,c='#fff',o=1)=>P('M'+x+' '+(y-r)+'Q'+x+' '+y+' '+(x+r)+' '+y+'Q'+x+' '+y+' '+x+' '+(y+r)+'Q'+x+' '+y+' '+(x-r)+' '+y+'Q'+x+' '+y+' '+x+' '+(y-r)+'Z',c,o<1?'opacity="'+o+'"':'');
const dots=(a,c,w,o=1)=>S(a.map(p=>'M'+r1(p[0])+' '+r1(p[1])+'h.01').join(''),c,w,'opacity="'+o+'"');
const ridge=(x0,x1,step,lo,hi,base)=>{let d='M'+x0+' '+base,up=1;for(let x=x0;x<=x1;x+=step*R(.6,1.3)){d+='L'+r1(x)+' '+r1(up?R(lo,(lo+hi)/2):R((lo+hi)/2,hi));up^=1;}return d+'L'+x1+' '+base+'Z';};
const pine=(x,y,h)=>{const w=h*.3;return 'M'+r1(x)+' '+r1(y-h)+'L'+r1(x+w*.45)+' '+r1(y-h*.62)+'L'+r1(x+w*.25)+' '+r1(y-h*.64)+'L'+r1(x+w*.75)+' '+r1(y-h*.3)+'L'+r1(x+w*.4)+' '+r1(y-h*.33)+'L'+r1(x+w)+' '+r1(y)+'H'+r1(x-w)+'L'+r1(x-w*.4)+' '+r1(y-h*.33)+'L'+r1(x-w*.75)+' '+r1(y-h*.3)+'L'+r1(x-w*.25)+' '+r1(y-h*.64)+'L'+r1(x-w*.45)+' '+r1(y-h*.62)+'Z';};
const DEF=lg('zBo',[[0,'#c98f54'],[.5,'#9a6432'],[1,'#6b3f1e']])+lg('zBf',[[0,'#7a4a26'],[1,'#3f2411']])+lg('zLa',[[0,'#fff0b8'],[.4,'#e8b458'],[1,'#8a5312']])+lg('zLh',[[0,'#8a5312'],[.25,'#fff0b8'],[.55,'#d9a24e'],[1,'#82500f']],'x1="0" y1="0" x2="1" y2="0"')+lg('zPa',[[0,'#f8e8c0'],[1,'#d8b978']])
 +rg('zHl',[[0,'#ffd98a',.8],[.4,'#ffb04a',.34],[1,'#ff9a3a',0]])+rg('zHb',[[0,'var(--sb)',.7],[.5,'var(--sb)',.22],[1,'var(--sb)',0]])+rg('zOm',[[0,'#0a0300',.62],[.6,'#0a0300',.34],[1,'#0a0300',0]])
 +lg('zCi',[[0,'#fff6e0'],[1,'#d9c3a0']],'x1="0" y1="0" x2="1" y2="0"')+rg('zFl',[[0,'#fffbe0'],[.45,'#ffd460'],[1,'#ff8a2a']],'cx=".5" cy=".7" r=".7"')
 +lg('tfI',[[0,'#7ff0d8'],[.26,'#8fc0f8'],[.5,'#c8a0f4'],[.72,'#ff9ed4'],[1,'#ffdc94']],'x1="0" y1="0" x2="1" y2=".25"')
 +lg('zCo',[[0,'#e8a070'],[.45,'#b5683a'],[1,'#6a3416']]);
/* bougie : sol en y ; la flamme est un petit élément à part, qui bouge */
const bougie=(x,y,h,w=13,hal=60)=>C(x,y-h-10,hal,'url(#zHl)')+P('M'+(x-w/2)+' '+y+'V'+(y-h)+'Q'+x+' '+(y-h-4)+' '+(x+w/2)+' '+(y-h)+'V'+y+'Z','url(#zCi)',O(2))+S('M'+(x-w/2+2.5)+' '+(y-h+1)+'v'+(h*.35)+'M'+(x+w/2-3)+' '+(y-h+1)+'v'+(h*.2),'#fffaf0',2.6)+S('M'+x+' '+(y-h-2)+'v-4',K,1.6);
const flamme=(x,y,h,dl)=>bit('ttf',x-9,y-h-26,18,24,P('M9 2C16 12 14 22 9 22C4 22 2 12 9 2Z','url(#zFl)',O(1.4,'#a8521a')),'animation-delay:'+dl+'s');
/* lanterne pendue : anneau en y */
const lanterne=(x,y,k=1)=>G('translate('+x+' '+y+') scale('+k+')',C(0,34,62,'url(#zHl)')+S('M0 0V8',K,3)+S('M0 0V8','#b08040',1.2)+P('M-8 14Q0 2 8 14Z','url(#zLa)',O(2))+P('M-14 20L-9 13H9L14 20Z','url(#zCo)',O(2))+P('M-12 20H12L10 48H-10Z','#ffe9a8',O(2)+' fill-opacity=".9"')+P('M0 26C5 34 4 44 0 44C-4 44-5 34 0 26Z','url(#zFl)')+S('M-4 20L-3.500 48M4 20L3.500 48',K,1.5)+P('M-13 48H13V53H-13Z','url(#zCo)',O(2)));
/* ---------- ciel de nuit : bleu profond vers ambre, plus de violet ---------- */
const CIEL=(id,y0,y1)=>lg(id,[[0,'#0b1230'],[.38,'#1f2f62'],[.66,'#5a5488'],[.84,'#c07c80'],[.94,'#f0ac74'],[1,'#ffd99a']],'gradientUnits="userSpaceOnUse" x1="0" y1="'+y0+'" x2="0" y2="'+y1+'"');
const lune=(x,y,r)=>C(x,y,r*2.1,'url(#zMh)')+C(x,y,r,'url(#zMo)')+[[-.41,-.4,.15],[.36,-.58,.09],[.56,.05,.19],[-.2,.41,.11],[.14,.67,.07],[-.67,.1,.08],[.08,-.22,.06],[.36,.46,.09]].map(p=>C(r1(x+p[0]*r),r1(y+p[1]*r),r1(p[2]*r),'#e6c78e','opacity=".5"')+C(r1(x+(p[0]+.02)*r),r1(y+(p[1]+.025)*r),r1(p[2]*r*.8),'#fff6da','opacity=".4"')).join('');
const MDEF=rg('zMh',[[0,'#fff1c4',.8],[.45,'#ffe0a8',.34],[1,'#ffd9a0',0]])+rg('zMo',[[0,'#fffdf0'],[.6,'#fff0c8'],[1,'#f0cf98']],'cx=".42" cy=".36" r=".72"')+lg('zBw',[[0,'#2c2450'],[1,'#120c24']])+rg('zBb',[[0,'#3a2f60'],[1,'#150e28']],'cx=".5" cy=".3" r=".7"')+lg('zLc',[[0,'#e8a58a'],[.12,'#9a6f92'],[.4,'#45457c'],[1,'#1c2148']])+rg('zVo',[[0,'#ffb04a',.95],[.4,'#ff6a2a',.5],[1,'#ff4a1a',0]]);
/* le dragon devant la lune (dessin de l’écran titre actuel, ombres réchauffées) : repère 440, centré en 220,430 */
/* lac : horizon à y, reflet de la lune en x */
const lac=(y,x,l=1)=>P('M-900 '+y+'H1340V'+(y+200)+'H-900Z','url(#zLc)')+S([[0,34],[9,52],[19,40],[30,60],[42,34],[54,46],[68,26]].map(p=>'M'+r1(x-p[1]*l)+' '+(y+7+p[0])+'h'+r1(p[1]*2*l)).join(''),'#fff0c4',3.4,'opacity=".62"')+S('M-40 '+(y+12)+'h60M330 '+(y+10)+'h50M390 '+(y+26)+'h60M40 '+(y+24)+'h46M20 '+(y+44)+'h60M350 '+(y+48)+'h70','#f4c0a0',2,'opacity=".45"');
const drag=()=>{const F='url(#zBw)',ed='#ffe2a0',N='#140d26';const w='M6 74C16 48 38 24 74 6L78-8L85 7C112 14 140 40 152 84C134 70 120 72 110 90C100 76 88 78 80 98C70 84 58 88 50 106C40 94 22 92 6 104Z';
 const wing=G('translate(234 304)',P(w,F)+S('M6 74C16 48 38 24 74 6M85 7C112 14 140 40 152 84',ed,1.8,'opacity=".85"')+S('M80 8C98 36 108 62 110 88M79 8C84 40 84 70 80 96M77 8C66 40 56 74 50 104','#4a3c78',2,'opacity=".9"'));
 const body=P('M50 150C54 176 74 184 72 206C70 222 52 224 48 212C60 214 62 204 52 196C38 186 34 170 36 150Z',N)+P('M47 214L36 222L40 206L52 204Z',N)+P('M44 56C60 56 80 70 77 96C75 118 62 130 58 150C54 162 34 162 30 150C26 130 13 118 11 96C8 70 28 56 44 56Z','url(#zBb)')+S('M66 66C78 74 80 92 75 106M22 66C10 74 8 92 13 106',ed,1.6,'opacity=".65"')+S('M34 92Q44 97 54 92M33 104Q44 110 55 104M35 116Q44 121 53 116M37 128Q44 132 51 128','#5a4a8c',2,'opacity=".8"')+mir(44,P('M60 132C70 136 74 150 68 164L74 170L66 169L62 175L58 168L51 169L57 163C52 154 52 140 60 132Z',N))
  +mir(44,P('M52 34C58 22 70 18 76 4C82 22 76 40 58 46Z',N)+S('M58 26C66 20 72 14 76 5',ed,1.5,'opacity=".75"')+P('M60 44L76 42L68 50L74 58L58 56Z',N))+P('M44 26C58 26 64 36 63 48C62 56 56 60 53 68C50 75 38 75 35 68C32 60 26 56 25 48C24 36 30 26 44 26Z',N)+P('M39 28L44 12L49 28Z',N)+mir(44,P('M48 50C52 44 58 44 60 45C59 51 54 54 48 50Z','#ffb52e')+C(54,48,1.7,'#fff6c8'));
 return mir(220,wing)+G('translate(176 318)',body);};
/* lointain : montagnes, volcan, île volante, repère 440, horizon à y = 600 */
const loin=()=>P(ridge(-900,60,46,480,560,640),'#4a4676')+P(ridge(400,1340,46,480,560,640),'#4a4676')+P('M-20 640V545L18 508L40 530L78 482L104 520L128 500L168 548L206 528L240 556L278 534L320 560L460 548V604H-20Z','#4f4a7c')+P('M78 482L104 520L92 526L84 512L70 530L62 500ZM18 508L40 530L28 536L20 524L8 536ZM128 500L168 548L146 540L134 524L124 536L116 512Z','#f0c8b8','opacity=".55"')
 +C(374,470,62,'url(#zVo)')+P('M276 640C304 590 326 524 346 478Q356 468 366 474Q374 466 384 473Q394 468 402 480C420 524 446 588 478 640Z','#33294e')+P('M346 478Q356 468 366 474Q374 466 384 473Q394 468 402 480L396 487L386 481L376 489L364 481L354 488Z','#ff9a4a')+S('M372 484C366 506 382 520 374 544C368 560 380 574 376 592M388 482C396 502 390 514 402 534M360 484C354 500 358 512 348 530','#ff8a3a',3)
 +P('M374 470C352 452 362 430 346 414C336 402 346 384 362 388C362 370 388 366 394 382C412 380 418 398 408 410C420 424 402 436 400 448C398 458 388 462 374 470Z','#3a3052','opacity=".7"');
/* ---------- lettres : laiton martelé, bord brun ---------- */
const GL=JSON.parse(fs.readFileSync(__dirname+'/titre-lettres.json','utf8'));
const logo=o=>{o=Object.assign({face:[[0,'#fff6d4'],[.36,'#f8d684'],[.5,'#e9ae50'],[.52,'#cd8130'],[.82,'#ad5e1e'],[1,'#e6aa58']],side:'#6e3812',edge:'#fff2c4',out:K,ow:17,dy:0,behind:'',ribbon:1},o);
 const row=(L,cx,base,gap,arc)=>{const W=L.map(t=>GL[t[0]].w*t[1]),w=W.reduce((a,b)=>a+b,0)+gap.reduce((a,b)=>a+b,0);let x=cx-w/2;return L.map((t,i)=>{const X=x,c=x+W[i]/2-cx;x+=W[i]+(gap[i]||0);return {c:t[0],k:t[1],x:X,w:W[i],y:base+arc*c*c+(t[2]||0),r:c*arc*90+(t[3]||0)};});};
 const arc=o.arc??.00036,A=row([['Ç',.58],['A',.58]],216,o.y1||80,[2],0).concat(row([['M',.75],['I',.68],['J',.7],['O',.77],['T',.7],['E',.72],['!',.82,2,7]],218,o.y2||180,[-1,-1,-1,-1,0,4],arc));
 const T=(q,b)=>G('translate('+r1(q.x)+' '+r1(q.y)+') rotate('+r1(q.r)+' '+r1(q.w/2)+' '+r1(-50*q.k)+') scale('+q.k+')',b),pass=f=>A.map((q,i)=>'<g class="ttl" style="animation-delay:'+(.08+i*.045).toFixed(2)+'s">'+T(q,f(q))+'</g>').join(''),id=c=>'zL'+c.charCodeAt(0),U=(q,a)=>'<use href="#'+id(q.c)+'" '+a+'/>';
 let h='<defs>'+lg('zFa',o.face)+Object.keys(GL).map(c=>'<path id="'+id(c)+'" stroke-linejoin="round" d="'+GL[c].d+'"/>').join('')+'</defs>'+o.behind;
 h+=pass(q=>U(q,'fill="'+o.out+'" stroke="'+o.out+'" stroke-width="'+r1(o.ow/q.k)+'"')+U(q,'y="'+r1(8/q.k)+'" fill="'+o.out+'" stroke="'+o.out+'" stroke-width="'+r1((o.ow-4)/q.k)+'"'));
 h+=pass(q=>[7.5,5.5,3].map(y=>U(q,'y="'+r1(y/q.k)+'" fill="'+o.side+'" stroke="'+o.side+'" stroke-width="'+r1(4.4/q.k)+'"')).join('')+U(q,'fill="'+o.edge+'" stroke="'+o.edge+'" stroke-width="'+r1(4/q.k)+'"')+U(q,'fill="url(#zFa)"'));
 return h;};
/* plaque de laiton ou de parchemin sous le titre, texte en arc */
const ruban=(y,o={})=>{const f=o.f||'url(#zPa)',c=o.c||'#3a1d0a',b=o.b??14,x0=o.x0||88,x1=440-x0;return (o.no?'':mir(220,P('M'+(x1-22)+' '+(y+4)+'L'+(x1+42)+' '+(y-8)+'L'+(x1+28)+' '+(y+10)+'L'+(x1+46)+' '+(y+27)+'L'+(x1-22)+' '+(y+33)+'Z',o.d||'#b98d4e',O(2.6))))+P('M'+x0+' '+y+'C170 '+(y+b)+' 270 '+(y+b)+' '+x1+' '+y+'L'+(x1+4)+' '+(y+30)+'C270 '+(y+30+b)+' 170 '+(y+30+b)+' '+(x0-4)+' '+(y+30)+'Z',f,O(3))+S('M'+(x0+5)+' '+(y+4.5)+'C172 '+(y+4.5+b)+' 268 '+(y+4.5+b)+' '+(x1-5)+' '+(y+4.5)+'M'+(x0+1)+' '+(y+26)+'C172 '+(y+26+b)+' 268 '+(y+26+b)+' '+(x1-1)+' '+(y+26),o.l||'#a8763a',1.3,'opacity=".8"')
 +'<path id="zTp" d="M'+(x0-4)+' '+(y+20.5)+'C170 '+(y+20.5+b)+' 270 '+(y+20.5+b)+' '+(x1+4)+' '+(y+20.5)+'" fill="none"/><text fill="'+c+'" font-size="14.500" font-weight="800" letter-spacing="1.700" text-anchor="middle"><textPath href="#zTp" startOffset="50%">L’ALCHIMIE DE GRAND-MÈRE</textPath></text>';};
/* débordement irisé, repère du chaudron 200 × 212 (bouche en 100,83) */
const P0=(d,o)=>'<path d="'+d+'" style="fill:var(--sf)" '+o+'/>';
const mousse=()=>P0('M33 82C36 74 44 78 47 82C51 77 59 79 62 84C68 80 76 82 79 86C85 83 95 84 100 87C105 83 114 84 120 86C124 81 133 80 137 83C141 78 150 77 153 81C157 77 165 75 167 82C169 89 163 93 158 92C158 98 160 104 157 109C154 113 149 111 148 106C148 101 150 96 146 95C142 98 136 98 133 97C129 102 123 101 120 99C119 106 122 113 119 119C116 125 109 123 109 118C108 111 111 105 107 101C102 104 95 103 91 100C87 104 80 103 77 100C74 102 70 102 67 100C67 107 70 113 67 117C64 122 57 120 57 115C57 109 59 102 55 98C51 99 47 98 45 95C43 100 45 104 42 107C39 109 35 107 36 102C36 98 37 95 35 92C30 90 28 86 33 82Z',O(2))+[[42,83,3.6],[57,85,3],[92,91,3.6],[134,89,3.6],[152,85,3],[115,92,2.4]].map(p=>C(p[0],p[1],p[2],'#fff','opacity=".6"')).join('')+S('M62 105v8M114 107v9M153 97v7','#fff',2,'opacity=".7"');
/* chaudron de départ du jeu (#tvP, dont .tvb est rempli au lancement), posé en (x, sol), largeur w */
const chaud=(x,sol,w)=>{const k=w/200;return G('translate('+r1(x-w/2)+' '+r1(sol-203*k)+') scale('+Math.round(k*1000)/1000+')','<use href="#tvP"/>');};
const vapeur=(x,y,k=1,o=.55)=>G('translate('+x+' '+y+') scale('+k+')',P('M0 0C-30-26 38-52 10-92C-14-124-54-130-38-176C-28-206 14-196 10-232C6-258-22-262-28-290C0-272 30-266 36-228C42-184-12-180-14-154C-14-128 42-124 46-80C48-40 14-26 18 0Z','url(#zVa)','opacity="'+o+'"'));
const VDEF=lg('zVa',[[0,'#fff',0],[.3,'#d8f0ff',.5],[.7,'#e8d0ff',.75],[1,'#ffe0f0',.9]]);

/* neige et déco de Noël : visibles seulement quand body.noel */
const nx=c=>'<g class="tnx">'+c+'</g>',NG=d=>P(d,'#f3f7ff',O(2.2));
const DEFM=''+lg('cMu',[[0,'#e8cfa0'],[.6,'#c9a06c'],[1,'#8e6440']])+lg('cTo',[[0,'#3f5a66'],[.5,'#2f4656'],[1,'#1c2c3c']],'x1="0" y1="0" x2="1" y2=".4"')+lg('cPi',[[0,'#a08a72'],[1,'#5c4836']])+lg('cHe',[[0,'#5f7a48'],[.4,'#38522f'],[1,'#16241a']])+lg('cCh',[[0,'#d8b888'],[1,'#8a6a48']])+rg('cIn',[[0,'#fff0b8'],[.55,'#ffc460'],[1,'#d9782a']])+'<radialGradient id="cVi" gradientUnits="userSpaceOnUse" cx="220" cy="560" r="560"><stop offset=".55" stop-color="#060410" stop-opacity="0"/><stop offset="1" stop-color="#060410" stop-opacity=".6"/></radialGradient>'+rg('cHa',[[0,'#ffc460',.75],[.5,'#ffb04a',.25],[1,'#ffb04a',0]]);
const maison=()=>{let h='';h+=C(196,660,230,'url(#cHa)');
 /* cheminée et fumée */
 h+=P('M286 560V476H322V600Z','url(#cPi)',O(3))+P('M280 466H328V480H280Z','#8a7460',O(2.8))+S('M290 498h12M306 512h12M290 528h10M308 544h12','#4a3626',2,'opacity=".7"');
 /* murs à colombages */
 h+=P('M78 780V566H336V780Z','url(#cMu)',O(3.6))+S('M84 640h20M300 600h26M296 700h30M90 740h16','#a87c4a',2.4,'opacity=".5"');
 h+=P('M74 566H340V582H74Z','url(#zBo)',O(2.8))+P('M78 582H92V780H78ZM322 582H336V780H322Z','url(#zBo)',O(2.6))+P('M92 582L118 612L110 620L92 600ZM322 582L296 612L304 620L322 600Z','url(#zBo)',O(2.4));
 h+=P('M70 758H344V784H70Z','url(#cPi)',O(3))+S('M108 758v26M150 758v26M196 758v26M240 758v26M286 758v26M74 771H340','#4a3626',2,'opacity=".6"');
 /* toit : grand chapeau de sorcière */
 h+=P('M36 590C70 566 104 520 128 470C146 432 150 396 186 372C206 358 236 362 240 378C222 372 212 384 214 402C222 452 268 528 380 588C300 612 110 614 36 590Z','url(#cTo)',O(4));
 const tu=(y,x0,x1)=>{let d='';const n=Math.round((x1-x0)/22),w=(x1-x0)/n;for(let i=0;i<n;i++)d+='M'+r1(x0+i*w)+' '+y+'q'+r1(w/2)+' 13 '+r1(w)+' 0';return d;};
 h+=S(tu(424,150,214)+tu(454,138,224)+tu(486,124,240)+tu(518,104,262)+tu(550,82,300)+tu(576,60,344),'#16222e',2.6,'opacity=".8"')+S('M52 588C84 564 114 520 138 470C154 434 160 402 190 382','#9fc0c8',3,'opacity=".55"')+P('M36 590C70 580 330 578 380 588C376 600 366 606 350 606C260 616 130 616 60 606C46 604 38 598 36 590Z','#263a48',O(3.2))+P('M134 458C160 470 196 470 222 456L228 472C200 488 156 488 126 474Z','#a8323f',O(2.8))+P('M166 461H192V485H166Z','url(#zLa)',O(2.4))+P('M172 467H186V479H172Z','#7a2430',O(1.6))+star4(242,372,13,'#ffe9a0')+C(242,372,22,'url(#zHl)');
 h+=nx(NG('M40 588C70 578 330 576 376 586Q379 594 370 593Q360 601 349 593Q338 604 322 594Q306 606 290 595Q270 604 254 595Q236 608 216 596Q196 606 178 596Q160 607 142 596Q122 605 106 596Q92 604 78 595Q62 602 52 594Q40 596 40 588Z')+NG('M146 428C146 400 156 378 184 367C206 358 234 362 241 376C224 370 210 378 200 390Q192 402 182 398Q176 410 166 408Q160 422 146 428Z')+NG('M278 467Q278 458 288 459Q304 452 320 459Q330 458 330 467Q321 475 312 468Q304 476 296 469Q286 475 278 467Z')
  +[62,92,122,152,262,292,322,352].map((x,i)=>C(x,607,3.6,['#ff6a6a','#ffd76a','#8fe08a','#8fc8ff'][i%4],O(1.4))).join(''));
 h+=G('translate(110 536)',C(0,0,30,'url(#cHa)')+P('M-13 14V-4Q0-20 13-4V14Z','url(#cIn)',O(2.8))+S('M0-14V14M-13 2H13',K,2.2))+G('translate(262 536)',C(0,0,30,'url(#cHa)')+P('M-13 14V-4Q0-20 13-4V14Z','url(#cIn)',O(2.8))+S('M0-14V14M-13 2H13',K,2.2));
 /* fenêtre ronde : on y voit déjà le labo */
 h+=C(196,666,96,'url(#zOm)')+'<g clip-path="url(#cCl)">'+C(196,664,80,'url(#cIn)')+P('M110 600H290V608H110Z','#8a4f22','opacity=".55"')+[[128,24,'#a8323f'],[141,30,'#2f6a58'],[154,22,'#33405e'],[222,28,'#6a4a8a'],[235,22,'#a8323f'],[248,30,'#2f6a58']].map(q=>Rr(q[0],600-0+30-q[1]+0,11,q[1],1.500,q[2],O(1.6)+' opacity=".75"')).join('')+P('M110 630H290V637H110Z','url(#zBo)',O(1.8))+C(196,680,66,'url(#zHb)')+vapeur(188,690,.26,.8)+chaud(196,742,96)+P('M130 580L156 580L110 750L70 750Z','#fff','opacity=".14"')+'</g><circle cx="196" cy="664" r="81" fill="none" stroke="'+K+'" stroke-width="18"/><circle cx="196" cy="664" r="81" fill="none" stroke="url(#aCa)" stroke-width="12.500"/><circle cx="196" cy="664" r="76" fill="none" stroke="#ffe9b8" stroke-width="1.200" opacity=".6"/>'+Array.from({length:14},(_,i)=>{const t=i/14*6.2832+.22;return C(r1(196+81*Math.cos(t)),r1(664+81*Math.sin(t)),2.600,'#ffe9b8',O(1.3,'#5a2f10'));}).join('');
 /* jardinière */
 h+=P('M136 752H256L250 772H142Z','url(#zBo)',O(2.6))+[146,162,178,194,210,226,244].map((x,i)=>S('M'+x+' 752v-9','#4f8a3f',2.4)+C(x,742,4.600,['#e8597a','#ffd76a','#8fc8f0'][i%3],O(1.4))+C(x,742,1.500,'#fff6d0')).join('');
 /* appentis et porte */
 h+=P('M336 780V640H412V780Z','url(#cPi)',O(3.4))+S('M344 662h16M384 676h18M342 730h12M396 744h12M388 700h14','#4a3626',2.200,'opacity=".6"')+P('M322 644C340 634 356 612 366 596C384 614 404 634 430 646C400 656 350 656 322 644Z','url(#cTo)',O(3.4))+S('M350 628q8 8 16 0q8 8 16 0M340 641q9 8 18 0q9 8 18 0q9 8 18 0','#16222e',2.200,'opacity=".8"')
  +P('M352 780V704Q374 676 396 704V780Z','#8a4f28',O(3.2))+S('M363 698V778M374 690V778M385 698V778',K,1.6,'opacity=".6"')+P('M352 716H366M352 758H366','none',O(3))+C(389,742,3.200,'url(#zLa)',O(1.6))+C(374,712,7,'url(#cIn)',O(2.2))+S('M374 705v14M367 712h14',K,1.4)+nx(NG('M322 644C340 634 356 612 366 596C384 614 404 634 430 646Q420 652 410 645Q400 652 390 641Q382 648 372 636Q362 646 352 639Q342 648 322 644Z')+'<circle cx="374" cy="712" r="10" fill="none" stroke="'+K+'" stroke-width="8"/><circle cx="374" cy="712" r="10" fill="none" stroke="#4f8a3f" stroke-width="5" stroke-dasharray="4 1.200"/>'+[0,1.26,2.5,3.8,5].map(t=>C(r1(374+10*Math.cos(t)),r1(712+10*Math.sin(t)),1.900,'#e0394a')).join('')+P('M374 722L366 717V728ZM374 722L382 717V728Z','#c8344a',O(1.3)));
 h+=S('M412 660H430',K,4.600)+S('M412 660H430','#8a6a40',2)+lanterne(430,660,.72);
 return h;};
const ci=(x,y,k)=>G('translate('+x+' '+y+') scale('+k+')',P('M-3-24Q-6-34 4-36L7-31Q2-31 4-24Z','#5f7a3a',O(2/k))+E(-11,-12,11,12,'#d9701f',O(2.2/k))+E(11,-12,11,12,'#d9701f',O(2.2/k))+E(0,-12,10,13.5,'#f08a2e',O(2.2/k))+E(-3,-17,3,5,'#ffc27a','opacity=".7"'));
const mu=(x,y,k)=>G('translate('+x+' '+y+') scale('+k+')',P('M-4 0C-6-8-4-12-3-16H4C5-12 6-8 5 0Z','#f4e6cc',O(2/k))+P('M-15-13C-14-26-6-30 1-30C9-30 16-24 16-13C6-9-6-9-15-13Z','#c8453a',O(2.2/k))+C(-5,-20,2.6,'#fff4e0')+C(6,-18,2,'#fff4e0')+C(1,-25,1.6,'#fff4e0'));

/* petit paquet de Noël : milieu du bas en (x, y) */
const pq=(x,y,w,h,c,n)=>Rr(x-w/2,y-h,w,h,1.5,c,O(2))+P('M'+(x-w*.11)+' '+y+'V'+(y-h)+'H'+(x+w*.11)+'V'+y+'Z',n)+S('M'+(x-w/2)+' '+(y-h*.55)+'H'+(x+w/2),n,h*.16)+P('M'+x+' '+(y-h)+'q-8-9-9-2q1 3 9 2q8-9 9-2q-1 3-9 2Z',n,O(1.3));

/* ---------- mise en couches ---------- */
/* couche fixe : occupe exactement l’écran (ce qui dépasse n’est pas gardé en mémoire), même échelle que le cadre */
const layer=(cls,body)=>'<svg class="sl '+cls+'" viewBox="0 0 440 956" preserveAspectRatio="xMidYMax meet">'+body+'</svg>';
const pos=(x,y,w,h)=>'left:'+r1(x/4.4)+'%;top:'+r1(y/9.56)+'%;width:'+r1(w/4.4)+'%;'+(h?'height:'+r1(h/9.56)+'%;':'');
/* élément animé dessiné dans ses propres unités, ou (boite) dans le repère du cadre */
const bit=(cls,x,y,w,h,body,st='',vb)=>'<svg class="'+cls+'" viewBox="'+(vb||'0 0 '+w+' '+h)+'" style="'+pos(x,y,w)+st+'">'+body+'</svg>';
const boite=(cls,x,y,w,h,body,st='')=>bit(cls,x,y,w,h,body,st,x+' '+y+' '+w+' '+h);
/* la scène de papier est dessinée à 100 % puis réduite pour laisser voir le livre autour */
const SC=.925,TX=16.5,TY=39,A1=c=>G('translate('+TX+' '+TY+') scale('+SC+')',c);
const OR='#e9b85c';

/* 0. dégradés et dessins partagés par les couches : jamais cachés */
const defs=()=>'<svg class="tdf" width="0" height="0"><defs>'+DEF+MDEF+VDEF+DEFM+CIEL('dCi',250,650)+CIEL('bCi',330,640)+rg('bBr',[[0,'#ffc070',.42],[1,'#ffc070',0]])
 +lg('aCa',[[0,'#ffe9b0'],[.3,'#d9a24e'],[.6,'#8a5312'],[1,'#e0b05a']],'x1="0" y1="0" x2="1" y2="1"')+lg('bCu',[[0,'#9c3a34'],[.35,'#7c2628'],[1,'#4a1218']],'x1="0" y1="0" x2="1" y2="1"')+rg('bCr',[[0,'#d06a50',.55],[1,'#d06a50',0]])+lg('bDo',[[0,'#3a0d12'],[.4,'#8c3230'],[1,'#4e151a']],'x1="0" y1="0" x2="1" y2="0"')+lg('bPg',[[0,'#f6e6bd'],[1,'#c39a5a']])
 +lg('dPg',[[0,'#e9d2a0'],[.5,'#fbf0d2'],[1,'#d9b87c']],'x1="0" y1="0" x2="1" y2="0"')+lg('dCu',[[0,'#8c3230'],[1,'#4a1218']])+rg('dLu',[[0,'#fff4c8',.95],[.5,'#ffe09a',.4],[1,'#ffd98a',0]])
 +'<clipPath id="cCl"><circle cx="196" cy="664" r="75"/></clipPath><clipPath id="bCl"><circle cx="232" cy="500" r="130"/></clipPath><clipPath id="dCl"><path d="'+AR+'"/></clipPath>'
 +'<g id="tvL">'+loin()+'</g><g id="tvD">'+drag()+'</g><g id="tvP"><g class="tvb"></g><ellipse cx="100" cy="83" rx="64" ry="13" style="fill:var(--sf)"/>'+E(88,79,30,4,'#fff','opacity=".45"')+mousse()+'</g></defs></svg>';
const AR='M10 800V482A210 210 0 0 1 430 482V800Z';

/* 1. la bibliothèque de grand-mère et la table */
const fond=()=>{seed(5);let h=E(220,520,430,420,'url(#bBr)');
 const et=(y,a)=>P('M-900 '+y+'H1340V'+(y+11)+'H-900Z','url(#zBf)',O(2))+a,bk=(x,y,w,hh,c)=>Rr(x,y-hh,w,hh,2,c,O(1.8))+S('M'+(x+3)+' '+(y-hh+9)+'h'+(w-6)+'M'+(x+3)+' '+(y-9)+'h'+(w-6),OR,1.4,'opacity=".7"');
 const rang=(y,x0,x1)=>{let a='',x=x0;const cc=['#6a2430','#2f4a3a','#33405e','#6b4a1e','#4a2f58','#7a3a22'];let i=Math.round(R(0,5));while(x<x1){const w=R(12,21);a+=bk(r1(x),y,r1(w),r1(R(44,66)),cc[i++%6]);x+=w+1;}return a;};
 h+='<g opacity=".5">'+et(116,rang(116,-120,120)+rang(116,330,560))+et(300,rang(300,-120,8)+rang(300,432,560))+et(480,rang(480,-120,4)+rang(480,436,560))+et(660,rang(660,-120,4)+rang(660,436,560))+'</g>';
 /* grands écrans : les livres se répètent plus loin */
 h+=nx(['M-900 126','M-900 310'].map((d,i)=>{const y=i?310:126;let g='',b='';for(let x=-900;x<1340;x+=80){g+='M'+x+' '+y+'q40 24 80 0';for(let t=.12;t<1;t+=.16)b+='M'+r1(x+80*t)+' '+r1(y+4*12*t*(1-t))+'l-5 7M'+r1(x+80*t)+' '+r1(y+4*12*t*(1-t))+'l5 7';}return S(g,'#2f5a34',7)+S(b,'#4f8a4a',3)+S(g,'#6fae5a',2,'stroke-dasharray="2 7"')+Array.from({length:28},(_,k)=>C(-860+k*80,y+13,3.2,['#e0394a','#ffd76a'][k%2],O(1.2))).join('');}).join(''));
 h+=P('M-900 744H1340V1000H-900Z','url(#zBf)',O(3))+P('M-900 744H1340V782H-900Z','url(#zBo)',O(2.6))+S('M-900 748.5H1340','#f0c896',1.8,'opacity=".6"')+S('M-200 764H-60M480 770h160M-300 850H-90M20 852h120M300 846h90M500 866H700M-200 930H-60M480 936h100','#2d1506',1.6,'opacity=".4"');
 h+=bougie(-34,772,64,17,100)+bougie(-12,780,32,14,56)+bougie(476,776,52,16,96)+bougie(417,300,24,12,54);
 return layer('s1',h);};
const flammes=()=>flamme(-34,772,64,-.1)+flamme(-12,780,32,-.25)+flamme(476,776,52,-.18)+flamme(417,300,24,-.05);

/* 2. le grimoire fermé : dos et tranche, couverture qui tourne, sangle et sa plaque de chargement */
const ferme=()=>{seed(5);let b=E(226,842,236,16,'url(#zOm)')+P('M44 90H410Q424 90 424 104V826Q424 838 410 838H44Z','#4a1218',O(4))+P('M44 98H415V829H44Z','url(#bPg)',O(2.4))+S('M417.5 108V820M50 832H410','#a87c40',1.4)+S('M411.5 100V826','#a87c40',1.2,'opacity=".7"')
  +P('M30 74H60V822H30Q14 822 14 806V90Q14 74 30 74Z','url(#bDo)',O(4))+[150,330,560,650].map(y=>P('M11 '+y+'Q36 '+(y+7)+' 62 '+y+'V'+(y+17)+'Q36 '+(y+24)+' 11 '+(y+17)+'Z','url(#bDo)',O(2.6))+S('M15 '+(y+4)+'Q36 '+(y+10)+' 58 '+(y+4)+'M15 '+(y+15)+'Q36 '+(y+21)+' 58 '+(y+15),OR,1.5,'opacity=".85"')).join('');
 let c=P('M60 74H396Q410 74 410 88V808Q410 822 396 822H60Z','url(#bCu)',O(4))+E(230,300,178,220,'url(#bCr)');
 c+=Rr(76,90,320,716,12,'none','stroke="#8a5312" stroke-width="5.5"')+Rr(76,90,320,716,12,'none','stroke="'+OR+'" stroke-width="2.6"')+Rr(85,99,302,698,8,'none','stroke="'+OR+'" stroke-width="1.2" opacity=".8"');
 const vd='M96 700C104 660 132 660 134 684C134 698 116 698 118 686M96 700C136 706 150 730 138 746C130 756 118 746 126 738M150 760C176 752 186 766 176 774';
 c+=G('translate(16 0)',mir(220,S(vd,'#8a5312',5)+S(vd,OR,2.4)));
 const coin=P('M0 0H62Q58 16 44 20Q46 34 32 34Q34 46 20 44Q16 58 0 62Z','url(#zLa)',O(2.8))+P('M8 8H44Q40 14 32 15Q33 25 24 25Q25 33 15 32Q14 40 8 44Z','none','stroke="#8a5312" stroke-width="1.6"')+C(15,15,5.5,'#7fd8f0',O(2))+C(13.5,13,1.8,'#fff')+C(48,8,2.3,'#fff0b8',O(1.2))+C(8,48,2.3,'#fff0b8',O(1.2));
 c+=G('translate(410 74) scale(-1 1)',coin)+G('translate(410 822) scale(-1 -1)',coin)+G('translate(62 74)',coin)+G('translate(62 822) scale(1 -1)',coin);
 c+=mir(232,star4(100,322,9,OR)+star4(116,342,4,OR)+C(98,346,2,OR)+P('M126 306A9 9 0 1 0 137 317A7.5 7.5 0 0 1 126 306Z',OR)+C(94,372,1.8,OR)+star4(92,392,5,OR)+star4(98,612,6,OR)+C(92,596,1.8,OR)+C(108,628,1.8,OR));
 /* hublot */
 let v=P('M80 340H390V660H80Z','url(#bCi)');const st=[[],[]];for(let i=0;i<50;i++)st[i%2].push([R(110,356),R(376,520)]);
 v+=dots(st[0],'#fff',1.2,.8)+dots(st[1],'#ffeecb',1.8,.7)+lune(232,462,64)+'<use href="#tvL" transform="translate(114 252) scale(.54 .5)"/>'+lac(552,232,.7)+P('M80 660V566Q120 556 160 590T240 640Z','#26284e')+P('M390 660V570Q340 560 300 592T230 640Z','#26284e')+P([112,126,142,160].map((x,i)=>pine(x,576+i*8,48-i*4)).join('')+[352,336,320,302].map((x,i)=>pine(x,580+i*8,46-i*4)).join(''),'#171a38')+'<use href="#tvD" transform="translate(108 220) scale(.565)"/>';
 let u=C(232,503,150,'#2a070b','opacity=".55"')+'<g clip-path="url(#bCl)">'+v+P('M140 360L180 360L110 640L60 640Z','#fff','opacity=".07"')+'</g><circle cx="232" cy="500" r="137" fill="none" stroke="'+K+'" stroke-width="24"/><circle cx="232" cy="500" r="137" fill="none" stroke="url(#aCa)" stroke-width="18"/><circle cx="232" cy="500" r="129.5" fill="none" stroke="#fff0c0" stroke-width="1.4" opacity=".6"/><circle cx="232" cy="500" r="141" fill="none" stroke="#7a4a12" stroke-width="1.2" opacity=".7"/>'+Array.from({length:16},(_,i)=>{const t=i/16*6.2832+.196;return C(r1(232+137*Math.cos(t)),r1(500+137*Math.sin(t)),3.3,'#fff0b8',O(1.5,'#5a2f10'));}).join('')+[0,90,180,270].map(a=>{const t=a*Math.PI/180;return G('translate('+r1(232+137*Math.cos(t))+' '+r1(500+137*Math.sin(t))+') rotate('+a+')',P('M0-11L8 0L0 11L-8 0Z',a%180?'#ff8ab8':'#7fd8f0',O(2.2))+P('M0-11L-8 0L0 0Z','#fff','opacity=".45"'));}).join('');
 u+=C(232,560,80,'url(#zHb)','opacity=".6"')+vapeur(214,560,.5,.6)+chaud(232,668,150)+[[212,542,4.5],[246,536,3.5],[258,548,5]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+p[2]+'" style="fill:var(--sf)" '+O(1.2)+'/>').join('');
 c+=G('translate(-16.24 -44.5) scale(1.07)',u);
 const sg=P('M10 716H232V764H10Z','#5a3014',O(3))+S('M12 722.5H232M12 757.5H232','#d8a868',1.5,'stroke-dasharray="7 5" opacity=".8"'),sd2=P('M232 716H424V764H232Z','#5a3014',O(3))+S('M232 722.5H404M232 757.5H404','#d8a868',1.5,'stroke-dasharray="7 5" opacity=".8"')+P('M404 708H432V772H404Z','url(#zLa)',O(2.6))+C(418,722,3,'#8a5312',O(1.3))+C(418,758,3,'#8a5312',O(1.3));
 const pl=Rr(112,710,240,60,14,'url(#zBf)',O(3))+Rr(118,716,228,48,10,'url(#zLa)',O(2.4))+S('M130 720.5H334','#fffbe6',1.8,'opacity=".7"')+[[126,724],[338,724],[126,756],[338,756]].map(p=>C(p[0],p[1],2.6,'#b98030',O(1.2))).join('');
 return '<div class="tfe">'+boite('tpg',8,70,420,790,b)+'<i class="tlu" style="'+pos(64,98,350,728)+'"></i>'+boite('tco',57,70,357,756,c)+boite('tsa g',8,712,226,56,sg)+boite('tsa d',230,704,206,72,sd2)+'<div class="tpl" style="'+pos(110,708,244,64)+'">'+bit('',0,0,244,64,pl,'left:0;top:0;width:100%;','110 708 244 64')+'<div class="sbar"><b></b></div><div class="smsg">Allumage des bougies…</div></div></div>';};

/* 3. le livre ouvert et la scène de papier */
const ouvert=()=>{seed(5);
 let l=E(220,884,262,24,'url(#zOm)');
 const cuir=P('M220 800C160 762 60 756 6 768L-34 876C40 862 160 866 220 898Z','url(#dCu)',O(3.4))+S('M-26 868C44 855 160 858 218 889',OR,1.8,'opacity=".8"')+P('M-34 876L-26 853L-6 850Q-8 862 4 869Z','url(#zLa)',O(2.2));
 const page=[[0,10],[0,6.5],[0,3]].map(q=>P('M220 '+(790+q[1])+'C170 '+(758+q[1])+' 76 '+(752+q[1])+' 20 '+(764+q[1])+'L-16 '+(860+q[1])+'C56 '+(844+q[1])+' 164 '+(850+q[1])+' 220 '+(881+q[1])+'Z','#cda566',O(1.3,'#7a5226'))).join('')+P('M220 790C170 758 76 752 20 764L-16 860C56 844 164 850 220 881Z','url(#dPg)',O(2.6));
 const txt=[0,1,2,3,4,5].map(i=>{const t=.12+i*.15,x0=36-36*t,y0=764+96*t;return S('M'+r1(x0)+' '+r1(y0-1)+'C'+r1(80-20*t)+' '+r1(752+92*t)+' 164 '+r1(758+92*t)+' 206 '+r1(781+92*t),'#a07c4a',1.7,'opacity=".75" stroke-dasharray="'+[26,9,14,7].map(v=>v+i*2).join(' ')+'"');}).join('');
 l+=mir(220,cuir+page+txt)+P('M220 790C212 784 204 780 198 778L202 872C210 875 216 878 220 881C224 878 230 875 238 872L242 778C236 780 228 784 220 790Z','#7a5226','opacity=".28"')+S('M220 790V881','#7a5226',1.8)+E(220,786,250,64,'url(#dLu)');
 /* ciel de papier */
 const n2='stroke-linejoin="round"';let a=P(AR,'none','stroke="#0a0300" stroke-width="20" opacity=".35"')+P(AR,'#fbf0d2','stroke="'+K+'" stroke-width="17" '+n2)+P(AR,'none','stroke="#f3dfae" stroke-width="11" '+n2);
 let v=P('M0 240H440V810H0Z','url(#dCi)');const st=[[],[],[]];for(let i=0;i<110;i++)st[i%3].push([R(14,426),R(280,540)]);v+=dots(st[0],'#fff',1.2,.8)+dots(st[1],'#ffeecb',1.9,.7)+dots(st[2].filter((_,i)=>i%2),'#fff',2.5,.85)+star4(58,430,7,'#fff',.9)+star4(96,346,6,'#fff',.85)+star4(352,330,5,'#fff',.8);
 v+=lune(222,418,98)+'<use href="#tvL" transform="translate(20 66) scale(.92 .9)"/>'+lac(612,235,1)+P('M-20 800V666Q60 636 150 668T300 664T460 654V800Z','#26305a')+P([18,38,60,86,336,358,384,408,428].map((x,i)=>pine(x,676-(i%3)*4,72+i%4*13)).join(''),'#171f3e');
 a=A1(a+'<g clip-path="url(#dCl)">'+v+'</g>'+P(AR,'none',O(2.4)));
 const f=(x,y)=>[TX+SC*x,TY+SC*y],q0=f(10,272),q1=f(430,800);
 /* dragon : corps et ailes séparés pour battre, centré sur 220 puis décalé */
 const D=.74*SC,DX=x=>220+(x-220)*D,DY=y=>TY+SC*(68+.74*y);
 const [wing,body,eyes]=dragP();
 const dr='<div class="ttb">'+bit('ttw',DX(234),DY(304),158*D,112*D,wing,'','0 0 158 112')+'<div class="flp">'+bit('ttw',DX(234),DY(304),158*D,112*D,wing,'','0 0 158 112')+'</div>'+bit('ttbd',DX(176),DY(318),88*D,226*D,body,'','0 0 88 226')+bit('tteye',DX(176),DY(318),88*D,226*D,eyes,'','0 0 88 226')+'</div>';
 /* fumée de la cheminée */
 const sm=(c)=>bit('ttv '+c,TX+SC*(22+.8*296)-20,TY+SC*(164+.8*470)-134,40,136,G('translate('+(c==='a'?20:20)+' 134) scale('+(c==='a'?'':'-')+'.459 .459)',vapeur(0,0,1,.85)));
 /* colline découpée, sapins, maison */
 const pap=(d,f)=>P(d,'none','stroke="'+K+'" stroke-width="10" '+n2)+P(d,f,'stroke="#f3dfae" stroke-width="5.5" '+n2)+P(d,f);
 const sap=(x,y,t,f)=>pap(pine(x,y,t),f)+S('M'+r1(x-t*.1)+' '+r1(y-t*.12)+'l'+r1(t*.1)+' '+r1(t*.05)+'l'+r1(t*.1)+' '+r1(-t*.05)+'M'+r1(x-t*.07)+' '+r1(y-t*.42)+'l'+r1(t*.07)+' '+r1(t*.05)+'l'+r1(t*.07)+' '+r1(-t*.05),'#9ab868',2,'opacity=".5"')
  +nx(G('translate('+x+' '+y+') scale('+t/100+')',NG('M0-101L15-63Q8-58 3-66Q-4-56-15-63Z')+NG('M9-61L25-28Q16-24 11-32Q2-22-5-32Q-14-22-25-28L-9-61Q0-54 9-61Z')));
 const s2=A1(sap(38,772,104,'#2f4f3a')+sap(70,782,76,'#38603f')+sap(406,772,112,'#2f4f3a')+sap(376,784,70,'#38603f'));
 const hi=A1(pap('M22 806C60 772 130 764 220 764C310 764 384 772 420 806C360 832 300 838 220 838C140 838 78 832 22 806Z','url(#cHe)')+S('M34 803C72 776 136 769 220 769C304 769 372 776 408 803','#b4d080',2.4,'opacity=".6"')+nx(P('M30 804C68 774 132 767 220 767C308 767 374 774 412 804C392 812 376 798 352 804C330 812 306 800 282 806C250 814 214 800 184 807C154 814 130 800 104 806C78 812 52 800 30 804Z','#f3f7ff','opacity=".95"')));
 const ma=A1(G('translate(22 164) scale(.8)',maison())+P('M302 791H342C346 806 300 812 270 822L240 836H176C196 816 296 812 302 791Z','url(#cCh)','opacity=".95"')+[[324,798,13,3.5],[300,807,15,4.5],[262,815,17,5],[228,826,19,5.5]].map(p=>E(p[0],p[1],p[2],p[3],'#b89a74',O(1.6,'#5a4028'))).join('')+'<g class="tna">'+ci(98,806,.85)+ci(119,811,.62)+'</g>'+nx(pq(86,808,26,20,'#a8323f','#f0c050')+pq(108,812,18,15,'#2f6a58','#f3dfae')+pq(92,789,14,12,'#33405e','#e8b85a'))+mu(352,806,.62)+mu(364,811,.46));
 let tw='';for(const [x,y,s,dl] of [[388,392,18,0],[128,452,12,.9],[330,300,11,1.6]]){const p=f(x,y);tw+=bit('ttt',p[0]-s/2,p[1]-s/2,20,20,star4(10,10,10,'#fff'),'width:'+r1(s/4.4)+'%;animation-delay:-'+dl+'s');}
 return '<div class="tpp">'+boite('tlv',-40,740,520,170,l)+'<div class="tar" style="'+pos(q0[0]-9,q0[1]-9,q1[0]-q0[0]+18,q1[1]-q0[1]+18)+'">'+bit('',0,0,440,1,a,'left:0;top:0;width:100%;',[r1(q0[0]-9),r1(q0[1]-9),r1(q1[0]-q0[0]+18),r1(q1[1]-q0[1]+18)].join(' '))+'<div class="nxsp"></div></div><div class="tft">'+tw+dr+sm('a')+sm('b')+'</div>'+boite('tsp',14,630,412,152,s2)+boite('tho',26,738,392,86,hi)+boite('tma',40,430,360,388,ma)+'</div>';};
/* morceaux du dragon pour les ailes qui battent */
const dragP=()=>{const d=drag(),i=d.indexOf('<g transform="translate(176 318)"'),w=d.slice(d.indexOf('>',d.indexOf('translate(234 304)'))+1,d.indexOf('</g><g transform="translate(440 0)')),b=d.slice(d.indexOf('>',i)+1,-4),k=b.indexOf('<path d="M48 50C52 44');return[w,b.slice(0,k),b.slice(k)];};

const build=()=>{
 /* familiers : dx, dy = place pendant que le livre est fermé, par rapport à leur place finale */
 const pet=(ic,st,x,y,w,dl,c='',dx=0,dy=0)=>'<div class="tmv'+(dx||dy?' go':'')+'" style="'+pos(x-w/2,y-w*.95,w)+(dx||dy?'--dx:'+dx+';--dy:'+dy+';':'')+'"><i class="spt'+c+'" data-p="'+ic+','+st+'" style="--dl:'+dl+'s"></i></div>';
 let em='';seed(21);for(let i=0;i<12;i++)em+='<i style="left:'+r1(R(18,82))+'%;--d:'+R(3.4,6).toFixed(1)+'s;--w:'+Math.round(R(-60,60))+'px;animation-delay:-'+R(0,6).toFixed(1)+'s;width:'+r1(R(2.4,4.6))+'px"></i>';
 const omb=E(52,887,54,8,'url(#zOm)')+E(390,891,58,8,'url(#zOm)')+E(140,860,25,4.5,'url(#zOm)');
 return '<div class="scn">'+defs()+'<i class="tmu"></i>'+fond()+flammes()+ouvert()+ferme()+boite('tom',-10,850,470,52,omb)
  +pet('powl',1,36,303,62,.35,'',306,-225)+pet('pfairy',1,92,548,56,.6,' fly',-32,92)+pet('pimp',1,140,859,56,.5)+pet('pkit',1,52,886,112,.4)+pet('pdrake',1,390,890,120,.45)
  +'<h1 class="stit" aria-label="Ça mijote !" style="top:'+r1(44/9.56)+'%"><svg viewBox="0 44 440 240">'+G('translate(17.6 13) scale(.92)',logo({y1:112,y2:212,ow:18})+'<g class="ttl" style="animation-delay:.6s">'+ruban(236)+'</g>')+'</svg></h1></div><div class="semb">'+em+'</div>';};
const net=t=>t.replace(/-?\d+\.\d{2,}(?=[\s"',;)%A-Za-z-])/g,m=>String(Math.round(+m*100)/100)).replace(/ \/>/g,'/>').replace(/ >/g,'>');
const html=net(build());
module.exports={html,K,seed,R,r1,lg,rg,P,S,C,E,Rr,G,mir,O,star4,dots,pine,DEF,MDEF,VDEF,CIEL,lune,loin,lac,vapeur,mousse,net};
if(require.main===module){const F=__dirname+'/master.txt';if(process.argv.includes('--ecrire')){let s=fs.readFileSync(F,'utf8');const a=s.indexOf('<!--TITRE-->'),b=s.indexOf('<!--/TITRE-->');if(a<0||b<0)throw Error('repères introuvables');fs.writeFileSync(F,s.slice(0,a+12)+html+s.slice(b));console.log('scène remplacée',html.length);}else{fs.writeFileSync('/tmp/titre.html',html);console.log(html.length);}}
