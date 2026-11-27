/* Landing page: gate hero, the 12 cartoon cards (drawn by the same code as the invitations), and small loops. */
import { routes } from '../data/routes.js';
import { mock } from '../data/mock.js';
import { palettes } from '../art/palette.js';
import { coverFront, coverBack, rope, fitText } from '../art/card/cover.js';
import { icon } from '../art/card/motifs.js';
import { archPath, leafRow, swag, hanger, floorArt } from '../art/kit.js';
import { far } from '../art/scenes/far.js';
import { mid } from '../art/scenes/mid.js';
import { performer } from '../art/people/ambient.js';
import { bride, groom } from '../art/people/base.js';
import { resolveData } from '../engine/data.js';

const C = palettes.marathi;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fill = (name, html) => document.querySelectorAll(`[data-art="${name}"]`).forEach((el) => (el.innerHTML = html));

/* ---------- static art ---------- */
fill('toran', `<svg viewBox="0 0 1600 190" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs><pattern id="eaveL" width="18" height="11" patternUnits="userSpaceOnUse"><rect width="18" height="11" fill="${C.roof}"/><path d="M0 11 Q4.5 3 9 11 Q13.5 3 18 11" fill="none" stroke="${C.roofD}" stroke-width="2"/></pattern></defs><rect width="1600" height="62" fill="url(#eaveL)"/><rect y="56" width="1600" height="8" fill="${C.roofD}"/>${leafRow(0, 1600, 76, 22, 34, C)}${swag(1600, 92, 70, 4, C)}</svg>`);
fill('kandil', hanger('kandil', C));
const arch = archPath({ type: 'cusped', L: 60, R: 540, spring: 330, bottom: 700, apex: 50 });
fill('gate', `<svg viewBox="0 0 600 700" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 H600 V700 H0Z ${arch.d}" fill="${C.wall}" fill-rule="evenodd"/><path d="${arch.d}" fill="none" stroke="${C.wood}" stroke-width="30"/><path d="${arch.d}" fill="none" stroke="${C.woodL}" stroke-width="14"/><path d="${arch.d}" fill="none" stroke="${C.gold}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/></svg>`);
fill('dhol-l', performer('dhol', { head: C.saffron }, C));
fill('dhol-r', performer('dhol', { head: C.saffron }, C));
fill('rangoli', `<svg viewBox="0 0 400 400" aria-hidden="true">${floorArt('rangoli', 200, 200, 190, C, 1)}</svg>`);
fill('night', `<div class="nv far-nv">${far.sahyadri(C)}</div><div class="nv mid-nv">${mid.konkan(C)}</div>`);

/* each Indian-script face is fetched with only the characters the cards and the greeting use */
function loadSubsetFonts() {
  const weights = { Rasa: ':wght@500', 'Mukta Mahee': ':wght@700', Manjari: ':wght@700' };
  const scripts = [/[઀-૿]/, /[਀-੿]/, /[ঀ-৿]/, /[஀-௿]/, /[ఀ-౿]/, /[ಀ-೿]/, /[ഀ-ൿ]/];
  const need = new Map();
  const add = (font, ...texts) => {
    const name = font.replace(/'/g, '');
    if (name === 'Rozha One') return;
    const set = need.get(name) || new Set('0123456789 +/.,:-()|।॥❖‌‍');
    texts.join('').split('').forEach((ch) => set.add(ch));
    need.set(name, set);
  };
  configs.forEach((cfg, i) => {
    const d = resolveData(cfg, mock[cfg.id]), k = cfg.card;
    add(cfg.fonts.display, k.heading, d.bride, d.groom, d.hosts.names[0]);
    add(cfg.fonts.body, ...k.plaque, d.main.date, d.main.time, cfg.text.bridePrefix, cfg.text.groomPrefix, k.guest, k.hostLabel, d.hosts.short, routes[i].native);
    words.forEach((w) => scripts.forEach((re) => { if (re.test(w) && re.test(k.heading)) add(cfg.fonts.display, w); }));
  });
  need.forEach((set, name) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${name.replace(/ /g, '+')}${weights[name] || ''}&text=${encodeURIComponent([...set].join(''))}&display=swap`;
    document.head.append(link);
  });
}

/* ---------- the collection ---------- */
const grid = document.querySelector('.grid');
const configs = await Promise.all(routes.map((r) => import(`../routes/${r.id}/config.js`).then((m) => m.default)));
const words = ['शुभ विवाह', 'શુભ લગ્ન', 'ਸ਼ੁਭ ਵਿਆਹ', 'শুভ বিবাহ', 'சுப முகூர்த்தம்', 'శుభ వివాహం', 'ಶುಭ ವಿವಾಹ', 'ശുഭ വിവാഹം'];
loadSubsetFonts();
grid.innerHTML = routes.map((r, i) => {
  const cfg = configs[i], P = palettes[cfg.palette], d = resolveData(cfg, mock[cfg.id]);
  const back = { heading: cfg.card.heading, date: d.main.date, time: d.main.time, bridePrefix: cfg.text.bridePrefix, bride: d.bride, groomPrefix: cfg.text.groomPrefix, groom: d.groom, guest: cfg.card.guest, hostLabel: cfg.card.hostLabel, hostName: d.hosts.names[0], address: d.hosts.short, phones: d.hosts.phones };
  return `<article class="tile" data-region="${r.region}">
    <button type="button" class="flip" aria-pressed="false" data-id="${r.id}" aria-label="Turn over the ${r.name} card">
      <span class="tilt"><span class="rope">${rope()}</span><span class="inner"><span class="face front">${coverFront(cfg.card, P, cfg.fonts)}</span><span class="face back">${coverBack(cfg.card, back, P, cfg.fonts)}</span></span></span>
    </button>
    <h3>${r.name} <span lang="${cfg.lang}">${r.native}</span></h3>
    <p>${r.rites}</p>
    <a class="btn" href="/${r.id}">Open invitation<span class="vh">: ${r.name}</span></a>
  </article>`;
}).join('');

/* first press turns the card over, a second press opens the invitation */
grid.addEventListener('click', (e) => {
  const b = e.target.closest('.flip');
  if (!b) return;
  if (b.getAttribute('aria-pressed') === 'true') { location.href = `/${b.dataset.id}`; return; }
  grid.querySelectorAll('.flip[aria-pressed="true"]').forEach((o) => { o.setAttribute('aria-pressed', 'false'); o.setAttribute('aria-label', o.dataset.label); });
  b.dataset.label = b.getAttribute('aria-label');
  b.setAttribute('aria-pressed', 'true');
  b.setAttribute('aria-label', `${b.dataset.label.replace('Turn over the', 'Open the').replace(' card', ' invitation')}`);
});

const chips = [...document.querySelectorAll('.chips button')];
const count = document.querySelector('.count');
function filter(region) {
  chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.region === region)));
  let shown = 0;
  grid.querySelectorAll('.tile').forEach((t) => { const on = region === 'all' || t.dataset.region === region; t.hidden = !on; shown += on; });
  count.textContent = `${shown} invitations`;
}
chips.forEach((c) => c.addEventListener('click', () => filter(c.dataset.region)));
filter('all');

/* ---------- three small loops ---------- */
const m = configs[0];
fill('how-story', `<div class="mini"><div class="mini-p">${bride(m.bride, C)}</div><div class="mini-p">${groom(m.groom, C)}</div></div>`);
fill('how-card', `<div class="mini-card">${coverFront(configs[1].card, palettes.gujarati, configs[1].fonts)}</div>`);
fill('how-rites', `<div class="mini-icons">${['ring', 'haldi', 'music', 'couple'].map((k) => icon(k, C)).join('')}</div>`);

fitText();
document.fonts.ready.then(() => fitText());
document.fonts.addEventListener?.('loadingdone', () => fitText());
if (location.hash) document.querySelector(location.hash)?.scrollIntoView();

/* ---------- hero: the doors open once; the greeting changes script ---------- */
const doors = () => {
  if (reduce || !window.gsap) { document.querySelectorAll('.door').forEach((d) => (d.hidden = true)); return; }
  gsap.timeline({ delay: 0.35 })
    .to('.door.left', { rotationY: -105, duration: 1.4, ease: 'power2.inOut' }, 0)
    .to('.door.right', { rotationY: 105, duration: 1.4, ease: 'power2.inOut' }, 0)
    .from('.gate-in > :not(.g-word)', { y: 24, opacity: 0, duration: 0.6, stagger: 0.12, ease: 'power2.out' }, 0.55)
    .set('.door', { autoAlpha: 0 }, 1.45);
};
doors();

const word = document.querySelector('.g-word');
if (!reduce) {
  let i = 0;
  setInterval(() => {
    if (document.hidden) return;
    word.classList.add('out');
    setTimeout(() => { word.textContent = words[(i = (i + 1) % words.length)]; word.classList.remove('out'); }, 320);
  }, 3000);
}

/* only animate cards that are on screen */
const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('live', e.isIntersecting)), { rootMargin: '80px' });
document.querySelectorAll('.tile, .how-art, .hero').forEach((el) => io.observe(el));
