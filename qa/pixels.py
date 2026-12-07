# Compare les captures de deux relevés au pixel près (y compris la carte, exclue du relevé de styles).
#   python3 qa/pixels.py qa/out/avant qa/out/apres
import sys, os
from PIL import Image, ImageChops
a, b = sys.argv[1:3]
bad = 0
for f in sorted(x for x in os.listdir(a) if x.endswith('.png')):
    if not os.path.exists(os.path.join(b, f)): print('absent', f); bad += 1; continue
    d = ImageChops.difference(Image.open(os.path.join(a, f)).convert('RGB'), Image.open(os.path.join(b, f)).convert('RGB'))
    n = sum(1 for p in d.get_flattened_data() if max(p) > 16) if hasattr(d, 'get_flattened_data') else sum(1 for p in d.getdata() if max(p) > 16)
    if n: bad += 1; print(f'✗ {f[:-4]} : {n} pixels différents ({d.getbbox()})')
print('Captures identiques.' if not bad else f'{bad} capture(s) différente(s)')
