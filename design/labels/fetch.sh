#!/bin/bash
# Téléchargement lent (Wikimedia limite les requêtes) : une tentative par minute et par fichier manquant
cd "$(dirname "$0")/src"
for round in $(seq 1 25); do
  missing=0
  while IFS='|' read id label f; do
    ext="${f##*.}"; out="$id.$ext"
    if [ -s "$out" ] && ! file -b "$out" | grep -q HTML; then continue; fi
    missing=1
    u=$(curl -s -G "https://commons.wikimedia.org/w/api.php" --data-urlencode "action=query" --data-urlencode "titles=File:$f" --data-urlencode "prop=imageinfo" --data-urlencode "iiprop=url" --data-urlencode "format=json" -A "GuideMeBzh/0.1 (https://guideme.bzh)" | python3 -c "import sys,json;d=json.load(sys.stdin);print(list(d['query']['pages'].values())[0]['imageinfo'][0]['url'].split('?')[0])" 2>/dev/null)
    [ -n "$u" ] && curl -sL --max-time 40 -A "GuideMeBzh/0.1 (https://guideme.bzh)" -o "$out" "$u"
    echo "round $round $id: $(file -b "$out" | cut -c1-30)"
    sleep 45
  done < ../files.txt
  [ $missing = 0 ] && { echo DONE; exit 0; }
done
