# Globe « glossy » mieux intégré au fond noir (variante 2 retravaillée).
# python3 glossy.py carte-finistere.webp
import numpy as np, sys, os
from PIL import Image, ImageDraw, ImageFilter
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'generer.py')).read().split('V = []')[0])
BGc = np.array(BG) / 255

def glossy(name, halo_a=.32, dark_side=.75, gloss=1.0):
    y, x = np.mgrid[0:N, 0:N].astype(np.float32); nx, ny = (x - N / 2) / R, (y - N / 2) / R
    r2 = nx ** 2 + ny ** 2; r = np.sqrt(r2); nz = np.sqrt(np.clip(1 - r2, 0, 1))
    col, a = sphere(light=(-.62, -.68, .45), amb=.5, spec=0)
    # côté opposé à la lumière : glisse vers le noir du fond (intégration)
    L = np.array([-.62, -.68, .45]); L /= np.linalg.norm(L)
    lam = np.clip(nx * L[0] + ny * L[1] + nz * L[2], -1, 1)
    shadow = np.clip((.25 - lam) / .9, 0, 1) ** 1.3 * dark_side
    col = col * (1 - shadow[..., None]) + BGc * shadow[..., None]
    # brillance : reflet large et doux + point vif (spéculaire Blinn)
    H = L + np.array([0, 0, 1.]); H /= np.linalg.norm(H)
    nh = np.clip(nx * H[0] + ny * H[1] + nz * H[2], 0, 1)
    col = col + (nh ** 14 * .16 + nh ** 160 * .32)[..., None] * gloss
    # reflet de verre : arc clair en haut à gauche (fenêtre réfléchie)
    arc = Image.new('L', (N, N), 0); ad = ImageDraw.Draw(arc)
    ad.ellipse((N / 2 - R * .82, N / 2 - R * .93, N / 2 + R * .55, N / 2 + R * .05), fill=255)
    ad.ellipse((N / 2 - R * .78, N / 2 - R * .74, N / 2 + R * .70, N / 2 + R * .38), fill=0)
    arc = np.asarray(arc.filter(ImageFilter.GaussianBlur(14))).astype(np.float32) / 255 * .42 * gloss
    col = col * (1 - arc[..., None]) + arc[..., None]
    # liseré de lumière (Fresnel) côté éclairé, très fin
    fres = np.clip((r - .9) / .1, 0, 1) ** 2 * np.clip(-(nx * .6 + ny * .8) + .2, 0, 1) * .45
    col = col + fres[..., None] * np.array([.75, .88, 1.])
    img = np.zeros((N, N, 4), np.float32)
    if halo_a:  # atmosphère bleutée, plus présente côté lumière
        h = Image.new('L', (N, N), 0); e = R + 18
        ImageDraw.Draw(h).ellipse((N / 2 - e - 6, N / 2 - e - 8, N / 2 + e - 6, N / 2 + e - 8), fill=255)
        h = np.asarray(h.filter(ImageFilter.GaussianBlur(20))).astype(np.float32) / 255 * halo_a
        img[..., :3] = np.array([.47, .72, 1.]); img[..., 3] = h
    img[..., :3] = np.clip(col, 0, 1) * a[..., None] + img[..., :3] * (1 - a[..., None])
    img[..., 3] = a + img[..., 3] * (1 - a)
    return save(name, img)

out = [glossy('globe-glossy-a', halo_a=.24), glossy('globe-glossy-b', halo_a=0, dark_side=.85)]
W = 2 * 520 + 3 * 24; pl = Image.new('RGB', (W, 520 + 70), (236, 235, 230)); dr = ImageDraw.Draw(pl)
for i, im in enumerate(out):
    pl.paste(im.resize((520, 520), Image.LANCZOS), (24 + i * 544, 50)); dr.text((24 + i * 544, 20), ['A · glossy + halo', 'B · glossy, fondu dans le noir'][i], fill=(17, 17, 17))
pl.save(os.path.join(OUT, 'planche-glossy.png')); print('ok')
