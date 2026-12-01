"""Plans de phares « dessinés à la main », dans le style des planches de l'atlas des phares
(élévations lithographiées des Ponts et Chaussées, XIXe siècle : planche 27, La Vieille).

Ce qu'on retient de la planche et qu'on reproduit :
  - un trait de plume fin, gris, légèrement tremblé, jamais parfaitement droit ; certains contours repassés
  - la pierre de taille rendue par un pointillé fin (plus dense à l'ombre), pas par des aplats
  - les chaînes d'angle et les moellons dessinés pierre à pierre
  - les ombres (sous la plate-forme, entre les consoles, côté droit) en hachures courtes posées à la main
  - le rocher très clair, modelé par des traits courts qui suivent la forme, serrés dans les creux,
    avec beaucoup de blanc sur les faces éclairées
  - la mer en quelques traits horizontaux ondés et interrompus
  - beaucoup de papier : peu de noir, sauf au fond des baies

Entrées : les trois passes de rasteriser.cjs (tone, class, line). Sortie : design/plans/phares/<id>.webp,
encre sur fond transparent (le papier est posé dessous : papier.svg).

Chaîne complète (depuis la racine du dépôt) :
  for m in tone class line; do MODE=$m node design/plans/build-phares.mjs; done
  node design/plans/rasteriser.cjs /tmp/passes 2800
  python3 design/plans/dessiner.py /tmp/passes
"""
import math
import os
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'phares')
INK = (52, 52, 56)  # graphite


def load(pid, m, mode='L'):
    return Image.open(os.path.join(SRC, f'{pid}.{m}.png')).convert(mode)


def noise(h, w, cell, seed):
    r = np.random.default_rng(seed)
    gh, gw = max(2, h // cell + 3), max(2, w // cell + 3)
    g = (r.random((gh, gw)) * 255).astype(np.uint8)
    im = Image.fromarray(g).resize((w + 3 * cell, h + 3 * cell), Image.BICUBIC)
    return np.asarray(im, np.float32)[cell:cell + h, cell:cell + w] / 127.5 - 1


def blur(a, r):
    im = Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8))
    return np.asarray(im.filter(ImageFilter.GaussianBlur(r)), np.float32) / 255


def warp(a, dx, dy):
    """Déplace l'image selon un champ (tremblé de la main)."""
    H, W = a.shape
    yy, xx = np.mgrid[0:H, 0:W]
    xs = np.clip(np.rint(xx + dx).astype(np.int32), 0, W - 1)
    ys = np.clip(np.rint(yy + dy).astype(np.int32), 0, H - 1)
    return a[ys, xs]


class Pen:
    """Traits posés à la main : légère courbure, attaque et levée plus fines, pression variable."""

    def __init__(self, W, H, seed):
        self.img = Image.new('L', (W, H), 0)
        self.d = ImageDraw.Draw(self.img)
        self.r = np.random.default_rng(seed)

    def stroke(self, x, y, ang, length, width, val):
        r = self.r
        n = max(3, int(length / 6))
        bend = (r.random() - 0.5) * 0.35  # courbure du geste
        ca, sa = math.cos(ang), math.sin(ang)
        pts = []
        for i in range(n + 1):
            t = i / n - 0.5
            off = bend * length * (t * t - 0.25) + (r.random() - 0.5) * 0.8
            pts.append((x + ca * t * length - sa * off, y + sa * t * length + ca * off))
        for i in range(n):
            t = i / n
            k = math.sin(math.pi * (t + 0.5 / n))  # plus fin aux extrémités
            w = max(1, int(round(width * (0.45 + 0.55 * k))))
            v = int(val * (0.7 + 0.3 * k))
            self.d.line([pts[i], pts[i + 1]], fill=v, width=w)

    def array(self):
        return np.asarray(self.img, np.float32) / 255


def scatter(mask, density, spacing, rng):
    """Points de départ des traits : grille jitterée, gardés selon la densité locale (0…1)."""
    H, W = mask.shape
    ys = np.arange(spacing / 2, H, spacing)
    xs = np.arange(spacing / 2, W, spacing)
    gy, gx = np.meshgrid(ys, xs, indexing='ij')
    gx = gx + (rng.random(gx.shape) - 0.5) * spacing
    gy = gy + (rng.random(gy.shape) - 0.5) * spacing
    ix = np.clip(gx.astype(int), 0, W - 1)
    iy = np.clip(gy.astype(int), 0, H - 1)
    keep = mask[iy, ix] & (rng.random(gx.shape) < density[iy, ix])
    return gx[keep], gy[keep], ix[keep], iy[keep]


def hatch_lines(pen, mask, dens, ang, spacing, rng, cut=0.0, width=2, base=90, gain=150):
    """Hachures parallèles à la main : lignes régulièrement espacées, légèrement ondulées, interrompues là
    où la valeur est claire ; plus grasses et plus noires là où elle est sombre."""
    ys_, xs_ = np.nonzero(mask)
    if len(xs_) == 0:
        return
    H, W = mask.shape
    ca, sa = math.cos(ang), math.sin(ang)
    nx, ny = -sa, ca
    proj = xs_ * nx + ys_ * ny
    along = xs_ * ca + ys_ * sa
    step = spacing * 0.35
    for o in np.arange(proj.min() + rng.random() * spacing, proj.max(), spacing):
        o2 = o + rng.normal(0, spacing * 0.06)
        wob = rng.random() * 6.28
        pts, vals = [], []
        for tt in np.arange(along.min() - spacing, along.max() + spacing, step):
            off = math.sin(tt / (spacing * 9) + wob) * spacing * 0.12
            x = tt * ca + (o2 + off) * nx
            y = tt * sa + (o2 + off) * ny
            i, j = int(x), int(y)
            ok = 0 <= i < W and 0 <= j < H and mask[j, i] and dens[j, i] > cut + rng.random() * 0.25
            if ok:
                pts.append((x, y)); vals.append(dens[j, i])
            elif len(pts) > 1:
                v = float(np.mean(vals)); pen.d.line(pts, fill=int(base + gain * v), width=width + (v > 0.6)); pts, vals = [], []
            else:
                pts, vals = [], []
        if len(pts) > 1:
            v = float(np.mean(vals)); pen.d.line(pts, fill=int(base + gain * v), width=width + (v > 0.6))


def dirtex(H, W, ang, length, seed):
    """Grain de mine : bruit fin étiré dans le sens du geste (0…1, moyenne 0,5)."""
    r = np.random.default_rng(seed)
    n = r.random((H, W)).astype(np.float32)
    acc = np.zeros_like(n)
    taps = max(2, int(length))
    dx, dy = math.cos(ang), math.sin(ang)
    for k in range(-taps // 2, taps // 2 + 1):
        acc += np.roll(np.roll(n, int(round(k * dy)), 0), int(round(k * dx)), 1)
    acc = (acc - acc.mean()) / (acc.std() + 1e-6)
    return np.clip(0.5 + acc * 0.2, 0, 1)


def draw(pid):
    rng = np.random.default_rng(abs(hash(pid)) % 2**32)
    tone = np.asarray(load(pid, 'tone'), np.float32) / 255
    cls = np.asarray(load(pid, 'class', 'RGB'), np.float32) / 255
    line = 1 - np.asarray(load(pid, 'line'), np.float32) / 255
    H, W = tone.shape
    S = H / 120  # module du dessin

    R_, G_, B_ = cls[..., 0], cls[..., 1], cls[..., 2]
    masonry = (R_ > 0.5) & (G_ < 0.55) & (B_ < 0.35)
    glass = (R_ > 0.5) & (G_ < 0.35) & (B_ > 0.5)
    solid = (R_ < 0.35) & (G_ < 0.35) & (B_ > 0.5)
    rock = (R_ < 0.35) & (G_ > 0.8) & (B_ < 0.35)
    sea = (R_ > 0.5) & (G_ > 0.8) & (B_ < 0.35)
    g8 = np.rint(G_ * 255).astype(np.int32)
    gid = np.where(masonry, g8 + 1000 * np.rint(B_ * 255).astype(np.int32), 0)  # n° de volume (vert + bleu)
    flat = masonry & (g8 >= 64)
    round_ = masonry & ~flat
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    dark = np.clip((1 - blur(tone, S * 0.06) - 0.03) / 0.85, 0, 1)

    # ---------- géométrie des volumes (centre / demi-largeur sur chaque ligne) ----------
    # (plage continue de même n° : un pixel isolé ne fausse pas la largeur du volume)
    # baies, encadrements et vitrages percent le mur sans couper le volume : ils prennent le n° du mur
    body_all = masonry | solid | glass
    idx = np.where(gid > 0, np.arange(W)[None, :], 0)
    idx = np.maximum.accumulate(idx, axis=1)
    gfill = np.where(body_all & (gid == 0), np.take_along_axis(gid, idx, 1), gid)
    gfill = np.where(body_all, gfill, 0)
    c = np.zeros((H, W), np.float32); r = np.ones((H, W), np.float32)
    for y in np.where(body_all.any(1))[0]:
        row = gfill[y]
        cut = np.concatenate([[0], np.where(np.diff(row) != 0)[0] + 1, [W]])
        for a, b in zip(cut[:-1], cut[1:]):
            if row[a] > 0:
                c[y, a:b] = (a + b - 1) / 2
                r[y, a:b] = max((b - a) / 2, 1)
    t = np.clip((xx - c) / r, -0.999, 0.999)
    theta = np.arcsin(t)
    # lumière en haut à gauche, un peu de face : diffuse + reflet de ciel sur le bord ombré
    lam = np.clip(np.cos(theta + 0.85), 0, 1)
    refl = np.clip((t - 0.82) / 0.18, 0, 1) * 0.12
    geo = np.clip(1 - lam * 0.92 - refl, 0, 1)

    # ombres portées sous les saillies (corniches, galeries, plates-formes, consoles)
    # une saillie n'ombre que si elle déborde de la silhouette de la ligne en dessous (corniche, galerie)
    sl = np.zeros((H, W), np.float32); sr = np.zeros((H, W), np.float32)
    for y in np.where(body_all.any(1))[0]:
        row = body_all[y].astype(np.int8)
        d = np.diff(np.concatenate([[0], row, [0]]))
        for a, b in zip(np.where(d == 1)[0], np.where(d == -1)[0]):
            sl[y, a:b] = a; sr[y, a:b] = b
    lo, hi = c - r, c + r
    cast = np.zeros((H, W), np.float32)
    L = int(S * 1.1)
    for k in range(2, L, 2):
        up_gid = np.vstack([np.zeros((k, W), np.int32), gid[:-k]])
        up_lo = np.vstack([np.zeros((k, W), np.float32), lo[:-k]])
        up_hi = np.vstack([np.zeros((k, W), np.float32), hi[:-k]])
        over = (up_lo < sl - S * 0.08) | (up_hi > sr + S * 0.08)
        hit = masonry & (up_gid > 0) & (up_gid != gid) & over
        cast = np.maximum(cast, hit * (1 - k / L) ** 0.7)
    cast = blur(cast, S * 0.08)

    # ---------- valeurs (ce que le crayon doit poser) ----------
    val = np.zeros((H, W), np.float32)
    v_round = 0.05 + 0.62 * geo ** 1.25 + 0.3 * dark
    v_flat = 0.05 + 0.72 * dark
    val = np.where(round_, v_round, val)
    val = np.where(flat, v_flat, val)
    # patine de la pierre : taches et salissures légères, grain du granit
    patine = noise(H, W, int(S * 1.6), 41) * 0.05 + noise(H, W, int(S * 0.45), 42) * 0.035
    val = np.where(flat, val + 0.06 * np.clip((xx - c) / r, -1, 1), val)  # face plane : un rien plus sombre à droite
    val = np.where(masonry, np.clip(val + 0.32 * cast + patine + 0.03, 0, 0.92), val)
    # vitrage : sombre derrière les montants, reflets verticaux
    gl_ref = 0.5 + 0.5 * np.sin(xx / (S * 0.9) + noise(H, W, int(S * 2), 3) * 2)
    val = np.where(glass, 0.22 + 0.3 * dark + 0.12 * gl_ref, val)
    # ouvertures : fond sombre, un peu plus clair en bas (lumière qui entre)
    val = np.where(solid, 0.72 + 0.12 * noise(H, W, int(S), 4), val)

    # rocher : valeur du bloc + arêtes ombrées + modelé vertical
    rock_axis = np.zeros((H, W), np.float32)
    if rock.any():
        rid = np.where(rock, np.rint(R_ * 255).astype(np.int32), 0)
        rt = np.clip((1 - blur(tone, S * 0.4) - 0.04) / 0.8, 0, 1)
        rv = np.zeros((H, W), np.float32)
        for v in np.unique(rid[rock]):
            m = rid == v
            if m.sum() < 20:
                continue
            ys_, xs_ = np.nonzero(m)
            cov = np.cov(np.vstack([xs_[::5], ys_[::5]]))
            ev, evec = np.linalg.eigh(cov)
            axis = math.atan2(evec[1, 1], evec[0, 1])
            if abs(math.sin(axis)) < 0.35:
                axis = math.radians(60)
            rock_axis[m] = axis
            inner = blur(m.astype(np.float32), S * 0.7)
            rim = np.clip((0.85 - inner) / 0.45, 0, 1)
            cx_, cy_ = xs_.mean(), ys_.mean()
            side = np.clip(((xx - cx_) * 0.8 + (yy - cy_) * 0.6) / (math.sqrt(m.sum()) * 0.5), -1, 1)
            # éclairage du bloc : clair en haut à gauche, sombre en bas à droite, arêtes ombrées côté ombre
            shade_ = 0.14 + rt * 0.72 + 0.18 * side + rim * (0.12 + 0.4 * np.clip(side, 0, 1)) - rim * 0.15 * np.clip(-side, 0, 1)
            rv = np.where(m, np.clip(shade_, 0, 0.95), rv)
        texture = noise(H, W, int(S * 0.6), 6) * 0.08 + noise(H, W, int(S * 0.2), 7) * 0.05
        val = np.where(rock, np.clip(rv + texture, 0, 0.95), val)

    # ---------- graphite : grain de mine dans le sens du geste, dent du papier ----------
    t_mas = dirtex(H, W, math.radians(78), S * 0.5, 11)
    t_a = dirtex(H, W, math.radians(60), S * 0.6, 12)
    t_b = dirtex(H, W, math.radians(120), S * 0.6, 13)
    t_c = dirtex(H, W, math.radians(25), S * 0.6, 14)
    tooth = np.clip(0.5 + (np.random.default_rng(15).random((H, W)) - 0.5) * 0.9, 0, 1)
    tooth = blur(tooth, 0.7)
    ax = np.where(rock, rock_axis, 0)
    da = np.abs(np.sin(ax - math.radians(60))); db = np.abs(np.sin(ax - math.radians(120))); dc = np.abs(np.sin(ax - math.radians(25)))
    t_rock = np.where((da <= db) & (da <= dc), t_a, np.where(db <= dc, t_b, t_c))
    tex = np.where(rock, t_rock, t_mas)
    gr = val * (0.62 + 0.76 * (tex - 0.5)) * (0.82 + 0.36 * (tooth - 0.5))
    gr = np.clip(gr ** 1.0 * 1.3, 0, 1)
    # mouchetures du granit : très fines
    flecks = (np.random.default_rng(16).random((H, W)) < 0.012 + 0.03 * val) & (masonry | rock)
    gr = np.maximum(gr, flecks * (0.35 + 0.4 * val))

    # ---------- traits de crayon fins ----------
    pen = Pen(W, H, 1)
    acc = np.zeros((H, W), np.float32)

    def grow(m, k=3):
        return np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(k)), np.float32) / 255

    def flush(m):
        nonlocal acc, pen
        acc = np.maximum(acc, pen.array() * grow(m))
        pen = Pen(W, H, int(rng.integers(1 << 30)))

    # assises des tours rondes : traits fins interrompus, courbés comme l'assise
    sag = 0.09
    for v in np.unique(gid[round_]):
        m = round_ & (gid == v)
        ys_ = np.where(m.any(1))[0]
        if len(ys_) < S * 0.8:
            continue
        step = S * 0.9
        for y0 in np.arange(ys_.min() + step, ys_.max() - step * 0.3, step):
            yi = int(y0)
            xs_ = np.where(m[yi])[0]
            if len(xs_) < 4:
                continue
            a, b = xs_.min(), xs_.max()
            cc, rr = (a + b) / 2, (b - a) / 2
            x = a + rng.random() * S * 0.4
            while x < b:
                seg = S * (1.5 + rng.random() * 3.5)
                x2 = min(x + seg, b)
                if rng.random() > 0.22:
                    tt = np.clip((np.linspace(x, x2, 5) - cc) / rr, -1, 1)
                    yv = y0 + sag * rr * np.sqrt(1 - tt * tt) + (rng.random(5) - 0.5) * 0.8
                    shade_ = float(np.clip(1 - np.cos(np.arcsin(tt[2]) + 0.85), 0, 1))
                    pen.d.line(list(zip(np.linspace(x, x2, 5), yv)), fill=int(60 + 120 * shade_), width=1)
                    # joints verticaux de cette assise
                    for xj in np.arange(x + S * 0.6, x2, S * (1.6 + rng.random())):
                        tj = (xj - cc) / rr
                        if abs(tj) < 0.97 and rng.random() > 0.35:
                            pen.d.line([(xj, yv[0] - step + S * 0.08), (xj + (rng.random() - 0.5), yv[0] - S * 0.08)], fill=int(45 + 90 * shade_), width=1)
                x = x2 + S * (0.1 + rng.random() * 0.35)
    flush(round_)

    # rocher : hachures fines dans le sens de chaque bloc, croisées dans les creux
    if rock.any():
        for v in np.unique(rid[rock]):
            m = rid == v
            if m.sum() < S * S:
                continue
            axis = float(rock_axis[m][0])
            dens = np.where(m, val, 0)
            hatch_lines(pen, m, dens, axis + rng.normal(0, 0.04), S * 0.2, rng, cut=0.2, width=1, base=35, gain=160)
            hatch_lines(pen, m & (dens > 0.62), dens, axis + 1.05, S * 0.24, rng, cut=0.62, width=1, base=70, gain=130)
        flush(rock)

    # mer : traits horizontaux fins et ondés
    if sea.any():
        top = np.where(sea.any(1))[0].min()
        cols = np.where((masonry | rock).any(0))[0]
        x0, x1 = (cols.min(), cols.max()) if len(cols) else (0, W)
        cm, half = (x0 + x1) / 2, (x1 - x0) / 2
        y = top + S * 0.12
        row = 0
        while y < H and row < 9:
            span = half * (1.25 - row * 0.1)
            x = cm - span + rng.random() * S
            while x < cm + span:
                seg = S * (1.2 + rng.random() * 4)
                if rng.random() > 0.3:
                    dist = abs(x + seg / 2 - cm) / span
                    pts = [(x + k * seg / 8, y + math.sin((x + k * seg / 8) / (S * 1.4)) * S * 0.07 + (rng.random() - 0.5) * 0.6) for k in range(9)]
                    pen.d.line(pts, fill=int(170 * (1 - dist ** 2) * (1 - row * 0.08)), width=1)
                x += seg + S * (0.3 + rng.random() * 1.2)
            row += 1
            y += S * (0.22 + row * 0.1)
        acc = np.maximum(acc, pen.array() * (~(masonry | rock | solid | glass)))

    # ---------- contours : mine fine, tremblé léger, quelques traits repassés ----------
    ln = np.clip(line * 1.25, 0, 1)
    dx = noise(H, W, int(S * 2.2), 31) * 1.3 + noise(H, W, int(S * 0.5), 32) * 0.5
    dy = noise(H, W, int(S * 2.2), 33) * 1.3 + noise(H, W, int(S * 0.5), 34) * 0.5
    l1 = warp(ln, dx, dy)
    l2 = warp(ln, -dx * 1.3 + 0.7, dy * 1.1 - 0.5) * 0.3
    press = 0.7 + 0.3 * noise(H, W, int(S * 1.5), 35)
    contour = np.maximum(l1 * press, l2) * (0.75 + 0.25 * tooth)

    ink = 1 - (1 - gr * 0.92) * (1 - acc * 0.85) * (1 - contour * 0.9)
    alpha = Image.fromarray((np.clip(ink, 0, 1) * 255).astype(np.uint8))
    h2 = 1800
    w2 = round(W * h2 / H)
    alpha = alpha.resize((w2, h2), Image.LANCZOS)
    img = Image.new('RGBA', (w2, h2), INK + (0,))
    img.putalpha(alpha)
    img.save(os.path.join(OUT, f'{pid}.webp'), quality=90)
    print('dessin :', pid, f'{w2}×{h2}')


if __name__ == '__main__':
    ids = sorted({f.split('.')[0] for f in os.listdir(SRC) if f.endswith('.tone.png')})
    for pid in (sys.argv[2:] or ids):
        draw(pid)
