# Mini-planche d'icônes de la carte : seulement le point des villes (circle_11_black), découpé tel quel
# dans la planche d'OpenFreeMap. Évite de télécharger toute leur planche (49 Ko, 117 Ko sur écran Retina)
# pour une seule icône. Relancer si le style de la carte (src/data/map-style.json) change de planche.
#   python3 scripts/build-map-sprite.py
import io, json, urllib.request
from PIL import Image

SRC = json.load(open('src/data/map-style.json'))['sprite']
KEEP = ['circle_11_black']
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'guideme-build'})).read()
for sfx in ['', '@2x']:
    meta = json.loads(get(f'{SRC}{sfx}.json'))
    sheet = Image.open(io.BytesIO(get(f'{SRC}{sfx}.png'))).convert('RGBA')
    out, x, parts = {}, 0, []
    for k in KEEP:
        m = meta[k]
        parts.append(sheet.crop((m['x'], m['y'], m['x'] + m['width'], m['y'] + m['height'])))
        out[k] = {**m, 'x': x, 'y': 0}
        x += m['width']
    img = Image.new('RGBA', (x, max(p.height for p in parts)))
    for k, p in zip(KEEP, parts): img.paste(p, (out[k]['x'], 0))
    img.save(f'public/sprite/gm{sfx}.png', optimize=True)
    json.dump(out, open(f'public/sprite/gm{sfx}.json', 'w'))
    print(sfx or '@1x', out)
