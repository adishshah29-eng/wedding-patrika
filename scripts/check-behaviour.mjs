/* Exercises what screenshots cannot: tapping the 3D panels, the reader's keyboard, the skip button, scrubbing backwards,
   reduced motion, calendar links, the landing filters and card flip, every URL, and page weight.
   node scripts/serve.mjs   then   node scripts/check-behaviour.mjs [--routes a,b] */
import { routes } from '../data/routes.js';
import { launch, sleep } from './cdp.mjs';

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, all) => (v.startsWith('--') ? [...a, [v.slice(2), all[i + 1]]] : a), []));
const base = args.base || 'http://localhost:5180';
/* --routes none checks only the landing page and the URLs */
const ids = args.routes === 'none' ? [] : (args.routes || routes.map((r) => r.id).join(',')).split(',');
const browser = await launch();
const failures = [];
const weights = [];
const check = (where, ok, what) => { if (!ok) { failures.push(`${where}: ${what}`); console.log(`  FAIL ${where}: ${what}`); } };

const vitals = `window.__v = { shift: 0, long: 0 };
new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) __v.shift += e.value; })).observe({ type: 'layout-shift', buffered: true });
new PerformanceObserver((l) => l.getEntries().forEach((e) => { __v.long = Math.max(__v.long, e.duration); })).observe({ type: 'longtask', buffered: true });`;
const jump = async (tab, expr) => { for (let i = 0; i < 2; i++) { await tab.ev(`window.scrollTo({ top: ${expr}, behavior: 'instant' }); ScrollTrigger.update(); 1`); await sleep(200); } await sleep(1700); };
const patrikaEnd = '(() => { const t = __shubh.patrika().scrollTrigger; return t.end - 4; })()';

for (const id of ids) {
  for (const [width, height] of [[1440, 900], [390, 844]]) {
    const where = `${id}@${width}`;
    const tab = await browser.open({ width, height, onNewDocument: vitals });
    await tab.goto(`${base}/${id}`);
    if (!(await tab.until('!!window.__shubh'))) { check(where, false, `never ready ${tab.errors.join(' | ')}`); await tab.close(); continue; }
    await tab.ev('document.fonts.ready.then(() => 1)'); await sleep(1500);
    const v = await tab.ev('__v');
    weights.push({ where, kb: Math.round(tab.net.bytes / 1024), requests: tab.net.count, shift: +v.shift.toFixed(3), longest: Math.round(v.long) });
    check(where, v.shift < 0.1, `layout shift at load ${v.shift.toFixed(3)}`);

    /* the skip button lands on the opened card and focuses a page */
    await tab.ev("document.querySelector('.skip').click(); 1"); await sleep(3200);
    check(where, await tab.ev("Math.abs(scrollY - __shubh.patrika().scrollTrigger.end) < 60 && document.activeElement.classList.contains('panel')"), 'skip button did not reach the card');

    /* every inside page can really be tapped through the 3D transforms (phones pan, so check where each is on screen) */
    const stops = width < 760 ? { left: 3.4 + 1.0, mid: 5.5, right: 5.8 + 0.95 } : { left: null, mid: null, right: null };
    for (const key of ['mid', 'left', 'right']) {
      if (stops[key]) await jump(tab, `(() => { const tl = __shubh.patrika(), t = tl.scrollTrigger; return t.start + (t.end - t.start) * ${stops[key]} / tl.duration(); })()`);
      else await jump(tab, patrikaEnd);
      const hit = await tab.ev(`(() => { const el = document.querySelector('.p-cam [data-page="${key}"]'), r = el.getBoundingClientRect(); const x = Math.min(innerWidth - 10, Math.max(10, r.x + r.width / 2)), y = r.y + r.height * .55; const top = document.elementFromPoint(x, y); return { x, y, ok: !!top && el.contains(top), got: top ? top.className.baseVal ?? top.className : 'nothing' }; })()`);
      check(where, hit.ok, `tapping the ${key} page hits "${hit.got}"`);
      if (!hit.ok) continue;
      await tab.tap(hit.x, hit.y); await sleep(800);
      const m = await tab.ev("(() => { const m = document.querySelector('.modal'); return { open: m.classList.contains('open'), text: m.querySelector('.modal-body').innerText.length, on: m.querySelector('.tabs .on')?.dataset.view, focus: m.contains(document.activeElement), wide: m.querySelector('.modal-body').scrollWidth - m.querySelector('.modal-body').clientWidth }; })()");
      check(where, m.open && m.on === key && m.text > 80 && m.focus, `reader for ${key}: ${JSON.stringify(m)}`);
      check(where, m.wide <= 1, `reader scrolls sideways by ${m.wide}px`);
      if (key === 'mid') {
        for (let i = 0; i < 6; i++) await tab.key('Tab', 9);
        check(where, await tab.ev("document.querySelector('.modal').contains(document.activeElement)"), 'Tab escaped the reader');
      }
      await tab.key('Escape', 27); await sleep(600);
      check(where, await tab.ev(`!document.querySelector('.modal').classList.contains('open') && document.activeElement?.dataset?.page === '${key}'`), `Escape / focus return failed for ${key}`);
    }

    /* scrubbing back to the top restores the first frame */
    await jump(tab, '0'); await sleep(900);
    const first = await tab.ev("({ title: +getComputedStyle(document.querySelector('.cap-0')).opacity, bride: document.querySelector('.actor.bride').getBoundingClientRect().right, night: +getComputedStyle(document.querySelector('.night')).opacity, frame: document.querySelector('.frame').getBoundingClientRect().width / innerWidth })");
    check(where, first.title > 0.95 && first.bride < 0 && first.night < 0.05 && first.frame < 1.3, `first frame not restored: ${JSON.stringify(first)}`);

    const links = await tab.ev("[...document.querySelectorAll('.ev a.btn')].map((a) => a.href)");
    check(where, links.length >= 3 && links.every((l) => /dates=\d{8}T\d{6}Z%2F\d{8}T\d{6}Z/.test(l)), 'calendar links malformed');
    check(where, await tab.ev("[...document.querySelectorAll('.clock b')].every((b) => b.textContent.trim().length > 0)"), 'countdown empty');
    check(where, await tab.ev("[...document.querySelectorAll('a[href^=\"tel:\"]')].every((a) => /^tel:\\+91000000000\\d$/.test(a.getAttribute('href')))"), 'a phone link is not the sample number');
    check(where, tab.errors.length === 0, tab.errors.slice(0, 3).join(' | '));
    await tab.close();
  }

  /* reduced motion: scroll still tells the story, nothing loops */
  const tab = await browser.open({ width: 390, height: 844, reduced: true });
  await tab.goto(`${base}/${id}`);
  if (await tab.until('!!window.__shubh')) {
    await sleep(600);
    const anim = await tab.ev("document.getAnimations().filter((a) => a.playState === 'running').length");
    check(`${id} reduced`, anim === 0, `${anim} CSS animations still running`);
    await jump(tab, '(() => { const t = __shubh.story.scrollTrigger; return t.start + (t.end - t.start) * .55; })()');
    check(`${id} reduced`, await tab.ev("[...document.querySelectorAll('.cap')].some((c) => +getComputedStyle(c).opacity > .5) && document.querySelector('.actor.bride').getBoundingClientRect().right > 0"), 'story hidden under reduced motion');
    check(`${id} reduced`, tab.errors.length === 0, tab.errors.slice(0, 3).join(' | '));
  } else check(`${id} reduced`, false, 'never ready');
  await tab.close();
  console.log(`${id}: checked`);
}

/* landing page */
if (!args.routes || args.routes === 'none') {
  const tab = await browser.open({ width: 1440, height: 900, onNewDocument: vitals });
  await tab.goto(`${base}/`);
  check('landing', await tab.until("document.querySelectorAll('.tile svg').length >= 36"), 'cards did not draw');
  await sleep(2500);
  const v = await tab.ev('__v');
  weights.push({ where: 'landing@1440', kb: Math.round(tab.net.bytes / 1024), requests: tab.net.count, shift: +v.shift.toFixed(3), longest: Math.round(v.long) });
  const shown = () => tab.ev("[...document.querySelectorAll('.tile')].filter((t) => t.offsetParent).length");
  for (const [region, n] of [['north', 3], ['south', 4], ['east', 2], ['west', 3], ['all', 12]]) {
    await tab.ev(`document.querySelector('.chips [data-region="${region}"]').focus(); 1`);
    await tab.key('Enter', 13); await sleep(200);
    check('landing', (await shown()) === n, `${region} filter shows ${await shown()}, expected ${n}`);
  }
  await tab.ev("document.querySelector('.flip').focus(); 1");
  await tab.key('Enter', 13); await sleep(900);
  check('landing', await tab.ev("document.querySelector('.flip').getAttribute('aria-pressed') === 'true' && location.pathname === '/'"), 'first press did not turn the card');
  await tab.key('Enter', 13);
  check('landing', await tab.until("location.pathname === '/marathi'", 8000), 'second press did not open the invitation');
  check('landing', tab.errors.length === 0, tab.errors.slice(0, 3).join(' | '));
  await tab.close();

  for (const p of ['/', ...routes.map((r) => `/${r.id}`)]) check(p, (await fetch(base + p)).status === 200, 'not 200');
  for (const p of ['/nowhere', '/scripts/banned.local.txt', '/.git/config', '/../PLAN.md/x']) check(p, (await fetch(base + p)).status === 404, 'should be 404');
}

console.log('\npage weight at load (local server, uncompressed):');
console.table(weights);
await browser.quit();
console.log(failures.length ? `\n${failures.length} check(s) failed` : '\nAll behaviour checks passed');
process.exit(failures.length ? 1 : 0);
