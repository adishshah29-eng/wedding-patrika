/* Entry point: validate the route config, render it, then wire up motion. */
import { palettes, cssVars } from '../art/palette.js';
import { fitText } from '../art/card/cover.js';
import { fitPanels } from '../art/card/panels.js';
import { mock } from '../data/mock.js';
import { render } from './render.js';
import { resolveData, validate } from './data.js';
import { buildStory, parallax } from './story.js';
import { buildPatrika } from './patrika.js';
import { buildModal } from './modal.js';
import { buildCue } from './cue.js';

function countdown(cfg, target) {
  const units = { d: 864e5, h: 36e5, m: 6e4, s: 1e3 };
  const nf = new Intl.NumberFormat(`${cfg.locale}-u-nu-${cfg.numerals}`, { minimumIntegerDigits: 2, useGrouping: false });
  const els = {}; document.querySelectorAll('.clock b').forEach((b) => (els[b.dataset.u] = b));
  const tick = () => {
    let diff = Math.max(0, target - Date.now());
    for (const u of ['d', 'h', 'm', 's']) { const v = Math.floor(diff / units[u]); diff -= v * units[u]; els[u].textContent = nf.format(v); }
  };
  tick(); setInterval(tick, 1000);
}

/* hand the thread back between setup steps so the page stays responsive while it builds */
const breathe = () => new Promise((r) => setTimeout(r, 0));

export async function boot(cfg) {
  const problems = validate(cfg, mock[cfg.id]);
  if (problems.length) {
    console.error(`[shubh-patrika] ${cfg.id}: config problems\n- ${problems.join('\n- ')}`);
    document.getElementById('app').innerHTML = `<pre class="config-error">This invitation has a setup problem:\n- ${problems.join('\n- ')}</pre>`;
    return;
  }
  const C = palettes[cfg.palette];
  const root = document.documentElement;
  Object.entries(cssVars(C)).forEach(([k, v]) => root.style.setProperty(k, v));
  root.style.setProperty('--f-display', cfg.fonts.display);
  root.style.setProperty('--f-body', cfg.fonts.body);

  const data = resolveData(cfg, mock[cfg.id]);
  const { html, pages } = render(cfg, data, C);
  document.getElementById('app').innerHTML = html;
  await breathe();

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.registerPlugin(ScrollTrigger);
  if (ScrollTrigger.isTouch === 1) { ScrollTrigger.normalizeScroll({ allowNestedScroll: true }); ScrollTrigger.config({ ignoreMobileResize: true }); }

  let lenis = null;
  if (window.Lenis && !reduce && ScrollTrigger.isTouch !== 1) {
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  const storyEl = document.querySelector('#story'), patrikaEl = document.querySelector('#patrika');
  const story = buildStory(cfg, storyEl);
  if (!reduce) parallax(storyEl);
  await breathe();
  const getPatrika = buildPatrika(patrikaEl, reduce);
  buildModal(pages, lenis);
  buildCue(cfg, story, getPatrika, lenis);
  countdown(cfg, Date.parse(data.main.iso));

  /* text can only be measured once the script's fonts have arrived */
  const refit = () => { fitText(); fitPanels(); };
  const loaded = new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
  Promise.all([document.fonts.ready, loaded]).then(async () => {
    await breathe(); refit();
    await breathe(); ScrollTrigger.refresh();
    document.fonts.addEventListener?.('loadingdone', refit);
  });
  let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(refit, 200); });

  const seen = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('off', !e.isIntersecting)), { rootMargin: '60px' });
  document.querySelectorAll('#story, #patrika, .block, .foot').forEach((el) => seen.observe(el));

  window.__shubh = { story, patrika: getPatrika, ready: document.fonts.ready };
}
