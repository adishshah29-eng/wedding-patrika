/* Mid-ground buildings, one per tradition. Elements with class "lit" glow at night.
   On phones only the middle (x 590-1010) shows, so each landmark sits near the centre. */
import { scene, palm, banana, tree, dome, chhatri, flag, range, hanger } from '../kit.js';

const arched = (x, y, w, h) => `M${x - w / 2} ${y + h} V${y + w / 2} Q${x} ${y - w * 0.25} ${x + w / 2} ${y + w / 2} V${y + h}Z`;
const tiles = (C, id) => `<defs><pattern id="${id}" width="18" height="11" patternUnits="userSpaceOnUse"><rect width="18" height="11" fill="${C.roof}"/><path d="M0 11 Q4.5 3 9 11 Q13.5 3 18 11" fill="none" stroke="${C.roofD}" stroke-width="2"/></pattern></defs>`;
const wrap = (C, body, lit, wins = '') => scene(`${body}<g fill="#5a3a2a">${wins}</g><g class="lit" fill="#ffd76a" style="opacity:0;filter:drop-shadow(0 0 5px #ffb347)">${wins}${lit}</g><rect y="700" width="1600" height="200" fill="${C.ground}"/>`);

/* a village house; returns {body, wins} */
function house(C, x, w, h, o = {}) {
  const base = 700, top = base - h, roofH = o.roofH ?? 70;
  let body = `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${o.wall || C.house}" stroke="${C.houseD}" stroke-width="2"/><rect x="${x}" y="${base - 16}" width="${w}" height="16" fill="${C.houseD}"/>`;
  if (o.roof === 'flat') body += `<rect x="${x - 10}" y="${top - 12}" width="${w + 20}" height="14" fill="${C.white}"/>${range(x, x + w - 18, 28).map((p) => `<rect x="${p}" y="${top - 30}" width="14" height="18" fill="${o.wall || C.house}" stroke="${C.houseD}"/>`).join('')}`;
  else if (o.roof === 'thatch') body += `<path d="M${x - 34} ${top + 10} L${x + w / 2} ${top - roofH - 20} L${x + w + 34} ${top + 10}Z" fill="#b88a3e" stroke="#8a6126" stroke-width="3"/>${range(x - 14, x + w + 14, 16).map((p) => `<path d="M${x + w / 2} ${top - roofH - 18} L${p} ${top + 8}" stroke="#8a612688" stroke-width="2"/>`).join('')}`;
  else body += `<path d="M${x - 28} ${top + 4} H${x + w + 28} L${x + w - 18} ${top - roofH} H${x + 18}Z" fill="url(#${o.tile})" stroke="${C.roofD}" stroke-width="3"/><rect x="${x + 14}" y="${top - roofH - 6}" width="${w - 28}" height="8" rx="3" fill="${C.roofD}"/>`;
  const door = x + w / 2;
  body += `<rect x="${door - 18}" y="${base - 74}" width="36" height="58" fill="${C.wood}" stroke="${C.woodD}" stroke-width="3"/><path d="M${door} ${base - 74} V${base - 16}" stroke="${C.woodD}" stroke-width="2"/>`;
  const wins = [x + w * 0.2, x + w * 0.8].map((wx) => `<path d="${arched(wx, top + 22, 28, 38)}"/>`).join('');
  return { body, wins };
}
const merge = (list) => list.reduce((a, h) => ({ body: a.body + h.body, wins: a.wins + h.wins }), { body: '', wins: '' });

/* stepped temple tower */
function shikhara(C, x, base, tiers, w0, fill, fill2, o = {}) {
  let s = `<rect x="${x - w0 / 2 - 12}" y="${base - 110}" width="${w0 + 24}" height="110" fill="${fill}" stroke="${C.stoneD}" stroke-width="2"/><path d="${arched(x, base - 74, 48, 74)}" fill="${C.woodD}"/>`;
  const th = o.th || 34;
  for (let i = 0; i < tiers; i++) {
    const w = w0 - i * (o.taper || 24), y = base - 110 - (i + 1) * th;
    s += `<path d="M${x - w / 2} ${y + th} L${x - w / 2 + 6} ${y} H${x + w / 2 - 6} L${x + w / 2} ${y + th}Z" fill="${i % 2 ? fill : fill2}" stroke="${C.stoneD}" stroke-width="2"/>`;
    if (o.colors) s += range(x - w / 2 + 12, x + w / 2 - 16, 20).map((p, k) => `<path d="M${p} ${y + th - 4} v${-th * 0.45} q5 -8 10 0 v${th * 0.45}z" fill="${o.colors[(k + i) % o.colors.length]}"/>`).join('');
  }
  const ty = base - 110 - tiers * th;
  s += o.barrel
    ? `<path d="M${x - 44} ${ty} q0 -36 44 -36 q44 0 44 36z" fill="${fill2}" stroke="${C.stoneD}" stroke-width="2"/>${[-28, -9, 10, 29].map((d) => `<path d="M${x + d} ${ty - 34} v-18" stroke="${C.gold}" stroke-width="4"/><circle cx="${x + d}" cy="${ty - 54}" r="5" fill="${C.gold}"/>`).join('')}`
    : `<path d="M${x - 22} ${ty} Q${x} ${ty - 40} ${x + 22} ${ty}Z" fill="${fill2}" stroke="${C.stoneD}" stroke-width="2"/>${flag(x, ty - 36, 52, C)}`;
  return s;
}

function deepmal(C, x, base) {
  let s = `<path d="M${x - 18} ${base} L${x - 10} ${base - 220} H${x + 10} L${x + 18} ${base}Z" fill="${C.stoneD}"/><circle cx="${x}" cy="${base - 228}" r="10" fill="${C.stoneD}"/>`, flames = '';
  for (let r = 0; r < 9; r++) {
    const y = base - 24 - r * 22, half = 18 - r * 0.9;
    s += `<rect x="${x - half - 8}" y="${y}" width="8" height="5" fill="${C.stone}"/><rect x="${x + half}" y="${y}" width="8" height="5" fill="${C.stone}"/>`;
    flames += `<ellipse cx="${x - half - 4}" cy="${y - 4}" rx="3" ry="5"/><ellipse cx="${x + half + 4}" cy="${y - 4}" rx="3" ry="5"/>`;
  }
  return { body: s, flames };
}
const diyas = (xs, y) => xs.map((x) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="8"/>`).join('');

export const mid = {
  konkan: (C) => {
    const h = merge([house(C, 40, 220, 150, { tile: 'tk' }), house(C, 1300, 240, 160, { tile: 'tk' }), house(C, 250, 170, 120, { tile: 'tk', roofH: 56 }), house(C, 1120, 160, 110, { tile: 'tk', roofH: 52 })]);
    const dm = deepmal(C, 740, 700);
    return wrap(C, tiles(C, 'tk') + palm(470, 700, 300, 26, C) + palm(1590, 700, 330, -30, C) + palm(1060, 700, 250, 20, C) + palm(20, 700, 280, 18, C)
      + shikhara(C, 860, 700, 4, 120, C.stone, '#d6b88a') + dm.body + h.body + palm(640, 720, 220, -24, C), dm.flames, h.wins);
  },
  /* Gujarati pol: havelis with carved wooden balconies */
  pol: (C) => {
    let body = '', wins = '';
    [[40, 200, 330], [250, 190, 280], [450, 170, 360], [630, 340, 250], [980, 180, 350], [1170, 190, 290], [1370, 210, 340]].forEach(([x, w, h], i) => {
      const top = 700 - h;
      body += `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${i % 2 ? C.house : '#efc9a0'}" stroke="${C.houseD}" stroke-width="2"/><path d="M${x - 10} ${top} H${x + w + 10} L${x + w - 12} ${top - 28} H${x + 12}Z" fill="${C.roof}"/>`;
      for (let f = 0; f < Math.floor(h / 105); f++) {
        const y = top + 24 + f * 105;
        body += `<rect x="${x + 10}" y="${y + 58}" width="${w - 20}" height="10" fill="${C.wood}"/>${range(x + 14, x + w - 18, 12).map((p) => `<rect x="${p}" y="${y + 68}" width="4" height="16" fill="${C.woodL}"/>`).join('')}<rect x="${x + 10}" y="${y + 84}" width="${w - 20}" height="5" fill="${C.wood}"/>`;
        wins += range(x + 34, x + w - 30, 58).map((p) => `<path d="${arched(p, y, 30, 54)}"/>`).join('');
      }
    });
    const bunting = `<path d="M0 360 Q400 440 800 360 Q1200 440 1600 360" stroke="${C.woodD}" stroke-width="2" fill="none"/>` + range(20, 1580, 46).map((x, i) => { const y = 360 + Math.sin(((x % 800) / 800) * Math.PI) * 40; return `<path d="M${x} ${y} l12 26 l12 -26z" fill="${[C.flowerC, C.flowerB, C.leaf, '#2f7fbf'][i % 4]}"/>`; }).join('');
    return wrap(C, body + bunting, diyas(range(660, 940, 40), 690), wins);
  },
  /* Hawa Mahal inspired facade with chhatris */
  hawaMahal: (C) => {
    let body = '', wins = '';
    const side = [[40, 150, 250], [200, 150, 190], [1240, 150, 200], [1400, 170, 280]];
    side.forEach(([x, w, h]) => { const r = house(C, x, w, h, { roof: 'flat' }); body += r.body; wins += r.wins; });
    const x0 = 420, w = 360, lh = 62;
    for (let i = 0; i < 5; i++) {
      const width = w * (1 - i * 0.15), x = x0 + (w - width) / 2 + 200, y = 700 - (i + 1) * lh;
      body += `<rect x="${x}" y="${y}" width="${width}" height="${lh}" fill="${i % 2 ? C.house : '#eeab9c'}" stroke="${C.white}" stroke-width="2"/><rect x="${x - 4}" y="${y + lh - 6}" width="${width + 8}" height="6" fill="${C.white}"/>`;
      const num = Math.floor(width / 38), gap = width / num;
      for (let k = 0; k < num; k++) {
        const wx = x + gap * k + gap / 2, wy = y + 14;
        body += `<path d="M${wx - 13} ${wy + 8} Q${wx - 13} ${wy - 12} ${wx} ${wy - 14} Q${wx + 13} ${wy - 12} ${wx + 13} ${wy + 8}Z" fill="${C.houseD}" stroke="${C.white}" stroke-width="1.5"/>`;
        wins += `<path d="${arched(wx, wy + 6, 16, 34)}"/>`;
      }
    }
    body += [0, 1, 2, 3, 4].map((k) => { const topW = w * 0.4, cx = x0 + 200 + (w - topW) / 2 + (topW / 4) * k; return `<path d="M${cx - 12} 390 Q${cx} 360 ${cx + 12} 390Z" fill="${C.house}" stroke="${C.white}" stroke-width="1.5"/><circle cx="${cx}" cy="364" r="3" fill="${C.gold}"/>`; }).join('');
    body += chhatri(115, 450, 1.3, C.house, C) + chhatri(1485, 420, 1.4, C.house, C) + chhatri(1315, 500, 1.1, C.house, C) + chhatri(500, 700, 1.2, C.house, C) + chhatri(1100, 700, 1.2, C.house, C);
    return wrap(C, body, '', wins);
  },
  /* Punjab pind: flat-roofed havelis, a tubewell and kikar trees */
  pind: (C) => {
    const h = merge([house(C, 40, 240, 170, { roof: 'flat' }), house(C, 300, 200, 130, { roof: 'flat', wall: '#f0bd84' }), house(C, 690, 220, 210, { roof: 'flat', wall: '#f6d29c' }), house(C, 1110, 200, 140, { roof: 'flat', wall: '#f0bd84' }), house(C, 1340, 230, 180, { roof: 'flat' })]);
    const well = `<rect x="540" y="630" width="90" height="70" fill="${C.stone}" stroke="${C.stoneD}" stroke-width="3"/><path d="M532 630 H638 L620 600 H550Z" fill="${C.roof}"/><path d="M628 655 q34 0 34 45" stroke="#6aa9d8" stroke-width="8" fill="none"/>`;
    const mustard = range(0, 1600, 22).map((x, i) => `<path d="M${x} 702 v${-22 - (i % 4) * 7}" stroke="${C.leaf}" stroke-width="2"/><circle cx="${x}" cy="${676 - (i % 4) * 7}" r="5" fill="${C.flowerB}"/>`).join('');
    return wrap(C, tree(520, 640, 90, C) + tree(1030, 690, 130, C, '#6f9a3a') + h.body + well + mustard, diyas([760, 800, 840], 690), h.wins);
  },
  /* Gurdwara: white walls, golden domes, nishan sahib */
  gurdwara: (C) => {
    let wins = range(590, 1010, 60).map((x) => `<path d="${arched(x, 590, 36, 90)}"/>`).join('') + range(660, 940, 70).map((x) => `<path d="${arched(x, 480, 34, 60)}"/>`).join('');
    const body = `<rect x="540" y="560" width="520" height="140" fill="${C.house}" stroke="${C.houseD}" stroke-width="3"/><rect x="520" y="550" width="560" height="14" fill="${C.white}" stroke="${C.houseD}"/>
      <rect x="620" y="460" width="360" height="92" fill="${C.house}" stroke="${C.houseD}" stroke-width="3"/><rect x="606" y="450" width="388" height="14" fill="${C.white}" stroke="${C.houseD}"/>
      ${dome(800, 450, 190, 170, C.gold, '#fff', C)}${dome(640, 450, 70, 76, C.gold, '#fff', C)}${dome(960, 450, 70, 76, C.gold, '#fff', C)}${dome(560, 550, 52, 56, C.house, C.houseD, C)}${dome(1040, 550, 52, 56, C.house, C.houseD, C)}
      <path d="M400 700 V250" stroke="${C.saffron}" stroke-width="12"/><path d="M400 262 L494 284 L400 316Z" fill="${C.saffron}"/><circle cx="400" cy="244" r="9" fill="${C.gold}"/>`;
    const h = merge([house(C, 60, 200, 130, { roof: 'flat' }), house(C, 1320, 220, 150, { roof: 'flat' })]);
    return wrap(C, tree(300, 700, 100, C) + tree(1200, 700, 110, C) + h.body + body, diyas(range(540, 1060, 52), 696), wins + h.wins);
  },
  /* Sindhi: riverside temple with a boat-and-lamp jetty */
  riverTemple: (C) => {
    const body = `<rect x="660" y="540" width="280" height="160" fill="${C.house}" stroke="${C.houseD}" stroke-width="3"/>${dome(800, 540, 190, 150, C.house, C.gold, C)}${dome(690, 540, 60, 70, C.house, C.gold, C)}${dome(910, 540, 60, 70, C.house, C.gold, C)}${flag(945, 520, 130, C, C.flowerC)}${flag(630, 700, 230, C)}`;
    const h = merge([house(C, 60, 220, 140, { roof: 'flat' }), house(C, 1310, 220, 160, { roof: 'flat' }), house(C, 320, 170, 110, { roof: 'flat' })]);
    return wrap(C, palm(540, 700, 250, 24, C) + palm(1130, 700, 280, -26, C) + h.body + body, diyas(range(560, 1040, 44), 694), range(700, 900, 66).map((x) => `<path d="${arched(x, 600, 40, 90)}"/>`).join('') + h.wins);
  },
  /* Mithila village with painted walls */
  mithila: (C) => {
    const h = merge([house(C, 40, 230, 150, { roof: 'thatch' }), house(C, 320, 200, 130, { roof: 'thatch' }), house(C, 680, 240, 190, { roof: 'thatch', roofH: 90 }), house(C, 1100, 200, 130, { roof: 'thatch' }), house(C, 1350, 220, 160, { roof: 'thatch' })]);
    const painting = [[60, 680], [340, 670], [700, 660], [840, 660], [1120, 670], [1370, 680]].map(([x, y]) => `<g stroke="${C.ink}" stroke-width="2"><path d="M${x} ${y} q30 -22 60 0 q-30 22 -60 0z M${x + 60} ${y} l18 -12 v24z" fill="${C.flowerC}"/><circle cx="${x + 16}" cy="${y - 2}" r="4" fill="${C.white}"/></g>`).join('');
    return wrap(C, banana(560, 520, 700, true, C) + banana(1040, 540, 700, false, C) + palm(1580, 700, 300, -24, C) + h.body + painting, diyas([750, 790, 830], 612), h.wins);
  },
  /* Bengal: terracotta temple, para houses and a tram */
  terracotta: (C) => {
    const temple = `<rect x="660" y="540" width="280" height="160" fill="${C.stone}" stroke="${C.stoneD}" stroke-width="3"/><path d="M630 548 Q800 410 970 548 Q800 500 630 548Z" fill="${C.stoneD}"/><path d="M700 480 Q800 380 900 480 Q800 450 700 480Z" fill="${C.stone}" stroke="${C.stoneD}" stroke-width="3"/>${flag(800, 420, 74, C, C.flowerC)}
      ${range(674, 920, 28).map((x) => `<rect x="${x}" y="556" width="18" height="18" fill="none" stroke="${C.white}" stroke-width="2"/>`).join('')}`;
    const h = merge([house(C, 40, 230, 220, { roof: 'flat' }), house(C, 300, 200, 170, { roof: 'flat', wall: '#d9b58a' }), house(C, 1330, 230, 240, { roof: 'flat', wall: '#d9b58a' })]);
    const tram = `<g><rect x="1050" y="590" width="240" height="92" rx="18" fill="#2f7a63" stroke="#1c4d3f" stroke-width="3"/><rect x="1050" y="590" width="240" height="16" fill="${C.white}"/>${range(1068, 1250, 44).map((x) => `<rect x="${x}" y="618" width="30" height="30" fill="#e8f6ff"/>`).join('')}<circle cx="1095" cy="690" r="12" fill="#222"/><circle cx="1245" cy="690" r="12" fill="#222"/><path d="M1170 590 l20 -44 h30" stroke="#333" stroke-width="3" fill="none"/></g>`;
    return wrap(C, palm(560, 700, 260, -20, C) + h.body + temple + tram, diyas(range(690, 930, 40), 694), `<path d="${arched(800, 590, 70, 110)}"/>` + h.wins);
  },
  /* Tamil: a tall painted gopuram */
  gopuram: (C) => {
    const colors = ['#d4443c', '#2f8f6b', '#2f6fbf', '#e0a21c', '#b0409a'];
    const g = shikhara(C, 800, 700, 7, 270, '#f0c987', '#e8b06a', { th: 38, taper: 26, colors, barrel: true });
    const h = merge([house(C, 40, 240, 130, { tile: 'tt' }), house(C, 310, 190, 110, { tile: 'tt', roofH: 52 }), house(C, 1120, 190, 110, { tile: 'tt', roofH: 52 }), house(C, 1340, 230, 140, { tile: 'tt' })]);
    return wrap(C, tiles(C, 'tt') + palm(560, 700, 290, 22, C) + palm(1050, 700, 270, -22, C) + h.body + g, diyas(range(660, 940, 40), 694), h.wins);
  },
  /* Andhra / Telangana village with a small gopuram */
  teluguVillage: (C) => {
    const colors = ['#d4443c', '#2f8f6b', '#e0a21c'];
    const h = merge([house(C, 60, 220, 140, { tile: 'tg' }), house(C, 300, 180, 120, { roof: 'thatch' }), house(C, 1110, 180, 120, { roof: 'thatch' }), house(C, 1320, 230, 150, { tile: 'tg' })]);
    return wrap(C, tiles(C, 'tg') + palm(520, 700, 320, 30, C) + palm(1060, 700, 330, -30, C) + palm(20, 700, 260, 20, C) + h.body + shikhara(C, 800, 700, 4, 200, '#f4d79a', '#ecb665', { th: 40, taper: 32, colors, barrel: true }) + banana(620, 590, 700, true, C) + banana(985, 590, 700, false, C), diyas([760, 800, 840], 694), h.wins);
  },
  /* Mysore: garden pavilion with domes */
  mysore: (C) => {
    const pav = `<rect x="560" y="520" width="480" height="180" fill="${C.house}" stroke="${C.houseD}" stroke-width="3"/><rect x="540" y="506" width="520" height="16" fill="${C.roof}"/>${dome(800, 506, 140, 130, C.roof, C.gold, C)}${dome(620, 506, 80, 74, C.roof, C.gold, C)}${dome(980, 506, 80, 74, C.roof, C.gold, C)}`;
    const wins = range(595, 1010, 82).map((x) => `<path d="${arched(x, 560, 58, 130)}"/>`).join('');
    const hedge = range(20, 1590, 56).map((x, i) => `<circle cx="${x}" cy="704" r="${26 + (i % 3) * 5}" fill="${i % 2 ? C.leaf : C.leafD}"/><circle cx="${x}" cy="686" r="4" fill="${C.white}"/>`).join('');
    return wrap(C, tree(380, 690, 120, C) + tree(1230, 690, 120, C) + palm(60, 700, 300, 20, C) + palm(1560, 700, 300, -22, C) + pav + hedge, diyas(range(580, 1020, 44), 512), wins);
  },
  /* Kerala: sloped temple roofs, a houseboat and a nilavilakku */
  keralaTemple: (C) => {
    const temple = `<rect x="680" y="580" width="240" height="120" fill="${C.house}" stroke="${C.houseD}" stroke-width="3"/><path d="M610 592 L700 506 H900 L990 592Z" fill="url(#tm)" stroke="${C.roofD}" stroke-width="4"/><path d="M680 510 L740 444 H860 L920 510Z" fill="url(#tm)" stroke="${C.roofD}" stroke-width="4"/>${flag(800, 444, 70, C, C.gold)}`;
    const boat = `<g><path d="M1030 676 q110 52 270 0 l-26 40 q-110 22 -218 0z" fill="${C.wood}" stroke="${C.woodD}" stroke-width="3"/><path d="M1080 676 q76 -80 170 0z" fill="#c8a45a" stroke="#8a6a26" stroke-width="3"/><rect x="1130" y="650" width="26" height="20" fill="${C.woodD}"/><rect x="1180" y="650" width="26" height="20" fill="${C.woodD}"/></g>`;
    return wrap(C, tiles(C, 'tm') + palm(430, 700, 340, 40, C) + palm(560, 700, 260, -26, C) + palm(1480, 700, 330, -40, C) + palm(40, 700, 300, 24, C) + temple + boat, diyas(range(700, 900, 33), 576), `<path d="${arched(800, 610, 60, 90)}"/>`);
  },
};
