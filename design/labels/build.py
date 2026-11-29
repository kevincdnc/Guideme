# Planche SVG de tous les logos de labels (design/labels/src) : chaque logo est intégré en image (data URI)
# pour éviter les conflits d'identifiants entre SVG.  python3 design/labels/build.py
import base64, os, re, subprocess
D = os.path.dirname(os.path.abspath(__file__))
rows = [l.strip().split('|') for l in open(os.path.join(D, 'files.txt')) if l.strip()]
items = []
for id_, label, f in rows:
    ext = f.rsplit('.', 1)[1].lower()
    p = os.path.join(D, 'src', f'{id_}.{ext}')
    if not os.path.exists(p) or b'<html' in open(p, 'rb').read(400).lower():
        items.append((label, None, None)); continue
    data = open(p, 'rb').read()
    mime = {'svg': 'image/svg+xml', 'png': 'image/png', 'jpg': 'image/jpeg'}[ext]
    items.append((label, mime, base64.b64encode(data).decode()))
COLS, CW, CH, PAD = 5, 220, 230, 24
W = PAD * 2 + COLS * CW; H = PAD * 2 + 70 + ((len(items) + COLS - 1) // COLS) * CH
esc = lambda t: t.replace('&', '&amp;').replace('<', '&lt;')
out = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="Inter, Arial, sans-serif">',
       f'<rect width="{W}" height="{H}" fill="#ffffff"/>',
       f'<text x="{PAD}" y="{PAD+26}" font-size="24" font-weight="700" fill="#111">Labels et protections · Finistère</text>',
       f'<text x="{PAD}" y="{PAD+50}" font-size="13" fill="#666">Logos issus de Wikimedia Commons (reproductions) : vérifier la charte officielle avant usage.</text>']
for i, (label, mime, b64) in enumerate(items):
    x = PAD + (i % COLS) * CW; y = PAD + 70 + (i // COLS) * CH
    out.append(f'<g id="{esc(label)}"><rect x="{x+6}" y="{y+6}" width="{CW-12}" height="{CH-12}" rx="12" fill="#f6f5f0"/>')
    if b64: out.append(f'<image x="{x+30}" y="{y+22}" width="{CW-60}" height="140" preserveAspectRatio="xMidYMid meet" href="data:{mime};base64,{b64}"/>')
    else: out.append(f'<text x="{x+CW/2}" y="{y+95}" text-anchor="middle" font-size="12" fill="#b3261e">logo non récupéré</text>')
    out.append(f'<text x="{x+CW/2}" y="{y+CH-28}" text-anchor="middle" font-size="13" font-weight="600" fill="#111">{esc(label)}</text></g>')
out.append('</svg>')
open(os.path.join(D, 'labels-finistere.svg'), 'w').write('\n'.join(out))
print('ok', sum(1 for x in items if x[2]), '/', len(items))
