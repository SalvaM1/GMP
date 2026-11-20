const { chromium } = require('/opt/node-tools/node_modules/playwright-core');
(async () => {
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await pg.goto('file:///home/user/GMP/presentacion-exposicion-2.html'); await pg.waitForTimeout(1000);
  const n = await pg.evaluate(() => window.__emove.SLIDES.length); const out = [];
  for (let i = 0; i < n; i++) {
    const fr = await pg.evaluate(i => window.__emove.SLIDES[i].frags, i);
    await pg.evaluate(([i, f]) => window.__emove.go(i, f), [i, fr]); await pg.waitForTimeout(i === 13 ? 3600 : 400);
    out.push(await pg.evaluate(() => { const s = window.__emove.SLIDES[window.__emove.cur]; const c = s.el.cloneNode(true); c.querySelectorAll('.nota').forEach(x => x.remove()); return [s.num, c.textContent.replace(/\s+/g, ' ')]; }));
  }
  console.log(JSON.stringify(out)); await b.close();
})();
