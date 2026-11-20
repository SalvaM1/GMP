const { chromium } = require('/opt/node-tools/node_modules/playwright-core');
(async () => {
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--disable-gpu'] });
  const out = {};
  // vista del orador
  const ctx = await b.newContext({ viewport: { width: 1920, height: 1080 } });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file:///home/user/GMP/presentacion-exposicion-2.html#9.4'); await pg.waitForTimeout(1500);
  const [pop] = await Promise.all([ctx.waitForEvent('page'), pg.keyboard.press('p')]);
  await pop.waitForTimeout(1500);
  out.speaker = await pop.evaluate(() => ({ title: document.title, cur: !!document.querySelector('#cur .slide'), notes: (document.getElementById('nb') || {}).textContent?.slice(0, 80) }));
  await pop.screenshot({ path: 'v1/speaker.png' });
  await pop.keyboard.press('ArrowRight'); await pg.waitForTimeout(600);
  out.afterSpeakerNext = await pg.evaluate(() => [window.__emove.cur, window.__emove.frag]);
  // movimiento reducido
  const ctx2 = await b.newContext({ viewport: { width: 1920, height: 1080 }, reducedMotion: 'reduce' });
  const p2 = await ctx2.newPage(); p2.on('pageerror', e => errs.push('rm: ' + e.message));
  await p2.goto('file:///home/user/GMP/presentacion-exposicion-2.html#13.2'); await p2.waitForTimeout(1200);
  out.reducedDash = await p2.evaluate(() => [document.getElementById('tvn').textContent, document.getElementById('zv0').textContent]);
  // celular
  const ctx3 = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const p3 = await ctx3.newPage(); p3.on('pageerror', e => errs.push('mob: ' + e.message));
  for (const h of ['6.1', '9.4', '11.3']) { await p3.goto('file:///home/user/GMP/presentacion-exposicion-2.html#' + h); await p3.waitForTimeout(2200); await p3.screenshot({ path: `v1/mob_${h}.png` }); }
  out.errs = errs;
  console.log(JSON.stringify(out, null, 1));
  await b.close();
})();
