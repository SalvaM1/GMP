// node shoot.js W H outdir [last|all|i:f,i:f]
const { chromium } = require('/opt/node-tools/node_modules/playwright-core');
(async () => {
  const [W, H, out, mode = 'last'] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--disable-gpu'] });
  const pg = await b.newPage({ viewport: { width: +W, height: +H } });
  const errs = [];
  pg.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); });
  pg.on('pageerror', e => errs.push('pageerror: ' + e.message));
  await pg.goto('file:///home/user/GMP/presentacion-exposicion-2.html');
  await pg.waitForTimeout(1500);
  const slides = await pg.evaluate(() => window.__emove.SLIDES.map(s => ({ i: s.i, num: s.num, frags: s.frags, id: s.id })));
  let shots = [];
  if (mode === 'last') shots = slides.map(s => [s.i, s.frags]);
  else if (mode === 'all') slides.forEach(s => { for (let f = 0; f <= s.frags; f++) shots.push([s.i, f]); });
  else shots = mode.split(',').map(x => x.split(':').map(Number));
  for (const [i, f] of shots) {
    await pg.evaluate(([i, f]) => window.__emove.go(i, f), [i, f]);
    await pg.waitForTimeout(3200);
    const s = slides[i];
    await pg.screenshot({ path: `${out}/s${String(s.num).padStart(2, '0')}_${f}.png` });
  }
  console.log(JSON.stringify({ slides: slides.length, errs }, null, 1));
  await b.close();
})();
