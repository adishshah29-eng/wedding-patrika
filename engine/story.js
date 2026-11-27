/* The pinned story hero, built from a list of beats. */
import { rituals } from '../art/people/rituals.js';

/* [type, at, options]. A route may pass its own list as config.beats. */
export const BEATS = [
  ['intro', 0],
  ['caption', 0.9, { id: 1, out: 1.85 }],
  ['sunset', 0.8, { dur: 3 }],
  ['enter', 2.0, { who: '.bride', x: -24, xp: -22 }],
  ['caption', 2.3, { id: 2, out: 3.0 }],
  ['enter', 3.0, { who: '.groom', x: 24, xp: 22 }],
  ['caption', 3.3, { id: 3, out: 4.0 }],
  ['ambient', 4.0, { x: 23, xp: 33 }],
  ['mandap', 4.1],
  ['ritual', 4.2],
  ['meet', 4.3, { x: 9, xp: 14 }],
  ['caption', 4.35, { id: 4, out: 5.9 }],
  ['garland', 5.9],
  ['night', 6.1],
  ['caption', 6.7, { id: 5, out: 7.6 }],
  ['flythrough', 7.7],
  ['caption', 8.7, { id: 6 }],
];

export function petalBurst(box, colors) {
  let last = 0;
  return (override) => {
    if (Date.now() - last < 600) return;
    last = Date.now();
    const palette = Array.isArray(override) ? override : colors;
    for (let i = 0; i < 60; i++) {
      const p = document.createElement('i');
      p.className = 'petal';
      p.style.background = palette[i % palette.length];
      p.style.left = gsap.utils.random(0, 100) + '%';
      box.appendChild(p);
      gsap.fromTo(p, { y: gsap.utils.random(-120, 0), rotation: gsap.utils.random(0, 360) },
        { y: innerHeight * 1.15, x: gsap.utils.random(-120, 120), rotation: '+=' + gsap.utils.random(240, 720),
          duration: gsap.utils.random(2.4, 4.2), ease: 'power1.in', delay: gsap.utils.random(0, 0.6), onComplete: () => p.remove() });
    }
  };
}

export function buildStory(cfg, root) {
  const q = (s) => root.querySelector(s);
  const world = q('.world');
  const small = () => innerWidth < 760;
  const burst = petalBurst(q('.petals'), cfg.shower);
  const api = { small, burst, gsap };
  const ritual = rituals[cfg.ritual.id];
  const vw = (v, vp) => () => `${small() ? vp : v}vw`;
  const has = (s) => !!q(s);

  gsap.set('.cap', { xPercent: -50 });
  gsap.set('.ground .mandap', { opacity: 0, scale: 0.6, transformOrigin: '50% 100%' });
  gsap.set('.bride', { x: '-85vw' });
  gsap.set('.groom', { x: '85vw' });
  gsap.set('.amb-l', { x: '-95vw' });
  gsap.set('.amb-r', { x: '95vw' });
  if (has('.ritual')) gsap.set('.ritual', { autoAlpha: 0 });

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: root, start: 'top top', end: '+=800%', scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true },
  });
  const add = {
    intro: (at) => {
      tl.fromTo(world, { scale: 1.25 }, { scale: 1, duration: 1.4, ease: 'power1.out' }, at)
        .fromTo('.frame', { scale: 1.12 }, { scale: 1, duration: 1.4, ease: 'power1.out' }, at)
        .to('.cap-0', { autoAlpha: 0, y: -40, duration: 0.35 }, at + 0.35);
    },
    caption: (at, o) => {
      tl.fromTo(`.cap-${o.id}`, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.35 }, at);
      if (o.out) tl.to(`.cap-${o.id}`, { autoAlpha: 0, y: -40, duration: 0.3 }, o.out);
    },
    sunset: (at, o) => tl.to('.sunset', { opacity: 1, duration: o.dur }, at).to('.sun', { y: '38vh', scale: 1.25, duration: o.dur + 1 }, at),
    enter: (at, o) => tl.to(o.who, { x: vw(o.x, o.xp), duration: 1, ease: 'power1.out' }, at),
    ambient: (at, o) => tl.to('.amb-l', { x: vw(-o.x, -o.xp), duration: 1.1, ease: 'power1.out' }, at).to('.amb-r', { x: vw(o.x, o.xp), duration: 1.1, ease: 'power1.out' }, at),
    mandap: (at) => tl.to('.ground .mandap', { opacity: 1, scale: 0.78, duration: 0.8, ease: 'back.out(1.4)' }, at).to('.birds', { autoAlpha: 0, duration: 0.6 }, at + 0.1),
    ritual: (at) => ritual.timeline(tl, at, api),
    meet: (at, o) => tl.to('.bride', { x: vw(-o.x, -o.xp), duration: 0.55 }, at).to('.groom', { x: vw(o.x, o.xp), duration: 0.55 }, at),
    garland: (at) => tl.fromTo('.world .varmala', { opacity: 0, scale: 0.4, transformOrigin: '50% 30%' }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2)' }, at).call(burst, null, at + 0.12),
    night: (at) => tl.to('.night', { opacity: 1, duration: 1 }, at)
      .to('.stars', { opacity: 1, duration: 0.8 }, at + 0.3)
      .to('.moon', { opacity: 1, y: '-3vh', duration: 1 }, at + 0.3)
      .to('.sun', { opacity: 0, duration: 0.5 }, at)
      /* filters are only applied once night begins: on full-screen layers they are costly */
      .fromTo('.far, .midl', { filter: 'brightness(1) saturate(1) hue-rotate(0deg)' }, { filter: 'brightness(.55) saturate(.8) hue-rotate(-12deg)', duration: 1, immediateRender: false }, at)
      .fromTo('.ground, .actor, .frame', { filter: 'brightness(1)' }, { filter: 'brightness(.8)', duration: 1, immediateRender: false }, at)
      .to('.midl .lit', { opacity: 1, duration: 0.8 }, at + 0.4)
      .to('.fireflies', { opacity: 1, duration: 0.8 }, at + 0.4),
    flythrough: (at) => tl.to('.frame', { scale: 7, duration: 1.3, ease: 'power2.in' }, at)
      .to(world, { scale: 1.9, duration: 1.3, ease: 'power2.in' }, at)
      .to('.fade-out', { opacity: 1, duration: 0.5 }, at + 0.8),
  };
  (cfg.beats || BEATS).forEach(([type, at, o]) => add[type](at, o || {}));
  tl.to({}, { duration: 0.4 });

  /* performers only move while they are on stage */
  ScrollTrigger.create({
    trigger: root, start: 'top top', end: '+=800%',
    onUpdate: (self) => {
      root.querySelectorAll('.amb').forEach((e) => e.classList.toggle('idle', self.progress < 0.42 || self.progress > 0.82));
      root.querySelector('.stage').classList.toggle('night-on', self.progress > 0.62);
    },
  });
  return tl;
}

/* gentle layered parallax with the pointer or the phone's tilt */
export function parallax(root) {
  const world = root.querySelector('.world');
  const layers = [...root.querySelectorAll('.layer[data-depth]')].map((el) => ({
    x: gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3' }), y: gsap.quickTo(el, 'y', { duration: 0.8, ease: 'power3' }), d: +el.dataset.depth,
  }));
  const rx = gsap.quickTo(world, 'rotationX', { duration: 1, ease: 'power3' }), ry = gsap.quickTo(world, 'rotationY', { duration: 1, ease: 'power3' });
  const move = (nx, ny) => { layers.forEach((l) => { l.x(-nx * 40 * l.d); l.y(-ny * 18 * l.d); }); rx(ny * -3); ry(nx * 4); };
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') move(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5); });
  addEventListener('deviceorientation', (e) => {
    if (e.gamma == null) return;
    move(gsap.utils.clamp(-0.5, 0.5, e.gamma / 60), gsap.utils.clamp(-0.5, 0.5, (e.beta - 45) / 60));
  });
}
