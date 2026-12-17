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
