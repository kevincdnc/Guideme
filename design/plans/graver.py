"""Gravure à l'ancienne des plans de phares (style « dessin de Sellier », presse illustrée du XIXe).

Entrées (node design/plans/rasteriser.cjs <dossier>) : pour chaque phare, trois passes du même dessin
  - tone  : les valeurs (modelé, lumière à gauche)
  - class : la nature de chaque surface (maçonnerie, rocher, ouverture, mer, vitrage)
  - line  : les traits de contour
Sortie : design/plans/phares/<id>.webp, encre sépia sur fond transparent.

Principe de la taille-douce : chaque surface est rendue par des tailles parallèles dont l'épaisseur
suit la valeur (fines dans la lumière, grasses dans l'ombre) et dont la direction suit la forme :
  - maçonnerie : une taille par assise, courbée comme l'assise sur un cylindre vu d'un peu haut,
    joints verticaux décalés d'une assise à l'autre et resserrés vers les bords ; contre-tailles
    verticales dans l'ombre propre
  - rocher : tailles obliques ondulées, croisées dans les creux, éclats de lumière
  - mer : traits horizontaux ondés et interrompus, plus serrés au pied du rocher, reflet sous la tour
  - vitrage : tailles verticales fines ; ouvertures : noir plein strié de lumière
Chaîne complète (depuis la racine du dépôt) :
  for m in tone class line; do MODE=$m node design/plans/build-phares.mjs; done
  node design/plans/rasteriser.cjs /tmp/passes 2800
  python3 design/plans/graver.py /tmp/passes
"""
import sys
import os
import numpy as np
from PIL import Image, ImageFilter

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'phares')
INK = (29, 25, 21)
rng = np.random.default_rng(7)


def load(name, mode='L'):
    return Image.open(os.path.join(SRC, name)).convert(mode)


def noise(h, w, cell, seed):
    """Bruit lisse (valeur −1…1) : grille aléatoire agrandie en bicubique."""
    r = np.random.default_rng(seed)
    gh, gw = max(2, h // cell + 3), max(2, w // cell + 3)
    g = (r.random((gh, gw)) * 255).astype(np.uint8)
    im = Image.fromarray(g).resize((w + 3 * cell, h + 3 * cell), Image.BICUBIC)
    a = np.asarray(im, dtype=np.float32)[cell:cell + h, cell:cell + w] / 127.5 - 1
    return a


def band(phase, width):
    """Taille d'épaisseur `width` (fraction de période) centrée sur chaque entier de `phase` ; bord adouci."""
    d = np.abs(phase - np.round(phase))  # 0 au centre de la taille, 0.5 entre deux tailles
    half = np.clip(width, 0, 1) / 2
    soft = 0.06
    return np.clip((half - d) / soft + 0.5, 0, 1)


def runs_geometry(part):
    """Pour chaque pixel : centre et demi-largeur du volume (même n°) sur sa ligne."""
    h, w = part.shape
    c = np.zeros((h, w), np.float32)
    r = np.ones((h, w), np.float32)
    for pid in np.unique(part):
        if pid == 0:
            continue
        m = part == pid
        ys = np.where(m.any(1))[0]
        for y in ys:
            xs = np.where(m[y])[0]
            a, b = xs.min(), xs.max() + 1
            c[y, m[y]] = (a + b - 1) / 2
            r[y, m[y]] = max((b - a) / 2, 1)
    return c, r


def smooth_rows(arr, mask, k):
    """Lisse verticalement centre/rayon pour que les assises ne sautent pas aux décrochements."""
    im = Image.fromarray(arr.astype(np.float32), mode='F')
    out = np.asarray(im.filter(ImageFilter.BoxBlur(0)), np.float32)
    # moyenne glissante verticale pondérée par le masque
    m = mask.astype(np.float32)
    num = np.cumsum(np.vstack([np.zeros((1, arr.shape[1])), arr * m]), 0)
    den = np.cumsum(np.vstack([np.zeros((1, arr.shape[1])), m]), 0)
    h = arr.shape[0]
    i0 = np.clip(np.arange(h) - k, 0, h)
    i1 = np.clip(np.arange(h) + k + 1, 0, h)
    s = (num[i1] - num[i0]) / np.maximum(den[i1] - den[i0], 1e-3)
    return np.where(mask, s, out)


def engrave(pid):
    tone = np.asarray(load(f'{pid}.tone.png'), np.float32) / 255
    cls_rgb = np.asarray(load(f'{pid}.class.png', 'RGB'), np.float32) / 255
    line = 1 - np.asarray(load(f'{pid}.line.png'), np.float32) / 255
    H, W = tone.shape
    S = H / 150  # période des tailles (une assise par taille)

    R_, G_, B_ = cls_rgb[..., 0], cls_rgb[..., 1], cls_rgb[..., 2]
    on = lambda a: a > 0.5
    off = lambda a: a < 0.35
    masonry = on(R_) & (G_ < 0.55) & off(B_)
    glass = on(R_) & off(G_) & on(B_)
    solid = off(R_) & off(G_) & on(B_)
    rock = off(R_) & on(G_) & off(B_)
    sea = on(R_) & (G_ > 0.8) & off(B_)
    # n° de volume (canal vert) : chaque volume a son propre axe ; 64+ = paroi plane
    gid = np.rint(G_ * 255).astype(np.int32)
    part = np.where(masonry, gid, 0)
    # ouvertures et vitrages : rattachés au volume qui les entoure (le plus proche à gauche sur la ligne)
    for y in range(H):
        row = part[y]
        if not (solid[y] | glass[y]).any():
            continue
        last = 0
        for x in np.where(row > 0)[0][:1]:
            last = row[x]
        filled = np.maximum.accumulate(np.where(row > 0, np.arange(W), 0))
        part[y] = np.where(row > 0, row, np.where(solid[y] | glass[y], row[filled], 0))
    flat = part >= 64
    body = part > 0

    # valeur : 0 lumière → 1 ombre (adoucie pour lire le modelé, pas les accidents du rendu)
    dark = 1 - np.asarray(Image.fromarray((tone * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(S * 0.35)), np.float32) / 255
    dark = np.clip((dark - 0.04) / 0.8, 0, 1)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    ink = np.zeros((H, W), np.float32)

    # ---- Maçonnerie : assises courbes + joints ----
    c, r = runs_geometry(part)
    t = np.clip((xx - c) / r, -0.999, 0.999)
    t = np.where(flat, t * 0.35, t)  # paroi plane : presque pas de fuite
    theta = np.arcsin(t)
    sag = 0.1  # vue légèrement plongeante : les assises s'incurvent vers le bas au centre
    curve = np.where(flat, 0, sag * r * np.sqrt(1 - t * t))
    ph = (yy + curve) / S
    k = np.floor(ph)
    # épaisseur : fine en lumière, grasse dans l'ombre ; bords du cylindre assombris (fuyant)
    edge = np.where(flat, 0, np.clip((np.abs(t) - 0.75) / 0.25, 0, 1) ** 1.5)
    # lumière venant de la gauche et un peu de face : ombre propre sur la droite du cylindre
    geo = np.clip(0.5 - 0.5 * np.cos(theta + 0.75), 0, 1) ** 1.05
    dm = np.where(flat, dark * 1.1, np.clip(0.45 * dark + 0.75 * geo + edge * 0.2, 0, 1))
    width = 0.07 + 0.83 * dm ** 1.1
    taille = band(ph, width)
    # joints verticaux : 18 pierres par demi-tour, décalés d'une assise sur l'autre, plus marqués à l'ombre
    n = 18
    jt = theta / (np.pi / n) + 0.5 * (k % 2)
    jdist = np.abs(jt - np.round(jt)) * (np.pi / n) * r * np.sqrt(1 - t * t)  # distance en pixels
    jf = xx / (S * 2.2) + 0.5 * (k % 2)  # paroi plane : pierres de longueur égale
    jdist = np.where(flat, np.abs(jf - np.round(jf)) * S * 2.2, jdist)
    jw = S * (0.05 + 0.1 * dm)
    within = (np.abs((ph - k) - 0.5) < 0.5 - width / 2)  # entre deux tailles
    joints = np.clip((jw - jdist) / 0.8 + 0.5, 0, 1) * within * (0.55 + 0.45 * dm)
    # contre-tailles verticales dans l'ombre propre (suivent les génératrices du cylindre)
    vt = theta / (np.pi / 70)
    vt = np.where(flat, xx / (S * 0.5), vt)
    contre = band(vt, np.clip((dm - 0.5) * 1.3, 0, 0.6)) * (dm > 0.5)
    mas = np.maximum(np.maximum(taille, joints), contre)
    ink = np.where(masonry & body, mas, ink)

    # ---- Vitrage : tailles verticales fines ----
    gl = band(xx / (S * 0.55), 0.12 + 0.5 * dark)
    ink = np.where(glass, gl, ink)

    # ---- Ouvertures : noir strié de quelques lumières ----
    so = 1 - band(yy / (S * 0.75), 0.09) * 0.85
    ink = np.where(solid, so, ink)

    # ---- Rocher : tailles obliques à peine ondulées, interrompues en éclats, croisées dans les creux ----
    rt = 1 - np.asarray(Image.fromarray((tone * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(S * 1.6)), np.float32) / 255
    big = noise(H, W, int(S * 10), 11)
    a0 = np.deg2rad(50)
    ang = np.full_like(xx, a0)
    # direction fixe, tailles déformées par un léger gauchissement (pas de moiré)
    u = (xx * np.cos(a0) + yy * np.sin(a0)) / (S * 0.6) + big * 1.6
    v = (xx * np.cos(a0 - 1.95) + yy * np.sin(a0 - 1.95)) / (S * 0.6) + big * 1.2
    if rock.any():
        ry = np.where(rock.any(1))[0]
        vert = np.clip((yy - ry.min()) / max(ry.max() - ry.min(), 1), 0, 1)  # le haut du rocher prend la lumière
    else:
        vert = np.zeros_like(yy)
    dr = np.clip(np.clip((rt - 0.1) / 0.6, 0, 1) * 0.75 + vert * 0.35, 0, 1)
    # interruptions le long de chaque taille : la pierre accroche la lumière par éclats
    seg = S * 1.8
    r2 = np.random.default_rng(41).random((4096, int(W / seg) + 6))
    li = np.clip(np.floor(u).astype(np.int64) + 2048, 0, 4095)
    along = (xx * -np.sin(ang) + yy * np.cos(ang)) / seg + (li * 0.61) % 1
    ai = np.clip(np.floor(along).astype(np.int64) + 2, 0, r2.shape[1] - 1)
    gap = r2[li, ai] < 0.45 * (1 - dr) ** 1.5
    rk = np.maximum(band(u, 0.1 + 0.78 * dr) * ~gap, band(v, np.clip((dr - 0.55) * 1.5, 0, 0.65)) * (dr > 0.55))
    ink = np.where(rock, rk, ink)

    # ---- Mer : traits horizontaux ondés, interrompus, plus serrés et plus gras au pied du rocher ----
    if sea.any():
        top = np.where(sea.any(1))[0].min()
        depth = np.clip((yy - top) / (S * 7), 0, 1)
        wav = np.sin(xx / (S * 3.1) + big * 4) * S * 0.12
        period = S * (0.5 + 0.45 * depth)
        sph = (yy + wav - top) / period
        row = np.floor(sph)
        # pointillés : chaque rangée a ses propres interruptions (bruit 1D le long de x)
        seg = S * 2.6
        r1 = np.random.default_rng(31).random((int(H / (S * 0.5)) + 4, int(W / seg) + 4))
        ri = np.clip(row.astype(np.int64), 0, r1.shape[0] - 1)
        cx = (xx / seg + (ri * 0.37) % 1)
        ci = np.clip(cx.astype(np.int64), 0, r1.shape[1] - 1)
        frac = cx - np.floor(cx)
        dash = (r1[ri, ci] > 0.25 + 0.35 * depth) & (frac > 0.08) & (frac < 0.92)
        cols = np.where(body.any(0) | rock.any(0))[0]
        cx0, cx1 = (cols.min(), cols.max()) if len(cols) else (0, W)
        cxm, half = (cx0 + cx1) / 2, max((cx1 - cx0) / 2, 1)
        fade = np.clip(1.25 - np.abs(xx - cxm) / (half * 1.5), 0, 1)  # la mer s'efface vers les bords
        refl = np.clip(1 - np.abs(xx - cxm) / (half * 0.7), 0, 1) * (1 - depth)
        sd = np.clip(0.3 + 0.4 * (1 - depth) + 0.35 * refl, 0, 1) * fade
        se = band(sph, 0.08 + 0.45 * sd) * dash * (fade > 0.02)
        ink = np.where(sea & ~rock & ~body, se, ink)

    # ---- Traits de contour par-dessus ----
    ln = np.asarray(Image.fromarray((np.clip(line * 1.6, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)), np.float32) / 255
    ink = np.maximum(ink, ln)

    # irrégularité du tirage : l'encre « mord » un peu inégalement
    grainy = noise(H, W, 3, 21) * 0.08 + noise(H, W, 40, 22) * 0.05
    ink = np.clip(ink * (1 + grainy), 0, 1)

    alpha = Image.fromarray((ink * 255).astype(np.uint8))
    h2 = 1400
    w2 = round(W * h2 / H)
    alpha = alpha.resize((w2, h2), Image.LANCZOS)
    img = Image.new('RGBA', (w2, h2), INK + (0,))
    img.putalpha(alpha)
    img.save(os.path.join(OUT, f'{pid}.webp'), quality=88)
    print('gravure :', pid, f'{w2}×{h2}')


if __name__ == '__main__':
    ids = sorted({f.split('.')[0] for f in os.listdir(SRC) if f.endswith('.tone.png')})
    for pid in (sys.argv[2:] or ids):
        engrave(pid)
