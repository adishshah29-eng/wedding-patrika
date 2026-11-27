/* Shared cartoon couple. viewBox 0 0 220 440. Each tradition passes a spec of clothes, headwear and ornaments.
   Hidden-by-default groups used by rituals: .paan, .thali, .sindoor, .umbrella */
import { uid } from '../kit.js';

const has = (spec, o) => (spec.ornaments || []).includes(o);

function pattern(kind, id, c) {
  const art = {
    diamond: `<path d="M10 4 l4 6 l-4 6 l-4 -6z" fill="${c}" opacity=".85"/>`,
    dots: `<circle cx="10" cy="10" r="2.4" fill="${c}"/><circle cx="0" cy="0" r="1.4" fill="${c}"/><circle cx="20" cy="20" r="1.4" fill="${c}"/>`,
    checks: `<path d="M0 10 H20 M10 0 V20" stroke="${c}" stroke-width="1.4" opacity=".8"/>`,
    bandhani: `<g fill="${c}"><circle cx="5" cy="5" r="1.6"/><circle cx="15" cy="15" r="1.6"/><circle cx="9" cy="5" r="1"/><circle cx="5" cy="9" r="1"/></g>`,
    mirror: `<circle cx="10" cy="10" r="3" fill="#e9f6ff" stroke="${c}" stroke-width="1.6"/>`,
    flowers: `<g fill="${c}"><circle cx="10" cy="6" r="2.2"/><circle cx="10" cy="14" r="2.2"/><circle cx="6" cy="10" r="2.2"/><circle cx="14" cy="10" r="2.2"/></g><circle cx="10" cy="10" r="1.8" fill="#fff"/>`,
    plain: '',
  };
  return `<pattern id="${id}" width="20" height="20" patternUnits="userSpaceOnUse">${art[kind] || ''}</pattern>`;
}

export function garland(C, cx, top, w, depth, colors = [C.flowerA, C.white]) {
  let s = '';
  for (let i = 0; i <= 15; i++) {
    const t = i / 15;
    s += `<circle cx="${cx - w / 2 + w * t}" cy="${top + Math.sin(t * Math.PI) * depth}" r="7" fill="${i % 3 ? colors[0] : colors[1]}" stroke="#00000030" stroke-width="1"/>`;
  }
  return `<g class="varmala">${s}<circle cx="${cx}" cy="${top + depth + 12}" r="9" fill="${C.rose}" stroke="${C.gold}" stroke-width="2"/></g>`;
}

/* pearl or jasmine strings across the forehead and down past the cheeks */
function mundavalya(C, cx, y, half, len) {
  let s = '';
  for (let x = cx - half; x <= cx + half; x += 7) s += `<circle cx="${x}" cy="${y - Math.sin(((x - cx + half) / (2 * half)) * Math.PI) * 3}" r="3"/>`;
  [-1, 1].forEach((side) => [0, 8].forEach((off) => { for (let k = 1; k <= len; k++) s += `<circle cx="${cx + side * (half + 2 + off * 0.6)}" cy="${y + k * 7 + off}" r="${k === len ? 4.5 : 3}"/>`; }));
  return `<g fill="#fffaf0" stroke="#d8cfb8" stroke-width=".8">${s}</g>`;
}
const basikam = (C, y) => `<g><path d="M70 ${y} Q110 ${y - 18} 150 ${y}" stroke="${C.gold}" stroke-width="5" fill="none"/><path d="M110 ${y - 22} l10 12 l-10 12 l-10 -12z" fill="${C.flowerC}" stroke="${C.gold}" stroke-width="2.5"/><g fill="#fffaf0">${[76, 88, 132, 144].map((x) => `<circle cx="${x}" cy="${y - 1}" r="3"/>`).join('')}</g><path d="M70 ${y} v34 M150 ${y} v34" stroke="#fffaf0" stroke-width="4" stroke-dasharray="1 7" stroke-linecap="round"/></g>`;

function skirt(spec, C, patId) {
  const { main, border } = spec;
  const feet = `<ellipse cx="84" cy="420" rx="13" ry="6" fill="${C.skin}"/><ellipse cx="136" cy="420" rx="13" ry="6" fill="${C.skin}"/><path d="M74 420 h20 M126 420 h20" stroke="${C.flowerC}" stroke-width="3"/>`;
  if (spec.attire === 'nauvari') {
    const d = 'M78 214 L142 214 C154 250 158 330 154 404 L120 408 L110 326 L100 408 L66 404 C62 330 66 250 78 214Z';
    return `<path d="${d}" fill="${main}"/><path d="${d}" fill="url(#${patId})"/><path d="M98 218 L122 218 L116 320 L104 320Z" fill="${spec.shade || main}"/><path d="M101 222 L106 318 M110 222 V318 M119 222 L114 318" stroke="${spec.patternColor}" stroke-width="2"/><path d="M66 392 L100 396 V410 L64 406Z M154 392 L120 396 V410 L156 406Z" fill="${border}"/><path d="M66 388 L100 392 M154 388 L120 392" stroke="${C.gold}" stroke-width="5"/>${feet}`;
  }
  if (spec.attire === 'lehenga') {
    const d = 'M80 218 L140 218 L208 402 Q110 430 12 402Z';
    return `<path d="${d}" fill="${main}"/><path d="${d}" fill="url(#${patId})"/><path d="M110 218 L72 414 M110 218 L148 414 M110 218 V418" stroke="${C.gold}" stroke-width="2.5" opacity=".55"/><path d="M18 386 Q110 414 202 386 L208 404 Q110 432 12 404Z" fill="${border}"/><path d="M30 372 Q110 398 190 372" stroke="${C.accentL}" stroke-width="4" fill="none" stroke-dasharray="1 8" stroke-linecap="round"/>${feet}`;
  }
  /* saree: a straight drape with front pleats */
  const d = 'M80 214 L140 214 C158 270 166 340 164 406 Q110 418 56 406 C54 340 62 270 80 214Z';
  return `<path d="${d}" fill="${main}"/><path d="${d}" fill="url(#${patId})"/><path d="M96 232 L80 408 M108 232 L100 412 M120 232 L122 412" stroke="${border}" stroke-width="2.5" opacity=".7"/><path d="M57 388 Q110 400 163 388 L164 406 Q110 418 56 406Z" fill="${border}"/><path d="M58 384 Q110 396 162 384" stroke="${C.gold}" stroke-width="4" fill="none"/>${feet}`;
}

export function bride(spec, C) {
  const patId = uid('bp');
  const skin = spec.skin || C.skin;
  const s = { ...spec, patternColor: spec.patternColor || C.accentL, border: spec.border || C.primary };
  const veil = spec.veil ? `<path d="M62 92 C54 30 166 30 158 92 L196 312 Q110 336 24 312Z" fill="${spec.veil}" opacity="${spec.veilOpacity || 0.55}"/>` : '';
  const veilTop = spec.veil ? `<path d="M58 118 C48 40 172 40 162 118" stroke="${spec.veil}" stroke-width="11" fill="none"/><path d="M58 118 C48 40 172 40 162 118" stroke="${spec.veilTrim || C.accentL}" stroke-width="3" fill="none" stroke-dasharray="1 6" stroke-linecap="round"/>` : '';
  const hair = spec.hair === 'plait'
    ? `<path d="M140 96 C176 140 170 200 158 262" stroke="${C.hair}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M140 96 C176 140 170 200 158 262" stroke="${C.white}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="1 11"/><circle cx="110" cy="62" r="24" fill="${C.hair}"/>`
    : `<circle cx="110" cy="58" r="24" fill="${C.hair}"/>`;
  const gajra = has(spec, 'gajra') ? `<g fill="${C.white}" stroke="#cfc9a8" stroke-width=".6">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = Math.PI * (0.95 + i * 0.16); return `<circle cx="${110 + Math.cos(a) * 26}" cy="${58 + Math.sin(a) * 26}" r="${spec.gajraSize || 3.6}"/>`; }).join('')}</g>` : '';
  const pallu = spec.attire === 'lehenga'
    ? `<path d="M74 164 C52 220 44 300 36 366" stroke="${spec.dupatta || spec.border || C.flowerC}" stroke-width="22" fill="none" stroke-linecap="round" opacity=".78"/><path d="M74 164 C52 220 44 300 36 366" stroke="${C.gold}" stroke-width="3" fill="none" stroke-dasharray="2 8"/>`
    : `<path d="M80 226 L136 160 L150 168 L162 306 L142 308 L134 198 L96 232Z" fill="${spec.pallu || spec.main}"/><path d="M80 226 L136 160 M150 168 L162 306" stroke="${C.gold}" stroke-width="6" fill="none"/><path d="M139 184 L153 302" stroke="${spec.border || C.primary}" stroke-width="4"/>`;
  const bangle = spec.bangles || ['#2e9a3e', C.gold];
  const bangles = [0, 1, 2, 3].map((i) => `<path d="M${70 + i * 3} ${218 - i * 5} l11 8 M${150 - i * 3} ${218 - i * 5} l-11 8" stroke="${bangle[i % bangle.length]}" stroke-width="3.4" stroke-linecap="round"/>`).join('');
  const kaleere = has(spec, 'kaleere') ? `<g class="kaleere" fill="${C.gold}" stroke="#8a6110" stroke-width=".8">${[78, 142].map((x) => [0, 1, 2].map((i) => `<path d="M${x + (i - 1) * 8} 224 v${16 + i * 5}" /><path d="M${x + (i - 1) * 8 - 6} ${246 + i * 5} q6 -12 12 0z"/>`).join('')).join('')}</g>` : '';
  const bindi = has(spec, 'chandrakor') ? `<path d="M103 90 a8 8 0 1 0 14 0 a7 6 0 1 1 -14 0z" fill="${C.flowerC}"/>` : `<circle cx="110" cy="93" r="${spec.bindiSize || 3.2}" fill="${C.flowerC}"/>`;
  const nath = has(spec, 'nath') ? `<path d="M116 112 C132 104 136 126 118 124" stroke="#fffaf0" stroke-width="3.4" fill="none" stroke-dasharray="1 3.5" stroke-linecap="round"/><circle cx="127" cy="116" r="3" fill="${C.rose}"/>` : has(spec, 'nathRing') ? `<circle cx="122" cy="117" r="8" fill="none" stroke="${C.gold}" stroke-width="2"/><path d="M130 116 Q142 108 150 104" stroke="${C.gold}" stroke-width="1" fill="none" stroke-dasharray="2 2"/>` : `<circle cx="117" cy="115" r="2" fill="${C.gold}"/>`;
  const tikka = has(spec, 'tikka') ? `<line x1="110" y1="64" x2="110" y2="82" stroke="${C.gold}" stroke-width="2.4"/><circle cx="110" cy="84" r="5" fill="${C.gold}" stroke="${C.flowerC}" stroke-width="1.6"/>` : '';
  const borla = has(spec, 'borla') ? `<circle cx="110" cy="76" r="8.5" fill="${C.gold}" stroke="#8a6110" stroke-width="2"/><path d="M70 96 Q90 72 102 76 M150 96 Q130 72 118 76" stroke="${C.gold}" stroke-width="2.4" fill="none"/>` : '';
  const mukut = has(spec, 'mukut') ? `<path d="M78 70 L74 38 L92 54 L100 26 L110 50 L120 26 L128 54 L146 38 L142 70 Q110 58 78 70Z" fill="${spec.mukutColor || C.gold}" stroke="${C.flowerC}" stroke-width="2.5" stroke-linejoin="round"/><g fill="${C.white}">${[92, 110, 128].map((x) => `<circle cx="${x}" cy="58" r="3.4"/>`).join('')}</g>` : '';
  const kalka = has(spec, 'sandaldots') ? `<g fill="${C.white}" stroke="${C.flowerC}" stroke-width=".7">${[[84, 88], [90, 83], [97, 79], [123, 79], [130, 83], [136, 88], [80, 112], [82, 121], [140, 112], [138, 121]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2"/>`).join('')}</g>` : '';
  const belt = has(spec, 'belt') ? `<path d="M78 214 Q110 226 142 214" stroke="${C.gold}" stroke-width="9" fill="none"/><circle cx="110" cy="221" r="6" fill="${C.flowerC}" stroke="${C.gold}" stroke-width="2"/>` : '';
  const armlet = has(spec, 'armlet') ? `<path d="M64 184 l16 8 M156 184 l-16 8" stroke="${C.gold}" stroke-width="5"/>` : '';

  return `<svg viewBox="0 0 220 440" class="char-svg"><defs>${pattern(spec.pattern || 'dots', patId, s.patternColor)}</defs>
    ${veil}${hair}${gajra}
    ${skirt(s, C, patId)}
    <rect x="84" y="196" width="52" height="22" fill="${skin}"/>
    <path d="M76 158 Q110 146 144 158 L142 ${spec.attire === 'lehenga' ? 206 : 216} Q110 224 78 ${spec.attire === 'lehenga' ? 206 : 216}Z" fill="${spec.blouse || C.primary}"/><path d="M78 200 Q110 210 142 200" stroke="${C.gold}" stroke-width="4" fill="none"/>
    ${pallu}${belt}
    <path d="M78 164 C58 190 62 222 94 232 M142 164 C162 190 158 222 126 232" stroke="${skin}" stroke-width="15" fill="none" stroke-linecap="round"/>
    ${bangles}${kaleere}
    <path d="M78 164 C66 176 60 186 58 196 M142 164 C154 176 160 186 162 196" stroke="${spec.blouse || C.primary}" stroke-width="16" fill="none" stroke-linecap="round"/>${armlet}
    <rect x="99" y="134" width="22" height="28" rx="8" fill="${skin}"/>
    <path d="M92 154 Q110 168 128 154" stroke="${C.gold}" stroke-width="7" fill="none" stroke-dasharray="1 4" stroke-linecap="round"/><path d="M88 160 Q110 192 132 160" stroke="${C.gold}" stroke-width="3" fill="none"/><circle cx="110" cy="178" r="4.5" fill="${C.rose}" stroke="${C.gold}" stroke-width="1.6"/>
    <g class="thali" style="opacity:0"><path d="M92 156 Q110 214 128 156" stroke="${C.accentL}" stroke-width="5" fill="none"/><path d="M110 196 q-12 12 0 22 q12 -10 0 -22z" fill="${C.gold}" stroke="#8a6110" stroke-width="2"/></g>
    <circle cx="110" cy="102" r="42" fill="${skin}"/>
    <path d="M67 102 C64 60 156 60 153 102 C146 82 128 72 110 74 C92 72 74 82 67 102Z" fill="${C.hair}"/>
    ${has(spec, 'sindoor') ? `<path d="M110 66 v16" stroke="${C.flowerC}" stroke-width="5" stroke-linecap="round"/>` : ''}
    <g class="sindoor" style="opacity:0"><path d="M110 62 v20" stroke="#e0101f" stroke-width="6" stroke-linecap="round"/><circle cx="110" cy="70" r="13" fill="#ff3a2a" opacity=".35"/></g>
    ${bindi}<path d="M89 104 q7 6 14 0 M117 104 q7 6 14 0 M89 104 l-3 -3 M131 104 l3 -3" stroke="${C.hair}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <ellipse cx="86" cy="117" rx="8" ry="5" fill="#f08a8a" opacity=".55"/><ellipse cx="134" cy="117" rx="8" ry="5" fill="#f08a8a" opacity=".55"/>
    <path d="M102 124 q8 7 16 0" stroke="#a0303a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    ${nath}<g fill="${C.gold}"><circle cx="68" cy="116" r="3"/><path d="M61 132 q7 -16 14 0z"/><circle cx="152" cy="116" r="3"/><path d="M145 132 q7 -16 14 0z"/></g>
    ${kalka}${veilTop}${tikka}${borla}${mukut}${has(spec, 'basikam') ? basikam(C, 78) : ''}${has(spec, 'mundavalya') ? mundavalya(C, 110, 80, 40, 9) : ''}
    <g class="paan" style="opacity:0">${[-1, 1].map((f) => `<g transform="translate(${110 + f * 24} 112) rotate(${f * 18})"><path d="M0 34 C-34 14 -30 -28 0 -30 C30 -28 34 14 0 34Z" fill="${C.leaf}" stroke="${C.leafD}" stroke-width="3"/><path d="M0 -26 V30 M0 -8 L-18 -18 M0 6 L18 -8" stroke="${C.leafD}" stroke-width="2" fill="none"/></g>`).join('')}</g>
    ${garland(C, 110, 150, 68, 62, spec.garland)}
  </svg>`;
}

function headwear(kind, spec, C) {
  const h = spec.headColor || C.saffron, t = spec.headTrim || C.flowerC;
  const kalgi = `<circle cx="110" cy="74" r="8" fill="${C.rose}" stroke="${C.gold}" stroke-width="3"/><path d="M112 68 C118 44 136 32 142 28 C130 42 124 56 116 70Z" fill="#fff8ec" stroke="${C.gold}" stroke-width="1.5"/>`;
  const wrapBase = `<path d="M64 102 C56 40 164 40 156 102 C140 90 80 90 64 102Z" fill="${h}"/><path d="M66 92 C88 72 132 70 154 88 M70 78 C94 60 128 58 150 72" stroke="${t}" stroke-width="5" fill="none"/><path d="M74 96 L134 52 M94 98 L148 64" stroke="#ffffff55" stroke-width="4"/><path d="M66 98 C90 86 130 84 154 96" stroke="${C.gold}" stroke-width="5" fill="none"/>`;
  if (kind === 'pheta') return `<path d="M150 92 C182 116 180 196 166 236" stroke="${h}" stroke-width="12" fill="none" stroke-linecap="round" opacity=".95"/>${wrapBase}<path d="M78 54 L64 14 L84 30 L88 6 L100 28 L110 4 L116 30 L132 12 L124 50Z" fill="${h}" stroke="${t}" stroke-width="2.5" stroke-linejoin="round"/><path d="M84 30 L92 50 M100 28 L102 50 M116 30 L112 50" stroke="${t}" stroke-width="2"/>`;
  if (kind === 'safa') return `<path d="M152 92 C184 122 178 200 166 244" stroke="${h}" stroke-width="15" fill="none" stroke-linecap="round"/>${wrapBase}${kalgi}`;
  if (kind === 'sehra') return `${wrapBase}${kalgi}<path d="M66 98 Q110 88 154 98" stroke="${C.gold}" stroke-width="6" fill="none"/><g stroke="${C.accentL}" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round">${[70, 77, 84, 136, 143, 150].map((x) => `<path d="M${x} 100 V${x < 74 || x > 146 ? 178 : x < 81 || x > 139 ? 164 : 146}"/>`).join('')}</g>`;
  if (kind === 'dastar') return `<path d="M62 104 C50 56 76 26 110 20 C144 26 170 56 158 104 C140 88 80 88 62 104Z" fill="${h}"/><path d="M110 24 C96 52 82 74 68 94 M110 24 C122 52 140 70 154 90 M96 40 C112 62 132 74 152 80 M124 40 C108 62 88 76 68 82" stroke="#00000030" stroke-width="3" fill="none"/><path d="M104 86 L110 70 L116 86Z" fill="${t}"/><circle cx="110" cy="66" r="6" fill="${C.gold}" stroke="#8a6110" stroke-width="2"/>`;
  if (kind === 'topor') return `<path d="M68 98 L110 -2 L152 98 Q110 84 68 98Z" fill="#fdfaf0" stroke="#c9bf9c" stroke-width="2.5"/><path d="M82 72 Q110 62 138 72 M92 48 Q110 42 128 48 M101 24 Q110 20 119 24" stroke="${C.gold}" stroke-width="3" fill="none"/><g fill="${C.flowerC}"><circle cx="110" cy="58" r="5"/><circle cx="96" cy="80" r="3.5"/><circle cx="124" cy="80" r="3.5"/></g><circle cx="110" cy="-4" r="6" fill="${C.gold}"/><path d="M68 98 v40 M152 98 v40" stroke="#fdfaf0" stroke-width="5" stroke-dasharray="1 7" stroke-linecap="round"/>`;
  if (kind === 'peta') return `<path d="M62 100 C54 48 166 48 158 100 C140 86 80 86 62 100Z" fill="${h}"/><path d="M66 90 C90 70 130 70 154 90" stroke="${C.gold}" stroke-width="8" fill="none"/><path d="M72 74 C94 58 126 58 148 74" stroke="${C.gold}" stroke-width="4" fill="none"/><path d="M62 100 C90 88 130 88 158 100" stroke="${C.gold}" stroke-width="4" fill="none"/>${kalgi}`;
  if (kind === 'cap') return `<path d="M72 88 C70 46 150 46 148 88 C132 76 88 76 72 88Z" fill="${h}"/><path d="M74 82 C94 70 126 70 146 82" stroke="${C.gold}" stroke-width="4" fill="none"/>`;
  return `<path d="M68 102 C60 52 160 52 152 102 C146 78 128 78 118 70 C102 84 80 74 68 102Z" fill="${C.hair}"/>`;
}

export function groom(spec, C) {
  const skin = spec.skin || C.skinD;
  const top = spec.top || C.cream, trim = spec.trim || C.gold, stole = spec.stole || C.primary;
  const wraps = spec.attire === 'veshti' || spec.attire === 'mundu';
  const legs = spec.attire === 'sherwani'
    ? `<rect x="86" y="318" width="21" height="96" rx="8" fill="${spec.bottom || C.white}"/><rect x="113" y="318" width="21" height="96" rx="8" fill="${spec.bottom || C.white}"/>`
    : wraps
      ? `<path d="M76 262 H144 L156 410 Q110 420 64 410Z" fill="${spec.bottom || C.white}" stroke="#e0d4b4" stroke-width="2"/><path d="M118 266 L112 414" stroke="${trim}" stroke-width="6"/><path d="M65 396 Q110 406 155 396" stroke="${trim}" stroke-width="${spec.attire === 'mundu' ? 8 : 5}" fill="none"/><path d="M76 264 H144" stroke="${stole}" stroke-width="7"/>`
      : `<path d="M80 296 H140 C146 340 148 380 146 410 L118 412 L110 352 L102 412 L74 410 C72 380 74 340 80 296Z" fill="${spec.bottom || C.white}" stroke="#e0d4b4" stroke-width="2"/><path d="M100 304 L106 350 M120 304 L114 350" stroke="#e0d4b4" stroke-width="2"/><path d="M74 402 L102 406 M146 402 L118 406" stroke="${trim}" stroke-width="4"/>`;
  const shoes = wraps
    ? `<ellipse cx="88" cy="420" rx="14" ry="6" fill="${skin}"/><ellipse cx="132" cy="420" rx="14" ry="6" fill="${skin}"/>`
    : `<path d="M74 414 h30 q4 8 -4 10 h-26 q-8 -4 0 -10z M146 414 h-30 q-4 8 4 10 h26 q8 -4 0 -10z" fill="${spec.shoes || '#7a4a22'}"/>`;
  const hem = spec.attire === 'sherwani' ? 340 : wraps ? 272 : 306;
  const body = `<path d="M70 160 Q110 148 150 160 L${wraps ? 148 : spec.attire === 'sherwani' ? 170 : 160} ${hem} Q110 ${hem + 14} ${wraps ? 72 : spec.attire === 'sherwani' ? 50 : 60} ${hem}Z" fill="${top}" stroke="#00000018" stroke-width="2"/>${spec.attire === 'sherwani' ? `<path d="M54 328 Q110 344 166 328 L170 340 Q110 356 50 340Z" fill="${trim}"/>` : ''}<path d="M110 154 V${hem - 40}" stroke="${trim}" stroke-width="4"/><g fill="${trim}">${[180, 204, 228].map((y) => `<circle cx="110" cy="${y}" r="3.6"/>`).join('')}</g>`;
  const drape = has(spec, 'sash')
    ? `<path d="M72 166 L152 ${hem - 40}" stroke="${stole}" stroke-width="17" stroke-linecap="round"/><path d="M72 166 L152 ${hem - 40}" stroke="${C.gold}" stroke-width="2" stroke-dasharray="3 7"/>`
    : `<path d="M78 160 C74 210 76 260 70 ${hem} M142 160 C146 210 144 260 150 ${hem}" stroke="${stole}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M78 160 C74 210 76 260 70 ${hem} M142 160 C146 210 144 260 150 ${hem}" stroke="${C.gold}" stroke-width="2.5" fill="none" stroke-dasharray="3 6"/>`;
  const sword = has(spec, 'sword') ? `<path d="M166 216 L190 372" stroke="${C.primaryD}" stroke-width="9" stroke-linecap="round"/><path d="M154 228 L180 218" stroke="${C.gold}" stroke-width="7" stroke-linecap="round"/><path d="M164 214 l-6 -18" stroke="${C.gold}" stroke-width="7" stroke-linecap="round"/>` : '';
  const beard = has(spec, 'beard') ? `<path d="M72 116 C74 168 96 178 110 178 C124 178 146 168 148 116 C138 140 124 134 110 134 C96 134 82 140 72 116Z" fill="${C.hair}"/>` : '';
  const forehead = has(spec, 'chandan') ? `<path d="M98 94 h24 M99 99 h22 M101 104 h18" stroke="#f3e7c0" stroke-width="2.6"/><circle cx="110" cy="99" r="2.6" fill="${C.flowerC}"/>`
    : has(spec, 'namam') ? `<path d="M104 88 q-2 16 6 16 q8 0 6 -16" stroke="${C.white}" stroke-width="3" fill="none"/><path d="M110 88 v13" stroke="${C.flowerC}" stroke-width="3"/>`
      : has(spec, 'tilak') ? `<path d="M110 88 v12" stroke="${C.flowerC}" stroke-width="3.6" stroke-linecap="round"/>` : '';
  return `<svg viewBox="0 0 220 440" class="char-svg">
    <g class="umbrella" style="opacity:0"><path d="M178 20 Q96 24 78 76 Q104 60 128 74 Q152 58 178 74 Q204 58 228 74 Q250 60 278 76 Q260 24 178 20Z" fill="${C.primary}" stroke="${C.gold}" stroke-width="3"/><path d="M178 20 V250" stroke="${C.woodD}" stroke-width="6"/></g>
    ${legs}${shoes}${body}${drape}${sword}
    <path d="M72 166 C58 194 62 224 94 234 M148 166 C162 194 158 224 126 234" stroke="${spec.sleeve || top}" stroke-width="18" fill="none" stroke-linecap="round"/>
    <circle cx="96" cy="234" r="8" fill="${skin}"/><circle cx="124" cy="234" r="8" fill="${skin}"/>${has(spec, 'kada') ? `<path d="M80 224 l12 14" stroke="${C.gold}" stroke-width="5"/>` : ''}
    <rect x="99" y="138" width="22" height="24" rx="8" fill="${skin}"/>
    <path d="M90 162 Q110 188 130 162" stroke="#f7f1e6" stroke-width="4" fill="none" stroke-dasharray="1 5" stroke-linecap="round"/><path d="M94 158 Q110 176 126 158" stroke="${C.gold}" stroke-width="3" fill="none"/>
    <circle cx="110" cy="112" r="40" fill="${skin}"/><circle cx="70" cy="114" r="7" fill="${skin}"/><circle cx="150" cy="114" r="7" fill="${skin}"/>
    <path d="M72 100 q-2 16 4 26 M148 100 q2 16 -4 26" stroke="${C.hair}" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${beard}${headwear(spec.head || 'none', spec, C)}${forehead}
    <path d="M93 108 q5 -3 10 0 M117 108 q5 -3 10 0" stroke="${C.hair}" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="98" cy="116" r="3.2" fill="${C.hair}"/><circle cx="122" cy="116" r="3.2" fill="${C.hair}"/>
    <ellipse cx="86" cy="128" rx="7" ry="4.5" fill="#e5767a" opacity=".45"/><ellipse cx="134" cy="128" rx="7" ry="4.5" fill="#e5767a" opacity=".45"/>
    <path d="M96 130 q14 -8 28 0 q-14 -2 -28 0" fill="${C.hair}" stroke="${C.hair}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M103 139 q7 5 14 0" stroke="${has(spec, 'beard') ? '#f0b9a0' : '#8a3a2a'}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    ${has(spec, 'basikam') ? basikam(C, 92) : ''}${has(spec, 'mundavalya') ? mundavalya(C, 110, 100, 42, 10) : ''}
    ${garland(C, 110, 160, 70, 62, spec.garland)}
  </svg>`;
}
