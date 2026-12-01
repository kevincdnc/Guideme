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
INK = (38, 38, 40)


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


def draw(pid):
    rng = np.random.default_rng(abs(hash(pid)) % 2**32)
    tone = np.asarray(load(pid, 'tone'), np.float32) / 255
    cls = np.asarray(load(pid, 'class', 'RGB'), np.float32) / 255
    line = 1 - np.asarray(load(pid, 'line'), np.float32) / 255
    H, W = tone.shape
    S = H / 120  # module du dessin (hachures, pointillé)

    R_, G_, B_ = cls[..., 0], cls[..., 1], cls[..., 2]
    masonry = (R_ > 0.5) & (G_ < 0.55) & (B_ < 0.35)
    glass = (R_ > 0.5) & (G_ < 0.35) & (B_ > 0.5)
    solid = (R_ < 0.35) & (G_ < 0.35) & (B_ > 0.5)
    rock = (R_ < 0.35) & (G_ > 0.8) & (B_ < 0.35)
    sea = (R_ > 0.5) & (G_ > 0.8) & (B_ < 0.35)
    gid = np.rint(G_ * 255).astype(np.int32)
    flat = masonry & (gid >= 64)
    round_ = masonry & ~flat
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)

    dark = np.clip((1 - blur(tone, S * 0.25) - 0.03) / 0.85, 0, 1)
    pen = Pen(W, H, 1)
    acc = np.zeros((H, W), np.float32)
    def grow(m, k=3):
        return np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(k)), np.float32) / 255

    def flush(m):
        """Les traits d'une famille restent dans leur surface (pas de traits qui débordent)."""
        nonlocal acc, pen
        acc = np.maximum(acc, pen.array() * grow(m))
        pen = Pen(W, H, int(rng.integers(1 << 30)))

    # ---------- Pierre de taille : pointillé fin, plus dense à l'ombre ----------
    # géométrie des tours rondes : centre / demi-largeur de chaque volume sur sa ligne
    c = np.zeros((H, W), np.float32); r = np.ones((H, W), np.float32)
    for v in np.unique(gid[masonry]):
        m = masonry & (gid == v)
        for y in np.where(m.any(1))[0]:
            xs_ = np.where(m[y])[0]
            c[y, m[y]] = (xs_.min() + xs_.max()) / 2
            r[y, m[y]] = max((xs_.max() - xs_.min()) / 2, 1)
    t = np.clip((xx - c) / r, -0.999, 0.999)
    theta = np.arcsin(t)
    geo = np.clip(0.5 - 0.5 * np.cos(theta + 0.8), 0, 1)
    dm = np.where(round_, np.clip(0.35 * dark + 0.65 * geo ** 1.3, 0, 1), dark)
    dm = np.where(masonry, dm, 0)
    dots = (rng.random((H, W)) < (0.004 + 0.05 * dm ** 1.4)) & masonry
    dots_img = Image.fromarray((dots * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3))
    stip = np.asarray(dots_img, np.float32) / 255 * (0.5 + 0.4 * rng.random((H, W)))

    # assises des tours rondes : traits légers, interrompus, courbés comme l'assise
    sag = 0.09
    for v in np.unique(gid[round_]):
        m = round_ & (gid == v)
        ys_ = np.where(m.any(1))[0]
        if len(ys_) < S * 0.8:
            continue
        step = S * 0.95
        for y0 in np.arange(ys_.min() + step, ys_.max() - step * 0.3, step):
            yi = int(y0)
            xs_ = np.where(m[yi])[0]
            if len(xs_) < 4:
                continue
            a, b = xs_.min(), xs_.max()
            cc, rr = (a + b) / 2, (b - a) / 2
            x = a + rng.random() * S * 0.5
            while x < b:
                seg = S * (1.2 + rng.random() * 2.8)
                x2 = min(x + seg, b)
                if rng.random() > 0.18:  # interruptions du trait
                    tt = np.clip((np.array([x, (x + x2) / 2, x2]) - cc) / rr, -1, 1)
                    yv = y0 + sag * rr * np.sqrt(1 - tt * tt) + (rng.random(3) - 0.5) * 1.2
                    shade = float(np.clip(0.5 - 0.5 * np.cos(np.arcsin(tt[1]) + 0.8), 0, 1))
                    val = 70 + 150 * shade ** 1.2
                    w = 1 + (shade > 0.55)
                    pen.d.line([(x, yv[0]), ((x + x2) / 2, yv[1]), (x2, yv[2])], fill=int(val), width=w)
                x = x2 + S * (0.15 + rng.random() * 0.5)

    # ombres : hachures courtes à la main (côté droit, sous les saillies)
    shadow = masonry & (dm > 0.42)
    gx, gy, ix, iy = scatter(shadow, np.clip((dm - 0.42) * 2.2, 0, 1), S * 0.28, rng)
    for x, y, i, j in zip(gx, gy, ix, iy):
        ang = math.radians(72 + rng.normal(0, 4))
        pen.stroke(x, y, ang, S * (0.6 + rng.random() * 0.8), 2, 130 + 100 * dm[j, i])

    flush(masonry)
    # ---------- Ouvertures : fond sombre en hachures croisées serrées ----------
    gx, gy, ix, iy = scatter(solid, np.full((H, W), 0.95, np.float32), S * 0.14, rng)
    for x, y in zip(gx, gy):
        pen.stroke(x, y, math.radians(62 + rng.normal(0, 3)), S * 0.9, 2, 215)
    gx, gy, ix, iy = scatter(solid, np.full((H, W), 0.7, np.float32), S * 0.2, rng)
    for x, y in zip(gx, gy):
        pen.stroke(x, y, math.radians(-28 + rng.normal(0, 3)), S * 0.8, 2, 190)

    flush(solid)
    # ---------- Vitrage : quelques traits verticaux très légers ----------
    gx, gy, ix, iy = scatter(glass, np.clip(dark * 1.2, 0.15, 1), S * 0.45, rng)
    for x, y in zip(gx, gy):
        pen.stroke(x, y, math.radians(90 + rng.normal(0, 2)), S * 1.2, 1, 120)

    flush(glass)
    # ---------- Rocher : chaque bloc hachuré dans le sens de sa plus grande longueur, ombré le long
    # de ses arêtes côté ombre ; faces éclairées presque blanches ----------
    if rock.any():
        rid = np.where(rock, np.rint(R_ * 255).astype(np.int32), 0)
        rt = np.clip((1 - blur(tone, S * 0.5) - 0.04) / 0.8, 0, 1)
        for v in np.unique(rid[rock]):
            m = rid == v
            if m.sum() < S * S:
                continue
            ys_, xs_ = np.nonzero(m)
            # axe principal du bloc (le geste du dessinateur suit la masse)
            cov = np.cov(np.vstack([xs_[::7], ys_[::7]]))
            ev, evec = np.linalg.eigh(cov)
            axis = math.atan2(evec[1, 1], evec[0, 1])
            if abs(math.sin(axis)) < 0.35:  # bloc couché : traits plutôt obliques
                axis = math.radians(60)
            inner = blur(m.astype(np.float32), S * 0.9)
            rim = np.clip((0.85 - inner) / 0.45, 0, 1) * m  # près des arêtes
            # l'arête ombrée : à droite et en bas du bloc (lumière en haut à gauche)
            cx_, cy_ = xs_.mean(), ys_.mean()
            side = np.clip(((xx - cx_) * 0.8 + (yy - cy_) * 0.6) / (math.sqrt(m.sum()) * 0.5), -1, 1)
            dens = np.clip(0.16 + rt * 0.85 + rim * (0.3 + 0.5 * np.clip(side, 0, 1)) + 0.15 * side, 0, 1) * m
            hatch_lines(pen, m, dens, axis + rng.normal(0, 0.05), S * 0.3, rng, cut=0.1, base=55, gain=180)
            hatch_lines(pen, m & (dens > 0.6), dens, axis + 1.05, S * 0.34, rng, cut=0.6, base=120, gain=110)
        rdots = (rng.random((H, W)) < 0.004 * (0.3 + rt)) & rock
        stip = np.maximum(stip, np.asarray(Image.fromarray((rdots * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)), np.float32) / 255 * 0.7)

    flush(rock)
    # ---------- Mer : quelques traits horizontaux ondés ----------
    if sea.any():
        top = np.where(sea.any(1))[0].min()
        cols = np.where((masonry | rock).any(0))[0]
        x0, x1 = (cols.min(), cols.max()) if len(cols) else (0, W)
        cm, half = (x0 + x1) / 2, (x1 - x0) / 2
        y = top + S * 0.15
        row = 0
        while y < H and row < 7:
            span = half * (1.25 - row * 0.12)
            x = cm - span + rng.random() * S
            while x < cm + span:
                seg = S * (1.5 + rng.random() * 4.5)
                if rng.random() > 0.3:
                    dist = abs(x + seg / 2 - cm) / span
                    pts = [(x + k * seg / 6, y + math.sin((x + k * seg / 6) / (S * 1.6)) * S * 0.08 + (rng.random() - 0.5)) for k in range(7)]
                    pen.d.line(pts, fill=int(200 * (1 - dist ** 2) * (1 - row * 0.1)), width=2 if row < 2 else 1)
                x += seg + S * (0.3 + rng.random() * 1.2)
            row += 1
            y += S * (0.32 + row * 0.12)

    acc = np.maximum(acc, pen.array() * (~(masonry | rock | solid | glass)))
    hatch = acc

    # ---------- Contours : plume tremblée, certains traits repassés ----------
    ln = np.clip(line * 1.4, 0, 1)
    dx = noise(H, W, int(S * 2.2), 31) * 1.6 + noise(H, W, int(S * 0.5), 32) * 0.6
    dy = noise(H, W, int(S * 2.2), 33) * 1.6 + noise(H, W, int(S * 0.5), 34) * 0.6
    l1 = warp(ln, dx, dy)
    l2 = warp(ln, -dx * 1.4 + 0.8, dy * 1.2 - 0.6) * 0.35  # second passage, à peine décalé
    press = 0.75 + 0.25 * noise(H, W, int(S * 1.5), 35)  # pression de la plume
    contour = np.maximum(l1 * press, l2)

    ink = np.maximum(np.maximum(contour * 0.92, hatch), stip * 0.85)
    ink = blur(ink, 0.6) * 0.35 + ink * 0.65  # l'encre boit un peu dans le papier
    alpha = Image.fromarray((np.clip(ink, 0, 1) * 255).astype(np.uint8))
    h2 = 1400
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
