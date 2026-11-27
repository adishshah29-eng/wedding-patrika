/* The doorway the whole story is seen through. viewBox 1600x900, centred slice. */
import { archPath, leafRow, swag, marigoldString, hanger, range, dome, floorArt } from '../kit.js';

function eave(kind, C) {
  if (kind === 'tiles') return `<rect width="1600" height="62" fill="url(#eaveF)"/><rect y="56" width="1600" height="8" fill="${C.roofD}"/>${range(10, 1590, 64).map((x) => `<rect x="${x}" y="60" width="22" height="18" fill="${C.woodD}"/>`).join('')}`;
  if (kind === 'stepped') return `<rect width="1600" height="30" fill="${C.primaryD}"/><rect y="30" width="1600" height="22" fill="${C.gold}"/><rect y="52" width="1600" height="14" fill="${C.leafD}"/>${range(14, 1590, 40).map((x) => `<path d="M${x} 66 l14 18 l14 -18z" fill="${C.primary}"/>`).join('')}`;
  if (kind === 'parapet') return `<rect width="1600" height="48" fill="${C.wood}"/><rect y="48" width="1600" height="10" fill="${C.white}"/>${range(0, 1580, 52).map((x) => `<path d="M${x} 58 q26 34 52 0" fill="${C.woodL}"/>`).join('')}`;
  if (kind === 'mirror') return `<rect width="1600" height="64" fill="${C.primary}"/><rect y="64" width="1600" height="6" fill="${C.gold}"/>${range(30, 1590, 56).map((x, i) => `<path d="M${x} 10 l22 22 l-22 22 l-22 -22z" fill="${[C.flowerB, C.leaf, '#2f7fbf'][i % 3]}"/><circle cx="${x}" cy="32" r="9" fill="#e9f6ff" stroke="${C.accentL}" stroke-width="3"/>`).join('')}`;
  if (kind === 'brass') return `<rect width="1600" height="56" fill="${C.wood}"/><rect y="56" width="1600" height="8" fill="${C.gold}"/>${range(20, 1590, 40).map((x) => `<circle cx="${x}" cy="28" r="7" fill="${C.gold}"/><path d="M${x} 64 v14" stroke="${C.gold}" stroke-width="2"/><circle cx="${x}" cy="84" r="6" fill="${C.gold}"/>`).join('')}`;
  return '';
}

function toran(kind, C) {
  if (kind === 'mango') return leafRow(0, 1600, 76, 22, 34, C) + swag(1600, 92, 60, 4, C);
  if (kind === 'marigold') return range(20, 1580, 46).map((x, i) => marigoldString(x, 70, 2 + (i % 4), 7, C)).join('') + swag(1600, 72, 70, 4, C);
  if (kind === 'mirror') return range(10, 1590, 44).map((x, i) => `<path d="M${x} 70 h36 l-18 ${40 + (i % 2) * 18}z" fill="${[C.flowerC, C.flowerB, C.leaf, '#2f7fbf'][i % 4]}"/><circle cx="${x + 18}" cy="84" r="6" fill="#e9f6ff" stroke="${C.gold}" stroke-width="2"/>`).join('') + swag(1600, 74, 46, 5, C, 6);
  if (kind === 'jasmine') return swag(1600, 76, 62, 6, { ...C, flowerA: C.white, flowerB: '#fdf3cf' }, 8) + range(0, 1600, 266).map((x) => marigoldString(x, 78, 6, 7, C, [C.white, C.white, C.flowerC])).join('') + leafRow(0, 1600, 58, 26, 28, C);
  if (kind === 'banana') return range(0, 1600, 58).map((x, i) => `<path d="M${x} 58 q-26 ${34 + (i % 2) * 16} 0 ${80 + (i % 2) * 20} q26 -${34 + (i % 2) * 16} 0 -${80 + (i % 2) * 20}" fill="${i % 2 ? C.leaf : '#8fbf4a'}"/>`).join('') + swag(1600, 70, 50, 4, C, 7);
  if (kind === 'phulkari') return range(0, 1600, 80).map((x, i) => `<path d="M${x} 58 L${x + 40} ${112 + (i % 2) * 18} L${x + 80} 58Z" fill="${[C.flowerA, C.rose, C.leaf, C.flowerB][i % 4]}"/><path d="M${x + 24} 72 l16 -10 l16 10 l-16 10z" fill="${C.white}"/>`).join('');
  return '';
}

function pillar(kind, C, x) {
  const capital = `<path d="M${x - 70} 150 H${x + 70} L${x + 40} 190 H${x - 40}Z" fill="${C.woodL}" stroke="${C.woodD}" stroke-width="3"/>`;
  if (kind === 'banana') return `<rect x="${x - 30}" y="180" width="60" height="690" rx="22" fill="#7fae4f"/><path d="M${x - 10} 200 V840 M${x + 12} 220 V830" stroke="#5e8c37" stroke-width="5"/>${[[-1, -150], [1, -110], [-1, -60], [1, -170]].map(([f, a], i) => { const ex = x + f * (120 + i * 8), ey = 130 + i * 34; return `<path d="M${x} 190 Q${x + f * 90} ${100 + i * 20} ${ex} ${ey + 90} Q${x + f * 50} ${200 + i * 20} ${x} 190Z" fill="${C.leaf}" stroke="${C.leafD}" stroke-width="3"/>`; }).join('')}<g fill="#f2c230">${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="${x - 16 + i * 8}" cy="${300 + (i % 2) * 16}" rx="7" ry="18"/>`).join('')}</g>`;
  if (kind === 'stone') return `<rect x="${x - 36}" y="160" width="72" height="690" fill="${C.house}" stroke="${C.houseD}" stroke-width="4"/>${range(220, 780, 140).map((y) => `<rect x="${x - 46}" y="${y}" width="92" height="22" fill="${C.houseD}"/>`).join('')}${dome(x, 160, 90, 80, C.house, C.gold, C)}<path d="M${x - 50} 850 Q${x} 800 ${x + 50} 850Z" fill="${C.houseD}"/>`;
  if (kind === 'lamp') return `<rect x="${x - 7}" y="260" width="14" height="590" fill="${C.gold}"/>${[260, 360, 460, 560, 660].map((y, i) => `<path d="M${x - 40 - i * 4} ${y} q${40 + i * 4} 26 ${80 + i * 8} 0 q-${40 + i * 4} 8 -${80 + i * 8} 0z" fill="${C.gold}" stroke="#8a6110" stroke-width="2"/>${[-1, 0, 1].map((d) => `<path d="M${x + d * (26 + i * 3)} ${y - 4} q-8 -16 2 -26 q9 12 -2 26" fill="#ffb21e"/>`).join('')}`).join('')}<path d="M${x - 60} 855 q60 -40 120 0z" fill="${C.gold}"/><circle cx="${x}" cy="240" r="16" fill="${C.gold}"/>`;
  if (kind === 'painted') return `<rect x="${x - 40}" y="150" width="80" height="700" fill="${C.primary}" stroke="${C.ink}" stroke-width="4"/>${range(200, 800, 70).map((y, i) => `<path d="M${x} ${y - 28} l28 28 l-28 28 l-28 -28z" fill="${i % 2 ? C.flowerB : C.white}" stroke="${C.ink}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="7" fill="${C.ink}"/>`).join('')}${capital}`;
  return `<rect x="${x - 34}" y="150" width="68" height="700" fill="${C.wood}"/><path d="M${x - 16} 190 V820 M${x} 190 V820 M${x + 16} 190 V820" stroke="${C.woodD}" stroke-width="4"/>${capital}<path d="M${x - 50} 850 Q${x} 800 ${x + 50} 850Z" fill="${C.woodL}" stroke="${C.woodD}" stroke-width="3"/><circle cx="${x}" cy="240" r="12" fill="${C.gold}"/>`;
}

function wallDecor(kind, C) {
  if (kind === 'jaali') return [70, 1340].map((x) => `<rect x="${x}" y="300" width="190" height="520" fill="url(#jaaliF)" stroke="${C.white}" stroke-width="6"/><path d="M${x} 300 Q${x + 95} 230 ${x + 190} 300Z" fill="${C.woodL}" stroke="${C.white}" stroke-width="6"/>`).join('');
  if (kind === 'madhubani') return [140, 1460].map((x) => floorArt('madhubani', x, 520, 90, C, 1)).join('');
  if (kind === 'alpana') return [150, 1450].map((x) => floorArt('alpana', x, 540, 96, C, 1)).join('');
  if (kind === 'kolam') return [140, 1460].map((x) => floorArt('kolam', x, 520, 84, { ...C, white: C.primary }, 1)).join('');
  if (kind === 'phulkari') return [60, 1360].map((x) => `<rect x="${x}" y="320" width="180" height="480" fill="url(#phulF)" stroke="${C.gold}" stroke-width="8"/>`).join('');
  return '';
}

export function frame(C, spec, font) {
  const a = archPath({ type: spec.arch || 'cusped', spring: spec.spring || 600, apex: spec.apex || 150 });
  const side = spec.hanger ? [300, 1300].map((x) => `<g transform="translate(${x - 50} 70)">${hanger(spec.hanger, C).replace('<svg ', '<svg width="100" height="300" overflow="visible" ')}</g>`).join('') : '';
  const name = spec.plate ? `<g class="plate"><rect x="716" y="${Math.round(a.apex) - 76}" width="168" height="52" rx="6" fill="${C.wood}" stroke="${C.gold}" stroke-width="3"/><text x="800" y="${Math.round(a.apex) - 39}" text-anchor="middle" font-family="${font}" font-size="28" fill="${C.accentL}">${spec.plate}</text></g>` : '';
  return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs>
    <pattern id="eaveF" width="18" height="11" patternUnits="userSpaceOnUse"><rect width="18" height="11" fill="${C.roof}"/><path d="M0 11 Q4.5 3 9 11 Q13.5 3 18 11" fill="none" stroke="${C.roofD}" stroke-width="2"/></pattern>
    <pattern id="jaaliF" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="${C.woodD}"/><path d="M20 4 Q30 20 20 36 Q10 20 20 4Z M4 20 Q20 10 36 20 Q20 30 4 20Z" fill="#0004"/><circle cx="20" cy="20" r="3" fill="${C.woodL}"/></pattern>
    <pattern id="phulF" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="${C.primary}"/><path d="M30 4 L56 30 L30 56 L4 30Z" fill="${C.flowerB}"/><path d="M30 16 L44 30 L30 44 L16 30Z" fill="${C.rose}"/><path d="M30 24 L36 30 L30 36 L24 30Z" fill="${C.leaf}"/></pattern>
    <linearGradient id="wallF" x1="0" x2="1"><stop offset="0" stop-color="${C.wallD}"/><stop offset=".22" stop-color="${C.wall}"/><stop offset=".78" stop-color="${C.wall}"/><stop offset="1" stop-color="${C.wallD}"/></linearGradient></defs>
    <path d="M0 0 H1600 V900 H0Z ${a.d}" fill="url(#wallF)" fill-rule="evenodd"/>
    <path d="${a.d}" fill="none" stroke="${C.wood}" stroke-width="46"/><path d="${a.d}" fill="none" stroke="${C.woodL}" stroke-width="22"/><path d="${a.d}" fill="none" stroke="${C.gold}" stroke-width="${spec.arch === 'flat' || spec.arch === 'gopuram' ? 6 : 3}" stroke-dasharray="2 9" stroke-linecap="round"/>
    ${wallDecor(spec.wall, C)}${pillar(spec.pillar || 'wood', C, 170)}${pillar(spec.pillar || 'wood', C, 1430)}
    ${eave(spec.eave || 'tiles', C)}${toran(spec.toran || 'mango', C)}${side}${name}
    <rect y="852" width="1600" height="48" fill="${C.wood}"/><rect y="852" width="1600" height="6" fill="${C.woodL}"/></svg>`;
}
