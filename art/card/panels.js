/* The three inside pages of the tri-fold, typeset in HTML from config + mock data.
   mid = invitation, left = ceremonies and venue, right = the family's request. */
import { icon } from './motifs.js';
import { esc } from './cover.js';

const corner = (C, side) => `<svg class="corner ${side}" viewBox="0 0 60 60" aria-hidden="true">${[[14, 14, 9], [30, 10, 6], [10, 30, 6]].map(([x, y, r]) => `<g>${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="${x}" cy="${y - r * 0.6}" rx="${r * 0.42}" ry="${r * 0.62}" fill="${C.cardJaaliD}" opacity=".75" transform="rotate(${a} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="${r * 0.3}" fill="${C.cardGold}"/></g>`).join('')}<path d="M26 22 q18 4 26 20 M22 26 q4 18 20 26" stroke="#5f9c3e" stroke-width="2" fill="none"/></svg>`;
const rule = '<div class="rule" aria-hidden="true"><i></i></div>';

export function panels(cfg, d, C) {
  const x = cfg.text;
  const ev = (e) => `<div class="pg-ev">${icon(e.icon, C)}<h4>${e.name}</h4><p>${e.date}<br>${e.time}</p></div>`;
  const left = `<p class="inv">${x.invocation}</p>
    <div class="pg-evs n${d.events.length}">${d.events.map(ev).join('')}</div>${rule}
    <p class="head">❖ ${x.venueLabel} ❖</p><p class="venue"><b>${d.venue.name}</b><br>${d.venue.line}</p>
    <p class="note">${x.allRites}</p>
    <div class="boxed"><p class="head">❖ ${x.residenceLabel} ❖</p><p>${d.hosts.address}<br>${d.hosts.phones}</p></div>`;
  const mid = `<p class="inv">${x.invocation}</p><div class="emblem">${icon('couple', C)}</div>
    <p>${x.intro}</p><p class="small">${d.brideElders}</p>
    <p class="who"><span>${x.bridePrefix}</span> <b>${d.bride}</b></p><p class="small">(${d.brideParents})</p>
    <p class="amp">${x.and}</p>
    <p class="who"><span>${x.groomPrefix}</span> <b>${d.groom}</b></p><p class="small">(${d.groomParents})</p>
    <p class="big">${x.wedding}</p>
    <p><b>${d.main.date}<br>${d.main.time}</b></p><p class="small">${x.request}</p>
    <p class="head">${x.signoff}</p><p class="signs">${d.hosts.names.map((n) => `<span>${n}</span>`).join('')}</p>`;
  const right = `<p class="head">❋ ${x.familyHead} ❋</p>
    <ul class="fam">${d.relatives.map((r) => `<li>${r[0]} <i>(${r[1]})</i></li>`).join('')}</ul>
    <p class="small">${d.allFamilies}</p>${rule}
    <p class="head">❖ ${x.kidsHead} ❖</p><p class="kids">${x.kidsLine}</p><p class="small">${d.kids}</p>`;
  const page = (body) => `${corner(C, 'tl')}${corner(C, 'br')}<div class="pg-in">${body}</div>`;
  return {
    mid: page(mid), left: page(left), right: page(right),
    outRight: `<span>${esc(d.bride)}<br><em>❦</em><br>${esc(d.groom)}</span>`,
    outLeft: `<span><small>${x.invocation}</small>${x.wedding}</span>`,
    raw: { mid, left, right },
  };
}

/* shrink a panel's type until everything fits on the page */
export function fitPanels(root = document) {
  root.querySelectorAll('.pg-in').forEach((box) => {
    let k = 1;
    box.style.setProperty('--k', k);
    while (box.scrollHeight > box.clientHeight + 1 && k > 0.55) box.style.setProperty('--k', (k -= 0.025).toFixed(3));
  });
}
