/* Builds the whole page markup for a route from its config and mock data. */
import { coverFront, coverBack, rope, cardMask } from '../art/card/cover.js';
import { panels } from '../art/card/panels.js';
import { icon } from '../art/card/motifs.js';
import { far } from '../art/scenes/far.js';
import { mid } from '../art/scenes/mid.js';
import { ground } from '../art/scenes/ground.js';
import { frame } from '../art/scenes/frame.js';
import { bride, groom } from '../art/people/base.js';
import { performer, elephant } from '../art/people/ambient.js';
import { rituals } from '../art/people/rituals.js';
import { archPath, floorArt, hanger, palm, banana, swag, leafRow, rnd } from '../art/kit.js';
import { calendarLink } from './calendar.js';

/* section decor reuses the hero's own pieces */
const deco = {
  toran: (C, light) => `<svg viewBox="0 0 1600 ${light ? 100 : 160}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    ${light ? `<rect width="1600" height="10" fill="${C.wood}"/>${leafRow(0, 1600, 10, 22, 34, C)}${swag(1600, 30, 52, 4, C)}`
    : `<defs><pattern id="eaveT" width="18" height="11" patternUnits="userSpaceOnUse"><rect width="18" height="11" fill="${C.roof}"/><path d="M0 11 Q4.5 3 9 11 Q13.5 3 18 11" fill="none" stroke="${C.roofD}" stroke-width="2"/></pattern></defs><rect width="1600" height="62" fill="url(#eaveT)"/><rect y="56" width="1600" height="8" fill="${C.roofD}"/>${leafRow(0, 1600, 76, 22, 34, C)}${swag(1600, 92, 52, 4, C)}`}</svg>`,
  pillar: (C) => `<svg viewBox="0 0 140 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect x="36" y="40" width="68" height="840" fill="${C.wood}"/><path d="M54 80 V860 M70 80 V860 M86 80 V860" stroke="${C.woodD}" stroke-width="4"/><path d="M0 40 H140 L110 80 H30Z" fill="${C.woodL}" stroke="${C.woodD}" stroke-width="3"/><path d="M20 900 Q70 840 120 900Z" fill="${C.woodL}" stroke="${C.woodD}" stroke-width="3"/><circle cx="70" cy="130" r="12" fill="${C.gold}"/></svg>`,
  floor: (C, kind) => `<svg viewBox="0 0 400 400" aria-hidden="true">${floorArt(kind, 200, 200, 190, C, 1)}</svg>`,
  arch: (C, type) => {
    const d = archPath({ type, L: 20, R: 280, spring: type === 'round' || type === 'ogee' || type === 'pointed' ? 190 : 170, bottom: 440, apex: 26 });
    const shape = type === 'ogee' ? 'M20 440 V170 C22 70 110 90 150 20 C190 90 278 70 280 170 V440Z' : type === 'pointed' ? 'M20 440 V172 C20 100 100 70 150 22 C200 70 280 100 280 172 V440Z' : type === 'round' ? 'M20 440 V160 C20 -20 280 -20 280 160 V440Z' : type === 'gopuram' ? 'M20 440 V150 h26 v-30 h26 v-30 h26 v-28 Q150 6 202 62 v28 h26 v30 h26 v30 h26 V440Z' : type === 'flat' ? 'M20 440 V70 Q20 40 50 40 H250 Q280 40 280 70 V440Z' : d.d;
    return `<svg viewBox="0 0 300 450" preserveAspectRatio="none" aria-hidden="true"><path d="${shape}" fill="#fffaf0"/><path d="${shape}" fill="none" stroke="${C.wood}" stroke-width="16"/><path d="${shape}" fill="none" stroke="${C.gold}" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round" transform="translate(150 225) scale(.94) translate(-150 -225)"/></svg>`;
  },
  banana: (C, left) => `<svg viewBox="${left ? '400 300 320 510' : '880 300 320 510'}" aria-hidden="true">${banana(left ? 560 : 1040, 470, 800, left, C)}</svg>`,
  palm: (C) => `<svg viewBox="370 300 320 420" aria-hidden="true">${palm(500, 700, 330, 24, C)}</svg>`,
};

function performerSVG(spec, C) {
  return spec.type === 'elephant' ? elephant(C) : performer(spec.type, spec, C);
}

export function render(cfg, d, C) {
  const fonts = cfg.fonts, ui = cfg.ui;
  const ritual = rituals[cfg.ritual.id];
  const ritualEl = ritual.cls === 'r-none' ? '' : `<div class="actor ritual ${ritual.cls}">${ritual.html(C, cfg.ritual.label || '', fonts.display)}</div>`;
  const people = { bride: bride(cfg.bride, C), groom: groom(cfg.groom, C) };
  const amb = (side, spec) => `<div class="actor amb amb-${side} ${spec.type === 'elephant' ? 'el' : ''} idle">${performerSVG(spec, C)}</div>`;
  const stars = Array.from({ length: 120 }, () => `<i style="left:${rnd(0, 100)}%;top:${rnd(0, 60)}%;--s:${rnd(1, 3).toFixed(1)}px;animation-delay:${rnd(0, 4).toFixed(2)}s"></i>`).join('');
  const birds = Array.from({ length: 8 }, () => `<div class="bird" style="top:${rnd(10, 34)}%;--sz:${rnd(16, 30).toFixed(0)}px;animation-delay:-${rnd(0, 26).toFixed(1)}s;animation-duration:${rnd(24, 34).toFixed(1)}s"><svg viewBox="0 0 30 12"><path d="M1 8 Q8 0 15 8 Q22 0 29 8" fill="none" stroke="#3a2a3a" stroke-width="2.4" stroke-linecap="round"/></svg></div>`).join('');
  const flies = Array.from({ length: 22 }, () => `<i style="left:${rnd(2, 98)}%;top:${rnd(45, 90)}%;--sz:${rnd(3, 6).toFixed(1)}px;animation-delay:-${rnd(0, 6).toFixed(2)}s;animation-duration:${rnd(4, 8).toFixed(1)}s"></i>`).join('');

  const cap = (i, side = '') => {
    const [chap, head, sub] = cfg.captions[i - 1].map((t) => t && t.replace('{bride}', d.bride).replace('{groom}', d.groom).replace('{when}', `${d.whenEn} · ${d.venue.city}`));
    return `<div class="cap cap-${i} ${side}"><p class="chap">${chap}</p><h2>${head}</h2>${sub ? `<p class="en" lang="en">${sub}</p>` : ''}</div>`;
  };

  const pages = panels(cfg, d, C);
  const back = { heading: cfg.card.heading, date: d.main.date, time: d.main.time, bridePrefix: cfg.text.bridePrefix, bride: d.bride, groomPrefix: cfg.text.groomPrefix, groom: d.groom, guest: cfg.card.guest, hostLabel: cfg.card.hostLabel, hostName: d.hosts.names[0], address: d.hosts.short, phones: d.hosts.phones };
  const panel = (cls, page, key, label) => `<button class="${cls}" data-page="${key}" aria-label="${label}"><span class="page">${page}</span><i class="shade"></i></button>`;

  const html = `
<a class="home" href="/" aria-label="All invitations">←<span> All invitations</span></a>
<a class="skip" href="#patrika">${ui.skip[0]}<span lang="en"> · ${ui.skip[1]}</span></a>
<div class="scroll-cue" aria-live="polite"><span class="mr">${ui.cue.story[0]}</span><span class="en" lang="en">${ui.cue.story[1]}</span><i class="chev" aria-hidden="true"></i></div>
<main>
<section id="story" aria-label="Story"><div class="stage">
  <div class="world">
    <div class="layer sky"><div class="sunset"></div><div class="sun"></div><div class="night"></div><div class="stars">${stars}</div><div class="moon"></div></div>
    <div class="layer far" data-depth="0.15">${far[cfg.scene.far](C)}</div>
    <div class="layer midl" data-depth="0.3">${mid[cfg.scene.mid](C)}</div>
    <div class="layer birds" data-depth="0.5">${birds}</div>
    <div class="layer ground" data-depth="0.7">${ground(C, cfg.scene.ground, fonts.display)}</div>
    ${amb('l', cfg.ambient[0])}${amb('r', cfg.ambient[1])}
    ${ritual.behind ? ritualEl : ''}
    <div class="actor bride">${people.bride}</div><div class="actor groom">${people.groom}</div>
    ${ritual.behind ? '' : ritualEl}
    <div class="layer fireflies">${flies}</div><div class="petals"></div>
  </div>
  <div class="frame">${frame(C, cfg.scene.frame, fonts.display)}</div>
  <div class="captions">
    <div class="cap cap-0${[...d.bride, ...d.groom].length > 11 ? ' long' : ''}${['flat', 'gopuram'].includes(cfg.scene.frame.arch) ? ' low' : ''}"><p class="eyebrow">${cfg.text.invocation}</p><h1><span>${d.bride}</span><i>❦</i><span>${d.groom}</span></h1><p class="en" lang="en">${d.brideEn} &amp; ${d.groomEn}</p><p class="date">${d.main.short}</p></div>
    ${cap(1)}${cap(2, 'left')}${cap(3, 'right')}${cap(4)}${cap(5)}${cap(6)}
  </div>
  <div class="fade-out"></div>
</div></section>

<section id="patrika" aria-label="Invitation card"><div class="patrika-stage">
  <div class="wall"></div><div class="deco-top">${deco.toran(C)}</div>
  <div class="deco-pillar left">${deco.pillar(C)}</div><div class="deco-pillar right">${deco.pillar(C)}</div>
  <div class="deco-hang left">${hanger(cfg.scene.frame.hanger || 'lamp', C)}</div><div class="deco-hang right">${hanger(cfg.scene.frame.hanger || 'lamp', C)}</div>
  <div class="p-floor"><div class="p-rangoli">${deco.floor(C, cfg.scene.ground.floorArt || 'rangoli')}</div></div>
  <header class="p-head"><p class="eyebrow">${ui.patrikaEyebrow}</p><h2>${d.brideEn} and ${d.groomEn}'s patrika</h2></header>
  <div class="p-scene"><div class="p-shadow"></div><div class="p-cam">
    <div class="cover3d" aria-hidden="true" style="--mask:${cardMask.replace(/"/g, '&quot;')}">
      <div class="cv-face cv-front">${coverFront(cfg.card, C, fonts)}<i class="shine"></i></div>
      <div class="cv-face cv-back">${coverBack(cfg.card, back, C, fonts)}<i class="shine"></i></div>
      <i class="cv-edge cv-l"></i><i class="cv-edge cv-r"></i><i class="cv-edge cv-b"></i>
      <div class="cv-rope">${rope()}</div>
    </div>
    <div class="tri">
      ${panel('panel mid', pages.mid, 'mid', 'Read the invitation')}
      <div class="flap right">${panel('pf in', pages.right, 'right', "Read the family's request")}<div class="pf out">${pages.outRight}</div></div>
      <div class="flap left">${panel('pf in', pages.left, 'left', 'Read the ceremonies and venue')}<div class="pf out">${pages.outLeft}</div></div>
    </div>
  </div></div>
  <p class="p-hint">${ui.tap[0]}<span lang="en"> · ${ui.tap[1]}</span></p>
</div></section>

<section id="countdown" class="block night-band">
  <div class="stars-bg" aria-hidden="true"></div>
  <div class="deco-hang left glow">${hanger(cfg.scene.frame.hanger || 'lamp', C)}</div><div class="deco-hang right glow">${hanger(cfg.scene.frame.hanger || 'lamp', C)}</div>
  <p class="eyebrow">${ui.muhurat}</p><h2>${d.main.date}</h2><p class="sub">${d.main.time}${ui.panchang ? ` · ${ui.panchang}` : ''}</p>
  <div class="clock" role="timer">${['d', 'h', 'm', 's'].map((u, i) => `<div class="win"><b data-u="${u}">0</b><span>${ui.units[i]}<small lang="en">${['days', 'hours', 'min', 'sec'][i]}</small></span></div>`).join('')}</div>
</section>

<section id="events" class="block wall-band">
  <div class="deco-top">${deco.toran(C)}</div>
  <div class="deco-side left">${deco.banana(C, true)}</div><div class="deco-side right">${deco.banana(C, false)}</div>
  <h2>${ui.eventsHead[0]}</h2><p class="sub" lang="en">${ui.eventsHead[1]}</p>
  <div class="events">${d.events.map((e) => `<article class="ev${e.main ? ' main' : ''}"><div class="ev-frame">${deco.arch(C, cfg.card.eventArch || 'cusped')}</div><div class="ev-ico">${icon(e.icon, C)}</div><h3>${e.name}</h3><p class="en" lang="en">${e.en}</p><p>${e.date}</p><p class="time">${e.time}</p><a class="btn" target="_blank" rel="noopener" href="${calendarLink(`${e.en}: ${d.brideEn} & ${d.groomEn} (sample)`, e.iso, e.end, `${d.venue.nameEn}, ${d.venue.city}`)}">${ui.calendar}</a></article>`).join('')}</div>
  <div class="divider">${deco.floor(C, cfg.scene.ground.floorArt || 'rangoli')}</div>
</section>

<section id="venue" class="block deep-band">
  <div class="deco-top">${deco.toran(C, true)}</div>
  <div class="deco-palm left">${deco.palm(C)}</div><div class="deco-palm right">${deco.palm(C)}</div>
  <p class="eyebrow">${cfg.text.venueLabel}</p><h2>${d.venue.name}</h2><p class="sub">${d.venue.line}<br><span lang="en">${d.venue.nameEn}, ${d.venue.city} (a sample venue)</span></p>
  <div class="map-wrap"><iframe title="Map of ${d.venue.city}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(d.venue.query)}&z=12&output=embed"></iframe></div>
  <a class="btn gold" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.venue.query)}">${ui.directions}<span lang="en"> · Get directions to the city</span></a>
</section>

<section id="hosts" class="block wall-band">
  <div class="deco-top">${deco.toran(C)}</div>
  <div class="hosts-grid"><div class="host-art">${bride(cfg.bride, C)}</div>
    <div class="host-text"><p class="eyebrow">❖ ${cfg.card.hostLabel} ❖</p><h2>${d.hosts.names.join(' <span class="amp">&amp;</span> ')}</h2><p class="sub">${d.hosts.address}</p>
      <div class="phones">${d.hosts.tel.map((t) => `<a class="btn" href="tel:${t.replace(/\s/g, '')}">${t}</a>`).join('')}</div></div>
    <div class="host-art">${groom(cfg.groom, C)}</div></div>
</section>
</main>

<footer class="foot">
  <div class="foot-scene"><div class="nv far-nv">${far[cfg.scene.far](C)}</div><div class="nv mid-nv">${mid[cfg.scene.mid](C)}</div></div>
  <div class="foot-amb left">${performerSVG(cfg.ambient[0], C)}</div><div class="foot-amb right">${performerSVG(cfg.ambient[1], C)}</div>
  <div class="foot-in"><div class="shloka">${cfg.ui.blessing.join('<br>')}</div>
    <p class="kids-line">❖ ${cfg.text.kidsHead} ❖<br><b>${cfg.text.kidsLine}</b></p><p class="kids-names">${d.kids}</p>
    <p class="mock-note" lang="en">All names, dates and places on this page are made up. <a href="/">See all invitations</a></p></div>
</footer>

<div class="modal" role="dialog" aria-modal="true" aria-hidden="true" aria-label="Invitation page"><div class="modal-bg"></div><div class="modal-card">
  <div class="modal-bar"><div class="tabs">${[['mid', 0], ['left', 1], ['right', 2]].map(([k, i]) => `<button data-view="${k}">${ui.tabs[i]}</button>`).join('')}</div><button class="close" aria-label="Close">✕</button></div>
  <div class="modal-body" data-lenis-prevent></div></div></div>`;

  return { html, pages };
}
