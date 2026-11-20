const { chromium } = require('/opt/node-tools/node_modules/playwright-core');
(async () => {
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--disable-gpu'] });
  const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = []; pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await pg.goto('file:///home/user/GMP/presentacion-exposicion-2.html'); await pg.waitForTimeout(1200);
  const n = await pg.evaluate(() => window.__emove.SLIDES.length);
  const rep = [];
  for (let i = 0; i < n; i++) {
    const fr = await pg.evaluate(i => window.__emove.SLIDES[i].frags, i);
    await pg.evaluate(([i, f]) => window.__emove.go(i, f), [i, fr]); await pg.waitForTimeout(2800);
    rep.push(await pg.evaluate(() => {
      const s = window.__emove.SLIDES[window.__emove.cur];
      const W = innerWidth, H = innerHeight, bar = document.getElementById('bar').getBoundingClientRect().top;
      const vis = el => { for (let e = el; e && e !== document.body; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity < 0.05) return false; } return true; };
      const small = [], over = []; let words = 0;
      s.el.querySelectorAll('*').forEach(el => {
        if (el.closest('.nota') || el.closest('svg')) return;
        const own = [...el.childNodes].filter(c => c.nodeType === 3).map(c => c.textContent).join('').trim();
        if (!own || !vis(el)) return;
        words += own.split(/\s+/).filter(Boolean).length;
        const fs = parseFloat(getComputedStyle(el).fontSize);
        if (fs < 21.5) small.push(`${fs.toFixed(1)}px «${own.slice(0, 40)}»`);
        const r = el.getBoundingClientRect();
        if (r.width && (r.left < -1 || r.right > W + 1 || r.bottom > bar + 1 || r.top < -1)) over.push(`«${own.slice(0, 40)}» [${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.right)},${Math.round(r.bottom)}]`);
      });
      return { num: s.num, id: s.id, frags: s.frags, words, small, over };
    }));
  }
  // vista general y teclas
  await pg.keyboard.press('o'); await pg.waitForTimeout(800);
  const ov = await pg.evaluate(() => document.querySelectorAll('#og .ot').length);
  await pg.keyboard.press('Escape');
  await pg.evaluate(() => window.__emove.go(0, 0)); await pg.keyboard.press('ArrowRight'); await pg.keyboard.press('ArrowRight');
  const pos = await pg.evaluate(() => [window.__emove.cur, window.__emove.frag, location.hash]);
  console.log(JSON.stringify({ errs, overview: ov, keys: pos, rep }, null, 1));
  await b.close();
})();
