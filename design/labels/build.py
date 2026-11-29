# Planche SVG des logos de labels : python3 design/labels/build.py
# Chaque logo est intégré en data URI (aucun conflit d'identifiants entre SVG).
import base64, os
D = os.path.dirname(os.path.abspath(__file__))
MIME = {'svg': 'image/svg+xml', 'png': 'image/png', 'jpg': 'image/jpeg'}
BG = {'blanc': '#f6f5f0', 'sombre': '#1f3b57', 'bleu': '#0a5fa8', 'vide': '#f6f5f0'}
esc = lambda t: t.replace('&', '&amp;').replace('<', '&lt;').replace("'", '&#39;')
COLS, CW, CH, PAD = 5, 240, 250, 32
rows, section = [], None
for l in open(os.path.join(D, 'logos.txt'), encoding='utf-8'):
    l = l.rstrip('\n')
    if l.startswith('## '): rows.append(('section', l[3:])); continue
    if not l or l.startswith('#'): continue
    rows.append(('logo', l.split('|')))
out, y = [], PAD + 80
W = PAD * 2 + COLS * CW
col = 0
for kind, v in rows:
    if kind == 'section':
        if col: y += CH; col = 0
        out.append(f'<text x="{PAD+6}" y="{y+22}" font-size="17" font-weight="700" fill="#1a1a1a">{esc(v)}</text>')
        y += 36; continue
    f, name, src, bg = v
    x = PAD + col * CW
    out.append(f'<g><rect x="{x+6}" y="{y+6}" width="{CW-12}" height="{CH-12}" rx="14" fill="#f6f5f0" stroke="#e4e1d8"/>')
    if bg in ('sombre', 'bleu'): out.append(f'<rect x="{x+18}" y="{y+16}" width="{CW-36}" height="166" rx="10" fill="{BG[bg]}"/>')
    p = os.path.join(D, 'logos', f)
    if f != '-' and os.path.exists(p):
        ext = f.rsplit('.', 1)[1]
        b64 = base64.b64encode(open(p, 'rb').read()).decode()
        out.append(f'<image x="{x+28}" y="{y+24}" width="{CW-56}" height="150" preserveAspectRatio="xMidYMid meet" href="data:{MIME[ext]};base64,{b64}"/>')
    else:
        out.append(f'<text x="{x+CW/2}" y="{y+100}" text-anchor="middle" font-size="13" fill="#8a8578" font-style="italic">pas de logo officiel</text>')
    out.append(f'<text x="{x+CW/2}" y="{y+CH-48}" text-anchor="middle" font-size="13" font-weight="600" fill="#1a1a1a">{esc(name if len(name)<34 else name[:name.rfind(" ",0,34)])}</text>')
    if len(name) >= 34: out.append(f'<text x="{x+CW/2}" y="{y+CH-32}" text-anchor="middle" font-size="13" font-weight="600" fill="#1a1a1a">{esc(name[name.rfind(" ",0,34)+1:])}</text>')
    out.append(f'<text x="{x+CW/2}" y="{y+CH-16}" text-anchor="middle" font-size="10" fill="#8a8578">{esc(src if len(src)<44 else src[:42]+"…")}</text></g>')
    col += 1
    if col == COLS: col = 0; y += CH
if col: y += CH
H = y + PAD
head = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="Inter, Helvetica, Arial, sans-serif">',
        f'<rect width="{W}" height="{H}" fill="#ffffff"/>',
        f'<text x="{PAD+6}" y="{PAD+28}" font-size="26" font-weight="800" fill="#111">Labels et protections · Finistère</text>',
        f'<text x="{PAD+6}" y="{PAD+54}" font-size="13" fill="#6b675e">Logos officiels récupérés auprès des organismes gestionnaires. Marques déposées : respecter leur règlement d\'usage.</text>']
open(os.path.join(D, 'labels-finistere.svg'), 'w', encoding='utf-8').write('\n'.join(head + out + ['</svg>']))
print('ok', W, 'x', H)
