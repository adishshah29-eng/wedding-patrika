/* Screenshots every route at fixed points and reports errors, overflow, clipped panels, broken dates and small tap targets.
   node scripts/serve.mjs   then   node scripts/shoot-all.mjs [--routes a,b] [--widths 1440,390] [--shots story:0.3,patrika:1] [--out shots] */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { routes } from '../data/routes.js';
import { launch, sleep } from './cdp.mjs';

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, all) => (v.startsWith('--') ? [...a, [v.slice(2), all[i + 1]]] : a), []));
const base = args.base || 'http://localhost:5180';
const ids = (args.routes || ['landing', ...routes.map((r) => r.id)].join(',')).split(',');
const widths = (args.widths || '1440,390').split(',').map(Number);
const heights = { 1440: 900, 1024: 768, 768: 1024, 390: 844 };
const defaults = 'story:0,story:0.27,story:0.52,story:0.84,patrika:0.03,patrika:0.22,patrika:0.52,patrika:1,sel:#countdown,sel:#events,sel:#venue,sel:#hosts,sel:.foot';
const out = args.out || 'shots';
mkdirSync(out, { recursive: true });

/* runs inside the page */
const audit = () => {
  const small = [];
  document.querySelectorAll('a.btn, button:not(.panel):not(.pf), .skip, .home').forEach((e) => {
    const b = e.getBoundingClientRect();
    if (b.width && b.height && (b.height < 43.5 || b.width < 43.5) && getComputedStyle(e).visibility !== 'hidden') small.push(`${e.className || e.tagName} ${Math.round(b.width)}x${Math.round(b.height)}`);
  });
  return {
    overflow: document.documentElement.scrollWidth - innerWidth,
    small: [...new Set(small)],
    clipped: [...document.querySelectorAll('.pg-in')].flatMap((p, i) => (p.scrollHeight > p.clientHeight + 2 ? [`panel ${i} by ${p.scrollHeight - p.clientHeight}px`] : [])),
    badText: (document.body.textContent.match(/\bM\d\d\b|\b(Sun|Mon|Tue|Wed|Thu|Fri|Sat), \d|undefined|NaN|\{(bride|groom|when)\}/g) || []).slice(0, 3),
    fonts: [...new Set([...document.fonts].filter((f) => f.status === 'error').map((f) => f.family))],
  };
};

const browser = await launch();
const report = {};
for (const width of widths) {
  for (const id of ids) {
    const name = `${id}@${width}`;
    const tab = await browser.open({ width, height: heights[width] || 900 });
    const problems = [];
    await tab.goto(`${base}/${id === 'landing' ? '' : id}`);
    if (!(await tab.until(id === 'landing' ? "!!document.querySelector('.tile svg')" : '!!window.__shubh'))) problems.push('page never became ready');
    else {
      await tab.ev('document.fonts.ready.then(() => 1)'); await sleep(900);
      const list = (args.shots || (id === 'landing' ? 'y:0,sel:#invitations,sel:.how,sel:.foot' : defaults)).split(',');
      for (const [n, spec] of list.entries()) {
        const [kind, ...rest] = spec.split(':'), v = rest.join(':');
        const where = kind === 'y' ? v
          : kind === 'sel' ? `document.querySelector('${v}').getBoundingClientRect().top + scrollY`
            : `(() => { const t = window.__shubh.${kind === 'story' ? 'story' : 'patrika()'}.scrollTrigger; return t.start + (t.end - t.start) * ${Number(v) === 1 ? 0.995 : v}; })()`;
        /* twice: pin spacers settle after the first jump */
        for (let i = 0; i < 2; i++) { await tab.ev(`window.scrollTo({ top: ${where}, behavior: 'instant' }); window.ScrollTrigger && ScrollTrigger.update(); 1`); await sleep(250); }
        await sleep(kind === 'sel' ? 900 : 2100);
        writeFileSync(join(out, `${id}-${width}-${String(n).padStart(2, '0')}.jpg`), await tab.shot());
      }
      const a = await tab.ev(`(${audit})()`);
      if (a.overflow > 1) problems.push(`horizontal overflow ${a.overflow}px`);
      if (a.clipped.length) problems.push(`clipped text: ${a.clipped.join('; ')}`);
      if (a.badText.length) problems.push(`broken text: ${a.badText.join(' / ')}`);
      if (a.fonts.length) problems.push(`fonts failed: ${a.fonts}`);
      if (a.small.length) problems.push(`tap targets under 44px: ${a.small.slice(0, 6).join('; ')}`);
    }
    const all = [...new Set([...problems, ...tab.errors])];
    report[name] = all;
    await tab.close();
    console.log(`${name}: ${all.length ? `${all.length} problem(s)\n  - ${all.slice(0, 8).join('\n  - ')}` : 'ok'}`);
  }
}
writeFileSync(join(out, 'report.json'), JSON.stringify(report, null, 2));
await browser.quit();
const bad = Object.values(report).filter((r) => r.length).length;
console.log(`\n${Object.keys(report).length} page runs, ${bad} with problems. Screenshots in ${out}/`);
process.exit(bad ? 1 : 0);
