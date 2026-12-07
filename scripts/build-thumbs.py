# Vignettes des photos locales (public/photos/*.webp et public/photos/studio/*.webp)
# → public/photos/w240/, w640/ (et public/photos/studio/w240/, w640/)
# (listes et popovers : 240 px de large ; popover de la carte et mobile : 640 px).
# Usage : python3 scripts/build-thumbs.py   (lancé aussi au déploiement : les photos ajoutées
# depuis le Studio ont leurs vignettes sans rien faire)
from pathlib import Path
from PIL import Image
SRC = Path(__file__).resolve().parent.parent / 'public' / 'photos'
for src in (SRC, SRC / 'studio'):
  for w in (240, 640):
    out = src / f'w{w}'
    out.mkdir(exist_ok=True)
    for f in sorted(src.glob('*.webp')):
        dst = out / f.name
        if dst.exists() and dst.stat().st_mtime >= f.stat().st_mtime:
            continue  # déjà à jour
        im = Image.open(f)
        if im.width > w:
            im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        im.save(dst, 'WEBP', quality=78, method=6)
print('ok')
