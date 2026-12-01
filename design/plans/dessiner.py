"""Plans de phares dessinés au crayon graphite, à la manière d'un dessinateur (élévations des
Ponts et Chaussées, planche 27 de l'atlas des phares : La Vieille), avec un modelé proche de la photo.

Ce qui fait « main » et pas « ordinateur » :
  - aucun trait n'est tracé à la règle : chaque contour du relevé est retracé comme un geste de crayon,
    avec une légère courbure, une pression qui varie, une attaque et une levée plus fines, des angles
    qui se croisent (le trait dépasse un peu), des traits parfois repassés et des interruptions dans
    la lumière ; plus appuyé côté ombre
  - le modelé est fait de vraies couches de traits de crayon : chaque niveau de gris ajoute une couche
    de traits parallèles (puis croisés), légèrement courbes et de longueur variable ; la dent du papier
    laisse des blancs dans les gris clairs ; l'estompe adoucit les ombres profondes ; la mine déborde ou
    s'arrête un peu avant les contours
  - la lumière vient d'en haut à gauche : ombre propre et reflet sur les tours, ombres portées sous les
    saillies, patine et mouchetures du granit, chaque pierre a sa valeur

Entrées : les passes de rasteriser.cjs (tone, class, line + tracés lines.json).
Sortie : design/plans/phares/<id>.webp, mine sur fond transparent (le papier est posé dessous).

Chaîne complète (depuis la racine du dépôt) :
  for m in tone class line; do MODE=$m node design/plans/build-phares.mjs; done
  node design/plans/rasteriser.cjs /tmp/passes 3600
  python3 design/plans/dessiner.py /tmp/passes
"""
import json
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




def noise1(n, scale, rng):
    """Bruit lisse 1D (−1…1) de longueur n, période caractéristique `scale` échantillons."""
    k = max(2, int(n / max(scale, 1)) + 3)
    g = rng.random(k) * 2 - 1
    x = np.linspace(0, k - 3, n) + 1
    i = np.floor(x).astype(int); f = x - i
    f = f * f * (3 - 2 * f)
    return g[i] * (1 - f) + g[np.minimum(i + 1, k - 1)] * f


class Strokes:
    """Gestes de crayon collectés puis posés du plus clair au plus foncé."""

    def __init__(self, W, H):
        self.W, self.H, self.items = W, H, []

    def add(self, pts, width, val):
        if len(pts) > 1:
            self.items.append((val, width, pts))

    def render(self):
        img = Image.new('L', (self.W, self.H), 0)
        d = ImageDraw.Draw(img)
        for val, width, pts in sorted(self.items, key=lambda x: float(np.mean(x[0]))):
            # pression le long du geste : val et width sont des tableaux par segment
            for i in range(len(pts) - 1):
                w = width[i] if hasattr(width, '__len__') else width
                v = val[i] if hasattr(val, '__len__') else val
                d.line([pts[i], pts[i + 1]], fill=int(max(0, min(255, v))), width=max(1, int(round(w))))
        return np.asarray(img, np.float32) / 255


def gesture(st, pts, width, val, rng, S, vis=None, lit=None, overshoot=True, retrace=0.35, wob=1.0):
    """Retrace une polyligne comme un trait de crayon : coupée aux angles, chaque morceau légèrement
    courbé et tremblé, pression variable, extrémités affinées, angles croisés, parfois repassé."""
    pts = np.asarray(pts, np.float32)
    if len(pts) < 2:
        return
    # coupe aux angles vifs
    d = np.diff(pts, axis=0)
    ang = np.arctan2(d[:, 1], d[:, 0])
    turn = np.abs((np.diff(ang) + np.pi) % (2 * np.pi) - np.pi)
    cuts = [0] + [i + 1 for i in np.where(turn > 0.55)[0]] + [len(pts) - 1]
    for a, b in zip(cuts[:-1], cuts[1:]):
        seg = pts[a:b + 1]
        if len(seg) < 2:
            continue
        sl = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(seg, axis=0).T))])
        Lg = sl[-1]
        if Lg < 1.5:
            continue
        n = max(2, int(Lg / 2.2))
        s = np.linspace(0, Lg, n)
        x = np.interp(s, sl, seg[:, 0]); y = np.interp(s, sl, seg[:, 1])
        tx = np.gradient(x); ty = np.gradient(y); tn = np.hypot(tx, ty) + 1e-6
        tx, ty = tx / tn, ty / tn
        for rep in range(2 if rng.random() < retrace else 1):
            # dépassement aux angles (le dessinateur ne s'arrête pas pile)
            e0 = (rng.random() * S * 0.12) if (overshoot and Lg > S * 0.4 and rng.random() < 0.55) else 0
            e1 = (rng.random() * S * 0.12) if (overshoot and Lg > S * 0.4 and rng.random() < 0.55) else 0
            xs = np.concatenate([[x[0] - tx[0] * e0], x, [x[-1] + tx[-1] * e1]])
            ys = np.concatenate([[y[0] - ty[0] * e0], y, [y[-1] + ty[-1] * e1]])
            m = len(xs)
            nx = -np.concatenate([[ty[0]], ty, [ty[-1]]]); ny = np.concatenate([[tx[0]], tx, [tx[-1]]])
            amp = wob * min(2.6, 0.6 + Lg / 260)
            off = noise1(m, max(8, Lg / 2.2 / 2.5), rng) * amp + noise1(m, 6, rng) * 0.35 * wob
            off += (rep * (0.6 + rng.random() * 0.9)) * (1 if rng.random() < 0.5 else -1)
            # courbure d'ensemble du geste (léger arc)
            tt = np.linspace(-1, 1, m)
            off += (1 - tt * tt) * (rng.random() - 0.5) * min(3.5, Lg / 90) * wob
            X = xs + nx * off; Y = ys + ny * off
            press = 0.62 + 0.38 * noise1(m, max(6, m / 3), rng)
            taper = np.clip(np.minimum(np.arange(m), np.arange(m)[::-1]) / max(2, m * 0.12), 0.25, 1)
            press = press * taper
            vv = val * press * (0.55 if rep else 1)
            ww = width * (0.6 + 0.5 * press)
            # visibilité (traits cachés) et interruptions dans la lumière
            keep = np.ones(m, bool)
            if vis is not None:
                ix = np.clip(X.astype(int), 0, vis.shape[1] - 1); iy = np.clip(Y.astype(int), 0, vis.shape[0] - 1)
                keep &= vis[iy, ix]
            if lit is not None and Lg > S * 0.6:
                ix = np.clip(X.astype(int), 0, lit.shape[1] - 1); iy = np.clip(Y.astype(int), 0, lit.shape[0] - 1)
                lv = lit[iy, ix]
                gaps = noise1(m, 14, rng) > 0.72
                keep &= ~(gaps & (lv < 0.12))
                vv = vv * (0.8 + 0.5 * np.clip(lv, 0, 0.6))
            run = []
            for i in range(m):
                if keep[i]:
                    run.append(i)
                elif len(run) > 1:
                    st.add([(X[j], Y[j]) for j in run], ww[run[:-1]], vv[run[:-1]]); run = []
                else:
                    run = []
            if len(run) > 1:
                st.add([(X[j], Y[j]) for j in run], ww[run[:-1]], vv[run[:-1]])


def hatch_layer(H, W, box, ang, spacing, length, rng, width=1, val=(70, 150), curve=0.15):
    """Une couche de traits de crayon parallèles posés à la main sur la boîte `box` (x0, y0, x1, y1)."""
    x0, y0, x1, y1 = box
    img = Image.new('L', (W, H), 0)
    d = ImageDraw.Draw(img)
    ca, sa = math.cos(ang), math.sin(ang)
    nx, ny = -sa, ca
    corners = [(x0, y0), (x1, y0), (x0, y1), (x1, y1)]
    pr = [cx * nx + cy * ny for cx, cy in corners]
    al = [cx * ca + cy * sa for cx, cy in corners]
    o = min(pr) - spacing * rng.random()
    while o < max(pr):
        o += spacing * (0.75 + 0.5 * rng.random())
        t = min(al) - length * rng.random()
        while t < max(al):
            Ls = length * (0.55 + 0.9 * rng.random())
            a2 = ang + rng.normal(0, 0.035)
            c2, s2 = math.cos(a2), math.sin(a2)
            bx, by = t * ca + o * nx, t * sa + o * ny
            bend = (rng.random() - 0.5) * curve * Ls
            pts = []
            for k in range(5):
                u = k / 4
                bb = bend * (1 - (2 * u - 1) ** 2)
                pts.append((bx + c2 * u * Ls - s2 * bb, by + s2 * u * Ls + c2 * bb))
            v = val[0] + (val[1] - val[0]) * rng.random()
            for k in range(4):
                tap = 0.55 if k in (0, 3) else 1
                d.line([pts[k], pts[k + 1]], fill=int(v * tap), width=width)
            t += Ls * (0.75 + 0.45 * rng.random())
    return np.asarray(img, np.float32) / 255


def graphite(H, W, val, mask, ang, S, rng, layers=6, spacing=None, length=None, cross=0.95):
    """Modelé par couches : chaque palier de valeur ajoute une couche de traits (parallèles, puis croisés)."""
    if not mask.any():
        return np.zeros((H, W), np.float32)
    ys_, xs_ = np.nonzero(mask)
    pad = int(S)
    box = (max(0, xs_.min() - pad), max(0, ys_.min() - pad), min(W, xs_.max() + pad), min(H, ys_.max() + pad))
    spacing = spacing or S * 0.13
    length = length or S * 1.5
    out = np.zeros((H, W), np.float32)
    keep = np.ones((H, W), np.float32)
    angs = [ang, ang + 0.12, ang - 0.09, ang + cross, ang - cross * 0.8, ang + 0.3, ang + cross * 0.5]
    for k in range(layers):
        lay = hatch_layer(H, W, box, angs[k % len(angs)], spacing * (1 + 0.15 * (k % 2)), length * (1 - 0.1 * k), rng,
                          width=1 + (k >= 4), val=(55 + 12 * k, 125 + 14 * k))
        w = np.clip(val * (layers + 0.6) - k, 0, 1)
        keep *= 1 - lay * w
    out = (1 - keep) * mask
    return out


def grow_mask(m, k):
    return np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(k)), np.float32) / 255


def draw(pid):
    rng = np.random.default_rng(abs(hash(pid)) % 2**32)
    tone = np.asarray(load(pid, 'tone'), np.float32) / 255
    cls = np.asarray(load(pid, 'class', 'RGB'), np.float32) / 255
    line = 1 - np.asarray(load(pid, 'line'), np.float32) / 255  # sert à savoir ce qui est visible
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
            shade_ = 0.12 + rt * 0.7 + 0.3 * side + 0.12 * (1 - inner) + rim * (0.12 + 0.4 * np.clip(side, 0, 1)) - rim * 0.15 * np.clip(-side, 0, 1)
            rv = np.where(m, np.clip(shade_, 0, 0.95), rv)
        texture = noise(H, W, int(S * 0.6), 6) * 0.08 + noise(H, W, int(S * 0.2), 7) * 0.05
        val = np.where(rock, np.clip(rv + texture, 0, 0.95), val)


    # ---------- graphite : couches de traits selon la valeur ----------
    tooth = blur((np.random.default_rng(15).random((H, W)) > 0.5).astype(np.float32), 0.8)
    val = np.clip(val ** 0.92 * 1.12, 0, 0.97)  # plus de contraste : lumières franches, ombres profondes
    gr = np.zeros((H, W), np.float32)
    # pierre : traits obliques de droitier (≈ 62°), croisés dans les ombres
    gr = np.maximum(gr, graphite(H, W, val, masonry, math.radians(62), S, rng))
    gr = np.maximum(gr, graphite(H, W, val, glass, math.radians(88), S, rng, layers=4, cross=0.6))
    gr = np.maximum(gr, graphite(H, W, np.clip(val, 0, 1), solid, math.radians(62), S, rng, layers=7, spacing=S * 0.12))
    if rock.any():
        for v in np.unique(rid[rock]):
            m = rid == v
            if m.sum() < S * S * 0.3:
                continue
            gr = np.maximum(gr, graphite(H, W, val, m, float(rock_axis[m][0]), S, rng, layers=7, length=S * 1.9))
    # dent du papier : la mine saute les creux du grain dans les gris clairs
    gr = gr * (1 - 0.45 * tooth * np.clip(1 - val * 1.4, 0, 1))
    # estompe dans les ombres profondes
    sm = blur(gr, S * 0.12)
    mix = np.clip(0.18 + val * 0.45, 0, 0.55)  # estompe : un peu partout, davantage dans les ombres
    gr = gr * (1 - mix) + sm * mix
    # la mine ne colle pas exactement aux contours : léger flottement
    dx = noise(H, W, int(S * 1.2), 51) * 2.2; dy = noise(H, W, int(S * 1.2), 52) * 2.2
    gr = warp(gr, dx, dy)
    # mouchetures du granit
    flecks = (np.random.default_rng(16).random((H, W)) < 0.004 + 0.012 * val) & (masonry | rock)
    gr = np.maximum(gr, flecks * (0.25 + 0.35 * val))

    # ---------- gestes : contours, joints, pierres, assises ----------
    st = Strokes(W, H)
    vis = np.asarray(Image.fromarray(((line > 0.2) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5))) > 0
    lit = blur(val, S * 0.3)
    lines = json.load(open(os.path.join(SRC, f'{pid}.lines.json')))
    for ln in lines:
        w, o = ln['w'], ln['o']
        base = 185 + 70 * min(1, o) * min(1.6, w) / 1.6
        gesture(st, ln['p'], 1.6 + 0.6 * min(w, 1.6), base, rng, S, vis=vis, lit=lit)

    # assises des tours rondes : gestes courbes, interrompus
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
                if rng.random() > 0.25:
                    xs = np.linspace(x, x2, 8)
                    tt = np.clip((xs - cc) / rr, -1, 1)
                    yv = y0 + sag * rr * np.sqrt(1 - tt * tt)
                    sh = float(np.clip(1 - np.cos(np.arcsin(tt[4]) + 0.85), 0, 1))
                    gesture(st, list(zip(xs, yv)), 1.2, 70 + 120 * sh, rng, S, overshoot=False, retrace=0.1, wob=0.6)
                    for xj in np.arange(x + S * 0.6, x2, S * (1.6 + rng.random())):
                        tj = (xj - cc) / rr
                        if abs(tj) < 0.96 and rng.random() > 0.35:
                            yj = y0 + sag * rr * math.sqrt(max(0, 1 - tj * tj))
                            gesture(st, [(xj, yj - step + S * 0.1), (xj, yj - S * 0.06)], 1.1, 50 + 90 * sh, rng, S, overshoot=False, retrace=0, wob=0.4)
                x = x2 + S * (0.1 + rng.random() * 0.35)

    # mer : quelques gestes horizontaux ondés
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
                    xs = np.linspace(x, x + seg, 10)
                    ys = y + np.sin(xs / (S * 1.4)) * S * 0.07
                    gesture(st, list(zip(xs, ys)), 1.3, 170 * (1 - dist ** 2) * (1 - row * 0.08), rng, S, overshoot=False, retrace=0.1)
                x += seg + S * (0.3 + rng.random() * 1.2)
            row += 1
            y += S * (0.22 + row * 0.1)

    # rocher : petites fissures et grain de la roche, posés à main levée
    if rock.any():
        ys_, xs_ = np.nonzero(rock)
        n = int(rock.sum() / (S * S * 2.2))
        for _ in range(n):
            k = rng.integers(len(xs_))
            x, y = float(xs_[k]), float(ys_[k])
            a = float(rock_axis[ys_[k], xs_[k]]) + rng.normal(0, 0.5)
            Lf = S * (0.3 + rng.random() * 1.1)
            pts = [(x + math.cos(a) * Lf * u + rng.normal(0, 1.2), y + math.sin(a) * Lf * u + rng.normal(0, 1.2)) for u in np.linspace(0, 1, 6)]
            gesture(st, pts, 1.2, 80 + 140 * float(val[ys_[k], xs_[k]]), rng, S, vis=None, overshoot=False, retrace=0.1, wob=1.2)

    strokes = st.render()
    strokes = strokes * grow_mask(masonry | rock | solid | glass | sea | (line > 0.2), 7)
    ink = 1 - (1 - gr * 0.95) * (1 - strokes * 0.92)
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
