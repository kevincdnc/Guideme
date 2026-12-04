const { chromium, devices } = require('playwright');
const fs = require('fs');
const S = '/tmp/claude-0/-home-user/ca581c28-2d37-58f1-b945-d550db4801c2/scratchpad/';
const GP = JSON.parse(fs.readFileSync(S + 'gp.json', 'utf8'));
const CSS = `
.sheet-list .som-h, .sheet-list .som-r, .sheet-list .som-idx { list-style: none; }
/* A : étiquettes */
.som-a .som-r { margin: 30px 4px 0; font: 700 10.5px/1 Inter Variable, sans-serif; letter-spacing: .14em; text-transform: uppercase; color: #b3b0a8; }
.som-a .som-r:first-child { margin-top: 10px; }
.som-a .som-h { margin: 14px 4px 8px; font: 600 14px/1.2 Inter Variable, sans-serif; color: #77736b; }
.som-a .som-h em { font-style: normal; color: #b3b0a8; font-weight: 500; margin-left: 4px; }
.som-a .som-g + .som-h { margin-top: 26px; }
/* B : drapeaux */
.som-b .som-r { display: none; }
.som-b .som-h { display: flex; align-items: center; gap: 9px; margin: 28px 4px 10px; font: 600 13.5px/1.2 Inter Variable, sans-serif; color: #6f6b63; }
.som-b .som-h:first-child { margin-top: 8px; }
.som-b .som-h img { width: 20px; height: 14px; border-radius: 3px; object-fit: cover; opacity: .9; }
.som-b .som-h small { font: 500 12px Inter Variable, sans-serif; color: #b3b0a8; }
.som-b .som-h small::before { content: '·'; margin: 0 6px 0 0; }
.som-b .som-h span.sp { flex: 1; }
.som-b .som-h b { font: 500 11px Inter Variable, sans-serif; color: #b3b0a8; letter-spacing: .04em; }
/* C : fil d'Ariane sticky */
.som-c .som-r { display: none; }
.som-c .som-h { position: sticky; top: -1px; z-index: 3; display: flex; justify-content: space-between; margin: 0 -16px; padding: 22px 20px 12px; font: 500 12.5px/1.2 Inter Variable, sans-serif; color: #9a968e;
  background: linear-gradient(180deg, var(--som-bg) 78%, transparent); }
.som-c .som-h strong { color: #5f5b54; font-weight: 600; }
.som-c .som-h i { font-style: normal; margin: 0 6px; color: #cbc8c1; }
.som-c .som-h em { font-style: normal; color: #b3b0a8; }
/* D : sommaire + titres */
.som-d .som-idx { display: flex; flex-wrap: wrap; gap: 6px 14px; margin: 6px 4px 6px; font: 500 12.5px/1.3 Inter Variable, sans-serif; color: #a19d95; }
.som-d .som-idx span b { font-weight: 500; color: #cbc8c1; margin-left: 4px; }
.som-d .som-idx strong { width: 100%; font: 700 10.5px Inter Variable, sans-serif; letter-spacing: .14em; text-transform: uppercase; color: #c6c3bb; margin-top: 6px; }
.som-d .som-r { display: none; }
.som-d .som-h { margin: 34px 4px 12px; font: 600 19px/1.15 Rubik Variable, sans-serif; color: #a8a49c; display: flex; align-items: baseline; gap: 8px; }
.som-d .som-h small { font: 600 10px Inter Variable, sans-serif; letter-spacing: .12em; text-transform: uppercase; color: #c6c3bb; }
`;
(async () => {
  const b = await chromium.launch(); const c = await b.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 2 }); const p = await c.newPage();
  await p.goto('http://localhost:4173/'); await p.waitForSelector('.wl-cta'); await p.waitForTimeout(600); await p.tap('.wl-cta', { force: true }); await p.waitForTimeout(2500);
  await p.addStyleTag({ content: CSS });
  await p.evaluate(() => document.querySelector('.sheet-handle').click()); await p.waitForTimeout(1500);
  for (const v of ['a', 'b', 'c', 'd']) {
    await p.evaluate(({ GP, v }) => {
      const list = document.querySelector('.sheet-list');
      list.querySelectorAll('.som-h,.som-r,.som-idx').forEach((e) => e.remove());
      list.className = 'sheet-list som-' + v; list.style.setProperty('--som-bg', getComputedStyle(document.querySelector('.rail-wrap')).backgroundColor);
      const cards = Object.fromEntries([...list.querySelectorAll('.place-card')].map((e) => [e.dataset.id, e]));
      const order = [...list.querySelectorAll('.place-card')].map((e) => e.dataset.id);
      const mk = (tag, cls, html) => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; };
      if (v === 'd') {
        list.append(mk('div', 'som-idx', GP.map((g) => `<strong>${g.label}</strong>` + g.pays.filter((s) => s.ids.length).map((s) => `<span>${s.label}<b>${s.ids.length}</b></span>`).join('')).join('')));
      }
      for (const g of GP) {
        list.append(mk('div', 'som-r', g.label));
        for (const s of g.pays) {
          const ids = order.filter((id) => s.ids.includes(id)); if (!ids.length) continue;
          const n = ids.length, f = `${location.pathname.replace(/\/[^/]*$/, "/")}territoires/${s.id}.svg`;
          const html = v === 'a' ? `${s.label}<em>${n}</em>`
            : v === 'b' ? `<img src="${f}" alt="">${s.label}<small>${n}</small><span class="sp"></span><b>${g.label}</b>`
            : v === 'c' ? `<span>${g.label}<i>›</i><strong>${s.label}</strong></span><em>${n} pépite${n > 1 ? 's' : ''}</em>`
            : `${s.label}<small>${g.label}</small>`;
          list.append(mk('div', 'som-h', html));
          ids.forEach((id) => { cards[id].classList.add('som-g'); list.append(cards[id]); });
        }
      }
      list.scrollTop = 0;
    }, { GP, v });
    await p.waitForTimeout(700);
    await p.screenshot({ path: `${S}som-${v}-1.png` });
    await p.evaluate(() => { const l = document.querySelector('.sheet-list'); const hs = [...l.querySelectorAll('.som-h')]; const h = hs[2]; l.scrollTop = h.offsetTop - l.offsetTop - 220; });
    await p.waitForTimeout(700);
    await p.screenshot({ path: `${S}som-${v}-2.png` });
  }
  await b.close();
})();
