# Vignettes des photos locales (public/photos/*.webp) → public/photos/w240/ et w640/
# (listes et popovers : 240 px de large ; popover de la carte et mobile : 640 px).
# Usage : python3 scripts/build-thumbs.py   (à relancer après l'ajout d'une photo)
from pathlib import Path
from PIL import Image
SRC = Path(__file__).resolve().parent.parent / 'public' / 'photos'
for w in (240, 640):
    out = SRC / f'w{w}'
    out.mkdir(exist_ok=True)
    for f in sorted(SRC.glob('*.webp')):
        im = Image.open(f)
        if im.width > w:
            im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        im.save(out / f.name, 'WEBP', quality=78, method=6)
print('ok')
