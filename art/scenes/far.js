/* Distant layers behind the buildings. viewBox 1600x900, bottom anchored. */
import { scene, flag, range, dome } from '../kit.js';

const base = (C, y = 702) => `<path d="M0 ${y} C200 ${y - 50} 380 ${y - 10} 560 ${y - 60} C760 ${y - 110} 940 ${y - 40} 1140 ${y - 80} C1320 ${y - 115} 1480 ${y - 60} 1600 ${y - 80} V900 H0Z" fill="${C.hillB}" opacity=".9"/>`;
const rolling = (C) => `<path d="M0 640 C220 540 360 610 520 560 C700 500 820 580 1000 545 C1200 505 1380 590 1600 530 V900 H0Z" fill="${C.hillA}" opacity=".7"/>`;

export const far = {
  /* flat-topped Deccan hills with a hill fort */
  sahyadri: (C) => {
    let wall = range(560, 856, 16).map((x) => `<rect x="${x}" y="428" width="9" height="10"/>`).join('');
    const towers = [570, 700, 845].map((x) => `<rect x="${x - 13}" y="404" width="26" height="36"/><rect x="${x - 16}" y="398" width="32" height="8"/>`).join('');
    return scene(`<path d="M0 640 L90 604 L130 528 L330 520 L360 566 L470 580 L520 476 L545 444 L860 440 L882 474 L930 544 L1040 562 L1090 502 L1112 480 L1330 476 L1360 522 L1460 562 L1600 542 V900 H0Z" fill="${C.hillA}" opacity=".72"/>
      <g fill="#7a8494" opacity=".9">${wall}${towers}</g>${flag(700, 400, 34, C)}${base(C)}`);
  },
  /* soft hills */
  hills: (C) => scene(rolling(C) + base(C)),
  /* Rajasthani ridge with a fort wall */
  fortRidge: (C) => {
    const yAt = (x) => 560 - Math.sin(x / 210) * 35 - Math.cos(x / 97) * 12;
    const wall = range(0, 1600, 18).map((x) => `<rect x="${x}" y="${yAt(x) - 10}" width="10" height="12"/>`).join('');
    const towers = [180, 520, 880, 1250, 1500].map((x) => `<rect x="${x - 14}" y="${yAt(x) - 40}" width="28" height="44"/><path d="M${x - 18} ${yAt(x) - 40} Q${x} ${yAt(x) - 66} ${x + 18} ${yAt(x) - 40}Z"/>`).join('');
    return scene(`<path d="M0 640 C200 560 330 600 470 540 C620 470 760 560 900 520 C1060 470 1200 540 1340 500 C1450 470 1540 520 1600 500 V900 H0Z" fill="${C.hillA}" opacity=".75"/><g fill="${C.hillA}">${wall}${towers}</g>${base(C, 720)}`);
  },
  /* Punjab: flat mustard fields to the horizon */
  fields: (C) => {
    let bands = '';
    [[560, C.hillA], [600, '#c9b51d'], [640, '#8fae45'], [676, C.hillB]].forEach(([y, c], i) => {
      bands += `<path d="M0 ${y} C300 ${y - 18} 600 ${y + 14} 900 ${y - 6} C1200 ${y - 24} 1400 ${y + 8} 1600 ${y - 10} V900 H0Z" fill="${c}"/>`;
      if (i) bands += range(8 + i * 5, 1600, 24).map((x) => `<circle cx="${x}" cy="${y + 12 + (x % 3) * 4}" r="3" fill="${C.flowerB}"/>`).join('');
    });
    const trees = [120, 190, 470, 1180, 1500].map((x, i) => `<circle cx="${x}" cy="${548 - (i % 2) * 8}" r="${30 + (i % 3) * 8}" fill="#5f8a3e"/>`).join('');
    return scene(trees + bands);
  },
  /* Kerala: water with a far line of palms */
  backwaters: (C) => {
    const fringe = range(20, 1590, 44).map((x, i) => `<path d="M${x} 560 q-3 -30 4 -50 q-26 -6 -34 14 q20 -26 34 -16 q-6 -24 -26 -22 q24 -8 30 16 q6 -26 28 -20 q-22 4 -24 22 q22 -10 34 8 q-22 -8 -38 0 q8 20 4 48z" fill="${i % 2 ? C.leafD : C.hillB}"/>`).join('');
    const ripples = range(600, 880, 34).map((y, i) => range((i * 53) % 140, 1560, 230).map((x) => `<path d="M${x} ${y} q30 -7 60 0" stroke="#ffffff88" stroke-width="3" fill="none"/>`).join('')).join('');
    return scene(`<path d="M0 520 C300 470 700 540 1000 490 C1250 460 1450 500 1600 480 V900 H0Z" fill="${C.hillA}" opacity=".7"/>${fringe}<rect y="558" width="1600" height="342" fill="${C.ground}"/>${ripples}`);
  },
  /* Mysore: a palace silhouette with domes */
  palace: (C) => {
    const body = `<rect x="450" y="490" width="700" height="150" fill="${C.hillA}"/>${range(470, 1130, 40).map((x) => `<path d="M${x - 11} 600 v-50 q11 -22 22 0 v50z" fill="#ffffff55"/>`).join('')}`;
    const domes = dome(800, 490, 150, 150, C.hillA, '#fff8', C) + dome(540, 490, 90, 90, C.hillA, '#fff8', C) + dome(1060, 490, 90, 90, C.hillA, '#fff8', C) + dome(470, 490, 46, 52, C.hillA, '#fff8', C) + dome(1130, 490, 46, 52, C.hillA, '#fff8', C) + dome(660, 490, 54, 62, C.hillA, '#fff8', C) + dome(940, 490, 54, 62, C.hillA, '#fff8', C);
    return scene(`<g opacity=".9">${domes}${body}</g>${rolling(C).replace('.7', '.35')}${base(C)}`);
  },
  /* Kolkata: old rooftops, a dome and a bridge arch */
  skyline: (C) => {
    const blocks = [[0, 120, 170], [130, 90, 230], [230, 130, 150], [380, 80, 200], [1160, 110, 220], [1280, 90, 160], [1380, 130, 240], [1520, 80, 180]]
      .map(([x, w, h]) => `<rect x="${x}" y="${640 - h}" width="${w}" height="${h}" fill="${C.hillA}"/>${range(x + 14, x + w - 22, 28).map((wx) => `<rect x="${wx}" y="${660 - h}" width="12" height="20" fill="#fff4"/>`).join('')}`).join('');
    const bridge = `<g stroke="${C.hillA}" stroke-width="7" fill="none"><path d="M470 600 C560 430 640 400 700 400 C760 400 840 430 930 600"/><path d="M450 600 H1150"/>${range(520, 880, 40).map((x) => `<path d="M${x} 600 V${430 + Math.abs(x - 700) * 0.55}"/>`).join('')}</g>`;
    return scene(`<g opacity=".8">${blocks}${bridge}${dome(1040, 590, 130, 110, C.hillA, '#fff6', C)}<rect x="960" y="590" width="160" height="50" fill="${C.hillA}"/></g>${base(C)}`);
  },
  /* river valley */
  river: (C) => scene(`${rolling(C)}<path d="M0 640 C240 600 520 690 800 650 C1060 615 1340 690 1600 640 V900 H0Z" fill="#5fa8b8"/>${range(40, 1560, 120).map((x, i) => `<path d="M${x} ${668 + (i % 3) * 14} q26 -7 52 0" stroke="#fff9" stroke-width="3" fill="none"/>`).join('')}${base(C, 760)}`),
};
