/* Shared SVG primitives. Every generator returns a string. */
let n = 0;
export const uid = (p = 'u') => `${p}${++n}`;

export const rnd = (a, b) => a + Math.random() * (b - a);
export const range = (from, to, step) => { const out = []; for (let v = from; v <= to; v += step) out.push(v); return out; };
export const svg = (viewBox, body, extra = '') => `<svg viewBox="${viewBox}" ${extra}>${body}</svg>`;
export const scene = (body, extra = '') => svg('0 0 1600 900', body, `preserveAspectRatio="xMidYMax slice" ${extra}`);

export function marigoldString(x, y, len, r, C, colors = [C.flowerA, C.flowerA, C.flowerB]) {
  let s = '';
  for (let i = 0; i < len; i++) s += `<circle cx="${x}" cy="${y + i * r * 1.7}" r="${r}" fill="${colors[i % colors.length]}" stroke="#00000022" stroke-width="1"/>`;
  return s + `<path d="M${x} ${y + len * r * 1.7 - 4} q-6 14 0 22 q6 -8 0 -22" fill="${C.leaf}"/>`;
}

export function leafRow(x0, x1, y, step, len, C) {
  return range(x0, x1, step).map((x, i) => `<path d="M${x} ${y} q-8 ${len / 2} 0 ${len} q8 -${len / 2} 0 -${len}" fill="${i % 2 ? C.leaf : C.leafD}"/>`).join('');
}

export function swag(width, y, depth, spans, C, r = 8) {
  let s = '';
  const w = width / spans;
  for (let k = 0; k < spans; k++) for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    s += `<circle cx="${(k + t) * w}" cy="${y + Math.sin(t * Math.PI) * depth}" r="${r}" fill="${i % 2 ? C.flowerB : C.flowerA}" stroke="#00000022" stroke-width="1"/>`;
  }
  return s;
}

export function palm(x, base, h, lean, C) {
  const tx = x + lean, ty = base - h;
  let fr = '';
  [-160, -130, -100, -70, -40, -15, 15].forEach((a, i) => {
    const r = (a * Math.PI) / 180, L = 110 + (i % 2) * 20;
    const ex = tx + Math.cos(r) * L, ey = ty + Math.sin(r) * L * 0.55 + 46;
    const mx = tx + Math.cos(r) * L * 0.5, my = ty + Math.sin(r) * L * 0.5 - 12;
    fr += `<path d="M${tx} ${ty} Q${mx} ${my - 14} ${ex} ${ey} Q${mx} ${my + 10} ${tx} ${ty}Z" fill="${i % 2 ? C.leaf : C.leafD}"/>`;
  });
  const trunk = `M${x} ${base} Q${x + lean * 0.2} ${base - h * 0.5} ${tx} ${ty}`;
  return `<g><path d="${trunk}" stroke="#7a5536" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="${trunk}" stroke="#5e3f26" stroke-width="13" fill="none" stroke-dasharray="2 14"/>${fr}
    <g fill="#6b4a1e"><circle cx="${tx - 7}" cy="${ty + 10}" r="7"/><circle cx="${tx + 7}" cy="${ty + 11}" r="7"/><circle cx="${tx}" cy="${ty + 18}" r="7"/></g></g>`;
}

export function banana(x, top, base, flip, C) {
  const f = flip ? -1 : 1;
  const leaf = (ang, L) => {
    const r = (ang * Math.PI) / 180, ex = x + Math.cos(r) * L * f, ey = top + Math.sin(r) * L;
    return `<path d="M${x} ${top} Q${x + (ex - x) * 0.5} ${top + (ey - top) * 0.5 - 30} ${ex} ${ey} Q${x + (ex - x) * 0.6} ${top + (ey - top) * 0.6 + 14} ${x} ${top}Z" fill="${C.leaf}" stroke="${C.leafD}" stroke-width="2"/>
      <path d="M${x} ${top} Q${x + (ex - x) * 0.5} ${top + (ey - top) * 0.5 - 18} ${ex} ${ey}" stroke="${C.leafD}" stroke-width="2" fill="none"/>`;
  };
  return `<g><rect x="${x - 15}" y="${top}" width="30" height="${base - top}" rx="12" fill="#7fae4f"/><path d="M${x - 5} ${top + 10} V${base - 8} M${x + 6} ${top + 20} V${base - 12}" stroke="#5e8c37" stroke-width="3"/>
    ${leaf(-150, 150)}${leaf(-110, 130)}${leaf(-60, 140)}${leaf(-20, 120)}</g>`;
}

export function tree(x, base, r, C, fill = C.leaf) {
  return `<rect x="${x - r * 0.12}" y="${base - r}" width="${r * 0.24}" height="${r}" fill="#7a5536"/>
    <circle cx="${x}" cy="${base - r * 1.25}" r="${r * 0.75}" fill="${fill}"/><circle cx="${x - r * 0.55}" cy="${base - r}" r="${r * 0.5}" fill="${fill}"/>
    <circle cx="${x + r * 0.55}" cy="${base - r}" r="${r * 0.5}" fill="${C.leafD}"/>`;
}

export const dome = (x, y, w, h, fill, stroke = '#fff6', C) =>
  `<path d="M${x - w / 2} ${y} C${x - w / 2 - w * 0.08} ${y - h * 0.7} ${x - w * 0.12} ${y - h * 0.82} ${x} ${y - h} C${x + w * 0.12} ${y - h * 0.82} ${x + w / 2 + w * 0.08} ${y - h * 0.7} ${x + w / 2} ${y}Z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
   <path d="M${x} ${y - h} v${-h * 0.22}" stroke="${C ? C.gold : '#d9a93f'}" stroke-width="3"/><circle cx="${x}" cy="${y - h * 1.24}" r="${Math.max(3, w * 0.04)}" fill="${C ? C.gold : '#d9a93f'}"/>`;

export function chhatri(x, y, s, fill, C) {
  const w = 40 * s, h = 34 * s;
  return `<g><rect x="${x - w / 2}" y="${y - 6 * s}" width="${w}" height="${6 * s}" fill="${fill}"/>
    <rect x="${x - w / 2 + 3 * s}" y="${y - h}" width="${4 * s}" height="${h - 6 * s}" fill="${fill}"/><rect x="${x + w / 2 - 7 * s}" y="${y - h}" width="${4 * s}" height="${h - 6 * s}" fill="${fill}"/>
    <rect x="${x - w / 2 - 3 * s}" y="${y - h - 5 * s}" width="${w + 6 * s}" height="${5 * s}" fill="${C.white}"/>
    <path d="M${x - w / 2} ${y - h - 5 * s} Q${x - w / 2} ${y - h - 32 * s} ${x} ${y - h - 36 * s} Q${x + w / 2} ${y - h - 32 * s} ${x + w / 2} ${y - h - 5 * s}Z" fill="${fill}" stroke="${C.white}" stroke-width="${1.5 * s}"/>
    <line x1="${x}" y1="${y - h - 36 * s}" x2="${x}" y2="${y - h - 48 * s}" stroke="${C.gold}" stroke-width="${2.5 * s}"/><circle cx="${x}" cy="${y - h - 49 * s}" r="${2.5 * s}" fill="${C.gold}"/></g>`;
}

export const flag = (x, base, h, C, color = C.saffron) =>
  `<path d="M${x} ${base} V${base - h}" stroke="${C.gold}" stroke-width="4"/><path d="M${x} ${base - h} L${x + 44} ${base - h + 12} L${x} ${base - h + 26}Z" fill="${color}"/><circle cx="${x}" cy="${base - h - 4}" r="5" fill="${C.gold}"/>`;

/* A hanging star lantern (akashkandil), brass lamp, or bell. viewBox 0 0 100 300 */
export function hanger(kind, C) {
  const cord = `<line x1="50" y1="0" x2="50" y2="150" stroke="${C.woodD}" stroke-width="2"/>`;
  const tails = (c) => `<path d="M38 222 l-4 40 M50 224 l0 46 M62 222 l4 40" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`;
  const art = {
    kandil: `<path d="M50 146 l14 26 l30 4 l-22 20 l6 30 l-28 -14 l-28 14 l6 -30 l-22 -20 l30 -4z" fill="${C.saffron}" stroke="${C.flowerC}" stroke-width="3"/><circle cx="50" cy="190" r="10" fill="#ffe28a"/>${tails(C.flowerC)}`,
    lamp: `<path d="M50 140 q-6 12 0 18 q6 -6 0 -18" fill="#ffb21e"/><path d="M26 166 q24 34 48 0 q-24 10 -48 0z" fill="${C.gold}" stroke="#8a6110" stroke-width="2"/><path d="M34 160 H66" stroke="#8a6110" stroke-width="4"/><circle cx="50" cy="152" r="12" fill="#ffe28a" opacity=".55"/><path d="M50 184 V210" stroke="${C.gold}" stroke-width="3"/><circle cx="50" cy="216" r="7" fill="${C.gold}"/>`,
    bell: `<path d="M28 202 q0 -50 22 -54 q22 4 22 54z" fill="${C.gold}" stroke="#8a6110" stroke-width="2.5"/><rect x="22" y="200" width="56" height="8" rx="4" fill="${C.gold}"/><circle cx="50" cy="220" r="8" fill="#8a6110"/>`,
    lantern: `<ellipse cx="50" cy="188" rx="30" ry="40" fill="${C.flowerC}"/><path d="M50 148 v80 M32 156 q-10 32 0 64 M68 156 q10 32 0 64" stroke="${C.accentL}" stroke-width="2" fill="none"/><rect x="38" y="144" width="24" height="8" fill="${C.gold}"/><rect x="38" y="224" width="24" height="8" fill="${C.gold}"/><circle cx="50" cy="188" r="9" fill="#ffe28a" opacity=".8"/>${tails(C.gold)}`,
    jasmine: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<circle cx="${50 + (i % 2 ? 6 : -6)}" cy="${150 + i * 11}" r="8" fill="${C.white}" stroke="#cfc9a8"/>`).join('') + `<circle cx="50" cy="268" r="9" fill="${C.flowerC}"/>`,
    mirror: `<path d="M50 150 l30 36 l-30 36 l-30 -36z" fill="${C.flowerC}" stroke="${C.accentL}" stroke-width="3"/><circle cx="50" cy="186" r="12" fill="#e9f6ff" stroke="${C.gold}" stroke-width="3"/>${tails(C.leaf)}`,
  };
  return svg('0 0 100 300', cord + (art[kind] || art.kandil), 'aria-hidden="true"');
}

/* Floor pattern: rangoli / kolam / alpana / phulkari / madhubani / pookalam. Centre (cx, cy), flattened by ry. */
export function floorArt(kind, cx, cy, R, C, ry = 0.24) {
  const ring = (rad, num, ex, ey, cols) => Array.from({ length: num }, (_, k) => {
    const a = (k / num) * Math.PI * 2, x = Math.cos(a) * rad, y = Math.sin(a) * rad;
    return `<ellipse cx="${x}" cy="${y}" rx="${ex}" ry="${ey}" transform="rotate(${(a * 180) / Math.PI} ${x} ${y})" fill="${cols[k % cols.length]}"/>`;
  }).join('');
  let body = '';
  if (kind === 'kolam') {
    body = `<circle r="${R}" fill="#00000010"/><g fill="none" stroke="${C.white}" stroke-width="3">`;
    for (let k = 0; k < 8; k++) body += `<path d="M0 0 C${R * 0.5} ${-R * 0.45} ${R} ${-R * 0.18} ${R * 0.92} 0 C${R} ${R * 0.18} ${R * 0.5} ${R * 0.45} 0 0Z" transform="rotate(${k * 45})"/>`;
    body += `<circle r="${R * 0.62}"/></g><g fill="${C.white}">${Array.from({ length: 16 }, (_, k) => `<circle cx="${Math.cos(k / 16 * 6.283) * R * 0.78}" cy="${Math.sin(k / 16 * 6.283) * R * 0.78}" r="4"/>`).join('')}</g><circle r="${R * 0.1}" fill="${C.flowerC}"/>`;
  } else if (kind === 'alpana') {
    body = `<circle r="${R}" fill="${C.flowerC}"/><g fill="none" stroke="${C.white}" stroke-width="4"><circle r="${R * 0.92}"/><circle r="${R * 0.55}"/><circle r="${R * 0.2}"/></g>${ring(R * 0.74, 20, R * 0.14, R * 0.055, [C.white])}${ring(R * 0.38, 10, R * 0.13, R * 0.06, [C.white])}<circle r="${R * 0.09}" fill="${C.white}"/>`;
  } else if (kind === 'pookalam') {
    body = `<circle r="${R}" fill="${C.leafD}"/>${ring(R * 0.8, 28, R * 0.16, R * 0.08, [C.flowerA, C.flowerB])}${ring(R * 0.52, 18, R * 0.16, R * 0.08, [C.white, C.flowerC])}${ring(R * 0.27, 10, R * 0.14, R * 0.07, [C.flowerB])}<circle r="${R * 0.12}" fill="${C.flowerC}"/>`;
  } else if (kind === 'madhubani') {
    body = `<circle r="${R}" fill="${C.white}" stroke="${C.ink}" stroke-width="4"/><circle r="${R * 0.86}" fill="none" stroke="${C.ink}" stroke-width="2" stroke-dasharray="3 6"/>${ring(R * 0.62, 12, R * 0.22, R * 0.09, [C.flowerC, C.flowerB])}<g fill="none" stroke="${C.ink}" stroke-width="2">${ring(R * 0.62, 12, R * 0.22, R * 0.09, ['none'])}</g>${ring(R * 0.28, 8, R * 0.13, R * 0.06, [C.leafD])}<circle r="${R * 0.12}" fill="${C.flowerC}" stroke="${C.ink}" stroke-width="3"/>`;
  } else {
    body = `<circle r="${R}" fill="${C.white}" opacity=".88"/><circle r="${R * 0.94}" fill="none" stroke="${C.primary}" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>${ring(R * 0.74, 20, R * 0.15, R * 0.055, [C.flowerC, C.flowerA])}${ring(R * 0.46, 14, R * 0.15, R * 0.065, [C.green, C.flowerB])}${ring(R * 0.24, 10, R * 0.11, R * 0.05, [C.rose, C.flowerA])}<circle r="${R * 0.1}" fill="${C.primary}"/>`;
  }
  return `<g transform="translate(${cx} ${cy}) scale(1 ${ry})">${body}</g>`;
}

/* Arch opening outline. Returns the path and the apex y. Types: cusped, scallop, round, pointed, gopuram, ogee, flat. */
export function archPath({ type = 'cusped', L = 370, R = 1230, spring = 600, bottom = 900, apex = 130 }) {
  const cx = (L + R) / 2, half = cx - L;
  if (type === 'round') return { d: `M${L} ${bottom} V${spring} C${L} ${apex - 40} ${R} ${apex - 40} ${R} ${spring} V${bottom}Z`, apex: spring - (spring - apex + 40) * 0.75 };
  if (type === 'pointed') return { d: `M${L} ${bottom} V${spring} C${L} ${spring - 270} ${cx - 150} ${apex + 80} ${cx} ${apex} C${cx + 150} ${apex + 80} ${R} ${spring - 270} ${R} ${spring} V${bottom}Z`, apex };
  if (type === 'ogee') return { d: `M${L} ${bottom} V${spring} C${L} ${spring - 330} ${cx - 190} ${apex + 150} ${cx - 120} ${apex + 100} Q${cx - 30} ${apex + 60} ${cx} ${apex} Q${cx + 30} ${apex + 60} ${cx + 120} ${apex + 100} C${cx + 190} ${apex + 150} ${R} ${spring - 330} ${R} ${spring} V${bottom}Z`, apex };
  if (type === 'flat') return { d: `M${L} ${bottom} V${apex + 150} Q${L} ${apex + 80} ${L + 70} ${apex + 80} H${R - 70} Q${R} ${apex + 80} ${R} ${apex + 150} V${bottom}Z`, apex: apex + 80 };
  if (type === 'gopuram') {
    let d = `M${L} ${bottom} V${spring}`;
    const steps = 5, sw = (half - 110) / steps, sh = (spring - apex - 90) / steps;
    for (let i = 1; i <= steps; i++) d += ` h${sw} v${-sh}`;
    d += ` Q${cx} ${apex - 40} ${R - half + 110} ${apex + 90}`;
    for (let i = 1; i <= steps; i++) d += ` v${sh} h${sw}`;
    return { d: d + ` V${bottom}Z`, apex: apex + 25 };
  }
  const pts = [], num = 8;
  if (type === 'scallop') {
    for (let i = 0; i <= num; i++) { const t = i / num; pts.push([L + half * (1 - Math.cos((t * Math.PI) / 2)), spring - (spring - apex) * Math.sin((t * Math.PI) / 2)]); }
  } else {
    const rho = half * 1.08, phiEnd = Math.acos((half - rho) / rho);
    const lift = spring - rho * Math.sin(phiEnd);
    for (let i = 0; i <= num; i++) {
      const phi = Math.PI - (Math.PI - phiEnd) * (i / num);
      const y = spring - rho * Math.sin(phi);
      pts.push([L + rho + rho * Math.cos(phi), spring - (spring - y) * ((spring - apex) / (spring - lift))]);
    }
  }
  for (let i = num - 1; i >= 0; i--) pts.push([2 * cx - pts[i][0], pts[i][1]]);
  let d = `M${L} ${bottom} L${L} ${spring}`;
  for (let i = 1; i < pts.length; i++) {
    const [x, y] = pts[i], [px, py] = pts[i - 1];
    const r = Math.hypot(x - px, y - py) * 0.6;
    d += ` A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return { d: d + ` L${R} ${bottom}Z`, apex: pts[num][1] };
}
