# Globe « Explore » (popup d'accueil, étape 1) : la carte du Finistère sud (capture de l'app) plaquée sur une sphère.
# Source : carte-finistere.webp (capture de la carte de l app). Lancer : python3 generer.py carte-finistere.webp
# 4 variantes, chacune en PNG sur fond noir (#1d1d1b, celui des cartes) et en PNG transparent pour Figma.
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import sys, os
SRC = sys.argv[1]; OUT = os.path.dirname(os.path.abspath(__file__))
BG = (29, 29, 27); N = 800; R = 300  # rendu 800 px, rayon du globe 300 px
tex = Image.open(SRC).convert('RGB')
# retire le point bleu « ma position » (la photo du phare viendra par-dessus)
d = ImageDraw.Draw(tex); d.ellipse((922, 908, 1000, 986), fill=(210, 236, 177))
T = np.asarray(tex).astype(np.float32) / 255; TH, TW = T.shape[:2]
CX, CY = 870, 900  # centre : sud Finistère (capture de la carte entière du Finistère)

def sphere(zoom=1.0, cx=CX, cy=CY, light=(-.45, -.55, .7), amb=.62, spec=.10, fisheye=True):
    y, x = np.mgrid[0:N, 0:N].astype(np.float32)
    nx, ny = (x - N / 2) / R, (y - N / 2) / R
    r2 = nx ** 2 + ny ** 2; inside = r2 <= 1
    nz = np.sqrt(np.clip(1 - r2, 0, 1))
    if fisheye:  # projection orthographique : la carte s'enroule sur la sphère
        u, v = np.arcsin(np.clip(nx, -1, 1)) / (np.pi / 2), np.arcsin(np.clip(ny, -1, 1)) / (np.pi / 2)
    else:
        u, v = nx, ny
    half = 680 / zoom
    sx = np.clip(cx + u * half, 0, TW - 1).astype(int); sy = np.clip(cy + v * half, 0, TH - 1).astype(int)
    col = T[sy, sx]
    L = np.array(light, np.float32); L /= np.linalg.norm(L)
    lam = np.clip(nx * L[0] + ny * L[1] + nz * L[2], 0, 1)
    shade = amb + (1 - amb) * lam
    col = col * shade[..., None]
    if spec:
        H = L + np.array([0, 0, 1], np.float32); H /= np.linalg.norm(H)
        s = np.clip(nx * H[0] + ny * H[1] + nz * H[2], 0, 1) ** 40 * spec
        col = col + s[..., None]
    rim = np.clip((r2 - .82) / .18, 0, 1) ** 2  # bord légèrement assombri (volume)
    col = col * (1 - .35 * rim[..., None])
    a = np.clip((1 - np.sqrt(r2)) * R * 1.5, 0, 1)  # bord anticrénelé
    return np.clip(col, 0, 1), a * inside

def compose(col, a, halo=None, ring=None, grid=False):
    img = np.zeros((N, N, 4), np.float32)
    if halo:  # atmosphère bleutée autour du globe
        h = Image.new('L', (N, N), 0); hd = ImageDraw.Draw(h); e = R + halo[1]
        hd.ellipse((N / 2 - e, N / 2 - e, N / 2 + e, N / 2 + e), fill=255)
        h = np.asarray(h.filter(ImageFilter.GaussianBlur(halo[2]))).astype(np.float32) / 255 * halo[3]
        img[..., :3] = np.array(halo[0]) / 255; img[..., 3] = h
    if grid:  # méridiens et parallèles discrets, projetés sur la sphère
        y, x = np.mgrid[0:N, 0:N].astype(np.float32); nx, ny = (x - N / 2) / R, (y - N / 2) / R
        lat = np.arcsin(np.clip(ny, -1, 1)); lon = np.arcsin(np.clip(nx / np.maximum(np.sqrt(1 - ny ** 2), 1e-4), -1, 1))
        step = np.pi / 8; w = 1.4 / R
        gm = (np.abs(((lat + step / 2) % step) - step / 2) < w / np.maximum(np.cos(lat), .2)) | (np.abs(((lon + step / 2) % step) - step / 2) < w / np.maximum(np.sqrt(np.clip(1 - nx ** 2 - ny ** 2, 0, 1)) + .05, .2))
        ga = gm.astype(np.float32) * .2
        col = col * (1 - ga[..., None]) + ga[..., None]
    # globe par-dessus
    img[..., :3] = col * a[..., None] + img[..., :3] * (1 - a[..., None]) * (img[..., 3:4] > 0)
    img[..., 3] = a + img[..., 3] * (1 - a)
    if ring:  # liseré clair sur le bord
        rg = Image.new('L', (N, N), 0); ImageDraw.Draw(rg).ellipse((N / 2 - R, N / 2 - R, N / 2 + R, N / 2 + R), outline=255, width=ring[1])
        ra = np.asarray(rg.filter(ImageFilter.GaussianBlur(1))).astype(np.float32) / 255 * ring[2]
        img[..., :3] = img[..., :3] * (1 - ra[..., None]) + np.array(ring[0]) / 255 * ra[..., None]
        img[..., 3] = np.maximum(img[..., 3], ra)
    return img

def save(name, img):
    rgba = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8), 'RGBA')
    rgba.save(os.path.join(OUT, f'{name}-transparent.png'))
    bg = Image.new('RGBA', (N, N), BG + (255,)); bg.alpha_composite(rgba); bg.convert('RGB').save(os.path.join(OUT, f'{name}.png'))
    return bg.convert('RGB')

V = []
c, a = sphere(); V.append(('globe-1-simple', save('globe-1-simple', compose(c, a))))
c, a = sphere(); V.append(('globe-2-atmosphere', save('globe-2-atmosphere', compose(c, a, halo=((120, 190, 255), 26, 22, .55)))))
c, a = sphere(light=(-.6, -.6, .5), amb=.42, spec=.18); V.append(('globe-3-planete', save('globe-3-planete', compose(c, a, halo=((90, 160, 255), 14, 14, .45), ring=((210, 236, 255), 3, .5)))))
c, a = sphere(spec=.06); V.append(('globe-4-quadrillage', save('globe-4-quadrillage', compose(c, a, grid=True, ring=((255, 255, 255), 2, .35)))))
# planche
W = 4 * 420 + 5 * 24; pl = Image.new('RGB', (W, 420 + 80), (236, 235, 230)); dr = ImageDraw.Draw(pl)
for i, (n, im) in enumerate(V):
    pl.paste(im.resize((420, 420), Image.LANCZOS), (24 + i * 444, 60)); dr.text((24 + i * 444, 24), f'{i + 1} · {n[8:]}', fill=(17, 17, 17))
pl.save(os.path.join(OUT, 'planche.png')); print('ok')
