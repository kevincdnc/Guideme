# Contour « Finistère large » pour les noms de villes de la carte → src/data/finistere-labels.json
# Finistère, ses îles et la mer autour (zone élargie de 0,25°), moins les terres des départements voisins :
# les noms de villes ne sont affichés qu'à l'intérieur (voir screenStyle dans src/components/map/theme.js).
# Usage : python3 -I scripts/build-label-zone.py   (nécessite shapely)
import json, os
from shapely.geometry import shape, mapping
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
d = json.load(open(os.path.join(ROOT, 'src/data/finistere.json')))
voisins = [shape(f['geometry']) for f in d['features'] if f['properties'].get('role') == 'voisins'][0].buffer(0)
zone = shape(json.load(open(os.path.join(ROOT, 'src/data/finistere-zone.json')))['geometries'][0])
gen = zone.buffer(0.25).difference(voisins).simplify(0.002, preserve_topology=True)
if gen.geom_type == 'MultiPolygon':
    gen = max(gen.geoms, key=lambda p: p.area)
def r(o):
    if isinstance(o, float): return round(o, 4)
    if isinstance(o, (list, tuple)): return [r(x) for x in o]
    return o
g = mapping(gen)
open(os.path.join(ROOT, 'src/data/finistere-labels.json'), 'w').write(json.dumps({'type': g['type'], 'coordinates': r(g['coordinates'])}, separators=(',', ':')) + '\n')
