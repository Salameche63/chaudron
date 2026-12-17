# Mémo technique « Ça mijote ! »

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
- Exigences gardiens : `wReq(w,i)` (labo [2e6,4e8], puis 1e18·2000^w·1000^i). PV des boss (siège, alimenté par tout l'élixir gagné, même hors ligne) : `SHP=[3e12,8e29,2.5e32,5e35,7e38,2.5e42,1.2e46]`.
- Grades : 12 (`GR`), plafonds de niveau [100…1000], `WGR=[0,4,5,6,7,8,9]` = grade requis pour voyager vers le monde k. Jours de jeu requis (compteur `S.days`, +1 par jour civil et ≥18 h d'écart) : G3 2, G5 8, G6 14, G7 21, G8 29, G9 38, G10 45, G11 60.
- Tour (après le Néant) : `towReq(f)=wReq(6,1)·1.25^(f-1)`, petit bonus permanent tous les 10 étages, récompense unique tous les 50.
- Hors ligne : plafonné (4 h de base) à 50 %+.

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
Dernier grade vers le jour 60. Objectif de l'utilisateur : ~2 à 3 mois pour « finir », débuts rapides, mondes de plus en plus longs, pas d'attente passive.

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
