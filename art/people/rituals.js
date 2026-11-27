/* The signature moment of each wedding. Each ritual: { cls, behind?, html(C, label, font), timeline(tl, at, api) }.
   api = { small(), burst(colors), gsap } . The ritual element is ".ritual"; the couple are ".bride" and ".groom". */
const wrap = (vb, body) => `<svg viewBox="${vb}">${body}</svg>`;
const flame = (x, y, s = 1) => `<g class="flame" style="transform-origin:${x}px ${y}px"><path d="M${x} ${y} q${-16 * s} ${-18 * s} 0 ${-40 * s} q${20 * s} ${22 * s} 0 ${40 * s}" fill="#ff8a00"/><path d="M${x} ${y - 2} q${-8 * s} ${-10 * s} 0 ${-22 * s} q${10 * s} ${12 * s} 0 ${22 * s}" fill="#ffd54a"/></g>`;
const appear = (tl, at, from = { autoAlpha: 0, yPercent: 40 }) => tl.fromTo('.ritual', from, { autoAlpha: 1, yPercent: 0, scale: 1, duration: 0.45, ease: 'power2.out', immediateRender: false }, at);
const vanish = (tl, at, to = { autoAlpha: 0, yPercent: 40 }) => tl.to('.ritual', { ...to, duration: 0.4, ease: 'power2.in' }, at);

/* the couple walk around the centre: they cross over twice */
function circle(tl, at, api) {
  const x = (v, vp) => () => `${api.small() ? vp : v}vw`;
  tl.to('.bride', { x: x(9, 14), scale: 0.92, duration: 0.35 }, at)
    .to('.groom', { x: x(-9, -14), scale: 1.04, duration: 0.35 }, at)
    .to('.bride', { x: x(-9, -14), scale: 1, duration: 0.35 }, at + 0.4)
    .to('.groom', { x: x(9, 14), scale: 1, duration: 0.35 }, at + 0.4);
}

export const rituals = {
  antarpat: {
    cls: 'r-cloth',
    html: (C, label, font) => wrap('0 0 220 270', `<path d="M14 18 H206 V232 Q160 250 110 236 Q60 224 14 242Z" fill="#fff1c2" stroke="${C.flowerC}" stroke-width="10" stroke-linejoin="round"/><path d="M30 34 H190 V218 Q155 232 110 222 Q65 212 30 226Z" fill="none" stroke="${C.gold}" stroke-width="3" stroke-dasharray="3 6" stroke-linecap="round"/>
      <g stroke="${C.flowerC}" stroke-width="9" stroke-linecap="round" fill="none" transform="translate(110 132)"><path d="M0 -40 V40 M-40 0 H40 M0 -40 H30 M40 0 V30 M0 40 H-30 M-40 0 V-30"/></g><g fill="${C.flowerC}"><circle cx="90" cy="112" r="5"/><circle cx="130" cy="112" r="5"/><circle cx="90" cy="152" r="5"/><circle cx="130" cy="152" r="5"/></g>
      <text x="110" y="72" text-anchor="middle" font-family="${font}" font-size="18" fill="${C.flowerC}">${label}</text><circle cx="14" cy="18" r="11" fill="${C.skinD}"/><circle cx="206" cy="18" r="11" fill="${C.skin}"/>`),
    timeline: (tl, at, api) => { appear(tl, at, { autoAlpha: 0, yPercent: 60 }); tl.call(api.burst, null, at + 0.75); vanish(tl, at + 0.8, { autoAlpha: 0, yPercent: 70 }); },
  },
  hastMelap: {
    cls: 'r-hands',
    html: (C) => wrap('0 0 240 130', `<path d="M14 54 Q70 24 120 58 Q170 24 226 54 L206 100 Q160 80 120 104 Q80 80 34 100Z" fill="${C.flowerC}" stroke="${C.gold}" stroke-width="5"/>${Array.from({ length: 18 }, (_, i) => `<circle cx="${46 + (i % 9) * 19}" cy="${62 + Math.floor(i / 9) * 18}" r="2.6" fill="${C.accentL}"/>`).join('')}<path d="M104 60 q16 -22 32 0 q-16 18 -32 0z" fill="${C.skin}"/><path d="M112 54 l16 12 M128 54 l-16 12" stroke="${C.skinD}" stroke-width="6" stroke-linecap="round"/><path d="M120 108 v18" stroke="${C.gold}" stroke-width="4"/><circle cx="120" cy="126" r="4" fill="${C.gold}"/>`),
    timeline: (tl, at, api) => { appear(tl, at + 0.25, { autoAlpha: 0, scale: 0.4, yPercent: 0 }); tl.call(api.burst, null, at + 0.8); vanish(tl, at + 1.35, { autoAlpha: 0, scale: 0.8 }); },
  },
  pheras: {
    cls: 'r-fire',
    html: (C) => wrap('0 0 200 170', `${flame(100, 112, 1.9)}${flame(72, 116, 1.2)}${flame(130, 116, 1.3)}<path d="M40 112 H160 L148 136 H52Z" fill="#a84b24" stroke="${C.gold}" stroke-width="4"/><path d="M52 136 H148 L138 158 H62Z" fill="#8a3a1b" stroke="${C.gold}" stroke-width="3"/><path d="M60 112 l80 -8 M62 100 l78 14" stroke="#5e3012" stroke-width="9" stroke-linecap="round"/>`),
    timeline: (tl, at, api) => { appear(tl, at); circle(tl, at + 0.75, api); tl.call(api.burst, null, at + 1.5); },
  },
  laavan: {
    cls: 'r-palki', behind: true,
    html: (C) => wrap('0 0 240 280', `<path d="M40 96 Q120 10 200 96Z" fill="${C.gold}" stroke="#8a6110" stroke-width="3"/><circle cx="120" cy="30" r="9" fill="${C.gold}"/><path d="M40 96 H200 V108 H40Z" fill="${C.saffron}"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${40 + i * 20} 108 q10 16 20 0" fill="${C.saffron}"/>`).join('')}<path d="M52 108 V236 M188 108 V236" stroke="${C.gold}" stroke-width="9"/><path d="M70 176 Q120 150 170 176 L176 226 H64Z" fill="${C.primary}" stroke="${C.gold}" stroke-width="4"/><path d="M96 190 q24 -12 48 0 q-24 12 -48 0z" fill="${C.accentL}"/><rect x="40" y="226" width="160" height="30" rx="6" fill="${C.saffron}" stroke="${C.gold}" stroke-width="4"/><rect x="28" y="256" width="184" height="16" rx="5" fill="${C.primary}"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${50 + i * 13}" cy="232" r="4" fill="${C.flowerB}"/>`).join('')}`),
    timeline: (tl, at, api) => { appear(tl, at - 0.1); circle(tl, at + 0.75, api); tl.call(api.burst, null, at + 1.5); },
  },
  kaleere: {
    cls: 'r-kaleere',
    html: (C) => wrap('0 0 200 180', [40, 100, 160].map((x, k) => `<g class="chime" style="transform-origin:${x}px 6px"><path d="M${x} 6 V${60 + k * 10}" stroke="${C.gold}" stroke-width="4"/>${[0, 1, 2].map((i) => `<path d="M${x - 22 + i * 4} ${88 + i * 28 + (k === 1 ? 10 : 0)} q${22 - i * 4} -44 ${44 - i * 8} 0z" fill="${C.gold}" stroke="#8a6110" stroke-width="2"/><circle cx="${x}" cy="${94 + i * 28 + (k === 1 ? 10 : 0)}" r="5" fill="${C.flowerC}"/>`).join('')}</g>`).join('')),
    timeline: (tl, at, api) => { appear(tl, at, { autoAlpha: 0, yPercent: -60 }); tl.call(() => api.burst(['#e2a400', '#ffd95c', '#fff1b0']), null, at + 0.5).to('.ritual svg', { rotation: 8, transformOrigin: '50% 0%', duration: 0.18, repeat: 3, yoyo: true }, at + 0.45); vanish(tl, at + 1.2, { autoAlpha: 0, yPercent: -60 }); },
  },
  saanth: {
    cls: 'r-thali',
    html: (C) => wrap('0 0 220 140', `<ellipse cx="110" cy="102" rx="100" ry="24" fill="${C.gold}" stroke="#8a6110" stroke-width="4"/><ellipse cx="110" cy="98" rx="78" ry="14" fill="${C.accentL}"/>${[56, 164].map((x) => `<path d="M${x - 26} 82 q26 26 52 0 q-26 10 -52 0z" fill="#b8612d" stroke="#7a3a18" stroke-width="2"/>${flame(x, 80, 1)}`).join('')}<path d="M86 88 q-4 -34 24 -40 q28 6 24 40z" fill="#b8612d" stroke="#7a3a18" stroke-width="3"/><circle cx="110" cy="40" r="10" fill="#a0652a"/><path d="M110 50 q-16 -8 -20 -22 M110 50 q16 -8 20 -22" stroke="${C.leaf}" stroke-width="6" stroke-linecap="round" fill="none"/>`),
    timeline: (tl, at, api) => { appear(tl, at); tl.call(api.burst, null, at + 0.8); vanish(tl, at + 1.35); },
  },
  sindoor: {
    cls: 'r-sindoor',
    html: (C) => wrap('0 0 140 140', `<path d="M30 78 q40 34 80 0 v26 q-40 28 -80 0z" fill="${C.gold}" stroke="#8a6110" stroke-width="4"/><ellipse cx="70" cy="78" rx="40" ry="16" fill="#e0101f" stroke="${C.gold}" stroke-width="5"/><path d="M84 66 L112 18" stroke="${C.gold}" stroke-width="7" stroke-linecap="round"/><circle cx="116" cy="12" r="9" fill="#e0101f"/>`),
    timeline: (tl, at, api) => { appear(tl, at, { autoAlpha: 0, scale: 0.4, yPercent: 0 }); tl.to('.bride .sindoor', { opacity: 1, duration: 0.35 }, at + 0.55).call(api.burst, null, at + 0.75); vanish(tl, at + 1.15, { autoAlpha: 0, scale: 0.6 }); },
  },
  shubhoDrishti: {
    cls: 'r-none',
    html: () => '',
    timeline: (tl, at, api) => { tl.fromTo('.bride .paan', { opacity: 0, y: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, at).to('.bride .paan', { y: 150, opacity: 0, duration: 0.55, ease: 'power1.in' }, at + 0.75).call(api.burst, null, at + 1.05); },
  },
  oonjal: {
    cls: 'r-swing', behind: true,
    html: (C) => wrap('0 0 420 420', `<path d="M60 0 V338 M360 0 V338" stroke="${C.gold}" stroke-width="8" stroke-dasharray="14 5"/><rect x="26" y="334" width="368" height="26" rx="8" fill="${C.wood}" stroke="${C.gold}" stroke-width="5"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${50 + i * 25}" cy="372" r="8" fill="${i % 2 ? C.flowerB : C.flowerA}"/>`).join('')}${[60, 360].map((x) => Array.from({ length: 9 }, (_, i) => `<circle cx="${x}" cy="${30 + i * 34}" r="9" fill="${i % 2 ? C.white : C.flowerC}"/>`).join('')).join('')}`),
    timeline: (tl, at, api) => {
      appear(tl, at, { autoAlpha: 0, yPercent: -60 });
      const x = (v, p) => () => `${api.small() ? p : v}vw`;
      [[-1, 0.8], [1, 1.1], [-1, 1.4], [0, 1.65]].forEach(([d, t]) => tl.to('.ritual', { x: () => `${d * 2}vw`, duration: 0.28, ease: 'sine.inOut' }, at + t - 0.1)
        .to('.bride', { x: x(-7 + d * 2, -13 + d * 2), y: '-6vh', duration: 0.28 }, at + t - 0.1).to('.groom', { x: x(7 + d * 2, 13 + d * 2), y: '-6vh', duration: 0.28 }, at + t - 0.1));
      tl.call(api.burst, null, at + 1.2);
    },
  },
  talambralu: {
    cls: 'r-rice',
    html: (C) => wrap('0 0 420 200', [90, 330].map((x, i) => `<g transform="rotate(${i ? -24 : 24} ${x} 40)"><path d="M${x - 46} 30 q46 52 92 0z" fill="${C.gold}" stroke="#8a6110" stroke-width="4"/><ellipse cx="${x}" cy="30" rx="46" ry="10" fill="#fff4c4"/></g>${Array.from({ length: 34 }, (_, k) => `<ellipse class="grain" cx="${x + (i ? -1 : 1) * (14 + (k % 5) * 7)}" cy="${62 + (k * 37) % 130}" rx="3" ry="6" fill="${k % 3 ? '#fffbe8' : C.flowerB}" style="animation-delay:-${(k % 7) / 7}s"/>`).join('')}`).join('')),
    timeline: (tl, at, api) => { appear(tl, at + 0.1, { autoAlpha: 0, yPercent: -40 }); tl.call(() => api.burst(['#fffbe8', '#f7c948', '#fff1b0', '#e2a400']), null, at + 0.5).call(() => api.burst(['#fffbe8', '#f7c948', '#fff1b0']), null, at + 1.05); vanish(tl, at + 1.35, { autoAlpha: 0, yPercent: -40 }); },
  },
  kashiYatre: {
    cls: 'r-none',
    html: () => '',
    timeline: (tl, at, api) => {
      const x = (v, p) => () => `${api.small() ? p : v}vw`;
      tl.fromTo('.groom .umbrella', { opacity: 0, scale: 0.3, transformOrigin: '50% 100%' }, { opacity: 1, scale: 1, duration: 0.35, immediateRender: false }, at)
        .to('.groom', { x: x(18, 25), duration: 0.45 }, at + 0.7).to('.groom', { x: x(9, 14), duration: 0.35 }, at + 1.2)
        .to('.groom .umbrella', { opacity: 0, duration: 0.25 }, at + 1.45).call(api.burst, null, at + 1.5);
    },
  },
  thalikettu: {
    cls: 'r-lamp', behind: true,
    html: (C) => wrap('0 0 140 330', `<path d="M24 314 q46 -34 92 0z" fill="${C.gold}" stroke="#8a6110" stroke-width="4"/><rect x="62" y="110" width="16" height="190" fill="${C.gold}" stroke="#8a6110" stroke-width="3"/>${[140, 200, 252].map((y) => `<ellipse cx="70" cy="${y}" rx="${18}" ry="8" fill="${C.accentL}" stroke="#8a6110" stroke-width="2"/>`).join('')}<path d="M14 96 q56 44 112 0 q-56 14 -112 0z" fill="${C.gold}" stroke="#8a6110" stroke-width="4"/>${[22, 46, 70, 94, 118].map((x) => flame(x, 92, 0.8)).join('')}<path d="M70 62 v-20" stroke="${C.gold}" stroke-width="8"/><circle cx="70" cy="34" r="10" fill="${C.gold}"/>`),
    timeline: (tl, at, api) => { appear(tl, at - 0.15); tl.fromTo('.bride .thali', { opacity: 0, y: -26 }, { opacity: 1, y: 0, duration: 0.5, immediateRender: false }, at + 0.4).call(api.burst, null, at + 0.95); },
  },
};
