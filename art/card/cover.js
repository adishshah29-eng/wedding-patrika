/* Cartoon card cover: front, back and rope. Card box is viewBox 320x420. */
import { uid, archPath, range } from '../kit.js';
import { medallions, jaali, flanks, border, hangings, plants } from './motifs.js';

export const CARD_PATH = 'M0 8 Q0 0 8 0 H138 Q160 24 182 0 H312 Q320 0 320 8 V412 Q320 420 312 420 H8 Q0 420 0 412Z';
/* data-URI mask so CSS effects follow the die-cut outline */
export const cardMask = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 420' preserveAspectRatio='none'><path d='${CARD_PATH}'/></svg>`)}")`;

function archFor(kind) {
  const fixed = {
    cusped: 'M72 330 V168 A14 14 0 0 1 82 140 A16 16 0 0 1 102 112 A18 18 0 0 1 130 90 A18 18 0 0 1 160 76 A18 18 0 0 1 190 90 A18 18 0 0 1 218 112 A16 16 0 0 1 238 140 A14 14 0 0 1 248 168 V330',
    round: 'M72 330 V170 C72 50 248 50 248 170 V330',
    pointed: 'M72 330 V176 C72 132 122 110 160 72 C198 110 248 132 248 176 V330',
    ogee: 'M72 330 V176 C74 112 132 128 160 68 C188 128 246 112 248 176 V330',
    onion: 'M80 330 V176 C48 130 92 96 130 108 C142 98 154 92 160 64 C166 92 178 98 190 108 C228 96 272 130 240 176 V330',
    gopuram: 'M72 330 V188 h12 v-28 h12 v-28 h14 v-24 h14 V86 q36 -22 72 0 v22 h14 v24 h14 v28 h12 v28 h12 V330',
    roof: 'M70 330 V158 H46 L104 108 H86 L160 66 L234 108 H216 L274 158 H250 V330',
    haveli: 'M72 330 V94 Q72 86 80 86 H240 Q248 86 248 94 V330',
  };
  return fixed[kind] || archPath({ type: 'scallop', L: 72, R: 248, spring: 188, bottom: 330, apex: 76 }).d.replace(/ L248 330Z$|Z$/, '');
}

const fit = (max) => `data-max="${max}"`;
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function coverFront(spec, C, fonts) {
  const j = uid('jl'), clip = uid('cl');
  const d = archFor(spec.arch);
  const inner = `<path d="${d}" fill="none" stroke="${C.cardGold}" stroke-width="1" stroke-dasharray="1.5 3" transform="translate(160 330) scale(.9 .93) translate(-160 -330)"/>`;
  const flank = flanks[spec.flank] || flanks.elephant;
  return `<svg viewBox="0 0 320 420" class="cover-svg" role="img" aria-label="Invitation cover" font-family="${fonts.body}">
    <defs>${jaali(spec.jaali, j, C)}<clipPath id="${clip}"><path d="${d}Z"/></clipPath></defs>
    <path d="${CARD_PATH}" fill="${C.card}" stroke="${C.cardEdge}" stroke-width="1.5"/>
    ${hangings(spec.hangings, C)}${plants(spec.plants)}
    <g clip-path="url(#${clip})"><rect x="40" y="55" width="240" height="285" fill="url(#${j})"/></g>
    <path d="${d}" fill="none" stroke="#fdfdf9" stroke-width="10"/><path d="${d}" fill="none" stroke="${C.cardGold}" stroke-width="1.8"/>${inner}
    <ellipse cx="160" cy="146" rx="46" ry="50" fill="${C.card}" stroke="${C.cardGold}" stroke-width="1" stroke-dasharray="2 3"/>
    <path d="M118 146 q-8 -14 4 -26 M202 146 q8 -14 -4 -26 M118 146 q-8 14 4 26 M202 146 q8 14 -4 26" fill="none" stroke="${C.cardGold}" stroke-width="1.2"/>
    <ellipse cx="160" cy="146" rx="32" ry="37" fill="#fffdf6" stroke="#c9962e" stroke-width="3.5"/><ellipse cx="160" cy="146" rx="27" ry="32" fill="none" stroke="#c9962e" stroke-width="1"/>
    ${(medallions[spec.medallion] || medallions.ganesha)(C)}
    <path d="M58 226 h204 l10 23 l-10 23 H58 l-10 -23z" fill="#fffdf6" stroke="${C.cardInk}" stroke-width="1.6"/><path d="M64 230 h192 l8 19 l-8 19 H64 l-8 -19z" fill="none" stroke="${C.cardGold}" stroke-width=".8"/>
    <path d="M146 220 q14 -10 28 0 M160 212 v6 M146 278 q14 10 28 0" stroke="${C.cardInk}" stroke-width="1.4" fill="none"/>
    <text x="160" y="245" text-anchor="middle" font-size="12.5" fill="${C.cardInk}" ${fit(192)}>${spec.plaque[0]}</text>
    <text x="160" y="264" text-anchor="middle" font-size="12" fill="${C.cardInk}" ${fit(192)}>${spec.plaque[1]}</text>
    <g fill="#7fbf8f"><circle cx="110" cy="352" r="22"/><circle cx="150" cy="348" r="24"/><circle cx="192" cy="352" r="22"/><circle cx="226" cy="358" r="18"/><circle cx="88" cy="360" r="16"/></g><g fill="#5aa070"><circle cx="128" cy="364" r="16"/><circle cx="170" cy="366" r="18"/><circle cx="208" cy="368" r="14"/></g>
    <g transform="translate(6 296) scale(.9)">${flank(C)}</g><g transform="translate(314 296) scale(-.9 .9)">${flank(C)}</g>
    <g transform="translate(0 386)">${border(spec.border, C)}</g>
    <path d="${CARD_PATH}" fill="none" stroke="${C.cardEdge}" stroke-width="2"/>
    <g fill="${C.primaryD}" stroke="${C.cardGold}" stroke-width="1.5"><circle cx="121" cy="13" r="4"/><circle cx="199" cy="13" r="4"/></g>
  </svg>`;
}

/* b: { heading, date, time, bridePrefix, bride, groomPrefix, groom, guest, hostLabel, hostName, address, phones } */
export function coverBack(spec, b, C, fonts) {
  const p = uid('dm'), m = C.cardMaroon;
  const t = (y, size, text, extra = '', max = 272) => `<text x="160" y="${y}" text-anchor="middle" font-size="${size}" fill="${m}" ${fit(max)} ${extra}>${text}</text>`;
  return `<svg viewBox="0 0 320 420" class="cover-svg" role="img" aria-label="Invitation back" font-family="${fonts.body}">
    <defs><pattern id="${p}" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="${C.cardBack}"/><path d="M15 5 q6 10 0 20 q-6 -10 0 -20z M5 15 q10 6 20 0 q-10 -6 -20 0z" fill="${C.cardBackDot}"/></pattern></defs>
    <path d="${CARD_PATH}" fill="url(#${p})" stroke="${C.cardEdge}" stroke-width="1.5"/>
    <g fill="${C.cardJaaliD}" opacity=".8"><circle cx="12" cy="12" r="4"/><circle cx="22" cy="18" r="3"/><circle cx="308" cy="12" r="4"/><circle cx="298" cy="18" r="3"/></g>
    <g fill="none" stroke="${m}" stroke-width="1.6"><path d="M96 66 H224 M116 66 q-14 -16 -26 -4 q8 8 14 0 M204 66 q14 -16 26 -4 q-8 8 -14 0 M126 60 q12 -30 34 -32 q22 2 34 32"/></g>
    <g transform="translate(160 46) scale(.46) translate(-160 -146)" style="color:${m}">${(medallions[spec.medallion] || medallions.ganesha)(C).replace(/#c9962e/g, m)}</g>
    ${t(100, 28, b.heading, `font-family="${fonts.display}"`)}
    <g fill="none" stroke="${m}" stroke-width="1"><path d="M60 114 H260 M60 158 H260"/><circle cx="56" cy="114" r="3"/><circle cx="264" cy="114" r="3"/><circle cx="56" cy="158" r="3"/><circle cx="264" cy="158" r="3"/></g>
    ${t(132, 12.5, b.date, '', 190)}${t(150, 12.5, b.time, '', 190)}
    <text x="70" y="180" text-anchor="middle" font-size="10" fill="${m}" ${fit(100)}>${b.bridePrefix}</text><text x="250" y="180" text-anchor="middle" font-size="10" fill="${m}" ${fit(100)}>${b.groomPrefix}</text>
    <text x="76" y="204" text-anchor="middle" font-size="22" font-family="${fonts.display}" fill="${m}" ${fit(110)}>${b.bride}</text><text x="244" y="204" text-anchor="middle" font-size="22" font-family="${fonts.display}" fill="${m}" ${fit(110)}>${b.groom}</text>
    <g transform="translate(160 192) scale(.78)"><path d="M-24 4 q10 -10 22 -4 l8 2" stroke="#e7a57a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M24 -2 q-10 -8 -22 0 l-6 6" stroke="#d99a63" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-18 2 l4 -2 M-12 0 l4 -2 M14 -3 l-4 1" stroke="${m}" stroke-width="1.4"/><rect x="-30" y="0" width="6" height="8" fill="#c2185b"/><rect x="24" y="-6" width="6" height="8" fill="#f2f0e6" stroke="${C.cardGold}" stroke-width=".8"/></g>
    <g fill="none" stroke="${m}" stroke-width="1.2"><path d="M70 218 H140 M180 218 H250 M146 218 q7 -8 14 0 q7 -8 14 0"/></g><circle cx="68" cy="218" r="2.4" fill="${m}"/><circle cx="252" cy="218" r="2.4" fill="${m}"/>
    <text x="34" y="252" font-size="12.5" fill="${m}" ${fit(62)}>${b.guest}</text><path d="M102 253 H290 M102 276 H290 M102 299 H290" stroke="${m}" stroke-width="1"/>
    ${t(326, 11.5, `❖ ${b.hostLabel} ❖`)}${t(344, 14, b.hostName, `font-family="${fonts.display}"`)}${t(360, 10.5, b.address)}${t(374, 10.5, b.phones)}
    <g transform="translate(0 386)">${border(spec.border, C)}</g>
    <g fill="${C.primaryD}" stroke="${C.cardGold}" stroke-width="1.5"><circle cx="121" cy="13" r="4"/><circle cx="199" cy="13" r="4"/></g>
  </svg>`;
}

/* the two-strand gold rope, a separate plane so it can sway. viewBox 0 -60 320 76 */
export function rope() {
  const strand = (d, w) => `<path d="${d}" stroke="#a8761c" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#f0c860" stroke-width="${w * 0.48}" fill="none" stroke-dasharray="3 4" stroke-linecap="round"/>`;
  return `<svg viewBox="0 -60 320 76" class="rope-svg" aria-hidden="true">${strand('M121 13 C114 -28 136 -55 160 -55 C184 -55 206 -28 199 13', 6.5)}${strand('M123 13 C123 -20 140 -46 160 -46 C180 -46 197 -20 197 13', 4.5)}</svg>`;
}

/* shrink any SVG text wider than its data-max (needs the element to be rendered) */
export function fitText(root = document) {
  root.querySelectorAll('svg text[data-max]').forEach((t) => {
    const max = +t.dataset.max;
    const base = t.dataset.size || (t.dataset.size = t.getAttribute('font-size'));
    t.setAttribute('font-size', base);
    const w = t.getComputedTextLength();
    if (w > max) t.setAttribute('font-size', (base * max) / w);
  });
}
