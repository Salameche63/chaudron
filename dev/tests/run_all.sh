#!/bin/bash
# Lance la batterie de tests Playwright (à exécuter depuis la racine du dépôt).
# Durée totale : environ 12 min. Pour n’en lancer qu’une partie : bash dev/tests/run_all.sh t600 t610
# Chaque test affiche ses mesures puis la liste des erreurs JS de la page (doit être []).
cd "$(dirname "$0")" && python3 ../build.py test >/dev/null || exit 1
for t in ${@:-t50b t68 t88 t94 t120 t140 t141 t142 t150 t160 t170 t180 t200 t202 t221 t232 t240 t250 t253 t254 t260 t262 t270 t271 t272 t300 t301 t310 t320 t330 t380 t390 t400 t410 t420 t430 t440 t450 t500 t600 t610 t611 t620 t700 t710 t720 t730 t740 t750 t760 t770}; do
  echo "== $t"; timeout 300 node $t.js 2>&1 | grep -v vibrate | tail -4 | cut -c1-240
done
echo "== beta (tb, tbw)"; python3 ../build.py beta >/dev/null && node tb.js 2>&1 | tail -2; node tbw.js 2>&1 | tail -4
