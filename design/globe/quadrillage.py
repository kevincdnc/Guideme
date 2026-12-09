# Globe « quadrillage » retravaillé : sans ombre intérieure, contour fondu dans le noir, pointe du Raz sur l'axe vertical.
# python3 quadrillage.py carte-finistere.webp
import numpy as np, sys, os
from PIL import Image, ImageDraw, ImageFilter
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'generer.py')).read().split('def sphere')[0])
def save(name, img):
    rgba = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8), 'RGBA')
    rgba.save(os.path.join(OUT, f'{name}-transparent.png'))
    bg = Image.new('RGBA', (N, N), BG + (255,)); bg.alpha_composite(rgba); bg.convert('RGB').save(os.path.join(OUT, f'{name}.png'))
    return bg.convert('RGB')

TIP = (510, 900)  # pointe du Raz dans la capture
SHIFT = 6   # pointe décalée de ~6 px à gauche de l'axe vertical
TILT = 14   # inclinaison (degrés) : le haut du globe bascule vers nous, le Finistère nord se voit mieux

def globe(name, half=620, feather=14, grid=.18, spec=.10, amb=.72, tilt=TILT, shift=SHIFT):
    y, x = np.mgrid[0:N, 0:N].astype(np.float32); nx, ny = (x - N / 2) / R, (y - N / 2) / R
    r2 = nx ** 2 + ny ** 2; r = np.sqrt(r2); nz = np.sqrt(np.clip(1 - r2, 0, 1))
    # rotation autour de l'axe horizontal : on regarde le globe un peu par le dessus (nord)
    t = np.radians(tilt); gy = ny * np.cos(t) - nz * np.sin(t); gz = ny * np.sin(t) + nz * np.cos(t)
    u, v = np.arcsin(np.clip(nx, -1, 1)) / (np.pi / 2), np.arcsin(np.clip(gy, -1, 1)) / (np.pi / 2)
    tx = TIP[0] + shift * half * 2 / np.pi / R  # décalage écran → décalage texture
    sx = np.clip(tx + u * half, 0, TW - 1).astype(int); sy = np.clip(TIP[1] + v * half, 0, TH - 1).astype(int)
    col = T[sy, sx]
    # lumière douce venue d'en haut à gauche, sans assombrir le bord (pas d'ombre intérieure)
    L = np.array([-.4, -.55, .73]); L /= np.linalg.norm(L)
    lam = np.clip(nx * L[0] + ny * L[1] + nz * L[2], 0, 1)
    col = col * (amb + (1 - amb) * lam)[..., None]
    H = L + np.array([0, 0, 1.]); H /= np.linalg.norm(H)
    col = col + (np.clip(nx * H[0] + ny * H[1] + nz * H[2], 0, 1) ** 30 * spec)[..., None]
    # méridiens et parallèles discrets
    lat = np.arcsin(np.clip(gy, -1, 1)); lon = np.arctan2(nx, gz)
    step = np.pi / 8
    def lines(f):
        gyf, gxf = np.gradient(f); g = np.maximum(np.hypot(gxf, gyf), 1e-6)
        return np.abs(((f + step / 2) % step) - step / 2) / g < .65
    gm = lines(lat) | (lines(lon) & (np.cos(lat) > .2))
    ga = gm * grid * np.clip((1 - r) * 8, 0, 1)
    col = col * (1 - ga[..., None]) + ga[..., None]
    # contour fondu : l'opacité descend sur ~feather px au bord
    a = np.clip((1 - r) * R / feather, 0, 1) ** 1.2
    img = np.zeros((N, N, 4), np.float32); img[..., :3] = np.clip(col, 0, 1); img[..., 3] = a
    return save(name, img)

out = [globe('globe-4b'), globe('globe-4b-flou', feather=28)]
W = 2 * 520 + 3 * 24; pl = Image.new('RGB', (W, 520 + 70), (236, 235, 230)); dr = ImageDraw.Draw(pl)
for i, im in enumerate(out):
    pl.paste(im.resize((520, 520), Image.LANCZOS), (24 + i * 544, 50)); dr.text((24 + i * 544, 20), ['Contour fondu léger (14 px)', 'Contour fondu plus large (28 px)'][i], fill=(17, 17, 17))
    d = ImageDraw.Draw(pl); d.line((24 + i * 544 + 260, 50, 24 + i * 544 + 260, 570), fill=(255, 90, 90))  # axe vertical (repère)
pl.save(os.path.join(OUT, 'planche-4b.png')); print('ok')
