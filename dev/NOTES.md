# Mémo technique « Ça mijote ! »

## ÉTAT ACTUEL (6.1 en bêta, 22/12 ; refonte 3.0 du 19/12 puis ajouts listés ci-dessous, du plus récent au plus ancien) — à lire d’abord, le reste du fichier est l’historique
- **6.1** : familiers redessinés. `PF` = outils de dessin (contour `K`, dégradés, œil, plume, aile, tentacule…), `PFD[icône](stade)` = dessin, tous **de face** (demande de l’utilisateur ; têtes réutilisables `df` dragon, `lf` serpent de mer, `ef` aigle, `hf` cheval), `FIT` = cadrage mesuré par `dev/cadre.js`, `petSym(ic,st)` crée le `<symbol>` dans `#pvdefs` à la première utilisation (stade 0 au démarrage), `petSVG(i,st)` l’affiche, `petNow(i)` = forme actuelle. `PFN` = noms des formes, `PCH` = teinte chromatique (variable CSS `--ch`). `evoShow(i,ancienStade)` = page d’évolution (`#evm`, classes `a` puis `b`, minuterie, jamais `animationend`). Les symboles `i-p…` ne sont plus dans le HTML : ne pas les chercher là.
- **Fluidité** : jamais de `filter` (ombre portée, teinte) sur un élément qui bouge, ni sur son parent : le flou est recalculé à chaque image, même en effets réduits. Mettre la couleur dans le dessin et le halo en dégradé (`.gstar:before`). Pour comparer deux versions, mesurer le temps processeur par image (médiane de 5 passages), pas seulement les images/s, plafonnées à 60 et très variables.
- **6.0** : fenêtres redessinées en boucle → toujours vérifier `touchBusy()` avant (sinon touchers perdus et défilement coupé). Combat : ajouter un adversaire = une ligne dans `BFM` ; une ruse = `RUSE` + `RT` (`i` début, `t` instant, `h` coup → multiplicateur, `z` nettoyage, `bfOk/bfKo`). `fightStart` attend `bfGo()` (sauf Tour déjà vue) ; kinds `g t c x`. Commandes : `OT` (nouveau type = une entrée ; `S.dq.q[].id` doit exister sinon retirage). Carnet : `nbAdd(id)` page précise, `nbFind(proba, force)` page au hasard des mondes atteints ; les listes `NB…` ne s’allongent qu’à la fin. Fêtes : `feteK()` (−1 hors week-end, forcée par `S.fetX`), `ftAdd(source,n)` plafonné par source. Petits bonus réunis dans `bon6(k)` (t p s o b g). `incMs()` = durée d’un œuf, `exM()` = départs par jour. Colosse : `cbS()` état de la semaine, `cbClean()` obligatoire sur tout ce qui vient des autres joueurs. Test t600.
- **5.0** : spécialités (`sOn(k)`, `spTap spOff spPet spMag`) et cycles (`S.cy`, `cp(k)`, `wmd(k)`, `cyGo`), détails au JOURNAL du 21/12.
- **4.0** : branche « Merveilles » (`mv1`–`mv5`, effets `kegg kgr kxp kse kci`, `mvTick`), détails au JOURNAL du 21/12.
- **3.9** : `o.pk` = production SANS boost ; pour calibrer selon la vraie puissance, utiliser `bAvg()`/`bF()`. Coffres `chMul()` dans `mult()`. `uaRef()` = éclats d’une Ultra Ascension. Combo effectif : `cmR()`.
- **3.8** : enchantements des objets de monde (14–19) dans `ENC0`/`ENO` ; tout nouvel objet doit y avoir sa ligne ; `enVis()` = lignes affichées ; `bsDm()` = dégâts aux boss.
- **3.7** : PV des boss Abysses ×3 et Cosmos ×2,5 : `SHP` (6e37, 1.5e41) et `PPBW` (facteur par monde appliqué à `PPB`).
- **3.3** : heures d’alchimie → **points d’alchimie** : `PAS` (sources, quotas `q`), `paGain(src,v)`, `paDay()`, `paPlace()`, `paBuy()` (300×DWF ×2/achat, 3/jour), savoirs `SAV`/`savL`/`savBuy` (gm, perTap, durée des étoiles). `S.sag` = points placés (cumulés), épreuves `['pa',PAR[i]]`. `sagTick` donne des points (1/h, 2/h en jeu ; absence : jours passés en entier, aujourd’hui sous quota). `sagBonus` donne des points. Simulateur adapté (le bot place tout).
- **3.2** : combo `CMS/cmK/cm` jusqu’à ×5 (`cmb` = −8 % de taps/niv) ; super étoile `sst` (les 5 sortes d’étoiles actives → `evM` ×2 pendant 30 s, attente 3 min, `superStar`) ; furie `FYM=1.5`, `FYMAX=10`/monde, la 10e met `S.sag` au niveau du prochain grade à heures.
- **3.1** : familiers dessinés selon l’éveil par `petSVG(i,st)` (dessins remplacés en 6.1) ; roue en écran plein (`renderW`, `wheelSVG` 300×300, `WNM`/`WIC`, `wPop`) ; messages du labo dans `#tlab` posé sur `#goal` (un seul à la fois), HUD sur une ligne.
- Base 2.14 (section suivante) + refonte 3.0 en 3 lots (demande de l’utilisateur du 19/12, branche `claude/project-thread-h62n8p`).
- **Hors ligne** : `offline(from)` met le gain de côté dans `S.offP` (sauvegardé) ; versé par `offPay()` au clic sur « Encaisser » (compteur qui défile `scRoll/scoreTx`). Heure de départ = `S.hid` (posé quand la page passe cachée) ou `T_LOAD` (lu AVANT toute sauvegarde du démarrage : `checkQuests()` sauvegardait et remettait `S.t` à maintenant → gains perdus). Retour d’arrière-plan sans rechargement → même calcul. La boucle ne verse plus rien quand la page est cachée. Le simulateur appelle `offPay()` après `offline()`.
- **Ascension automatique supprimée** (`AUTO` sans `reb`, `autoReb` retiré, `S.auto.reb/rebM` effacés) : elle remettait l’élixir à zéro 45 s après un retour.
- **Étoiles** : toujours additives entre elles et avec les autres boosts (`evM` ; option B toujours écartée). HUD `#hud` : un badge par étoile active + « cumulées : gains ×N » + combo (toucher = détail). Toasts : 2 max, 2 lignes max ; plus de toast au lancement d’un sort.
- **Combo** : `cm()=min(cmCap(),1+floor(combo/5)/10)`, `cmCap()=2+0,2×ash('cmb')` (« Maître du rythme », boutique d’éclats, max ×3).
- **Sortilèges** : appui court = lancer (au relâcher), appui long 0,7 s (`LPMS`, anneau `.slp`) = auto pour CE sort (`S.spa[5]`, exige le Grimoire animé `AUTO[1]`). Le Grimoire active/coupe les 5 d’un coup. Recharge : voile + camembert noir, chiffre en pastille (m:ss au-delà de 60 s).
- **Labo** : boutons latéraux en 2 colonnes flex `.scol.sl/.sr` (`sideFit` ne pose plus que `tight/tight2`), libellés en pastille, turbo = durée seule ; noms d’objets sans l’adjectif de rang (`TADJ`) + liseré de rang `--rk` ; cartes non achetables à 58 % ; fondu haut/bas de `#shop` ; vignettage `#stage::after` ; sélecteur ×10/Max orange, Auto/compact violet. Contours d’icônes `#1d1233` → `#33204e`, traits ≥2,2 affinés ×0,85.
- **Niveaux** : `MAXL=20000` ; palier +15 % tous les 100 niveaux au-delà de 1000 (`msN`, `msNext`), même pente de coût (×1,03/niveau). Grade suprême : plafond 1000 + 10 × meilleur étage de la Tour.
- **Par monde** (à partir des Abysses, w≥3), `EWF(w)=√DWF` (les éclats suivent la racine des diamants) : enchantements +3 marques/monde (`enMax`, max 18 ; effet `enE` = niv/2 jusqu’à 6 puis +1/4 par marque ; coût `25×EWF(monde du rang)×1,6^k`) ; sortilèges +3 niveaux/monde (`spMax`, max 27 ; effet `spEff` = moitié au-delà de 15 ; coût `100×EWF×1,6^k`) ; familiers niveau max `pMax()=10+2×monde` (effet à moitié au-delà de 10, `pLv` ; coût `47×1,25^(l−9)` ; éveil d’abord).
- **Histoire** : `qRew(q)` = diamants `r×DWF()`, éclats `r×(monde+1)` après la 1re UA, perles du monde `r/2` dès la Forêt.
- **Étoile astrale** : `astP()=min(50 %, 2 % + petB('a') + 20 % sous Élixir astral)`. Familier divin n°21 « Comète du Berger » (boss du Cosmos, `k:'a'`, +0,3 point/niveau). Recette « Élixir astral » (`RC` id `ast`, 1 min fixe `fix:1`, lâche 6 étoiles).
- **Trios** (`TRIO`, remplacent `DUO` dans `petB0` ; `DUO` gardé pour mémoire) : 3 équipés = effet complet, 2 sur 3 = moitié (chaque ancien duo est inclus dans un trio). `trV` ×1,25 avec le Collier d’amitié (`col` n’ouvre plus le 3e emplacement : `maxPe()=3` pour tous). Carte du familier `petCard(i)` (#pcm, légendes `PLORE`). Éveil visible `.aw1/.aw2/.aw3` + `.awx` (aura, anneau, auréole) sur le labo, la liste et la carte.
- **Roue** : cases `WS/WW` (+ perles, éclats, étoile astrale), tours achetés en éclats `wBuyC()=max(3,2×EWF(monde))×1,4^n`, 10/jour (`S.wbd`).
- **Quêtes** : icône (`QIC`) + bouton « Aller » (`qGo`). **Sac** : recettes prêtes en premier, « Il manque… », objet → recette (`data-rk`), ingrédient → fiche (`data-ii`), compteur sur l’onglet.
- Tests ajoutés : `t300` (lot 1), `t301` (lot 2).

## ÉTAT 2.14 (avant la refonte 3.0)
- Progression : 7 mondes. Dans chaque monde : 2 gardiens (combat 45 s) → boss (siège alimenté par l’élixir produit, même hors ligne) → boss **en furie** à l’infini (`o.fy`, PV ×3/niveau, +4 % de gains permanents `S.mas`).
- Gardiens/boss adaptés à la puissance d’arrivée (`o.pp`, `PPG`, `PPB`) ; valeurs fixes `wReq0` / `SHP=[3e12,2.5e30,2.5e33,2e37,6e40,6e44,8e46]` en minimum.
- Grades (`GR`) : épreuves dont « Cumuler N h d’alchimie » (`S.sag`, 26 h par ancien « jour » ; ×3 en jouant, ×2 après le boss ; +heures gagnées en combattant, max 36 h/monde). **Le grade Enchanteur (ouvre le Volcan) n’a plus d’épreuve d’heures** (demande de l’utilisateur).
- Objets : 14 de base + 1 objet par monde (index 14–19) débloqué par les défis Hardcore du monde précédent. Au-delà du plafond du grade, les niveaux restent achetables avec un surcoût 10^(d²/700).
- Défis : 2 par monde, Normal / Difficile / Hardcore ; Hardcore ouvert dès le boss du monde battu.
- Familiers : Minou et Salamandre retraités ; les autres descendus d’un rang ; 4 divins débloqués par les boss (Forêt, Volcan, Abysses, Palais) ; bonus gains/production en racine carrée au-delà de +300 %.
- Limites quotidiennes : 5 Ultra Ascensions, 20 expéditions, « Terminer » ×1,5 par utilisation.
- Trouvailles au tap (`tapLuck`), skin secret « Chaudron d’opale ».
- Pages Ascension et Familiers : sommaire en grosses cartes (`HUBS`).
- Batterie : effets réduits = animations en boucle limitées à 1 tour ; pause des décorations après 1 min sans toucher.
- Rythme simulé : joueur normal ≈ 52 j pour finir ; gros joueur ≈ 2× plus vite.


## Structure du code (dev/master.txt)
- Un seul `<script>` principal (le plus long), état global `S` sauvegardé dans localStorage (`KEY`). `save()`, `render()` (appelé en boucle), `ulCheck()` (déblocages progressifs).
- Aides : `$` (querySelector), `setTx/setHT`, `fmt` (grands nombres), `say` (toast), `showStory(titre,entête,texte,récompense)` (fenêtre #qmodal, texte brut), `goTo(vue,sousOnglet)`, `setView`.
- Sous-onglets (index des enfants) : pmodes 0 Familiers 1 Expéditions 2 Jeux 3 Perles · rmodes 0 Constellation 1 Ascension 2 Automates 3 Défis · smodes 0 Sortilèges 1 Enchantements · gmodes 0 Histoire 1 Succès 2 Apparence 3 Stats.
- Hooks de test : `window.__E(code)` / `window.__S()` (injectés par `build.py test`), `window.__ns=1` coupe les sauvegardes, `window.__sim` coupe la boucle (simulateur).
- Versions : `const VER=..,VERS='..'`, notes `const PN=[[VER,'x.y','ligne',...],...]`. Nom du jeu : `GNAME`.
- Version 1.0 : remise à zéro unique des parties officielles d'avant 1.0 (drapeau `S.w1`, copie gardée dans `chaudron-v2-avant-1.0`), import des anciens codes refusé.
- Partage de partie (1.3) : `SYNC={r:'Salameche63/chaudron-saves',k:'<jeton base64 inversé>'}`, `syncUp()` envoie `parties/<S.did>/<AAAA-MM-JJ>.json` au plus toutes les 2 h (seulement sur l'officiel en https ; sur la bêta, `?synctest` fait un envoi de test dans `test/`). Pas de réglage pour le couper (choix de l'utilisateur), les notes de version l'annoncent. Journal des erreurs JS dans localStorage `chaudron-errs` (30 dernières), envoyé avec la partie.
- Affichage : colonnes latérales du labo adaptatives (`sideFit()`, classe `#stage.tight`), ligne /s·Boost réduite si besoin (`rateFit()`), bouton de pliage `#hb` (Quêtes/Roue/Sac, `S.hq`).

## Économie (réglages actuels)
- Rangs d'objets : ×1.15 de production par palier (`RANKM`). Coûts : `segR`, `CSEG=[[100,0],[300,1.05],[MAXL,1.03]]`. Renaissance dès 10 M (`PRES=1e7`).
- Mondes : 7 (Labo, Forêt, Volcan, Abysses, Cosmos, Palais royal, Néant). Gains ×25 par monde atteint (+10 %/gardien). Particularités (`twk`) : Forêt objets ×3 / familiers ×2 ; Néant gains ×0,25…
- Exigences gardiens : `wReq(w,i)` (labo [2e6,4e8], puis 1e18·2000^w·1000^i). PV des boss (siège, alimenté par tout l'élixir gagné, même hors ligne) : `SHP=[3e12,2.5e29,2.5e32,5e35,7e38,2.5e42,8e45]` (recalés en 1.4).
- Grades : 12 (`GR`), plafonds de niveau [100…1000], `WGR=[0,4,5,6,7,8,9]` = grade requis pour voyager vers le monde k. Jours de jeu requis (compteur `S.days`, +1 par jour civil et ≥18 h d'écart) : G3 2, G5 8, G6 14, G7 21, G8 29, G9 38, G10 45, G11 60.
- Tour (après le Néant) : `towReq(f)=wReq(6,1)·1.25^(f-1)`, petit bonus permanent tous les 10 étages, récompense unique tous les 50.
- Hors ligne : plafonné (4 h de base) à 50 %+.

## Systèmes ajoutés en 1.4
- **Noms** : l’ancienne « renaissance » s’appelle **ascension** (code : `doRebirth`, `S.st.reb`, vue `renais`) ; l’ancienne « ascension » s’appelle **Ultra Ascension** (code : `ascGain`, `S.st.asc`, éclats `S.sh`). **5 Ultra Ascensions par jour max** (`UAMAX`, `S.uaK/S.uaN`).
- **Défis** (`CHL`, 14 = 2 par monde, `S.dfi[i]` 0–3 = Normal, Difficile, Hardcore). Hardcore ouvert quand on atteint le monde suivant (`chOpen`), donne un œuf. **Pour voyager, le grade requis exige les 2 défis du monde actuel en Difficile** (épreuve `dfw` dans `GR`). Contraintes `x` (lettres, cumulables) testées par `chX(k)`. Bonus par palier `RV` (÷3 par rapport à l’ancien système), cumulés par `dfB(k)`.
  Objectif = `S.wo.pk` (production de pointe du monde) × 3600 × 20 × `CDF[niveau]` × 10^(Σ `CXL[contrainte][monde]`). `CXL` a été **mesuré** avec `dev/sim/measure.js` (rapport run contraint / run normal en 40 min) : à refaire si l’économie change beaucoup.
- **Fusion de familiers** (`FUS`, familiers 13–16 avec deux effets `k`/`k2`) : recettes secrètes devinées grâce aux énigmes, durée 30 min × (1 + raretés), réussite 70 % − 8 %/rareté (+10 % par palier de diamants, 3 max), coût en perles. Deux chromatiques → version arc-en-ciel (`S.rb`, +25 %). État `S.fu`, recettes connues `S.fud`.
- **Sortilèges** : niveaux 1–10 en élixir (coût ×3), 11–15 en éclats (`SPU`), effets réétalés pour que le niv 15 = l’ancien niv 10 ; cadre arc-en-ciel au-delà de 10.
- **Mini-jeux** : perles réduites (`mgRew`), trèfles/bulles/mémoire plus durs (8 paires) et nouveaux décors SVG.
- **Débouchés pour les diamants** (après l’analyse de la partie de l’ami, 17/12) : comptoir du marchand dans l’onglet Perles (3 perles par achat, prix `MKP`×`DWF()` ×1,35 par achat du jour, 1 œuf/jour), et boutons « Terminer » payants pour expéditions, couveuse et fusion (`skipCost` = 20 💎/min × `DWF()`). `DWF` = échelle des prix par monde. Essai abandonné : multiplier le prix des étoiles bleues par `DWF` → Forêt à 25 jours (effet boule de neige), ne pas refaire.
- Les étoiles dorées n’apparaissent que si on est sur le labo (`goldLoop`).

## Rythme visé (simulation « joueur normal » 1h30/jour, 1.1)
| Monde | Durée | Jour d'arrivée |
|---|---|---|
| Labo | ~4 j | 0 |
| Forêt | ~6 j | ~4 |
| Volcan | ~5 j | ~9 |
| Abysses | ~7 j | ~14 |
| Cosmos | ~7 j | ~21 |
| Palais | ~10 j | ~28 |
| Néant | ~11 j | ~38 (fini ~50) |
Simulation 1.4 (joueur normal) : Labo ~3,8 j, Forêt ~5,7, Volcan ~7, Abysses ~9, Cosmos ~8,5, Palais ~10,5, Néant ~10 (fini ~jour 55). Dernier grade vers le jour 60. Le try-hard est bloqué par les jours de grade (Forêt quittée au jour 7). Objectif de l'utilisateur : ~2 à 3 mois pour « finir », débuts rapides, mondes de plus en plus longs, pas d'attente passive.

## Simulateur (dev/sim)
- `python3 dev/sim/mk_sim.py [master] [/tmp/sim.html] [variantes.json]` (variantes = liste de remplacements [ancien,nouveau]).
- Joueur normal : `node dev/sim/run.js /tmp/sim.html '{"days":60,"tps":4,"sessions":[[12,12.75],[20,20.75]]}'` (~4 min).
- Try-hard : `'{"days":45,"dt":6,"botEvery":4}'` (sessions 8h-12h et 18h-22h).
- Lignes clés : `VOYAGE monde N`, `BOSS vaincu`, `GRADE`, `TOUR étage`, et chaque fin de jour (grade, monde, pic de production, objectifs du grade suivant).
- Le hasard fait varier les résultats d'environ ±1 jour par monde : comparer des tendances, pas des chiffres isolés.

## Historique des demandes de l'utilisateur (à respecter)
- Progression bridée pour ne pas finir en 24 h (grades, déblocages progressifs avec petites cartes « Nouveau » au lieu d'un tutoriel).
- Rangs à +15 % (pas ×2), artisanat nerfé, potions plafonnées à 1 h.
- Notes de version sans spoiler. Bêta d'abord, officiel sur demande.
- L'affichage doit marcher sur iPhone (440×956) ET Android plus petit (384×700, 360×640).


## Enchantements (1.6)
- `S.en[i]` = niveau brut 0–6 (`enL`), 1–3 étoiles (diamants), 4–6 flammes (éclats, dès `S.wo.w>=ENW`=2). Effet `en(i)=enL/2` : tous les coefficients historiques sont « par étoile de l’ancien système ». Textes `ENC0` en demi-niveaux via `ENC`.
- Ne pas réintroduire `Math.min(3,…)` dans le nettoyage de `S.en` (plafond 6).

## 2.0 : « toujours quelque chose à faire » (demande du 17/12, référence Idle Slayer)
Principe : plus de cadenas durs qui font attendre sans rien faire ; des prix qui s’envolent à la place.
- **Objets au-delà du plafond du grade** : `lvMax(i)` (= `G.max`/`MAXL`) est la vraie limite ; `lvCap(i)` (grade) n’est plus qu’un seuil de prix. Au-delà, le d-ième niveau coûte ×`ovF(d)=10^(d²/OVK)` (`OVK=700`) en plus du coût normal (`sumCostX`, avec plafond `lim` pour la recherche « Max »). Ligne affichée en orange avec ▲. En sim, ~+100 niveaux au-delà du plafond. Ne pas utiliser `lvCap` pour bloquer un achat (sauf `GT.lv0` etc.).
- **Étoiles sans fin** (`CI`, `S.ci[3]`, `ciL/ciCost/ciBuy`) : bouton « ∞ Étoiles sans fin » sur la carte de la Constellation (`#cinb`, panneau `#cinf`). Diamants, prix `b×DWF()×1,45^niv`, remises à zéro avec l’arbre en diamants (`cnResetD`). Effets : gains +4 %/niv (dans `gm`), taps +10 %/niv (`perTap`), hors ligne +8 %/niv (`offline`). « Tout acheter » les achète une fois l’arbre fini.
- **Marques de puissance** : 5 marques avant chaque gardien (`mkTh(w,g,k)=wReq·10^(−3+0,5(k+1))`), et 3 paliers du siège du boss (25/50/75 %) ; état `S.wo.mk`, contrôle dans `bsTick` (`mkCheck`). Récompense `mkRew` : 1 éclat (2 dès les Abysses) + 4 perles du monde.
- **Heures d’alchimie** remplacent « Jouer N jours » : `S.sag` (heures), `sagTick(actif)` à chaque tour de boucle (horloge réelle : 1 h hors jeu = 1, en jouant ×3). Épreuve `days:d` → `d×SAGD` h (`SAGD=26`). Migration : max(jours×26, heures écoulées + 2×temps de jeu). `S.days` existe toujours (carte de joueur, statistiques).
- PV des boss ×10 pour les mondes 2 à 7 (`SHP=[3e12,2.5e30,2.5e33,5e36,7e39,2.5e43,8e46]`) : sinon, avec la puissance en plus, le boss tombait 3 jours avant que le grade le permette (attente à vide).
- Rythme 2.0 (sim) — joueur normal 1h30/j : Labo 2,8 j, Forêt quittée 10,8 (boss), Volcan 16,9, Abysses 25,5. Gros joueur 4 h/j (`sessions [[13,15],[21,23]]`, `dt:4`) : Forêt 1,9→6,9 j, Volcan →11,6 ; boss et grade arrivent presque en même temps (plus de longue attente).
- Sim : `evolveFx` doit être neutralisé dans inject.js (sinon 10 s par jour simulé).
- **2.1 : nouvel objet `G[14]` « Graine d’univers / Arbre-monde »** (`ic:'yggd'`, `w:1`, base 3e13, p 2,5e7) : ajouté EN FIN de `G` (ne jamais insérer au milieu : `S.lv`/`S.en` sont indexés). Visible et achetable seulement si `gOk(i)` (monde ≥ `g.w`). Coup de pouce contre les boss ×10. Essai à p 1e8 : beaucoup trop fort (boss 3–4 j avant le grade).
- Rythme 2.1 (sim) — normal : Forêt quittée j8,5, Volcan j13,5 (boss et grade ensemble), Abysses boss j18,5 / grade j20,5. Gros joueur : Forêt j6,6 (boss = grade), Volcan boss j9,9 / grade j11,5.
- **2.2 : un objet par monde** (index 15–19 : `magma` Volcan, `conch` Abysses, `nstar` Cosmos, `scept` Palais, `void` Néant), chacun débloqué par les 2 défis Hardcore du monde précédent (`hc`). Production par niveau : 2,5e7 · 4e7 · 6,4e7 · 1e8 · 1,6e8 · 2,6e8 (×1,6 par monde ; un premier essai ×3,5/monde faisait ×1000 au Néant → boss instantanés). Bases 3e13 → 2,5e16 (peu importantes : la production dépasse vite).
- PV des boss recalés avec ces objets : `SHP=[3e12,2.5e30,2.5e33,2e37,6e40,6e44,8e46]`. Sim joueur normal (2 graines) : boss Volcan 13,8 / grade 13,5 ; Abysses 20,8 / 20,5 ; Cosmos 28,5 / 28 ; Palais 37,5 / 36,8 (aligné). Une partie « malchanceuse » (Labo lent) prend 1 à 5 j de retard sur les derniers mondes. Grosse variance entre parties simulées : toujours lancer 2 sims.
- **2.3** : Hardcore d’un monde ouvert dès que son boss est vaincu (`chOpen`, `S.wo.beat`) → de quoi faire pendant l’attente des heures d’alchimie, et ça prépare l’objet du monde suivant. PV du siège = max(`SHP`, 6 h de production de pointe) (avant 1 h) : sans effet pour un joueur normal (SHP plus haut en sim), freine les très gros joueurs (l’ami a battu la Forêt en ~1h30 en 2.1 grâce aux étoiles ×100/×50/×25 qui s’additionnent).
- **2.3 « Terminer »** : `skipCost` ×1,5 par utilisation dans la journée (`S.skd={d,n}`, `skUse()`), commun aux expéditions, couveuse et fusion. Cause : l’ami (8,8 G💎) a enchaîné ~271 expéditions instantanées → perles → 2 familiers niv 10 (dont un fusionné arc-en-ciel) → familiers ×30 sur le multiplicateur global (l’utilisateur ×1,9). On n’a PAS réduit les familiers existants.
- **2.3 garde-fous** : au chargement, `S.dfi` est nettoyé : 0 pour tout défi d’un monde pas encore atteint, max 2 (Difficile) pour le monde actuel tant que son boss n’est pas vaincu (anciennes parties d’avant les défis par monde : l’ami avait les défis du Volcan en Hardcore). Familiers : `petB` = `petB0` brut, mais pour `g` et `p` au-delà de +300 % (`PDR=3`) le surplus passe en racine carrée (ami : ×30 → ×9,1 sur les gains ; joueur normal non concerné).
- **2.4 familiers** : Minou (0) et Salamandre (4) retraités (`PRET`, `p.ret` : cachés, jamais débloqués, `PTOT` = total affiché). Migration `S.pv=2` : leurs niveaux rendus en perles communes (`PCOST0`), leurs éveils en perles rares, déséquipés ; message `pvMsg()` une fois. Tous les autres (fusions comprises) descendent d’un rang (`p.r--` au démarrage : effet ≈ −30 %, coût en perles du rang inférieur). 4 divins à deux effets (index 17–20, `nw:1`, débloqués par `bossW(w)` : Forêt, Volcan, Abysses, Palais) ; `p.k2` (et plus `p.fus`) déclenche le calcul du 2e effet. Recettes et duos qui utilisaient 0/4 remappés (Chat-huant = Corbeau + Hibou, Wyverne = Dragonneau + Phénix ; duos feu 6+7, câlin 3+5, écailles 6+9, ruelles 1+2) — les indices de `FUS`/`DUO` sont inchangés (découvertes conservées).
- **2.4 expéditions** : 20 départs par jour (`EXMAX`, `S.exd={d,n}`, compté au départ ; boutons grisés + message « reviens demain »). Plus de diamants en récompense (`exRew().dia=0` ; ils ne valaient plus rien). En sim, ~12 expéditions/jour : limite sans effet pour un joueur normal.
- **2.5** : `tapLuck()` à chaque tap du pouce (`TLK` : 1/2500 diamants = max(50×DWF, 25 % de l’Ascension en cours) · 1/5000 tour de roue offert `S.wx` (max 5, `wTime/wAvail`) · 1/7500 éclats 2×(monde+1) · 1/10000 œuf (perles si couveuse pleine) · 1/50000 skin secret « Chaudron d’opale » (`tap:1`, `S.tsk`, ART n°16, ajouté EN FIN de SKINS/ART)). L’ancien diamant 1/2500 limité à 12/jour est supprimé.
- **2.5 sommaires** : `HUBS` (Ascension, Familiers) : les onglets `.modes` sont cachés (`.hubm`) ; un tap sur l’onglet du bas montre le sommaire (`hubShow`), une carte déclenche le bouton d’onglet d’origine (toute l’ancienne logique reste), barre « ‹ Ascension » pour revenir. `goTo(v,k)` ouvre directement la rubrique.
- **2.5 batterie** : `cycleBrew` (couleur arc-en-ciel du dernier palier, recalcul de style de toute la page 4×/s) figé en effets réduits ou après 1 min sans toucher ; `.lite` coupe toutes les animations CSS hors étoiles dorées/mini-jeux/fenêtres ; `body.idle` (1 min sans toucher) met en pause les animations décoratives ; fond animé 2 i/s en effets réduits, 4 i/s au repos. Mesure (Chromium, iPhone 3x) : 37 % → 18 % de CPU en effets réduits, 47 % → 19 % au repos.
- **2.5 bugs** : `S.pe` tronqué à 2 au chargement (le Collier d’amitié est dans `CF`, plus dans `S.ash`) ; cartes du Corbeau (`.mc::before` occupait une case de la grille) ; 3e familier hors écran sur iPhone (`#pets .p2`) ; heures d’alchimie ×2 après le boss du monde.
- **2.11 gardiens/boss adaptatifs** : `o.pp` = meilleur pic (`o.pk`) du monde précédent, mémorisé au voyage. `wReq(w,i)` = max(valeur fixe `wReq0`, pp×`PPG[i]`) avec `PPG=[3e4,3e6]` ; PV du siège ≥ pp×`PPB` (1,2e9). Migration (`o.ppv`) : pp = min(pic actuel, gardien 1 fixe) et siège en cours agrandi en gardant le % restant. Sim normale : gardiens étalés (Volcan j9,9 → j14,5), boss 2–4 j après le grade (on progresse toujours) ; avant, les gardiens des mondes 3+ tombaient à l’arrivée.
- **2.12 boss en furie** : après la victoire (`o.beat`), « Réveiller sa fureur » : `o.fy={lv,hp,max}`, PV = PV du boss vaincu (`o.bmx`) × `FYM`(3)^niveau, dégâts = élixir produit (`addN` → `fyHit`). Victoire : `S.mas`++ (+4 % de gains pour toujours, dans `gm`), éclats 2×(monde+1), perles, heures d’alchimie 10 h×0,8^(n−1). **Heures gagnées en combattant** (`sagBonus`) : marques +1 h, Hardcore +6 h, furie ; plafond `SGBMAX`=36 h par monde (`o.sgb`, remis à zéro au voyage). Essai à 72 h/monde : jeu trop raccourci (grade 11 j36,5). Sim 2.12 : normal grade 11 j40,5 (boss surtout limitants), gros joueur Abysses j9,5.
