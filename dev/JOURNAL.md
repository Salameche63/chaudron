# Journal des passages

## 2026-12-17 — mise en place
- Création de `dev/` (master, outils de build, tests, simulateur, analyse) et de ce journal.
- Jeu officiel en 1.2. Bêta en 1.3 : envoi quotidien des parties vers `chaudron-saves` (sans réglage pour le couper, à la demande de l'utilisateur ; annoncé dans les notes de version). La clé n'est pas encore en place (`SYNC.k` vide) : en attente du jeton fourni par l'utilisateur.
- Rythme 1.1 (simulation joueur 1h30/jour) : Labo ~4 j, Forêt ~6, Volcan ~5, Abysses ~7, Cosmos ~7, Palais ~10, Néant ~11 (fini vers le jour 50), dernier grade ~jour 60.
- 13h45 : **1.3 publiée en officiel** (envoi des parties actif). 13h30 : jeton installé (brouillé) dans `SYNC.k` ; la bêta peut faire un envoi de test avec `?synctest` (dossier `test/` du dépôt des parties). Envoi réel des parties : uniquement sur l'officiel, après « passe en officiel » de la 1.3.

## 2026-12-17 (après-midi) — version 1.4 (bêta)
- Demandes de l'utilisateur : défis par monde (Normal/Difficile/Hardcore + œuf), récompenses ÷3, fonds rouge/RGB ; renommage Renaissance→Ascension et Ascension→Ultra Ascension (5/jour) ; fusion de familiers (4 créatures + arc-en-ciel) ; mini-jeux plus durs/plus beaux, moins de perles ; sortilèges plus chers, niveaux 11-15 en éclats, cadre arc-en-ciel ; étoiles qui ne s'accumulent plus hors du labo.
- Le nerf des défis ralentissait fortement la Forêt (bot coincé sur des défis impossibles) : objectifs recalculés à partir de la production de pointe et d'une sévérité mesurée (`CXL`), SHP Forêt 8e29→2.5e29 et Néant 1.2e46→8e45. Rythme retrouvé (voir NOTES).
- 15h20 : à la demande de l'utilisateur, les grades qui ouvrent chaque monde exigent les 2 défis du monde actuel en Difficile (épreuve `dfw`). Simulation : rythme inchangé (Labo ~4,5 j).
- 15h30 : analyse de la partie de l'ami (vidéo + sauvegarde `scx8xito`, en 1.3) : 4 h 42 de jeu, 100 Ultra Ascensions le premier jour, constellation, enchantements et sortilèges au max, objets plafonnés à 200, 500k diamants sans usage ; bloqué par « Jouer 2 jours » (grade 3). La limite de 5 Ultra/jour (1.4) coupe l'essentiel de cet emballement. Ajout de débouchés pour les diamants (comptoir de perles/œuf, accélérations payantes). Les diamants, éclats et étoiles bleues repartent de toute façon à zéro à chaque voyage.
- 15h55 : **1.4 publiée en officiel**.
- 16h00 : bêta 1.5 — la fenêtre des grades affiche d'avance le grade qui ouvre le monde suivant (avec l'épreuve des défis) ; accords « 1 familier » dans les succès.
- 16h05 : **1.5 publiée en officiel**.

## 2026-12-17 — 1.6 (bêta) : flammes d’enchantement
- Demande utilisateur : comme pour les sortilèges, prolonger les enchantements. Après les 3 étoiles (diamants), 3 flammes payées en éclats d’Ultra Ascension, disponibles à partir du Volcan (monde 2, `ENW`).
- Niveau brut `enL(i)` de 0 à 6 ; effet `en(i)=enL/2` : 6 niveaux valent l’ancien niveau 3 (même logique que les sorts 15 ↔ 10). Les sauvegardes gardent leurs étoiles (pas de migration : 3 étoiles = moitié de l’ancien effet, les flammes rendent le reste).
- Coûts : étoiles ×3 en diamants (9×2,2^rang×[1,6,36]) ; flammes `ENFL=[200,1000,4000]` (2.9 ; avant [20,80,300]) éclats ×(1+0,25×rang). Niveaux d’objet requis `ENR=[10,50,150,250,400,600]`.
- Visuel : badge de flammes (orange, rouge, bleue), bouton « Flamme · éclats », carte encadrée quand complète, message « les flammes s’allument au Volcan » avant.
- L’épreuve de grade « Poser N enchantements » ne compte que les étoiles (inchangée).
- Sim joueur normal 60 j : rythme inchangé (grade 12 au jour 59). Tests OK + nouveau t262.
- 2026-12-17 : 1.6 passée en officiel à la demande de l’utilisateur.

## 2026-12-17 — 1.7 (bêta) : objectif du défi « Labo désert » recalculé
- Signalé par l’utilisateur (fin de Labo, défi normal) : objectif 5,1e15 alors que sans générateurs il produit ~5e6/s. Cause : la sévérité de la contrainte « g » (CXL, mesurée en début de Labo) est fixe alors que l’écart taps / générateurs se creuse énormément avec la progression (pic enregistré 2,25e14/s).
- Correctif : pour le défi `x==='g'`, objectif plafonné à 10^(9+0,49·(log10 pic − 7,57)) × difficulté (≈ racine carrée du pic, calé sur sa partie : bot à 1,5 tap/s ≈ 1,6e12 en 20 min). En début de Labo l’ancien objectif reste (le plafond est au-dessus). Les défis en cours sont aussi abaissés (jamais remontés). Sa partie : 5,1e15 → 2,1e12.
- Tests OK.
- 2026-12-17 : 1.7 passée en officiel à la demande de l’utilisateur.

## 2026-12-17 soir — analyse de la partie de l’utilisateur (Forêt)
- 5 envois (13h45 → 23h16), aucune erreur JS. 3 h 50 de jeu actif au total, voyage vers la Forêt entre 21h15 et 23h16 (jour 2 ; la sim y arrive vers le jour 4,5).
- Forêt après ~50 min : objets au plafond 400, 38/39 étoiles d’enchantement, sorts 13/14/12/12/9, constellation 66, 4 Ultra (3 aujourd’hui), défis Forêt : Chaudron froid fait en normal puis difficile (terminé pendant le hors-ligne), Solitude pas commencé.
- Grade 5 : il manque Solitude en Difficile, 1 Ultra (demain) et surtout « Jouer 8 jours » (2/8) → longue étape Forêt prévue (cohérent avec la sim : grade 5 vers le jour 7).
- À surveiller : 11,8 M de diamants sans emploi (comptoir jamais utilisé), couveuse pleine (5 œufs), familiers faibles (niv. 1–4). Rien corrigé.

## 2026-12-18 nuit — 2.0 (bêta) : « toujours quelque chose à faire »
- Demande : retrouver la sensation d’Idle Slayer (jamais bloqué à attendre, progression en jouant ET hors ligne). Analyse de sa vidéo + de la nôtre : Forêt « finie » en 1 h (objets 400, arbre rempli en 5 UA), puis seulement des murs (jours, boss, 5 UA/j).
- Fait : objets au-delà du plafond du grade (surcoût 10^(d²/700)), étoiles sans fin (3 boosts en diamants, sans maximum), marques de puissance avant chaque gardien + paliers du siège (éclats + perles), heures d’alchimie à la place de « jouer N jours » (×3 en jouant), PV des boss ×10 (mondes 2–7).
- Sims : normal → Forêt quittée j10,8 (avant 12,9), Volcan j16,9, Abysses j25,5 ; gros joueur → boss et grade quasi simultanés (Forêt j6,9, Volcan j11,6). Tests OK (+t270). Notes 2.0 sans spoiler.
- 2026-12-18 : 2.0 passée en officiel à la demande de l’utilisateur.

## 2026-12-18 matin — passage quotidien
- Dépôt des parties `chaudron-saves` **inaccessible** pour cette tâche planifiée (dépôt non ajouté à la tâche, impossible de l'ajouter depuis un passage automatique) : aucune analyse des joueurs aujourd'hui.
- Tests : tous OK (aucune erreur JS). Build `check` OK.
- Sim joueur normal 2.0 (25 j) : Labo quitté j3,5, Forêt j10,5, Volcan j17,5, grade 8 au j20,5 ; aucune valeur aberrante. Conforme au rythme 2.0.
- Rien corrigé, bêta inchangée (= officiel 2.0).

## 2026-12-18 (9h) — passage quotidien (avec les parties)
- Dépôt `chaudron-saves` accessible cette fois : 4 joueurs, **aucune erreur JS remontée**, aucune valeur aberrante (seulement les valeurs « vides » normales).
  - `2tu314g2` (Salameche, iPhone 440×894) : 2.0 depuis 01h16, Forêt, grade 5, 5 UA, siège du boss à 0 % (PV 2,5e30, pic 3,7e21/s), 54 h d’alchimie (migration correcte), 5 marques → 12 éclats. Défis Forêt faits (Difficile).
  - `scx8xito` (Monsterchaps, Android 360×697) : dernier envoi le 17/12 en 1.7 (pas encore repassé en 2.0). Grade 5 au labo, boss battu, prêt pour la Forêt.
  - `260c35m8` (Android 411×833, sans nom) : grade 2, Labo, ~2 h de jeu sur 2 jours ; bloqué au grade 3 par « 1re Ultra Ascension » + 3 familiers (2/3). 5 éclats via les marques de puissance (normal). Rythme normal pour un joueur occasionnel.
  - `34rzb63b` (Android 443×783, sans nom) : nouveau joueur, 71 s de jeu, 1 achat. Heures d’alchimie 40,8 (migration jours×26 + temps écoulé, cohérent).
- Tests : 23/23 OK (aucune erreur JS). Sim joueur normal 12 j : Labo quitté j3,85, grade 6 au j7,8, siège Forêt 73 % au j12 (boss vers j13,5, un peu plus tard que les sims précédentes ~10,5–10,8 ; variation du hasard probable, à resurveiller).
- Rien corrigé, bêta inchangée (= officiel 2.0).

## 2026-12-18 matin — 2.1 (bêta) : nouvel objet à partir de la Forêt
- Retour utilisateur : boss de la Forêt (2,5 No) trop dur, 0,01 No en 2 h. Il propose un objet après la Singularité, dès le monde 2, plutôt que de baisser les PV.
- Fait : « Graine d’univers » (index 14, base 3e13, prod 2,5e7, ×15 % par palier comme les autres), cachée avant la Forêt, carte « Nouveau ». Calibrage sim : boss de la Forêt ~2 j plus tôt pour un joueur normal (10,8 → 8,5) et pour un gros joueur (6,9 → 6,6, en même temps que le grade).
- Tests OK (+t271).
- 2.1 (suite, idée de l’utilisateur) : la Graine d’univers ne germe qu’après avoir réussi les 2 défis du monde précédent (Labo) en Hardcore (`G[14].hc=0`, `gHc/gOk`). Avant : ligne verrouillée « Pour la faire germer : défis du Labo en Hardcore (n/2) », un toucher ouvre les défis. Vérifié sur sa partie : il a déjà « Mains liées » en Hardcore ; « Labo désert » Hardcore (objectif ~1,2e17) est largement faisable avec sa puissance de la Forêt (bot à 2 taps/s : 4e20 en 20 min).
- 2026-12-18 : 2.1 passée en officiel à la demande de l’utilisateur.

## 2026-12-18 — 2.2 (bêta) : un objet par monde
- Idée de l’utilisateur : même principe que la Graine pour chaque monde (défis Hardcore du monde précédent → nouvel objet). 5 objets ajoutés (Braise vivante/Forge, Conque/Trident, Étoile, Sceptre, Vide) avec icônes, cartes « Nouveau », ligne verrouillée avec progression.
- Calibrage : production ×1,6 par monde (pas plus : ×3,5 faisait exploser le Néant), PV des boss des Abysses ×4, Cosmos ×8,6, Palais ×24 pour que le boss tombe à peu près quand le grade permet de partir. Tests OK (t271 étendu).

## 2026-12-18 midi — 2.3 (bêta)
- L’ami a battu le boss de la Forêt en ~1h30 (officiel 2.1 ; étoiles astrales cumulées) et n’a plus qu’à attendre les heures d’alchimie.
- Fait : Hardcore ouvert dès le boss du monde vaincu ; PV du siège ≥ 6 h de production de pointe. Question de l’utilisateur sur un recalibrage selon les Ultra déjà faites : vérifié, inutile (l’ami 102 UA → 4 324 étoiles ×110 ; l’utilisateur 6 UA → 5 714 étoiles ×126 : les étoiles dépendent de l’essence, pas du nombre d’UA), et le point « 6 h » s’adapte de toute façon à la puissance réelle.
- Sims : normal aligné à ±2–4 j (variance), PV = SHP dans les sims (le plancher 6 h ne joue que pour les très gros joueurs). Tests OK (+t272).
- 2.3 (suite) : écart de multiplicateur signalé (utilisateur 2,48e7, ami 1,32e9). Décomposition de `gm()` : tout identique sauf familiers (×1,9 vs ×30) et étoiles d’UA (×126 vs ×306). Cause : « Terminer » des expéditions trop bon marché pour un joueur riche en diamants. Correctif : prix ×1,5 à chaque « Terminer » de la journée. Familiers existants non touchés.
- 2.3 (suite) : nettoyage des défis réussis « en avance » (ami : défis du Volcan en Hardcore remis à zéro, il les refera au Volcan) + rendement décroissant des familiers au-delà de +300 % sur gains/production (multiplicateur de l’ami 1,26 G → 382 M ; l’utilisateur inchangé à 24,8 M).

## 2026-12-18 midi — check-up avant officiel (2.2 + 2.3), à la demande de l’utilisateur
- Vraies parties (utilisateur et ami) chargées sur iPhone 440×956 et Android 360×697 : aucune erreur, aucune valeur aberrante, écrans Labo/Défis/Constellation/Familiers/Grade/Carte OK. Nouveau joueur : OK.
- Bug trouvé dans les erreurs remontées par l’ami (30× « reading 'c' » à 10h50) : retour d’expédition divine avec bonus → `PRAR[6]` inexistant. Corrigé (`Math.min`). Les récompenses étaient bien données (pas d’abus possible).
- Marques de puissance : pas d’éclats avant la première Ultra Ascension (perles seulement, pas de spoiler).
- Sims : joueur normal → grade final j57,8 (durée totale conservée) ; selon la chance, boss à l’heure ou 2–4 j après le grade (on avance toujours). Gros joueur → boss 0–2,5 j avant le grade, Hardcore à faire pendant ce temps. Tests OK.
- Mise en officiel directe (accord donné : « tu peux passer à l’officiel directement sans me demander »).

## 2026-12-18 après-midi — 2.4 (bêta) : refonte des familiers
- Idée de l’utilisateur : supprimer les communs, descendre les autres d’un rang en les baissant un peu, ajouter des divins. Fait (voir NOTES) avec remboursement en perles. Vérifié sur les vraies parties : l’ami récupère 332 perles communes + 28 rares, reçoit l’Ent millénaire (boss de la Forêt battu), multiplicateur 382 M → 339 M ; l’utilisateur 24,8 M → 21,2 M (8/19 familiers). Tests OK, sim 22 j sans erreur, rythme inchangé.
- 2.4 (suite, idée de l’utilisateur) : 20 expéditions par jour max, récompense en diamants retirée. Tests OK.
- 2026-12-18 : 2.4 passée en officiel à la demande de l’utilisateur.

## 2026-12-18 fin d’après-midi — 2.5 (bêta)
- 5 retours de l’utilisateur corrigés (voir NOTES 2.5) + trouvailles de taps (son barème) + skin secret + sommaires en grosses cartes (Ascension, Familiers). Tests OK, vraies parties OK sur les 2 écrans.
- 2026-12-18 : 2.5 passée en officiel à la demande de l’utilisateur.
- 2026-12-18 17h15 — 2.6 (bêta) : régression 2.5 en effets réduits (animation:none → animationend jamais déclenché → textes flottants empilés). Remplacé par animation-iteration-count:1 + suppression de secours par minuterie. CPU effets réduits au repos 18 % → 14 %.
- 2026-12-18 : 2.6 passée en officiel à la demande de l’utilisateur.
- 2026-12-18 17h25 — 2.7 (bêta) : 3e familier caché derrière les cercles de sortilèges sur l’iPhone → perché sur le bord gauche du chaudron (#pets .p2 left:-1%;bottom:56%).
- 2026-12-18 : 2.7 passée en officiel à la demande de l’utilisateur.
- 2026-12-18 17h30 — 2.8 (bêta) : à la demande de l’utilisateur, l’épreuve « heures d’alchimie » retirée du grade Enchanteur (ouvre le Volcan) ; les autres grades inchangés. Les deux joueurs remplissent alors toutes les épreuves.
- 2026-12-18 : 2.8 passée en officiel à la demande de l’utilisateur.
- 2026-12-18 17h55 — 2.9 (bêta) : étoiles dorées qui disparaissaient en plein vol (signalé par l’ami) : la minuterie de secours ajoutée en 2.6 (4 s) visait aussi les étoiles, dont la traversée dure 7 s → 12 s.
- 2.9 (suite) : flammes d’enchantement plus chères à la demande de l’utilisateur : ENFL [20,80,300] → [200,1000,4000] éclats (×(1+0,25×rang)) ; total pour tout flammer ≈ 13 k → 169 k éclats. Flammes déjà posées conservées.
- 2026-12-18 : 2.9 passée en officiel à la demande de l’utilisateur.
- 2026-12-18 18h — 2.10 (bêta) : flammes d’enchantement géantes dans la boutique (règle .badge svg 42px) → .ench svg.efl forcé à 8×11.
- 2.10 (suite) : étoiles encore retirées en plein vol : quand on change d’onglet, l’animation de traversée repart de zéro (élément caché) → la minuterie fixe de 12 s tombait au milieu. Remplacée par une vérification : retrait seulement quand l’animation est vraiment finie (getAnimations).
- 2026-12-18 : 2.10 passée en officiel à la demande de l’utilisateur.
- 2026-12-18 18h30 — 2.11 (bêta) : l’utilisateur a fini gardiens + défis du Volcan en 30 min → gardiens et boss adaptés à la puissance d’arrivée (voir NOTES). Boss du Volcan en cours : utilisateur et ami ×1,9 environ (PV restants proportionnels). Tests OK.
- 2026-12-18 : 2.11 passée en officiel à la demande de l’utilisateur.
- 2026-12-18 soir — 2.12 (bêta) : boss en furie + heures gagnées en combattant (plafond 36 h/monde), suite à la discussion « une fois le boss battu on n’a plus rien à faire ». Tests OK.
- 2026-12-18 : 2.12 passée en officiel à la demande de l’utilisateur.

## 2026-12-18 soir — check complet + 2.13 (bêta), à la demande de l’utilisateur
- Tests : 25/25 sans erreur JS (t253 était périmé depuis la refonte des familiers : paire de fusion [0,3] → [1,3]). Les tests t260+ lisent `/home/claude/chaudron` : faire un lien symbolique si le dépôt est ailleurs.
- Vraies parties (utilisateur, ami, + 2 nouveaux joueurs 260c35m8 et 34rzb63b, Android) chargées en 440×956 / 360×697 / 411×833 : aucune erreur, aucune valeur aberrante. Seule erreur remontée : l’ancienne « reading 'c' » (déjà corrigée).
- Sims 60 j : joueur normal Néant j34, dernier grade j52 ; gros joueur Néant j27,5. Aucune erreur.
- Corrigé : « Recommencer de zéro » gardait la maîtrise (`S.mas`), les étoiles sans fin (`S.ci`), les tickets/tours bonus et les quêtes du jour/semaine ; barre de PV du boss en furie invisible (`.fyb` en align-items:flex-start) ; durée estimée des sièges/furies en jours au-delà de 48 h (`etaTxt`) ; vue compacte Android : « Niv 607 » coupé en « N. » quand on achète plusieurs niveaux (préfixe `.lvp` masqué si classe `mx`, ▲ masqué en compact).
- 2026-12-18 : 2.13 passée en officiel à la demande de l’utilisateur.

## 2026-12-18 22h — 2.14 (directement en officiel, demande de l’utilisateur)
- Retour : « les multiplicateurs ne correspondent pas à ce que ça rapporte, surtout sur le boss ». Cause : les boosts (turbo, étoiles, coffres, roue, lune de sang, potions, + « Boost total » plats) s’ADDITIONNENT dans `boostM` ; seuls les sortilèges (Distorsion `warpM`) multiplient. Ex. ami : turbo seul ×320, + étoile astrale « ×300 » = ×620 (×1,9 réel). Et le temps restant du boss utilisait la vitesse instantanée (`dpsNow`).
- Option A choisie : barre d’étoile avec une 2e ligne « tes gains ×N (s’ajoute à tes autres boosts) » (`bmNoStar`, `xTxt`), texte de l’étoile attrapée, coffres et roue avec le vrai effet ; temps restant du boss/furie = moyenne glissante des gains réels sur ~5 min (`gAcc/gAvg` dans `addN`/`bsTick`, gains hors ligne exclus).
- Option B (étoiles multiplicatives, rééquilibrage) proposée mais pas faite.

## 2026-12-19 matin — passage quotidien
- Parties (`chaudron-saves`, dernier envoi 19/12 00h18) : aucune nouvelle erreur JS (seule l’ancienne « reading 'c' » du 18/12 10h50 chez l’ami, déjà corrigée en 2.3), aucune valeur aberrante (seulement les -1 « vides » de `chl`/`skin`).
  - `2tu314g2` (Salameche, iPhone 440×894, 2.14) : grade 6, Volcan, boss vaincu, boss en furie niv 1 à 29 %, 10 UA, 3 h gagnées en combattant.
  - `scx8xito` (Monsterchaps, Android 360×697, 2.14) : grade 6, Volcan, boss vaincu + 1 furie gagnée (maîtrise 1), furie niv 2 à 43 %, 107 UA, 22 h gagnées en combattant.
  - `260c35m8` (Android 411×833) : grade 3, Labo, ~3 jours de jeu, rythme normal d’un joueur occasionnel. `34rzb63b` : pas revenu depuis le 18/12 (71 s de jeu).
- Les deux joueurs principaux ont battu le boss du Volcan au jour 3 (rythme visé : arrivée au Volcan ~j9) ; ils sont maintenant freinés par les heures d’alchimie du grade 7 (attendu, la furie sert à ça).
- Tests : 26/26 sans erreur JS. Build `check` OK. Sim joueur normal 15 j : Labo quitté j3,8, Forêt j7,8, Volcan j12,5, grade 7 j11,8, aucune valeur aberrante (cohérent avec les sims 2.12).
- Rien corrigé, bêta inchangée (= officiel 2.14).

## 2026-12-19 soir — 3.0 (bêta) : grande refonte demandée par l’utilisateur
- Hors ligne : les gains affichés n’étaient pas ajoutés (une sauvegarde au démarrage écrasait l’heure de départ, et le retour d’arrière-plan sans recharger n’était pas compté). Corrigé : `T_LOAD`, `offline(from)`, bouton « Encaisser » (`offPay`), retour d’onglet via `visibilitychange`.
- Retirés : ascension automatique, duos (remplacés par 12 trios, `TRIO`), combo par paliers (combo décimal ×1,1… plafond ×2, +0,2 par niveau de « Maître du rythme »).
- Progression par monde : objets jusqu’à 20 000 niveaux, enchantements `enMax=6+3·(monde−2)`, sorts `spMax=15+3·(monde−2)`, familiers `pMax=10+2·monde`, coûts en éclats indexés sur `EWF` (√ de l’échelle des diamants). Récompenses d’histoire selon le monde (`qRew`).
- Étoile astrale : chance `astP` (base 2 %, +familier « Comète du Berger », +20 % pendant 1 min avec l’Élixir astral). Roue : décor neuf, nouvelles récompenses, tours achetables en éclats (10/jour, prix croissant).
- Interface : HUD par pastilles (cumul des étoiles visible), appui long 0,7 s sur un sort = auto pour ce sort, colonnes latérales propres, boutique plus contrastée, fiche familier, éveil visible, quêtes avec raccourcis, sac plus guidé.
- Tests : tous sans erreur JS + nouveaux t300 (lot 1) et t301 (lot 2). Sims : normal grade 7 vers j10‑11 (avant j11,8), gros joueur proche de 2.14. Détails : NOTES « État actuel 3.0 ».
- Branche `claude/project-thread-h62n8p`, PR vers main en attente de l’accord de l’utilisateur. Officiel toujours 2.14.
- 19/12 19h42 : PR 4 fusionnée (bêta 3.0), puis **3.0 publiée en officiel** à la demande de l’utilisateur (cache chaudron-v50).

## 2026-12-19 21h30 — 3.1 (bêta) : reprise de la refonte 3.0 après retour de l’utilisateur
- Retour : « la roue ne me plaît pas, l’éveil des familiers n’est qu’un halo au milieu du familier, désencombrement mieux mais pas optimal ».
- Audit du prompt 3.0 point par point (captures iPhone 440×956 et Android 360×697 avec les vraies parties) : hors ligne OK (offPay ajoute bien), trios/équipement OK, recharges OK, appui long OK. Manquaient : vraie évolution des familiers, vraie refonte de la roue, HUD/messages qui cachaient encore le chaudron (Android surtout).
- Familiers : `petSVG(i,st)` dessine le familier selon l’éveil (★ foulard + médaillon + cercle runique au sol ; ★★ ailes d’esprit, contour lumineux, reflet, orbes ; ★★★ couronne, ailes dorées, teinte dorée, peau constellée, étincelles). Repères par familier `PAN` (tête/cou, repère 64×64), masques `#pvm<i>` créés par `pvInit()` dans `#pvdefs`. Utilisé au labo, dans la liste et la fiche (frise des 4 formes). Ancien anneau `.awx` neutralisé.
- Roue : écran plein (`#wm` / `#wc`), cadre doré à 24 lumières, segments en icônes (+ ×10/×25/×50), aiguille-cristal, moyeu « TOURNER » (`#wgo`) qui affiche le compte à rebours, légende des 10 gains avec leurs chances, révélation du gain (`wPop`, bouton `#wok`). Diamants gagnés affichés avec `fmt`.
- Labo : HUD sur une ligne (plusieurs étoiles = une pastille « N étoiles · gains ×… »), messages du labo un par un posés sur la barre d’objectif (`#tlab`), bouton ^ sous le Sac décalé, libellés fixes masqués en `tight2`, 8 chiffres flottants max.
- Tests : tous sans erreur JS ; t301 adapté (gain lu dans la fenêtre de gain) ; nouveau t310. Simulation courte sans erreur (aucun changement d’équilibrage).
- 19/12 22h17 : **3.1 publiée en officiel** à la demande de l’utilisateur (cache chaudron-v51).

## 2026-12-20 matin — passage quotidien
- Parties (dernier envoi 20/12) : aucune nouvelle erreur JS (seule l’ancienne « reading 'c' » du 18/12, corrigée en 2.3), rien d’aberrant.
  - `2tu314g2` (Salameche, iPhone, 3.1) : grade 6, Volcan, presque pas joué depuis la 3.1 (total 1,43e34 → 1,46e34).
  - `scx8xito` (Monsterchaps, Android 360×697, 3.1) : grade 6, Volcan, pas de progression depuis le 19/12 (a juste ouvert la 3.1).
  - `260c35m8` (Android 411×833, 3.1) : grade 4, Labo, 1re ascension, rythme occasionnel normal. `34rzb63b` : pas revenu.
- Tests : tous sans erreur JS (t94 affiche `[]` sur deux lignes). Build `check` OK. Sim joueur normal 15 j : grade 7 + Abysses vers j14, aucune erreur ni valeur aberrante.
- Rien corrigé, bêta inchangée (= officiel 3.1).

## 2026-12-20 19h30 — 3.2 (bêta) : combo ×5, super étoile, 10 boss en furie
- Demande : combo qui continue jusqu’à ×5 (de 0,1 en 0,1, de plus en plus long) ; les 3 étoiles actives ensemble déclenchent une super étoile ; 10 boss en furie au total, le 10e termine les heures d’alchimie demandées.
- Combo : `CMS(k)` = taps cumulés pour le palier k (5/palier jusqu’à ×2, puis +1,5 tap par palier) → ×2 à 50 taps, ×3 à 183, ×4 à 465, ×5 à 898. « Maître du rythme » (`cmb`) ne relève plus le plafond : −8 % de taps par niveau (×5 à 539 taps au max). Barre de progression vers le palier suivant sous la pastille Combo.
- Super étoile : les **5** étoiles (argent, or, arc-en-ciel, enflammée, astrale) actives en même temps (précision de l’utilisateur, 19h48). Effet : bonus des étoiles ×2 pendant 30 s (`sst`, `SSTD`), puis 3 min d’attente (`SSTCD`). Grosse étoile animée au-dessus du chaudron, pastille « ✦ Super ×2 », compteur `S.st.sst`.
- Furie : `FYMAX=10` par monde, PV ×1,5 par furie au lieu de ×3 (`FYM`) sinon le 10e était inatteignable (10e = 58× le boss au lieu de 59 000×). Au 10e : `S.sag` monte jusqu’aux heures demandées par le prochain grade qui en exige. Migration `S.fyv=2` : furie en cours recalculée, même part restante (ami : furie 5 à 57 %, 36,4 Dc PV au lieu de 1,17 Ud).
- Rythme réel de l’ami (sauvegardes) : 3,5 à 20 « PV de boss »/h → les 10 furies (≈170× le boss) en 1 à 3 jours, du même ordre que l’attente des heures (≈55 h pour lui) : une vraie alternative pour qui joue activement.
- Tests : tous sans erreur ; nouveau t320. Simulations : normal G11 jour 43,5 (comme avant), gros joueur Abysses jour 8,9. Le bot de simulation est bien plus faible que les vrais joueurs sur les boss (siège du Volcan 71 h contre 2 h pour l’ami) : il ne sert pas à juger le rythme des furies.
- 20/12 19h53 : **3.2 publiée en officiel** à la demande de l’utilisateur.

## 2026-12-20 20h30 — 3.3 (bêta) : les heures d’alchimie deviennent des POINTS d’alchimie
- Demande : « long et un peu chiant, mais pas que des heures » ; des points gagnés partout dans le jeu, à placer, achetables très cher, impossibles à tout prendre en une journée. Proposition validée en entier (y compris « placer ou garder » pour des savoirs).
- `S.pa` réserve, `S.sag` = points placés (anciennes heures gardées 1 h = 1 point), `S.pad` compteurs du jour. Quotas/jour : temps 30 (1/h, 2/h en jeu), expéditions 20, objectifs/quêtes 10 (2/objectif, 6/coffre du jour), étoiles 10 (1 pour 10), ascensions 10 (1, Ultra 5), artisanat 5, roue/mini-jeux 6. Sans quota : gardien 25, boss 60, défi 15/palier, furie 5→30 (+150 au 10e), coffre de la semaine 10, marques/Hardcore (36/monde). Achat : 5 points pour 300×DWF diamants, ×2 par achat, 3/jour.
- Épreuves de grade `pa` (`PAR=[60,600,1300,2100,3000,4000,5500]`, cumulés). Savoirs (`SAV`, 20 niv., coût 10+5×niv) : feu +3 % gains, main +5 % taps, astres +4 % durée des étoiles.
- Écran : panneau « Points d’alchimie » dans le menu des grades (réserve, Placer tout, carnet du jour avec quotas, sources sans limite, achat, savoirs) ; pastille ✦N sur l’insigne de grade.
- Simulations : normal G11 jour 39,5 (43,5 avant), ≈100 points/jour pour le bot qui fait tout ; gros joueur Abysses jour 6,9 (8,9 avant) puis freiné par les points (Grand Sage 2 100) : on ne peut plus foncer.
- Tests : nouveau t330, t320 adapté (furies → points).
- 20/12 20h48 : **3.3 publiée en officiel** à la demande de l’utilisateur.

## 2026-12-20 21h — 3.4 (bêta) : défilement du menu des grades
- Signalé : « problème de scroll sur cette page » (menu des grades, devenu long avec les points d’alchimie).
- Cause : `render()` appelait `renderGr()` à chaque passage tant que le menu était ouvert → contenu reconstruit ~3 fois/s (mesuré : 10 fois en 3 s), ce qui casse le défilement au doigt sur iPhone. Corrigé : on ne reconstruit que si le contenu change (`grLastH`), position de défilement gardée ; carte `max-height:100%` (ne déborde plus sous les zones sûres).
- 20/12 20h53 : **3.4 publiée en officiel** à la demande de l’utilisateur.

## 2026-12-20 21h05 — 3.5 (bêta) : le vrai blocage du défilement
- L’utilisateur : toujours impossible de défiler dans les grades après la 3.4.
- Vraie cause : un `touchmove` global (anti-zoom/anti-rebond) annulait tout glissement du doigt hors de `.scroll` et `#qdc`. Le menu des grades (`.grc`), la roue plein écran (`#wc`, 40 px à défiler sur Android) et d’autres fenêtres ne défilaient donc qu’au programme, pas au doigt. Mon test 3.4 réglait `scrollTop` par programme : il ne pouvait pas le voir.
- Correction : au `touchstart`, on cherche la zone qui défile vraiment sous le doigt (overflow auto/scroll + contenu plus grand) ; le glissement n’est bloqué que s’il n’y en a pas.
- Vérifié avec de vrais gestes tactiles (CDP `Input.dispatchTouchEvent`, script /tmp/swipe.js) : grades 0 → 225 px par glissé (iPhone et Android), roue Android 0 → 40, boutique inchangée.
- 20/12 20h58 : **3.5 publiée en officiel** à la demande de l’utilisateur.

## 2026-12-21 matin — passage quotidien, 3.6 (bêta)
- Parties (dernier envoi 21/12 00h48) : aucune nouvelle erreur JS, rien d’aberrant.
  - `2tu314g2` (Salameche, iPhone, 3.5) : grade 6, Volcan, boss battu, 1 furie gagnée, défis en Difficile faits ; il ne reste que les points d’alchimie pour le grade 7 (202/600).
  - `scx8xito` (Monsterchaps, Android 360×697, 3.5) : 10 furies du Volcan gagnées, grade 7 et arrivée aux Abysses le 21/12 (jour 5 ; visé ~j14, gros joueur), 1er gardien battu, 600/1300 points.
  - `260c35m8` (Android 411×833, 3.1) : grade 4, Labo, 1 furie+ ; bloqué seulement par les 2 défis du Labo en Difficile (« Mains liées » en cours). `34rzb63b` : pas revenu.
- Corrigé sur la bêta (VER 108), repéré en chargeant la partie de l’ami en 360×697 :
  - production « /s » réduite à une taille illisible et en partie sous l’insigne de grade quand un gros boost est actif. `rateFit` mesurait `scrollWidth`, qui ignore le débordement à gauche d’un contenu centré → mesure par `Range`, et passage sur 2 lignes (`#rate.r2`) quand il faudrait réduire sous 80 %. Transition de `font-size` retirée (elle faussait la mesure).
  - pastille des étoiles (`#hud`) affichée par-dessus les fenêtres (menu des grades…) → masquée tant qu’une fenêtre est ouverte.
- Tests : pas d’erreur JS. t50b « tcine » s’affiche parfois vide (une fenêtre d’objectif bloque les taps du test avant le palier) : défaut du test, déjà présent en 3.5. Ne pas lancer les tests en même temps que des simulations (t50b plante par manque de temps).
- Sims joueur normal (3, équilibrage 3.5) : Abysses j8,5–8,9, Cosmos j11,8–13,5, grade 8 j8,8–9,5, une partie au Palais j15,9 (visé : Abysses ~14, Cosmos ~21, Palais ~28). Aucune valeur aberrante. Nettement plus rapide que le rythme visé.
- Proposé (pas fait) : ralentir à partir des Abysses (PV des boss 4–5 et/ou points demandés), à décider par l’utilisateur.
- 2026-12-21 : 3.6 passée en officiel à la demande de l’utilisateur (cache chaudron-v56).

## 2026-12-21 — 3.7 (bêta) : boss des Abysses et du Cosmos plus résistants (accord de l’utilisateur)
- Mesure 3.6, joueur normal : Abysses j8,5–8,9, Cosmos j11,8–13,5, Palais j16–19,5, dernier grade vers j58. Seul le milieu était trop rapide (la fin est tenue par les points d’alchimie) → seuls ces 2 boss changent : Abysses ×3, Cosmos ×2,5 (`SHP` et `PPBW`, qui multiplie `PPB`). Points et autres mondes inchangés.
- Après, joueur normal (3 sims) : Abysses j9,9–11,5, Cosmos j17,9–19,8, Palais j25,5–28,8 (visé 14/21/28), Néant j31,5 et dernier grade j59,5 (1 sim complète). Gros joueur (1 sim avant/après) : Cosmos j10,6 → 13,6, Palais j16,6 → 20,9.
- Un siège déjà lancé garde ses PV (vérifié avec la partie de l’ami). Les furies de ces 2 mondes partent des PV du boss, donc plus longues aussi.
- Simulations : les lancer une par une (en parallèle, elles sont beaucoup plus lentes).
- 2026-12-21 : 3.7 passée en officiel à la demande de l’utilisateur (cache chaudron-v57).

## 2026-12-21 — 3.8 (bêta) : enchantements pour les 6 objets de monde
- Demande : les enchantements s’arrêtaient à la Singularité (index 12), rien pour les objets ajoutés en 2.1/2.2.
- Fait (`ENC0` 14–19, ajoutés en fin de `ENO`, sauvegardes compatibles) : Graine = durée des expéditions −3 %, Forge = dégâts aux boss +5 % (`bsDm`, sièges et furies), Trident = recharge des sortilèges −2 %, Étoile = étoile astrale +0,3 point, Sceptre = trouvailles au tap +10 %, Vide = tous les gains +5 % (par unité de `en()`, soit 2 niveaux). Mêmes étoiles/flammes/marques et mêmes formules de prix (rang suivant : 254 k 💎 pour la 1re étoile de la Graine). Une ligne n’apparaît que si l’objet est débloqué (`enVis`), et le total « n/N » ne compte que ces lignes.
- Tests sans erreur JS (+t380), 3 vraies parties OK. Sim joueur normal : Cosmos j18,8, Palais j26,5, Néant j32,5, dernier grade j56,5 (rythme 3.7 conservé).

## 2026-12-21 après-midi — 3.9 (bêta) : retours de l’ami (accord de l’utilisateur)
- Constat : `o.pk` ne compte pas les boosts. L’ami (boost moyen ~3 200 avec Distorsion, simulé sur sa partie) finissait un défi Hardcore en ~1 min et le boss des Abysses en quelques heures (siège lancé avant la 3.7).
- Fait : boost moyen `S.bA` (`bTrack`, ~1 h de jeu), défis × `bF()` = max(1, moyenne/100) sauf contrainte « b » ; siège ≥ 6 h de jeu avec boosts (`bAvg`), furies toujours basées sur l’ancien calcul (`o.fb`). Mesuré : défi Hardcore de l’ami ~1 min → ~32 min ; utilisateur 12 et ~42 min (Volcan).
- Coffres : multiplient les gains (`chMul` : ×1,5 / ×2, 30 / 60 min) + perles + éclats (10 / 50 % d’une Ultra Ascension, `uaRef`). Quêtes allongées selon le grade.
- Mini-jeux : spécialités (`mgSp`) affichées avec le gain au record. Combo compté pour moitié pendant la Rage (`cmR`). Prix en « ≈ N Ultra Ascension » ; record et explication pour les étoiles sans fin.
- Sim joueur normal 34 j : Cosmos j18,5, Palais j26,5, Néant j32,9 (inchangé). Tests OK (+t390).
- À faire ensuite : 4.0, branche « fonctionnalités » de la Constellation, une fois les idées choisies par l’utilisateur et son ami.
- Idée restante : « Chaudron froid » (sans boost) reste court (~3 min en Hardcore pour l’utilisateur au Volcan).

## 2026-12-21 soir — 4.0 (bêta) : branche « Merveilles » (idées 1 à 5 choisies par l’utilisateur et son ami ; « l’étoile astrale attire les autres » refusée)
- 5 étoiles dorées `mv1`–`mv5` en fin de `CNL` (branche 6, angle 120°), `fn:1` = « Étoile de pouvoir », volontairement PAS `ks` (sinon l’épreuve de grade « étoile majeure » serait donnée). Permanentes.
  - Couveuse éternelle (`kegg`, Labo, 15 éclats), Second souffle (`kgr`, Forêt, 60 : plus de repos de 90 s), Apprentis infatigables (`kxp`, Forêt, 120), Étincelle céleste (`kse`, Volcan, 800 : 1 sort au hasard/min, jamais la Pluie d’étoiles sinon boucle infinie), Mémoire du ciel (`kci`, Abysses, 5 000 : moitié des étoiles sans fin gardée après une UA, pas après un voyage).
- `mvTick()` (dans `plusTick`) rattrape l’absence ; expéditions à tour de rôle, 20 départs/jour respectés, bouton « Relance auto » par apprenti (`S.exa`, `S.exl`).
- Tests OK (+t400). Sim normale 60 j : Cosmos j17,5, Palais j24,9, Néant j31,5, dernier grade j56,5.
- Pour ajouter une merveille : fin de `CNL`, `b:6`, `df.fn:1`, et vérifier la place sur la carte.
- 4.0 (suite, demande de l’utilisateur : trop bon marché, pas avant le monde 3) : Merveilles fermées avant le Volcan ; prix 25 k / 50 k / 100 k / 200 k (Volcan) et 1,5 M (Mémoire du ciel, Abysses). Calés sur les éclats gagnés par Ultra Ascension : Volcan ≈ 50 k (utilisateur), 30–110 k (sim normale), ≈ 200 k (ami) ; Abysses ≈ 400–600 k (sim), > 1 M (ami). Sim 34 j : rythme inchangé (Cosmos j18,5, Palais j25,5, Néant j31,8).
- 4.0 (suite) : page de test réservée au propriétaire (bloc « Page développeur » en fin de `dev/master.txt`, test t410). Ne PAS la mentionner dans les notes de version ni à l’ami. Une partie modifiée porte `S.dev` : `analyse.py` affiche « MODE DÉVELOPPEUR », ne pas en tirer de conclusions sur le rythme. Copies locales sous les clés `chaudron-dev-*` (jamais envoyées).
- 2026-12-21 : 4.0 passée en officiel à la demande de l’utilisateur (avec 3.8 et 3.9 ; cache chaudron-v58).

## 2026-12-21 soir — 4.1 (bêta) : mode portrait
- Demande : bloquer en portrait. Android installé : déjà fait par le manifeste. iPhone/navigateur : verrouillage impossible → écran « Redresse ton téléphone » (`#rot`) quand l’appareil est couché (orientation de l’appareil, pas de la fenêtre, à cause du clavier Android). Le jeu continue de tourner dessous. Tablettes et ordinateurs non concernés. Test t420.
- 4.1 (suite, capture de l’utilisateur) : pastilles du labo coupées et posées sur les boutons pendant la super étoile (aussi en 360 px avec 5 étoiles + combo). Super et étoiles fusionnées en une pastille, version courte `k1` si la place manque (`hudFit`). Test t430 (5 tailles d’écran).
- 4.1 (suite, capture des Abysses) : carré grisé autour du chaudron = vignettage de `#stage::after` limité à la zone → déplacé sur tout l’écran (`#scene::after`) ; ombre du hublot rognée → `#win` en overflow visible ; « /s », boost et barre d’objectif lisibles sur fond clair ; barre du bas étendue aux bords. Vérifié dans les 7 mondes (440 et 360 px). Tout nouveau réglage visuel : regarder aussi Abysses et Palais (fonds clairs).
- 2026-12-21 : 4.1 passée en officiel à la demande de l’utilisateur (cache chaudron-v59).

## 2026-12-21 soir — 4.2 (bêta) : boutons déréglés après une rotation (iPhone)
- Signalé par l’utilisateur : après un passage en paysage puis retour en portrait, les touchers ne répondent plus bien ; seul fermer/rouvrir répare. NON reproductible sous Chromium (mise en page identique avant/après) → hypothèse : décalage de Safari entre l’image et les touchers.
- Fait : sur iPhone, au retour en portrait, sauvegarde + redémarrage automatique sans écran d’accueil ; étoiles, sorts, combo, turbo et onglet repris (`ROTK`, sessionStorage). Android : pas de redémarrage. Perdus : combat de gardien ou mini-jeu en cours.
- À CONFIRMER par l’utilisateur sur son iPhone (un rechargement pourrait ne pas suffire là où fermer/rouvrir suffit). La page de test affiche les mesures de la dernière rotation. Test t440.
- 2026-12-21 : 4.2 passée en officiel à la demande de l’utilisateur (cache chaudron-v60).

## 2026-12-21 soir — 4.3 (bêta) : page de fin de monde
- Demande : le message « nouvel objet » disparaissait trop vite → vraie page au voyage (`wpShow`) : trophée, exploits dans le monde quitté, relique, puis monde suivant (particularité, nouvel objet et comment le débloquer, ce qui repart de zéro). Reste affichée jusqu’au bouton « Entrer ». La petite carte « Un nouvel objet » ne s’affiche plus en double.
- Compteurs par monde : `S.wo.s0` (valeurs à l’arrivée, `est:1` si partie d’avant la 4.3 → « depuis le début de l’aventure »), bilans gardés dans `S.wh[monde]`, revus depuis la carte. Trophée : or = 2 défis Hardcore + 10 furies, argent = l’un des deux, bronze sinon (sans récompense). Page aussi après le Néant. Test t450, aperçu dans la page de test.
- 2026-12-21 : 4.3 passée en officiel à la demande de l’utilisateur (cache chaudron-v61).

## 2026-12-21 soir — point sur le jeu et cap
- Objectif de l’utilisateur : une fois le jeu bien fini, le mettre sur le Play Store. Récupération automatique de partie : proposée, refusée pour l’instant (le code de sauvegarde manuel suffit).
- À régler avant une publication : l’envoi des parties (clé visible dans le code, pas de réglage pour le couper, à déclarer dans une politique de confidentialité), la page de test à retirer, les débuts de partie.
- Idées proposées, en attente de réponse : spécialités au choix, nouveau cycle après le Néant, événement du week-end, duel entre amis. Constat : l’ami gagne ~300 points d’alchimie/jour → dernier grade dans 2–3 semaines, puis seulement la Tour.

## 2026-12-21 — 5.0 (bêta) : spécialités et nouveau cycle (accord de l’utilisateur)
- **Spécialités** (dès le Volcan, `S.spc`, `SPD`, `spcShow`) : Tapeur (5→9 % d’une seconde de production par tap × combo, plein effet jusqu’à 10 taps/s ; hors ligne ÷2), Dormeur (hors ligne ×2→×3, +4→8 h ; combo ≤ ×2), Dresseur (4e familier, familiers +0→20 % ; turbo 2× plus long), Mage (sort lancé à la main ×2→×3 ; autos coupés). 5 niveaux (`SPCX`), petite part gardée au niveau 5. Changement après une Ultra Ascension.
- **Cycles** (`S.cy`, `cyShow`, `cyGo`, bouton dans la carte après le Néant) : gains ×3 (`CYM`), gardiens et boss ×8 (`CYH`) par cycle, points demandés ÷2, une règle surprise par monde (`CMD`, `wmd(k)`), un pouvoir au choix parmi 3 (`CPD`, `cp(k)`), trophées de diamant.
- Sims joueur normal : 1er cycle inchangé (dernier grade j56,5), 2e cycle 17,5 j (13,5 avec `CYH`=3, 23,5 avec 12). Nouvel outil `dev/sim/cycle.js` (joue un cycle à partir d’une sauvegarde terminée). Le bot n’utilise pas les spécialités : leur équilibre reste à juger sur de vraies parties.
- Bugs trouvés en route : `GR[].T` est préparé au démarrage → rappeler `grT()` si les épreuves changent. Test t500.
- 2026-12-21 : 5.0 passée en officiel à la demande de l’utilisateur (cache chaudron-v62).

## 2026-12-22 nuit — 6.0 (bêta) : ruses, commandes, carnet, fêtes, Colosse, « À faire » (accord de l’utilisateur : « tu peux faire tout ce que tu as dit »)
- **Ruses de combat** : 14 ruses + un mélange (`RUSE`, `BFM` nom → ruse, moteur `RT`). Écran de départ (`#bfgo`, `BF.wait`, `bfGo()`), le temps ne démarre qu’au toucher. Coup ordinaire ×0,6 (`BNB`), bonnes actions 4 à 18 coups. Mesuré avec des robots (45 s, 5,5 touchers/s, ancien système = 247) : bon joueur 235 à 320, taper au hasard 10 à 270, souvent 130 à 210. « Sans faute » (≥ 4 bonnes actions, 0 erreur) : 5 perles.
- **Commandes du village** : remplacent les 3 quêtes du jour (`S.dq.v6`, `OT`, `VL`), objectifs calés sur la moyenne par jour du joueur ; 1 échange par jour ; 4 commandes → souvenir du villageois. Le coffre d’argent est inchangé ; un coffre déjà ouvert le jour de la mise à jour reste ouvert.
- **Carnet** (`S.nb`, `NB`) : 35 pages + 8 souvenirs + 5 cachées, 7 réponses à +2 %. Suite pour les cycles : 14 pages au 2e, 7 au 3e (`cyPage`).
- **Fêtes** (samedi-dimanche, `feteK`, 6 en rotation) : lampions, 3 cadeaux, fanions +1 %. **Colosse** (`cb*`) : boss commun de la semaine, un fichier par joueur dans `chaudron-saves/boss/` (bêta : `test/boss/`).
- **« À faire »** (`#tdb`, `tdList`) et **3 équipes de familiers** (`S.eqp`).
- Page développeur : fête suivante, +50 lampions, page du carnet, assauts du Colosse, nouvelles commandes, combat d’essai.
- Corrigé en route : la carte « Nouveau » et les messages du labo passaient par-dessus les fenêtres ; une fenêtre `pgBox` se refermait si on appuyait longtemps sur le bouton qui l’ouvre.
- Sims avant/après : joueur normal (2 graines) dernier grade jour 56,5–57 dans les deux cas, arrivée au Néant 1 à 5 jours plus tôt (28,5–32 au lieu de 29,5–37) ; gros joueur : Cosmos jour 11,9 au lieu de 12,6. Le bot ne joue ni les commandes, ni les cadeaux des fêtes, ni le Colosse.
- À JUGER sur de vraies parties : difficulté des ruses au doigt (robots seulement), PV du Colosse (3 500 + 2 500 par joueur en plus), échange réel entre deux téléphones (réseau simulé dans les tests).
- Un 3e joueur est actif (`260c35m8`, Android 411×833, sans nom, Forêt).

## 2026-12-22 (2) — 6.1 (bêta) : familiers redessinés
- Demande de l’utilisateur : refaire tous les familiers, surtout leurs évolutions (l’ancien système posait les mêmes foulard, ailes et couronne sur tout le monde).
- 20 familiers × 4 formes, toutes dessinées à part (silhouette, pose et accessoires propres), plus Minou et Salamandre en une forme. Chaque forme a son nom ; les formes à venir restent en ombre « ? ? ? » dans la carte.
- Page d’évolution à chaque éveil (ancienne forme → éclat → nouvelle forme et son nom). Marche aussi en effets réduits.
- La forme évoluée est affichée partout (labo, liste, trios, équipes, fusion). Familiers un peu plus grands au labo. Teinte chromatique choisie pour chacun au lieu d’une seule rotation pour tous.
- Affichage corrigé : Dragonneau, Léviathan et Wyverne annonçaient jusqu’à « −303 % de durée » d’expédition ; le texte s’arrête maintenant à −60 % (max), le plafond déjà appliqué par `exDur`.
- Aucun changement d’équilibrage ni de sauvegarde. Page développeur : « Familiers équipés : forme suivante » et « Voir une évolution ».
- Vérifié : nouveau t610 (gestes au doigt, 360 et 440 px, partie de démo + les 3 vraies parties), t310 adapté. Fluidité mesurée avant/après : 60 images/s en effets réduits dans les deux cas, 48 contre 46 en effets complets.
- Repéré au passage (déjà présent avant) : l’étoile enflammée (animation `flk`) fait tomber à environ 35 images/s en effets complets. À alléger un jour.

## 2026-12-22 — passage quotidien (6.1 en bêta, 5.0 en officiel)
- Parties (dernier envoi 22/12 00h22) : ami `scx8xito` grade 7 Abysses (jour 6, en 5.0), utilisateur `2tu314g2` grade 6 Volcan (jour 6, en 4.3), `260c35m8` grade 5 Forêt (jour 5). `34rzb63b` pas revenu. Aucune nouvelle erreur JS (seule l’ancienne « reading 'c' » du 18/12, corrigée en 2.3), aucune valeur aberrante (NaN, Infinity, négatifs).
- Tests : tous sans erreur JS (t600 + t610 relancés à part : la batterie complète dépasse 10 min).
- Sim joueur normal 30 j (1 graine) : Forêt j2,8, Volcan j6,5, Abysses j9,5, Cosmos j16,8, Palais j23,5, grade 10 j25,8. Dans la fourchette déjà mesurée (partie plutôt rapide sur le Volcan) ; rien d’aberrant.
- Rien corrigé. Propositions en attente inchangées (ruses et Colosse à juger sur de vraies parties en 6.0/6.1, étoile enflammée à alléger).

## 2026-12-22 (3) — 6.1 (bêta) : étoiles du labo allégées
- Demande de l’utilisateur : que l’étoile enflammée ralentisse moins le jeu. Mesures refaites proprement (temps processeur par image, 5 passages) : la vraie coupable est l’étoile **astrale** (3 ombres floues) — 18,6 ms par image contre 8,4 sans étoile en effets réduits, 31 contre 18 en complets. L’enflammée ne coûtait qu’environ 10 % en complets ; la note du 22/12 (2) sur `flk` venait d’une seule observation et était fausse.
- Les 5 étoiles n’utilisent plus aucun `filter` : couleurs dans les dessins `i-gstar0/2/2b/3/4`, halo en dégradé. Après : astrale 8,5 ms en réduits (= sans étoile), 19,8 en complets.
- L’arc-en-ciel a de vraies couleurs d’arc-en-ciel qui glissent, au lieu d’une étoile dont la teinte tourne. Zone de toucher, vitesse et bonus inchangés.
- Nouveau t611 (attrape au doigt des 5 étoiles, 360 et 440 px, démo + 3 vraies parties).

## 2026-12-22 (4) — 6.1 (bêta) : tous les familiers de face
- Demande de l’utilisateur : il aime les nouveaux familiers, mais pas ceux de profil. 24 formes redessinées de face : Corbeau 1-2, Phénix 1-2, Phénix d’ombre 1, Drake de jade, Wyverne 1 et 3, Léviathan 1-3, Griffon 1-3, Licorne 1-3, Pégase 1-3, Kitsune 1-2, Chat-huant 1 et Salamandre (retraitée, maintenant noire à taches dorées).
- **Règle de style à garder : toujours de face.** Pour varier les étapes, jouer sur la pose (assis, debout, en vol, cabré, rampant), pas sur le profil.
- Têtes de face réutilisables : `df` (dragon), `lf` (serpent de mer), `ef` (aigle), `hf` (cheval). Les anciennes têtes de profil `dh`, `lh`, `eh`, `hh` sont supprimées.
- Aucun autre changement (noms, effets, teintes, sauvegardes).

## 2026-12-22 (5) — 6.1 (bêta) : nouvel écran titre
- Demande de l’utilisateur : un vrai écran titre épique, avec des décors et quelques nouveaux familiers, sans tout dévoiler. Avant : un chaudron dans le vide et 12 vignettes en cercle.
- Scène complète : lune, aurore, îles volantes, volcan, maison de grand-mère, lac (tentacules), créature en ombre devant la lune, gros chaudron, logo dessiné. 5 familiers en première évolution (Lutin, Kitsune, Dragonneau, Hibou, Fée).
- La potion prend la couleur du joueur ; irisée pour la couleur la plus haute (blanc), le cas des deux joueurs. START : colonne de lumière qui jaillit du chaudron.
- Fluidité (médiane de 7 mesures, calcul par seconde) : effets complets 1 553 ms contre 1 638 avant ; effets réduits 919 ms contre 752 avant, 60 images/s dans les deux cas (les animations du titre jouent maintenant aussi en réduits). Fichier du jeu : +78 Ko.
- Les couches fixes sont limitées à la taille de l’écran (mémoire sur iPhone). Moteur de Safari non disponible dans l’espace de travail : rendu à confirmer sur l’iPhone.
- Nouveau t620 (5 tailles d’écran, START au doigt). Le message « ♪ Touche l’écran… » et le déroulé du chargement n’ont pas changé.

## 2026-12-22 (6) — 7.0 (bêta), morceau 1 : combats en grand, familiers au combat
- Demande de l’utilisateur : une très grosse mise à jour (7 morceaux), livrée morceau par morceau sur la bêta. **Pas de passage en officiel sans « passe en officiel ».**
- Les 21 adversaires et le Colosse sont redessinés (`PFD.b0…b21`, 2 états : calme, en colère), une arène par monde + Tour + Colosse (`ARN(k)`), entrée en scène, colère à 50 % de PV, chute avant l’écran de résultat, page du boss au début d’un siège ou d’une furie.
- Les familiers équipés se battent : 20 pouvoirs (`PWR`, 8 familles `PWK`), charge en 28 s environ + un peu à chaque bonne action. Mesuré par robots (6 ruses, bon joueur) : +8 à +24 % de coups avec les formes de base, +19 à +59 % avec trois ★★★ (moyenne +37 %) ; les PV des gardiens montent si vite que cela avance un combat de quelques minutes au plus. Au Colosse, le pouvoir vaut pareil pour tous les joueurs.
- Vérifié : batterie complète sans erreur JS, nouveau t700 (gestes au doigt, 360 et 440 px).

## 2026-12-22 (7) — 7.0 (bêta), morceau 2 : Noël au village
- Du 20 décembre au 6 janvier (`nxY()` = année en cours, 0 hors saison ou en simulation) : neige, guirlande, chaudron décoré, bouton cadeau dans la colonne de droite, écran titre enneigé.
- Le sapin : 12 décorations à accrocher contre des **grelots** (étoiles, expéditions, commandes, combats, mini-jeux, temps de jeu ; plafond par source et par jour, `NXC`), 318 grelots au total, soit 5 à 9 jours. Sapin fini : « Chaudron de Noël » (skin 17) et +2 % de gains.
- 12 paquets, un par jour du 22 décembre au 2 janvier ; un jour manqué se rattrape jusqu’au 6. Le 25 : nouveau familier « Renne des neiges » (index 22, `nx:1` = familier de fête, hors du total et des conditions de rareté).
- Un traîneau passe au labo toutes les 4 à 7 minutes et lâche un paquet en parachute.
- **Pour être vu en officiel, il faut un « passe en officiel » avant le 6 janvier.** Rien ne casse sinon : hors saison tout est éteint, et la fête revient l’année suivante.
- Fluidité : +0,8 ms par image en effets réduits, +2,8 en complets, 60 et 53 images/s. Batterie complète + nouveau t710 (date simulée, gestes au doigt).

## 2026-12-22 (8) — 7.0 (bêta), morceaux 3 à 6 : maison, expéditions, décors, voisins
- **La maison de grand-mère** (Grimoire, dès la Forêt) : 8 pièces × 3 travaux, payés en objets du sac et en temps (20 min à 14 h), un chantier à la fois, chef de chantier = familier libre le plus éveillé. Chaque travail donne un petit texte de grand-mère et un bonus (hors ligne, production, étoiles, taps, boost, diamants, gains). Les familiers non équipés y vivent ; une trouvaille par jour et par pièce réparée. Pièce 8 cachée, ouverte quand les 7 autres sont réparées. Maison finie : +3 % de gains.
- **Expéditions vivantes** : compagnon (choisi ou au hasard), bande animée par apprenti, une rencontre par expédition avec 3 choix (prudent 80 %, audacieux 50 % et double, compagnon 45 à 97 % selon ses qualités et son éveil). 18 rencontres, 18 cartes postales (+0,5 % de gains chacune). Sans réponse, rien n’est perdu ; la relance automatique marche comme avant ; les expéditions déjà en cours se terminent normalement.
- **Décors** des 7 mondes redessinés (`DEC`), effets animés recalés, carte du voyage illustrée (`CAR`, nuages sur les mondes pas encore vus).
- **Les voisins** (Grimoire, dès la Forêt) : visite du labo et de la maison des autres joueurs, un cadeau par jour et par voisin. Vitrines `amis/<did>.json`, cadeaux `cadeaux/<destinataire>/<expéditeur>.json` (bêta : `test/`). Contenu reçu = donnée non fiable, nettoyée par `amClean`/`amGift` ; la valeur des cadeaux est calculée chez celui qui reçoit. Sur la bêta, un « Voisin d’essai » permet de tout tester seul.
- Corrigé au passage : les fenêtres Colosse et Fête rejouaient leur animation d’ouverture à chaque mise à jour, ce qui faisait rater des touchers (`setPG`).
- Tests : t720 (maison), t730 (expéditions), t740 (voisins, dépôt simulé en mémoire : aucun appel ne sort), t750 (décors et carte).
- Simulation (jour d’arrivée dans chaque monde, de la Forêt au Néant) :
  | Joueur | 6.1 | 7.0, objets gardés pour les potions | 7.0, maison au plus vite (objets offerts : cas extrême) |
  |---|---|---|---|
  | Normal | 2,5 · 5,8 · 8,5 · 15,9 · 28,5 | 3,9 · 6,9 · 11,5 · 17,8 · 24,5 · 29,5 | 3,5 · 6,5 · 9,5 · 14,9 · 19,5 · 22,5 |
  | Gros | 1,9 · 3,9 · 6,6 · 12,6 | 2,0 · 4,6 · 7,6 · 12,9 | 1,6 · 3,9 · 5,9 · 10,5 · 14,0 |
  Le cas extrême allait trop vite en fin de partie. Réduits ensuite : bonus de la maison (environ un tiers) et surtout points d’alchimie des travaux (5 → 2 par niveau, soit 96 au total au lieu de 240). Re-simulé deux fois, joueur normal, cas extrême : 2,5 · 5,8 · 7,5 · 13,5 · 22,9 · 27,9 et 2,5 · 5,5 · 9,8 · 15,8 · 21,5 · 26,8, soit au plus 2 à 3 jours d’avance à l’arrivée au Néant. Gros joueur pas re-simulé après ce dernier réglage.
- Objectifs de l’histoire : le message d’un objectif attend maintenant que le message déjà ouvert soit lu (avant, il pouvait remplacer celui du boss vaincu).
- Vérifié : batterie complète sans erreur JS ; tests 7.0 sur les 3 vraies parties, 360 et 440 px, gestes au doigt ; aucun débordement sur 26 écrans. Fluidité du labo contre la 6.1 (médiane de 5) : réduits 10,1 ms par image contre 8,2 et 60 images/s dans les deux cas ; complets 24,7 contre 21,8.
- **Pas testé** : Safari réel, vrais téléphones, échange de cadeaux entre deux vrais appareils.
- Bêta seulement (`KEY==='chaudron-beta'`) : la maison (pièces des 4 premiers mondes) et les voisins sont ouverts tout de suite, car la partie de démo est encore dans le Labo.

## 2026-12-22 (après-midi) — licence et mention © (bêta)
- Nom affiché choisi par l’utilisateur : **Pandakoda** (en un seul mot). Fichier `LICENSE` ajouté à la racine (tous droits réservés, français + anglais, le français fait foi), avec le crédit de la police Galindo (OFL 1.1) pour les lettres du logo.
- Réglages : « © 2026 Pandakoda – Tous droits réservés » sous le numéro de version (`.stv`). Pas de changement de version (la 7.0 n’est pas encore sortie) ni de note de version.
- Vérifié sur 360×697 et 440×956 avec les vraies parties : sur 360, la fenêtre des réglages dépasse de 15 px et défile au doigt jusqu’à la mention.
- À faire avant une sortie commerciale : vérifier le nom à l’INPI et sur le Play Store. En attente de l’accord de l’utilisateur : relais pour cacher la clé d’envoi des parties.

## 2026-12-22 (15 h) — relais Cloudflare pour cacher la clé (en préparation, accord de l’utilisateur)
- `dev/relais/relais.js` : programme à coller dans un Worker Cloudflare gratuit. La clé GitHub sera dans son secret `CLE_GITHUB`, jamais dans le dépôt. Il n’accepte que les chemins du jeu (parties, boss, amis, cadeaux, et `test/` pour la bêta), pas de suppression, parties non relisibles, jours passés non modifiables, tailles limitées, frein par adresse internet. `/` = page d’état.
- Jeu : `SYNC.u` = adresse du relais (vide pour l’instant : rien ne change), `syU`, `syH`, `syOk` remplacent les 4 accès directs à GitHub. Bêta pas encore refaite.
- Tests : `t760` (le vrai relais + faux GitHub + le jeu à travers lui) et essai dans le moteur de Cloudflare (miniflare 4) : 0 échec.
- **Ordre à respecter pour ne rien couper** : 1) compte Cloudflare et Worker, 2) NOUVELLE clé GitHub (seulement `chaudron-saves`, Contents lecture/écriture) mise directement dans le secret, 3) `SYNC.u` rempli et `k` retiré du master → batterie complète → bêta, 4) vérifier `?synctest`, voisins, Colosse, 5) officiel sur « passe en officiel », 6) l’utilisateur supprime l’ancienne clé seulement quand tous les téléphones envoient avec la nouvelle version.
- Connu, à revoir avant le Play Store : un joueur qui connaît l’identifiant d’un autre peut encore écrire à sa place (vitrine, Colosse, partie du jour), comme avant.

## 2026-12-22 (16 h) — relais branché sur la bêta
- Relais en ligne (page d’état « Tout est prêt »), nouvelle clé dans son secret. Master et bêta : `SYNC.u` rempli, ancienne clé et accès direct à GitHub retirés. `t760` vérifie aussi qu’aucune clé, même brouillée, n’est dans les fichiers publics générés.
- Batterie complète : aucune erreur JS, 0 échec. L’officiel (5.0) n’a pas changé : il utilise encore l’ancienne clé.
- **Reste à faire** : essai réel sur le téléphone de l’utilisateur (`beta/?synctest`, voisins, Colosse), puis « passe en officiel », puis suppression de l’ancienne clé par l’utilisateur quand tous les téléphones envoient en 7.0 (champ `v` des parties). L’ancienne clé reste lisible dans l’historique public jusqu’à cette suppression.
- 15h56 : essai réel réussi depuis l’iPhone de l’utilisateur (Safari, bêta 7.0) : `test/o1zriat3/2026-12-22.json` et sa vitrine sont arrivés par le relais, sans erreur JS. Le message « Test d’envoi réussi » s’affiche 4 s après l’ouverture, donc caché derrière l’écran titre : vérifier plutôt dans `chaudron-saves`.

## 2026-12-22 (fin d’après-midi) — 7.0 (bêta) : la place des familiers au labo
- Demande : l’emplacement des familiers équipés n’était « pas très beau, pas naturel » (deux flottaient au bord du chaudron, deux étaient à moitié sous les boutons, contour clair d’autocollant). Trois idées montrées en images ; choix : « B, chacun sa place ».
- Ailés sur un perchoir (2 au plus), marins dans un baquet d’eau, les autres sur un tapis près du feu. Mobilier dessiné pour les 7 mondes (21 dessins). Plus de contour : ombre au sol et lueur de la couleur du feu.
- Ils s’endorment (yeux fermés) après une minute sans toucher l’écran, se réveillent au premier toucher, sautent et envoient un cœur quand on les touche (le tap compte).
- Fluidité (partie de l’utilisateur, médiane de 5) : réduits 13,7 ms par image contre 15,4 avant, complets 35,4 contre 35,0. L’arc-en-ciel des familiers du labo passe à 8 teintes par seconde.
- Vérifié : toutes les équipes de 1 à 4 familiers ont une place, 4 tailles d’écran (dont 440×796 et 320×568), 3 vraies parties et la démo, gestes au doigt, batterie complète.

## 2026-12-22 (soir) — 7.0 (bêta) : boutons du labo rééquilibrés
- Demande : sac dans la rangée ×1 / Max / Auto, Noël à gauche à sa place, étoile mystère à gauche aussi « sauf si tu as une meilleure idée ».
- Fait : sac au bout de la rangée (zone de toucher agrandie, temps de potion affiché dedans), Noël à gauche avec son libellé. L’étoile reste à droite : comparée en images, à gauche elle donnait 4 boutons contre 2 et poussait la flèche sous les sorts sur l’écran de l’ami. Résultat : 3 et 3 pendant l’événement, 2 (+ flèche) et 3 le reste de l’année. Sur l’écran de l’ami, les boutons sont plus grands (38 px au lieu de 34, 44 hors Noël).
- Libellé du turbo ramené à la taille des autres. Tout petits écrans (320 px) : plus de chevauchement avec les sorts.
- Test `t780`, 4 tailles, avec et sans Noël, 3 vraies parties.
- Tests : `t94` (combats et siège) s’arrêtait depuis la 7.0 sans que le résumé le montre. Le jeu n’était pas en cause (un message d’histoire ouvert retient la malédiction du siège, voulu depuis la 7.0) : test adapté. `t710` : une étoile qui passe devant un bouton prenait le toucher, étoiles masquées dans ce test. `run_all.sh` finit maintenant par une ligne `BILAN` qui signale tout arrêt, tout KO et toute erreur JS : **ne lire que cette ligne ne suffit que si elle est là**.

## 2026-12-22 (soirée) — 7.0 (bêta) : gazette, courrier, roue, difficulté des derniers mondes
- Demandes de l’utilisateur (7 points) :
  1. Grand prix de la roue après le skin secret : deux nouveaux chaudrons secrets (18 porte-bonheur, 19 fortune), puis un familier chromatique, puis un trésor. Les deux joueurs avaient déjà presque tous leurs familiers chromatiques (12/12 et 17/18), d’où de vrais nouveaux skins.
  2. Boss en furie : l’icône du labo montre l’avancée (comme pour un siège) au lieu de « Voyage ! » clignotant.
  3. Gazette « Pendant ton absence », seulement au lancement ; au retour d’arrière-plan, l’ancienne petite fenêtre reste.
  4. Courrier dans les réglages : lettres et codes cadeaux (`courrier.json`, `dev/courrier.py`). Une lettre et un code d’essai, visibles sur la bêta seulement.
  5. Zoom au double toucher dans Safari : geste bloqué hors de l’appli installée. **Pas testé sur un vrai Safari.**
  6. « Mes ressources » : les perles passaient sous le bouton « Voir » ; grille de 3 colonnes (2 sur l’écran de l’ami).
  7. Difficulté des mondes (ci-dessous).
- Partie de l’ami (5.0, environ 11 h de jeu par jour) : boss tombés aux jours 1, 2, 3, 5 et 7 ; Abysses puis Cosmos en un jour chacun. Cause : la production est multipliée par 500 à 1000 dans la journée de l’arrivée, alors que les PV du boss étaient calés sur la puissance sans boost (ses boosts valent ×2000, contre ×400 pour un joueur normal).
- Réglages : carapace (part maximale par jour), PV liés à la puissance boostée à l’arrivée (`SGW`), PV fixes du Cosmos ×1,2, du Palais ×3,7 et du Néant ×31 (ces deux-là tombaient en 4 à 6 jours chez un joueur normal, au lieu des 10 visés). Furies inchangées. Un siège déjà lancé garde ses PV et n’a pas de carapace.
- Simulations avec les réglages finaux, sauf la carapace du Néant (mesurée à 25 %, passée ensuite à 20 %) :
  | Joueur | Abysses | Cosmos | Palais | Néant |
  |---|---|---|---|---|
  | Normal (1 h 30 par jour) | 7,4 j | 7,6 j | 12 j | arrivée au jour 41 (visé : 38) |
  | Utilisateur, depuis sa vraie partie (3 h par jour) | 5 j | 7 j | 8 j | au moins 4 j |
  | Ami, depuis sa vraie partie (11 h par jour) | — | — | 2 j | au moins 4 j |
  Abysses pour l’ami, avec une carapace un peu moins forte (40 %, dégâts ÷ 20) : boss en 1,3 jour au lieu de 2 heures ; réglage renforcé ensuite (35 %, ÷ 50), non re-simulé.
- Tests : `t790` (nouveau) ; `t300` et `t410` ne touchaient pas vraiment l’écran (la page « Redresse ton téléphone » couvrait le jeu, faute de `isMobile`) : corrigés, `t300` signale maintenant ses échecs. Lancer la batterie **sans simulation en parallèle** : quatre tests ont échoué faute de temps processeur, puis réussi seuls.
- Batterie complète sur la version finale : tout passe, sauf `t400` et `t600`, qui dépendaient du hasard (un message de la partie de démo, un point d’alchimie gagné entre deux mesures) ; tests corrigés puis relancés plusieurs fois sans échec. `t790` sur la démo et les 3 vraies parties : 0 échec.

## 2026-12-22 (nuit) — 7.0 (bêta) : Magie, constellation et scènes refaites
- Question de l’utilisateur : « qu’est-ce qui fait vieillot ? », toutes les pages passées en revue avec sa partie. Puis : « Faisons tout ce que tu as cité maintenant », donc dans la 7.0 et non dans une 7.1.
- **Sortilèges** : livre à onglets, une illustration animée par sort (avec le chaudron du joueur), et un choix entre deux versions au niveau 15. Première idée des versions mesurée puis corrigée : le Tourbillon et l’Éclair ne pèsent presque rien dans les gains, leurs versions ne servaient à rien, et « tout en version 2 » donnait ×3. Après réglage, chaque version rapporte environ 6 à 26 % selon la partie (le plus fort : Temps suspendu chez l’ami) ; toutes ensemble ×1,7 à ×1,9.
- **Enchantements** : table avec 18 runes, objets en grille, « Tout allumer ».
- **Constellation** : six figures qui s’illuminent, noms sur l’anneau (ils étaient coupés), boutons sortis de la carte (l’un cachait des étoiles chez l’ami).
- **Scènes** : Ultra Ascension (1,6 s, passable d’un toucher), autel de fusion, nid et œuf qui se fissure, page d’éclosion et de fusion. Page Ultra allégée (« Tu perds / Tu gardes »).
- **Retouches** : texte des Défis raccourci, décor des Bulles de la Fée, titre du Cache-cache sur une ligne.
- Rythme vérifié (joueur normal) : Abysses jour 7, Cosmos 14, Palais 25, Néant 37 (visé : 14, 21, 28, 38 ; le début reste plus rapide que prévu, comme avant).
- Fluidité (partie de l’utilisateur, médiane de 3, ms par image) : sortilèges 3,0 contre 3,8 avant ; enchantements 2,5 contre 1,9 ; constellation déplacée 3,3 contre 2,9. Une règle de style (`:has` + `[style*=]`) avait triplé le coût de la carte : retirée.
- Test `t800` : 4 combinaisons d’écran et d’effets, vrais touchers, démo et 3 vraies parties.
- Batterie complète : « BILAN : tout est bon ». Non testé : vrais téléphones.

## 2026-12-22 (22 h 30) — 7.0 en OFFICIEL (« Passe en officiel »)
- Passage direct de la 5.0 à la 7.0 (la 6.0 et la 6.1 n’étaient sorties qu’en bêta). Cache du service worker : v63. Retour en arrière possible : `index.html` et `sw.js` du commit `7deff86` (5.0).
- Avant publication : les 3 vraies parties les plus récentes (5.0) ouvertes dans la version officielle, comparées champ par champ (éclats, étoiles, familiers, skins, enchantements, sorts, défis, reliques, boutique, sac, perles, grade, points) : aucune perte, aucune erreur JS. Relais : « Tout est prêt ».
- **À suivre au prochain passage** : champ `v` des parties envoyées (7.0 attendu par le relais), scores du Colosse et cadeaux entre les deux vrais joueurs. L’ancienne clé `chaudron-saves` ne se supprime que quand tous les téléphones envoient en 7.0.
- Prochaine modification de la bêta : `VER` 120, `VERS` 7.1 et nouvelle entrée dans `PN`.

## 2026-12-22 (23 h) — version 7.1 (bêta)
- Demandes de l’utilisateur après la sortie de la 7.0 : flammes au-dessus des icônes jugées peu jolies → petit emblème par rang ; étoile mystère retirée de « À faire » (le bouton la lançait) ; traîneau du père Noël « pas sûr qu’il se passe quelque chose ».
- Cause pour le traîneau : le traîneau lui-même ne se touchait pas (seul le paquet en parachute, 3,6 s plus tard, donnait un gain, annoncé par une petite ligne). Il se touche maintenant, lâche un paquet doré, et chaque paquet ouvert montre son contenu. Redessiné en couleurs : l’ombre se voyait mal sur les mondes sombres.
- Tests : `t710` complété (traîneau au doigt, un seul paquet doré par passage, bulle dans l’écran, « À faire » sans étoile mystère).
- 23h35 : **7.1 publiée en officiel** (« passe en officiel » de l’utilisateur). Avant : les 4 dernières parties envoyées (une en 7.0, trois en 5.0) ouvertes dans la version officielle, comparées champ par champ : rien de perdu, aucune erreur. Cache `chaudron-v64`. Retour en arrière : `index.html` et `sw.js` du commit `004b8a9`.
- Relais : la partie de l’utilisateur est arrivée en 7.0, avec sa vitrine, un cadeau et son score du Colosse. Les trois autres téléphones étaient encore en 5.0 : garder l’ancienne clé pour l’instant.

## 2026-12-22 (23 h 45) — version 7.2 (bêta)
- Demande de l’utilisateur : une lettre de remerciement avec 10 perles divines. Le courrier ne savait donner que des perles du monde du joueur : cadeaux `p0` à `p5` ajoutés (`t790` complété).
- Lettre `2026-12-22-merci-de-jouer` prête, visible **sur la bêta seulement** (`b`). Au prochain « passe en officiel » : publier la 7.2, puis enlever `b` de cette lettre dans `courrier.json` et pousser.
- 23h50 : l’utilisateur demande d’envoyer la lettre sans que cela compte comme une mise à jour. L’ajout (`p0` à `p5`, une ligne) est donc parti en officiel **sous le numéro 7.1**, sans note de version ; cache `chaudron-v65` ; lettre visible par tous jusqu’au 21/01. Vérifié au doigt avec les 4 dernières parties : +10 perles divines, une seule fois, aucune erreur.
- Le numéro interne 121 (« 7.2 ») a existé quelques minutes sur la bêta : **la prochaine version prendra `VER=122`, `VERS='7.2'`**, pour que sa note s’affiche aussi sur la bêta.
- Pour tester une fenêtre `pgBox`, utiliser de vrais appuis (`touchscreen.tap`) : elle ignore exprès les `click()` sans appui.

## 2026-12-23 (nuit) — version 7.2 (bêta)
- Demande de l’utilisateur : le style « page de grimoire » lui plaît beaucoup mais fait « papier trop neuf », et les menus Ascension et Familiers restaient dans un style « astre ». Tout harmonisé : vieux papier (fibres, taches, bords brûlés) sur toutes les pages et 25 fenêtres, menus Ascension et Familiers illustrés, reliure en cuir, signets, encre rouge pour les titres. Rien ne change dans les règles, les prix ni les sauvegardes.
- Au passage : la carte de joueur dépassait à droite sur l’écran de l’ami (nom des boss), corrigé.
- Nouveau test `t810` : ouvre 17 pages et 20 fenêtres sur les deux écrans et mesure la lisibilité de chaque texte. 0 défaut avec la démo et 3 vraies parties. Fluidité mesurée avant/après : identique.
- Relais : l’ami envoie maintenant en 7.0. Restent deux téléphones en 5.0 (`260c35m8`, `34rzb63b`) : garder l’ancienne clé.

## 2026-12-23 (nuit, suite) — version 8.0 (bêta)
- L’utilisateur a choisi les propositions 1 et 2 : finir le vieux grimoire (étiquettes d’apothicaire, page qui se tourne, notes de grand-mère) et les recettes secrètes.
- Constat de départ : 689 objets inutilisés dans le sac de l’utilisateur, 4 740 chez son ami. Les expériences et les infusions leur donnent un usage.
- Contenu : 24 découvertes dessinées à l’encre, 24 énigmes, 9 ratés, 34 notes de grand-mère, un succès « Botaniste ». La 8.0 contient aussi le vieux grimoire de la 7.2, jamais sorti en officiel.
- Nouveau test `t820` ; il a trouvé deux défauts corrigés avant la bêta : une sauvegarde abîmée bloquait le lancement, et le bonus d’une infusion restait après sa fin.
- Équilibrage : chaque découverte donnait 5 points d’alchimie, ce qui faisait gagner presque un jour par monde à un gros joueur. Retirés (la découverte garde +0,5 % de gains et 3 perles). Détail des simulations dans NOTES.
- Batterie complète bonne avant ce dernier retrait ; après, contrôles ciblés seulement (`t810`, `t820`, points, sauvegardes). Officiel inchangé (7.1).

## 2026-12-23 (matin) — passage quotidien
- Parties : l’utilisateur (7.1) est arrivé aux Abysses au jour 7 (grade 7) ; l’ami (7.0) est au Cosmos (grade 8, jour 7) ; `260c35m8` (Forêt, grade 5) et `34rzb63b` (Labo, grade 1) toujours en 5.0, rien de neuf. Aucune erreur JS récente (seulement celles du 18/12 chez l’ami, déjà connues, ancienne version). Pas de valeur aberrante.
- Batterie complète sur la bêta 8.0 : « BILAN : tout est bon » (57 tests). Les appels au relais sont refusés depuis le passage automatique (réseau limité) : sans effet sur les résultats.
- Simulations joueur normal (8.0), arrivée dans chaque monde, en jours : 
  | Partie | Forêt | Volcan | Abysses | Cosmos | Palais | Néant |
  |---|---|---|---|---|---|---|
  | 1 | 2,5 | 4,8 | 7,5 | 12,9 | 20,8 | 32,5 |
  | 2 | 3,5 | 6,5 | 8,5 | 14,5 | 20,5 | 30,8 |
  | 3 (sans herbier) | 2,9 | 4,9 | 7,9 | 13,5 | 18,8 | 34,5 |
  Le Palais et le Néant arrivent 4 à 7 jours plus tôt que visé (28 et 38), avec ou sans herbier : l’herbier n’en est pas la cause. À proposer (rééquilibrage, pas fait d’office). Peut-être l’effet de Noël (la simulation tourne à la date du jour), à vérifier.
- Rien corrigé, bêta inchangée.

## 2026-12-23 (matin, avec l’utilisateur) — bêta 8.0 retouchée
- « J’aime pas trop les notes écrites au stylo » : notes de grand-mère retirées, énigmes présentées sur un petit papier scellé de cire rouge, plus aucune police manuscrite. Officiel inchangé (7.1).
- Il demande des idées pour harmoniser sur le thème chaudron, grimoire, fioles : maquette proposée (sorts en fioles qui se remplissent, tubes de verre pour les barres, plaques de cuivre et cuir pour les boutons, étagère en bas, objets modernes redessinés). Il a tout aimé, sauf le soufflet de forge et les boutons de côté trop gros.
- Fait dans la foulée, toujours sur la bêta 8.0 : sorts en fioles, jauges en verre, boutons de cuivre et de cuir, étagère en bas, petits médaillons sur les côtés, piment à la place de la fusée, table d’alchimiste derrière les pages, bocaux, roue en vieux bois, petits bruits d’atelier. Nouveau test `t830`.
- Défaut ancien corrigé au passage : la fiche d’un familier dépassait en haut de l’écran sur certains Android (bouton « Fermer » coupé) ; elle défile maintenant.
- Retour vidéo de l’utilisateur : les taches du papier restaient figées pendant le défilement. Corrigé partout (pages et fenêtres), nouveau test `t840`. Tous les tests sont bons ; `t700` et `t740` peuvent échouer si on lance deux batteries en même temps (machine trop chargée).
- « L’élément principal dénote de tout le reste » : trois maquettes, il a choisi « la fenêtre » avec une fenêtre un peu plus grande, un chaudron un peu plus petit, une pièce légèrement décorée selon le monde (peluche étoile au Cosmos) et autre chose que le feu. Fait sur la bêta : voir « la pièce du labo » dans NOTES. Nouveau test `t850`.
- « Tout est parfait maintenant, le seul truc qui dénote c’est le chaudron lui-même » : les 21 chaudrons redessinés en vraie matière (pierre, bois cerclé, cuivre martelé, glace, bronze verdi, porcelaine, vitrail…), ventre plus rond, bord épais, contour brun comme le reste de la pièce, et breuvage avec de la profondeur. Vérifiés un par un au labo, dans la collection, chez les voisins et à l’Ultra Ascension, sur les deux téléphones et avec le moteur de Safari. Nouveau test `t860`. Bêta 8.0, officiel inchangé (7.1).
- Capture de son iPhone (Safari) : la fenêtre y était bien plus petite que dans les images envoyées, qui oubliaient les barres du téléphone ; l’étagère et la peluche avaient aussi disparu faute de place. Fenêtre de 195 à 292 points de large sur son écran, chaudron un peu plus petit, peluche sur l’étagère des fioles. `t850` teste maintenant ses deux vraies tailles. Autre demande faite : le menu du bas en cinq petits chevalets posés sur une table, avec le nom sur une étiquette.
- « Je suis pas fan du côté tableau, j’aurais préféré un vrai grimoire sur un chevalet, une fiole et son support… » : menu du bas refait avec cinq vrais objets sur leur support. Dans la foulée, à sa demande : tout Noël refait à l’ancienne et les 19 objets du labo redessinés, avec des cadres de bois, bronze, argent, or… à la place des cadres fluo. Tests `t870` (nouveau), `t790` et `t850` complétés.
- **Défaut trouvé et corrigé** : depuis la bêta du midi (« la pièce »), la fenêtre « Mes ressources » était cachée par un ovale bleu (nom de style partagé avec la fenêtre du labo). Bêta seulement, l’officiel n’a jamais été touché.
- « Un compteur sur le mur style labo, propose-moi plusieurs rendus » : quatre maquettes (lampes à filament, rouleaux, cuve de verre, cadran), il a choisi les lampes (« J’adore le A, c’est parfait »). Fait sur la bêta, à la place de l’ancien nombre, dans toutes les pages. Nouveau test `t880`. Corrigé au passage : télescope collé à l’étagère sur les écrans de 390 points. Officiel inchangé (7.1).
- « Ce qui dénote le plus c’est la petite barre 4 étoiles / combo […] et les fioles ne font pas très bien posées sur une étagère » : la barre devient deux pancartes accrochées à la poutre ; les fioles ont un fond plat et une ombre, sur une vraie planche dont on voit le dessus, avec leur minuterie sur une étiquette clouée à la planche (« Prêt » quand le sort est disponible). Nouveau test `t890`. Officiel inchangé (7.1).
- « Il manque une seule chose, tu veux deviner ? » : l’écran titre (et l’icône), encore dans l’ancien style violet. Trois maquettes (fenêtre de l’atelier, grand grimoire, maison de grand-mère) ; il a demandé un mélange des deux dernières, sans la bulle dans le O. Fait sur la bêta : le grimoire est fermé pendant le chargement, puis il s’ouvre et la maison de papier se dresse sur les pages ; « Entrer » fait passer par sa fenêtre ronde. Neige et guirlandes à Noël. Chargement un peu plus court (1,4 s au lieu de 2,3) pour garder la même attente. Nouvelle icône, sur la bêta seulement. L’écran « Redresse ton téléphone » passe aussi en bois. `t620` complété. À proposer : une musique plus douce pour l’écran titre (toujours l’ancienne, style vieille console). Officiel inchangé (7.1).
- Trouvé en vérifiant : l’image « Expéditions » du menu Familiers avait perdu une partie de ses couleurs (petit personnage et panneau sans couleur), depuis la 7.0, donc aussi en officiel. Corrigé à la source (`PF.wrap` peut maintenant contenir un autre dessin) ; `t620` vérifie qu’aucun dessin du jeu n’est incomplet. Cause de l’échec passager de `t710` trouvée : une fenêtre d’annonce prenait le toucher du test.

## 2026-12-23 (20 h 45) — version 8.0 en officiel
- « Passe en officiel » : la 8.0 remplace la 7.1 (cache `chaudron-v66`), avec la nouvelle icône et le manifeste brun. Elle contient aussi la 7.2, jamais sortie.
- Avant publication : les dernières parties des 4 téléphones ouvertes dans la nouvelle version et comparées champ par champ. Rien de perdu ; seuls changent ce qui bouge normalement (œuf éclos, achats automatiques, quêtes du jour renouvelées). Aucune erreur JS.
- La prochaine modification de la bêta prendra `VER=124`, `VERS='8.1'` et une nouvelle entrée dans `PN`.
- En attente : une musique d’écran titre plus douce (proposée), le retour de l’utilisateur sur la fluidité de l’ouverture du livre, l’ancienne clé `chaudron-saves` (deux téléphones encore en 5.0).

## 2026-12-23 (22 h) — version 8.1 (bêta)
- Captures de l’utilisateur (iPhone) et de son ami (S25), tous les deux en plein défi : « il a une petite fenêtre laissant peu voir le décor ». Cause : écran moins haut, et bandeau du défi qui prenait encore 37 points. Fenêtre agrandie sur les petits écrans, défi en cours affiché sur l’étiquette sous les fioles, dans le style du labo.
- Vu aussi sur ces captures et corrigé : nom du défi et montant coupés (les deux téléphones), niveau des objets coupé chez l’ami (« 4.. »), rectangle rouge aux bords nets par-dessus la pièce, bulle blanche du chaudron.
- 22 h 20, « Passe en officiel » : la 8.1 remplace la 8.0 (cache `chaudron-v67`). Dernières parties des 4 téléphones ouvertes et comparées champ par champ : rien de perdu, aucune erreur JS.
- Relais : l’utilisateur, son ami et `260c35m8` envoient maintenant en 8.0. Il ne reste que `34rzb63b` en 5.0 : garder encore l’ancienne clé `chaudron-saves`.
- La prochaine modification de la bêta prendra `VER=125`, `VERS='8.2'` et une nouvelle entrée dans `PN`.

## 2026-12-23 (23 h) — version 8.2 (bêta)
- « Pour la musique tu peux y aller » : la musique « vieille console » de l’écran titre est remplacée par une boîte à musique (valse lente originale, 54 s puis elle recommence, trois petites bulles de temps en temps) ; « Entrer » joue une petite gamme qui monte et un accord. Détails dans NOTES. Rien d’autre ne change dans le jeu, aucune sauvegarde touchée.
- Trouvé et corrigé avant la bêta : la préparation des sons figeait l’écran 0,2 s d’un coup (processeur ralenti 4 fois), en plein pendant l’ouverture du livre. Elle est découpée en petits morceaux.
- La musique se tait maintenant quand l’appli passe en arrière-plan.
- Nouveau test `t900`. Batterie complète : « tout est bon ». Pas écouté à l’oreille ici (mesures seulement) : à faire confirmer par l’utilisateur sur les deux téléphones.
- Ouverture du livre : **confirmée** par l’utilisateur (« c’est ok »).
- Téléphone `34rzb63b` : **à oublier**, ce joueur ne jouera plus. Les trois autres envoient en 8.0 par le relais : l’ancienne clé GitHub de `chaudron-saves` peut être supprimée par l’utilisateur (celle créée vers le 17/12, surtout pas la nouvelle du 22/12, qui est dans le relais).

## 2026-12-24 (nuit) — 8.2 (bêta) : le jeu chauffe moins, et s’ouvre avec un mauvais réseau
- « Qu’est-ce que tu proposes pour optimiser encore + ? », puis « optimise au mieux pour que nos téléphones surchauffent le moins possible, on peut éviter le RGB sans soucis ».
- Mesuré avec les vraies parties du 23/12, effets réduits, au labo. Travail = temps processeur total du navigateur (100 = un cœur occupé en permanence, machine de test) :
  | Situation | Utilisateur, avant → après | Ami, avant → après |
  |---|---|---|
  | On tape | 72 → 60 | 128 → 62 |
  | 20 s sans toucher | 44 → 9 | 118 → 16 |
  | 90 s sans toucher | 37 → 15 | 108 → 14 |
  Avec un processeur ralenti 4 fois, le labo de l’ami en Surcharge passait de 4 à 48 images par seconde dès la première correction.
- Causes : couleur de Surcharge changée 4 fois par seconde sur toute la page ; attrape-étoiles qui simulait des touchers et empêchait le repos ; lueurs qui échappaient aux effets réduits ; boucle vide à chaque image ; arc-en-ciel et couleurs qui tournent ; écran complet redessiné à chaque tap. Détails dans NOTES.
- Lancement : au bout de 2 s sans réponse du réseau, le jeu s’ouvre avec la copie du téléphone (`dev/sw.js`). Sur la bêta seulement ; le `sw.js` officiel ne change qu’au prochain `release`.
- Règles, gains et sauvegardes inchangés. Trois vraies parties ouvertes dans la bêta : aucun champ perdu, aucune erreur.
- Batterie complète : 3 tests en échec au premier passage, tous expliqués. `t770` réglait l’ancienne horloge de repos (test mis à jour). `t800` touchait un bouton pendant un glissement de page (l’horloge simulée ne l’attend pas) : en temps réel, ancienne et nouvelle version donnent le même résultat, 10 sur 11. `t910`, nouveau, comptait l’étoile qui passe. Relancés plusieurs fois : 0 échec.
- Pas mesuré sur de vrais téléphones : à faire confirmer par l’utilisateur et son ami.
- Vu aussi : l’ami est au Palais au jour 8 (visé : 28). Réglages d’équilibrage proposés, en attente de réponse.

## 2026-12-24 (1 h 25) — version 8.2 en officiel
- « Passe en officiel » : la 8.2 remplace la 8.1 (cache `chaudron-v68`, nouveau `sw.js` fabriqué depuis `dev/sw.js`).
- Avant publication : les dernières parties de l’utilisateur, de son ami et de `260c35m8` ouvertes dans la 8.1 et la 8.2, comparées champ par champ. Rien de perdu ; seuls changent ce qui bouge normalement (changement de jour, œufs éclos, quêtes). Aucune erreur JS.
- Passage 8.1 → 8.2 répété avec les vrais fichiers sur un petit serveur : nouvelle version dès le premier lancement, partie gardée, ouverture sans réseau. Retour en arrière : `index.html` et `sw.js` du commit `5552461`.
- La prochaine modification de la bêta prendra `VER=126`, `VERS='8.3'` et une nouvelle entrée dans `PN`.
- En attente : ressenti sur la chauffe et la musique sur les vrais téléphones, capture du S25 pour la fenêtre agrandie, équilibrage Palais/Néant à proposer, lettre de Noël (texte et cadeau à donner), suppression de l’ancienne clé GitHub par l’utilisateur.

## 2026-12-24 (matin) — passage quotidien
- Parties : rien de nouveau depuis la mise en officiel de la nuit (dernier envoi d’une partie : l’ami, le 23/12 à 22 h 06). L’utilisateur aux Abysses (grade 7, jour 8), l’ami au Palais (grade 9, jour 8, siège 3 %), `260c35m8` à la Forêt (grade 5, jour 7). Aucune erreur JS récente (seulement celles du 18/12 chez l’ami, déjà connues). Pas de valeur aberrante.
- Batterie complète (8.2) : un seul échec, `t94` (« dispatchEvent » sur un élément absent), avec la simulation lancée en même temps. Relancé seul 3 fois : tout est bon. Même cause que déjà notée : ne pas lancer la batterie pendant une simulation.
- Simulation joueur normal 15 j : Cosmos au jour 14,5, comme les simulations de la 8.0 (12,9 à 14,5). Rien d’aberrant.
- Rien corrigé, bêta inchangée (toujours identique à l’officiel 8.2).
- Toujours en attente : réglage Palais/Néant (proposé), ressenti chauffe et musique sur les vrais téléphones, lettre de Noël (c’est le 24 : texte et cadeau à donner par l’utilisateur).

## 2026-12-25 (matin) — passage quotidien
- Parties : l’utilisateur aux Abysses (grade 7, jour 9, envoi du 24/12) ; l’ami au Palais (grade 9, jour 9, siège passé de 3 % à 36 %) ; `260c35m8` est passé en 8.2 (envoi du 25/12) mais n’a pas joué (mêmes taps qu’au 23/12, Forêt, grade 5). Aucune erreur JS récente (toujours seulement celles du 18/12 chez l’ami). Pas de valeur aberrante.
- Batterie complète (8.2), lancée seule : « BILAN : tout est bon ». Appels au relais refusés par le réseau du passage automatique, sans effet.
- Simulation joueur normal 15 j : Forêt 2,5 · Volcan 5,9 · Abysses 7,8 · Cosmos 13,5 jours, dans la fourchette habituelle. Rien d’aberrant.
- Rien corrigé, bêta inchangée (identique à l’officiel 8.2). Captures des tests mises à jour.
- Toujours en attente : réglage Palais/Néant (proposé ; l’ami avance vite au Palais), ressenti chauffe et musique sur les vrais téléphones, lettre de Noël (texte et cadeau à donner par l’utilisateur).

## 2026-12-25 (journée) — 8.3 (bêta) : un début plus doux
- Question de l’utilisateur : « le jeu est-il adapté aux nouveaux joueurs ? ». Constat accepté, il a dit d’y aller sur la bêta. Détails techniques en tête de `NOTES.md`.
- Robot débutant (écran 360×697, il tape, achète et lit chaque fenêtre), 8.2 → 8.3 : fenêtres en 2 minutes 8 → 3 (11 dans une première mesure de la 8.2), en 5 minutes 12 → 6, en 9 minutes 15 → 9 ou 10 ; signaux allumés en même temps 10 au plus → 1.
- Découverte en chemin : à 10 M d’élixir, la première ascension ne rapportait qu’un diamant. Elle en offre 10 de plus, une seule fois.
- Le dernier signal « équipe un familier » n’a pas été fait : le premier familier s’équipe tout seul. À la place, un objectif annonce son arrivée (1 000 taps).
- Vraies parties (les 4, dernière copie) ouvertes en 8.2 puis 8.3 : tout est identique, sauf le numéro d’objectif (+2, soit +0,8 % de gains).
- Simulation joueur normal, 6 jours, 8.2 et 8.3 : grades 2, 3 et 4 aux mêmes heures.
- Batterie : 2 arrêts. `t221` donnait 3 ascensions à une partie neuve et attendait tout d’un coup : test adapté. `t810` a dépassé le temps pendant la batterie, puis est passé deux fois seul, sans changement du jeu. Nouveau test `t920`.
- Pour essayer : `beta/?nouveau`, partie neuve rangée à part. En la testant : la bêta montrait « Les voisins » dès la première seconde (ouverture anticipée réservée à la bêta), corrigé.
- 12 h 26 : **8.3 publiée en officiel** (« Passe en officiel »). Avant : dernières parties rouvertes trois fois de suite dans le fichier officiel, objectifs décalés une seule fois, rien ne baisse.
- En attente : essai par un vrai débutant ; réglage Palais/Néant (proposé) ; lettre de Noël (texte et cadeau à donner par l’utilisateur).

## 2026-12-26 (matin) — passage quotidien, 8.4 (bêta)
- Parties : l’utilisateur aux Abysses (grade 7, jour 10, siège 71 %, envoi du 25/12 en 8.3) ; l’ami au Palais (grade 9, jour 10, siège 36 % → 48 %, aucun tap le 25/12, le siège avance tout seul) ; `260c35m8` n’a plus joué depuis le 22/12 (Forêt, grade 5). Aucune erreur JS récente (toujours celles du 18/12 chez l’ami). Pas de valeur aberrante.
- Batterie complète (8.3) : un seul échec, `t910` « repos : rien ne tourne en boucle : 8 », reproductible en « tous les effets ». **Vrai défaut, aussi en officiel depuis la 8.2** : les week-ends (fête du village, `body.fete`), les 8 lampions de la guirlande `#gld i` clignotaient en boucle même au repos (`body.calme`). Hier passait parce que c’était un vendredi. Corrigé : `#gld i` ajouté à la règle de pause de `body.calme`. `t910` force maintenant la fête (`S.fetX`), pour vérifier ce cas tous les jours ; il échoue bien sur l’ancienne version.
- Bêta 8.4 (`VER=127`), note de version sans spoiler. Tests `t850`, `t890`, `t910`, `t920`, bêta : tout est bon.
- Simulation joueur normal 15 j : Forêt 2,8 · Volcan 5,9 · Abysses 9,5 · Cosmos 14,9 jours, dans la fourchette habituelle (13,5 à 14,9). Rien d’aberrant.
- Toujours en attente : réglage Palais/Néant (proposé ; l’ami est à 48 % du siège du Palais au jour 10, visé : arrivée au Palais vers le jour 28), essai par un vrai débutant.
- Réponse de l’utilisateur : **pas de lettre de Noël** (sujet clos). Il demande ce que je suggère pour le Palais et le Néant. Simulations depuis les vraies parties du 25/12 (robot, à prendre avec prudence) : l’ami (11 h par jour) n’avance que de 5 % par jour au Palais (le robot boost moins que lui : ×250 au lieu de ×2000), alors qu’en vrai il a fait +33 % puis +12 % ; l’utilisateur (3 h par jour) battrait le boss des Abysses tout de suite, arriverait au Palais au jour 13 et au Néant au jour 20 (visé : 28 et 38). Propositions faites : rien, carapace plus forte (seulement les gros joueurs), ou PV du Cosmos et du Palais augmentés (tout le monde).
- Réponse : « Non, on verra plus tard » pour le Palais et le Néant. Réglage **mis de côté** : ne plus le rappeler dans les rapports quotidiens, sauf si un joueur arrive au Néant ou si l’utilisateur en reparle.

## 2026-12-26 — version 8.4 en officiel
- « Passe en officiel » : la 8.4 remplace la 8.3 (cache `chaudron-v70`). Seul changement : les lampions de la fête du week-end se reposent au calme.
- Avant publication : dernières parties de l’utilisateur, de son ami et de `260c35m8` ouvertes dans le fichier officiel (440×796 et 360×697) : aucune erreur JS, aucune valeur aberrante.
- La prochaine modification de la bêta prendra `VER=128`, `VERS='8.5'` et une nouvelle entrée dans `PN`.

## 2026-12-27 (matin) — passage quotidien
- Parties : l’utilisateur passe grade 8 aux Abysses (jour 11, envoi du 26/12 en 8.4) ; l’ami au Palais (grade 9, jour 11, siège 48 % → 96 % : il devrait arriver au Néant très bientôt, visé : jour 38) ; `260c35m8` n’a plus joué depuis le 22/12 (Forêt, grade 5). Aucune erreur JS récente (toujours celles du 18/12 chez l’ami). Pas de valeur aberrante.
- Batterie complète (8.4), lancée seule : « BILAN : tout est bon ». Appels au relais refusés par le réseau du passage automatique, sans effet. Captures des tests mises à jour.
- Simulation joueur normal 15 j : Forêt 4,5 · Volcan 7,5 · Abysses 8,9 · Cosmos 13,9 jours, dans la fourchette habituelle (13,5 à 14,9). Rien d’aberrant.
- Rien corrigé, bêta inchangée (identique à l’officiel 8.4).
- Réglage Palais/Néant toujours mis de côté ; à rappeler quand l’ami arrive au Néant (siège du Palais à 96 %).

## 2026-12-27 (soir) — 8.5 (bêta) : le défi « Exil » était impossible
- Capture envoyée par l’ami : Exil (Palais), 103Ud / 9,50Dd, « littéralement impossible ». Vérifié sur sa partie : il manquait un facteur 92 après une tentative de 36 min, et le robot arrive au même point que lui en 40 min. Le boss du Palais est battu et son grade suivant demande ce défi en Difficile : il était **bloqué** avant le Néant.
- Corrigé (détails en tête de `NOTES.md`). Sa tentative en cours est validée au chargement si elle dépasse déjà le nouvel objectif (vérifié sur son envoi de 19 h 29).
- « Silence total » (Néant) aurait eu le même défaut en Difficile et en Hardcore : corrigé aussi.
- Robot parti de sa vraie partie : en 8.4, Exil jamais réussi en 2 jours ; en 8.5, Normal le premier soir, Difficile le lendemain, puis voyage.
- Simulation joueur normal 20 j : la correction n’agit pas avant le Palais.
- 23 h 11 : **8.5 publiée en officiel** (« Passe en officiel », cache `chaudron-v71`). Avant : dernières parties des trois joueurs rouvertes trois fois de suite dans le fichier officiel, rien ne change, aucune erreur. À vérifier au prochain passage : Exil validé chez l’ami.
- La prochaine modification de la bêta prendra `VER=129`, `VERS='8.6'` et une nouvelle entrée dans `PN`.

## 2026-12-28 (matin) — passage quotidien
- Parties : **l’ami arrive au Néant** (grade 10, jour 12, siège 2 %, envoi du 28/12 à 1 h 05 en 8.5) : Exil est bien passé avec la 8.5 (le grade 10 demandait ce défi en Difficile). Visé pour le Néant : jour 38. L’utilisateur : pas de nouvel envoi depuis le 26/12 (grade 8, Abysses, jour 11). `260c35m8` n’a plus joué depuis le 22/12 (Forêt, grade 5). Aucune erreur JS récente (toujours celles du 18/12 chez l’ami). Pas de valeur aberrante.
- Batterie complète (8.5), lancée seule : « BILAN : tout est bon ». Appels au relais refusés par le réseau du passage automatique, sans effet.
- Simulation joueur normal 17 j : Forêt 2,8 · Volcan 6,5 · Abysses 8,8 · Cosmos 14,9 jours, dans la fourchette habituelle. Rien d’aberrant.
- Rien corrigé, bêta inchangée (identique à l’officiel 8.5).
- Réglage Palais/Néant (mis de côté le 26/12) : **rappelé à l’utilisateur**, puisque l’ami est arrivé au Néant (condition notée). Ne plus le rappeler ensuite sauf s’il en reparle.

## 2026-12-29 (matin) — passage quotidien
- Parties : l’ami avance au Néant (grade 10, jour 13, siège 2 % → 20 %, envoi du 28/12 en 8.5 ; visé pour le Néant : jour 38). L’utilisateur : grade 8 aux Abysses (jour 12, envoi du 28/12 en 8.5). `260c35m8` n’a plus joué depuis le 22/12 (Forêt, grade 5). Aucune erreur JS récente (toujours celles du 18/12 chez l’ami). Pas de valeur aberrante.
- Batterie complète (8.5), lancée seule en arrière-plan (plus de 10 min) : « BILAN : tout est bon ». Appels au relais refusés par le réseau du passage automatique, sans effet. Captures des tests mises à jour.
- Simulations joueur normal : 15 j (Forêt 2,5 · Volcan 6,5 · Abysses 10,5) et 17 j (Forêt 2,5 · Volcan 5,8 · Abysses 7,9 · Cosmos 13,8), dans la fourchette habituelle (variance normale). Rien d’aberrant.
- Rien corrigé, bêta inchangée (identique à l’officiel 8.5).
- Réglage Palais/Néant : déjà rappelé le 28/12, plus de rappel sauf si l’utilisateur en reparle.
