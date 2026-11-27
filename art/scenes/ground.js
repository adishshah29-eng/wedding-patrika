/* Courtyard floor, floor art and the wedding canopy (mandap). */
import { scene, marigoldString, leafRow, banana, floorArt, range, dome } from '../kit.js';

function posts(kind, C, xs) {
  return xs.map((x, i) => {
    if (kind === 'banana') return `<rect x="${x - 9}" y="360" width="18" height="400" fill="${C.wood}"/>${banana(x, 470, 760, i === 0, C)}`;
    if (kind === 'sugarcane') return [-13, 0, 13].map((d) => `<rect x="${x + d - 6}" y="360" width="12" height="400" fill="#9bbf3e"/>${range(380, 740, 44).map((y) => `<rect x="${x + d - 6}" y="${y}" width="12" height="5" fill="#6b8a22"/>`).join('')}`).join('');
    if (kind === 'bamboo') return `<rect x="${x - 10}" y="360" width="20" height="400" rx="8" fill="#caa24a" stroke="#8f6c22" stroke-width="3"/>${range(390, 740, 50).map((y) => `<rect x="${x - 12}" y="${y}" width="24" height="6" fill="#8f6c22"/>`).join('')}`;
    if (kind === 'brass') return `<rect x="${x - 9}" y="380" width="18" height="380" fill="${C.gold}" stroke="#8a6110" stroke-width="2"/>${[420, 520, 620].map((y) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="10" fill="${C.gold}" stroke="#8a6110" stroke-width="2"/>`).join('')}<rect x="${x - 22}" y="740" width="44" height="20" fill="${C.gold}"/>`;
    const fill = kind === 'carved' ? C.wood : C.primaryL;
    return `<rect x="${x - 11}" y="380" width="22" height="380" fill="${fill}" stroke="${C.gold}" stroke-width="3"/><path d="M${x} 380 v380" stroke="${C.white}" stroke-width="2" stroke-dasharray="6 10"/><rect x="${x - 19}" y="740" width="38" height="20" fill="${C.gold}"/>`;
  }).join('');
}

function canopy(kind, C, label, font) {
  const text = (y, fill) => `<text x="800" y="${y}" text-anchor="middle" font-family="${font}" font-size="30" fill="${fill}">${label}</text>`;
  const bunting = (y) => range(520, 1052, 28).map((x, i) => `<path d="M${x} ${y} l14 24 l14 -24z" fill="${i % 2 ? C.green : C.saffron}"/>`).join('');
  const scallop = (y, c) => range(500, 1060, 40).map((x) => `<path d="M${x} ${y} q20 28 40 0" fill="${c}"/>`).join('');
  if (kind === 'dome') return `<path d="M500 380 Q520 250 800 220 Q1080 250 1100 380Z" fill="${C.rose}" stroke="${C.gold}" stroke-width="5"/><path d="M560 360 Q600 270 800 250 Q1000 270 1040 360" fill="none" stroke="${C.accentL}" stroke-width="3" stroke-dasharray="4 8"/><rect x="500" y="354" width="600" height="28" fill="${C.gold}"/>${scallop(382, C.primary)}<circle cx="800" cy="204" r="11" fill="${C.gold}"/>${text(376, C.primaryD)}`;
  if (kind === 'pointed') return `<path d="M500 360 L800 190 L1100 360Z" fill="${C.primary}" stroke="${C.gold}" stroke-width="5"/>${[560, 680, 800, 920, 1040].map((x) => `<path d="M800 194 L${x} 356" stroke="${C.accentL}" stroke-width="3"/>`).join('')}<rect x="500" y="354" width="600" height="46" fill="${C.accentL}" stroke="${C.gold}" stroke-width="4"/>${text(388, C.primaryD)}${scallop(400, C.rose)}<circle cx="800" cy="180" r="12" fill="${C.gold}"/>`;
  if (kind === 'tiled') return `<path d="M470 366 L560 270 H1040 L1130 366Z" fill="${C.roof}" stroke="${C.roofD}" stroke-width="5"/>${range(520, 1080, 34).map((x) => `<path d="M${x} 272 L${x + (x - 800) * 0.25} 364" stroke="${C.roofD}" stroke-width="2"/>`).join('')}<rect x="500" y="364" width="600" height="40" fill="${C.cream}" stroke="${C.gold}" stroke-width="4"/>${text(394, C.primary)}${leafRow(512, 1088, 404, 22, 30, C)}`;
  if (kind === 'mirror') return `<rect x="505" y="290" width="590" height="76" fill="${C.primary}" stroke="${C.gold}" stroke-width="5"/>${range(540, 1060, 52).map((x, i) => `<path d="M${x} 300 l16 14 l-16 14 l-16 -14z" fill="${[C.flowerB, C.leaf, '#2f7fbf'][i % 3]}"/><circle cx="${x}" cy="314" r="6" fill="#e9f6ff" stroke="${C.gold}" stroke-width="2"/>`).join('')}${text(358, C.accentL)}${bunting(366)}`;
  return `<rect x="510" y="300" width="580" height="60" fill="${C.flowerB}"/><path d="M510 300 H1090" stroke="${C.primary}" stroke-width="8"/>${text(342, C.primary)}${bunting(360)}<rect x="500" y="354" width="600" height="10" fill="${C.wood}"/>${leafRow(512, 1088, 364, 22, 30, C)}`;
}

export function ground(C, spec, font) {
  const lines = range(-12, 12, 1).map((i) => `<line x1="${800 + i * 30}" y1="720" x2="${800 + i * 150}" y2="900"/>`).join('') + [740, 770, 810, 860].map((y) => `<line x1="0" y1="${y}" x2="1600" y2="${y}"/>`).join('');
  const strings = range(590, 1010, 60).map((x, i) => marigoldString(x, 410, 3 + (i % 3), 6, C, spec.strings === 'jasmine' ? [C.white, C.white, C.flowerC] : undefined)).join('');
  const kalash = [470, 1130].map((x) => `<g><path d="M${x - 22} 760 q-6 -36 22 -46 q28 10 22 46z" fill="${C.gold}"/><path d="M${x - 18} 738 h36" stroke="${C.primary}" stroke-width="4"/><rect x="${x - 10}" y="706" width="20" height="8" fill="#d9771a"/><path d="M${x} 706 q-16 -10 -18 -26 M${x} 706 q16 -10 18 -26 M${x} 706 v-30" stroke="${C.leaf}" stroke-width="6" stroke-linecap="round"/><circle cx="${x}" cy="672" r="12" fill="#a0652a"/></g>`).join('');
  const lamps = [450, 1150].map((x) => `<g><path d="M${x - 24} 780 q24 -16 48 0z" fill="${C.gold}"/><rect x="${x - 5}" y="670" width="10" height="104" fill="${C.gold}"/>${[670, 710].map((y) => `<path d="M${x - 24} ${y} q24 18 48 0 q-24 6 -48 0z" fill="${C.gold}" stroke="#8a6110" stroke-width="2"/><path d="M${x - 18} ${y - 4} q-5 -12 3 -18 q7 8 -3 18 M${x + 18} ${y - 4} q-6 -11 0 -18 q8 7 0 18" fill="#ffb21e"/>`).join('')}<path d="M${x} 662 q-7 -16 0 -26 q8 12 0 26" fill="#ffb21e"/></g>`).join('');
  return scene(`<rect y="700" width="1600" height="200" fill="${C.floor}"/><g stroke="${C.floorLine}" stroke-width="2">${lines}</g>
    ${floorArt(spec.floorArt || 'rangoli', 800, 838, 132, C)}
    <g class="mandap"><rect x="500" y="760" width="600" height="24" rx="4" fill="${C.woodL}" stroke="${C.wood}" stroke-width="3"/>
    ${posts(spec.posts || 'banana', C, [560, 1040])}${canopy(spec.canopy || 'flat', C, spec.label || '', font)}${strings}${spec.stand === 'lamp' ? lamps : kalash}</g>`);
}
