/* Card cover motifs and small event icons. */
import { range } from '../kit.js';

/* ---------- medallion symbols, centred on (160, 146) ---------- */
export const medallions = {
  ganesha: (C) => `<g fill="#c9962e"><path d="M150 124 L160 108 L170 124Z"/><circle cx="160" cy="106" r="2.5"/><ellipse cx="160" cy="136" rx="12" ry="11"/><ellipse cx="145" cy="138" rx="8" ry="11"/><ellipse cx="175" cy="138" rx="8" ry="11"/><ellipse cx="160" cy="162" rx="12" ry="9"/></g>
    <path d="M160 142 C160 152 168 156 164 164 C162 168 156 166 158 160" stroke="#c9962e" stroke-width="6" fill="none" stroke-linecap="round"/><g fill="#fffdf6"><circle cx="155" cy="134" r="1.6"/><circle cx="165" cy="134" r="1.6"/></g><path d="M152 127 h16" stroke="#fffdf6" stroke-width="1.2"/><path d="M150 170 q10 6 20 0" stroke="#c9962e" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  onkar: () => `<text x="160" y="161" text-anchor="middle" font-family="'Mukta Mahee', 'Noto Serif Gurmukhi', serif" font-size="42" font-weight="700" fill="#c9962e">ੴ</text>`,
  shankha: (C) => `<g><path d="M140 150 C136 128 158 116 174 126 C188 136 186 158 170 168 L142 178 C150 166 142 162 140 150Z" fill="#fffaf0" stroke="#c9962e" stroke-width="3"/><path d="M150 146 C150 134 164 128 172 136 C178 144 172 154 164 152 C158 150 158 142 164 142" fill="none" stroke="#c9962e" stroke-width="2.4"/><path d="M168 124 l12 -10 M148 170 q12 -2 20 -8" stroke="#c9962e" stroke-width="2.4" fill="none"/><path d="M136 120 q-4 14 2 22 M130 126 q-4 12 0 20" stroke="${C.cardMaroon}" stroke-width="2" fill="none"/></g>`,
  lamp: () => `<g fill="#c9962e"><path d="M142 176 q18 -14 36 0z"/><rect x="156" y="140" width="8" height="32"/><ellipse cx="160" cy="156" rx="9" ry="4"/><path d="M134 136 q26 18 52 0 q-26 7 -52 0z"/><path d="M160 122 v-4"/></g>${[142, 160, 178].map((x) => `<path d="M${x} 134 q-6 -9 0 -18 q7 10 0 18" fill="#f58b00"/><path d="M${x} 132 q-3 -4 0 -9 q3 5 0 9" fill="#ffd54a"/>`).join('')}`,
};

/* ---------- jaali (lattice) fill inside the arch ---------- */
export function jaali(kind, id, C) {
  const bg = `<rect width="24" height="32" fill="${C.card}"/>`, f = C.cardJaali, d = C.cardJaaliD, g = C.cardGold;
  const art = {
    ogee: `<path d="M12 3 C20 9 20 15 12 21 C4 15 4 9 12 3Z" fill="${f}" stroke="${g}" stroke-width=".8"/><path d="M12 8 l3 4 l-3 4 l-3 -4z" fill="${d}"/><path d="M0 19 C8 25 8 31 0 37 M24 19 C16 25 16 31 24 37" fill="${f}" stroke="${g}" stroke-width=".8"/>`,
    mirror: `<path d="M12 2 L22 16 L12 30 L2 16Z" fill="${f}" stroke="${g}" stroke-width=".8"/><circle cx="12" cy="16" r="4" fill="#eef8ff" stroke="${d}" stroke-width="1.4"/><circle cx="0" cy="0" r="2" fill="${d}"/><circle cx="24" cy="32" r="2" fill="${d}"/>`,
    kolam: `<path d="M12 4 Q22 16 12 28 Q2 16 12 4Z M0 16 Q12 6 24 16 Q12 26 0 16Z" fill="none" stroke="${d}" stroke-width="1"/><circle cx="12" cy="16" r="2" fill="${g}"/><g fill="${d}"><circle cx="0" cy="0" r="1.6"/><circle cx="24" cy="0" r="1.6"/><circle cx="0" cy="32" r="1.6"/><circle cx="24" cy="32" r="1.6"/></g>`,
    scales: `<g fill="${f}" stroke="${d}" stroke-width=".9"><path d="M0 16 a12 12 0 0 0 24 0z"/><path d="M-12 32 a12 12 0 0 0 24 0z M12 32 a12 12 0 0 0 24 0z"/><path d="M-12 0 a12 12 0 0 0 24 0z M12 0 a12 12 0 0 0 24 0z"/></g>`,
    phulkari: `<path d="M12 4 L22 16 L12 28 L2 16Z" fill="${f}"/><path d="M12 10 L17 16 L12 22 L7 16Z" fill="${d}"/><path d="M0 0 l5 7 l-5 7 M24 0 l-5 7 l5 7 M0 32 l5 -7 M24 32 l-5 -7" stroke="${g}" stroke-width="1.2" fill="none"/>`,
    flowers: `<g fill="${f}" stroke="${d}" stroke-width=".7"><circle cx="12" cy="10" r="4.5"/><circle cx="12" cy="22" r="4.5"/><circle cx="6" cy="16" r="4.5"/><circle cx="18" cy="16" r="4.5"/></g><circle cx="12" cy="16" r="3" fill="${g}"/>`,
  };
  return `<pattern id="${id}" width="24" height="32" patternUnits="userSpaceOnUse">${bg}${art[kind] || art.ogee}</pattern>`;
}

/* ---------- flanking pair: drawn in a 130x100 box facing right ---------- */
export const flanks = {
  elephant: (C) => `<g fill="#3d6e8c"><rect x="26" y="58" width="15" height="34" rx="6"/><rect x="72" y="58" width="15" height="34" rx="6"/></g><ellipse cx="56" cy="52" rx="44" ry="30" fill="#4f88a8"/><g fill="#4f88a8"><rect x="18" y="62" width="15" height="34" rx="6"/><rect x="62" y="62" width="15" height="34" rx="6"/></g><g fill="#f3e3c3"><rect x="17" y="90" width="17" height="7" rx="3"/><rect x="61" y="90" width="17" height="7" rx="3"/></g>
    <path d="M24 26 Q56 16 88 26 L91 70 Q56 80 21 70Z" fill="#d7352d" stroke="#e2b54a" stroke-width="3"/><path d="M34 32 Q56 26 78 32 L79 62 Q56 68 33 62Z" fill="#f6efd8" stroke="#e2b54a" stroke-width="1.5"/><g fill="#e86f8f"><circle cx="46" cy="42" r="2.6"/><circle cx="62" cy="48" r="2.6"/><circle cx="52" cy="56" r="2.6"/><circle cx="68" cy="38" r="2.6"/></g><g fill="#e2b54a">${range(26, 86, 10).map((x, i) => `<circle cx="${x}" cy="${72 + Math.sin((i / 6) * Math.PI) * 6}" r="2.2"/>`).join('')}</g>
    <circle cx="98" cy="38" r="22" fill="#4f88a8"/><path d="M86 22 C72 26 72 54 86 58 C94 52 96 28 86 22Z" fill="#3d6e8c"/><path d="M110 48 C124 54 128 36 122 22 C119 14 126 8 130 14" stroke="#4f88a8" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M107 52 q6 6 12 2" stroke="#fffaf0" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M92 18 Q102 15 110 22 L104 36 Q98 38 94 34Z" fill="#d7352d" stroke="#e2b54a" stroke-width="1.5"/><circle cx="106" cy="38" r="2.6" fill="#1b1b1b"/><circle cx="107" cy="37" r=".9" fill="#fff"/>`,
  peacock: (C) => `${range(0, 6, 1).map((i) => { const a = (150 + i * 22) * Math.PI / 180, x = 54 + Math.cos(a) * 46, y = 62 + Math.sin(a) * 46; return `<path d="M54 66 L${x} ${y}" stroke="#2f8f6b" stroke-width="9" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="9" fill="#2f8f6b"/><circle cx="${x}" cy="${y}" r="5.5" fill="#e0a21c"/><circle cx="${x}" cy="${y}" r="2.8" fill="#1f4fa0"/>`; }).join('')}
    <path d="M44 66 C48 88 86 90 88 68 C90 52 78 44 82 30 C85 18 98 18 100 28 C102 38 96 48 100 62 C104 84 80 96 62 92 C50 88 42 76 44 66Z" fill="#1f5fb0"/><circle cx="92" cy="26" r="10" fill="#1f5fb0"/><circle cx="95" cy="24" r="2.4" fill="#fff"/><circle cx="96" cy="24" r="1.2" fill="#111"/><path d="M101 26 l13 4 l-13 4z" fill="#e0a21c"/><path d="M90 16 l-5 -12 M93 16 v-13 M96 17 l6 -11" stroke="#2f8f6b" stroke-width="1.6"/><circle cx="85" cy="3" r="2.4" fill="#1f5fb0"/><circle cx="93" cy="2" r="2.4" fill="#1f5fb0"/><circle cx="103" cy="5" r="2.4" fill="#1f5fb0"/><path d="M64 92 v8 M78 92 v8" stroke="#a0652a" stroke-width="3"/>`,
  parrot: (C) => `<path d="M20 84 Q60 74 112 82" stroke="#8a5a2a" stroke-width="5" fill="none"/>${[34, 56, 96].map((x) => `<path d="M${x} 82 q-4 16 8 18 q6 -12 -8 -18" fill="#3f8f4a"/>`).join('')}<path d="M54 76 C40 68 38 46 54 34 C70 22 92 30 90 48 C88 66 72 80 54 76Z" fill="#37a35a"/><path d="M48 66 C30 72 16 90 8 98 C28 94 46 86 60 74Z" fill="#2c8547"/><path d="M56 46 C66 44 76 54 74 66 C62 66 54 58 56 46Z" fill="#2c8547"/><circle cx="82" cy="36" r="17" fill="#43b866"/><path d="M92 30 q22 4 12 22 q-2 -10 -14 -10z" fill="#d7352d"/><circle cx="85" cy="32" r="3" fill="#fff"/><circle cx="86" cy="32" r="1.6" fill="#111"/><path d="M70 48 q14 6 26 -4" stroke="#d7352d" stroke-width="2.6" fill="none"/>`,
  fish: (C) => `${[[0, 18, 1], [10, 58, 0.82]].map(([dx, dy, s]) => `<g transform="translate(${dx} ${dy}) scale(${s})"><path d="M20 22 C48 -4 88 0 108 22 C88 44 48 48 20 22Z" fill="${C.cardMaroon}" stroke="#c9962e" stroke-width="3"/><path d="M24 22 L2 4 C8 18 8 26 2 40Z" fill="#c9962e"/>${[48, 62, 76].map((x) => `<path d="M${x} 8 q14 14 0 28" stroke="#c9962e" stroke-width="2" fill="none"/>`).join('')}<circle cx="94" cy="18" r="5" fill="#fff"/><circle cx="95" cy="18" r="2.4" fill="#111"/></g>`).join('')}<path d="M6 96 q14 -8 28 0 q14 8 28 0 q14 -8 28 0 q14 8 28 0" stroke="#3f9b94" stroke-width="2.4" fill="none"/>`,
  drum: (C) => `<g transform="rotate(-14 64 60)"><rect x="30" y="36" width="70" height="52" rx="8" fill="#d7352d"/><ellipse cx="30" cy="62" rx="10" ry="26" fill="#efe0bd" stroke="#8a5a2a" stroke-width="3"/><ellipse cx="100" cy="62" rx="10" ry="26" fill="#efe0bd" stroke="#8a5a2a" stroke-width="3"/><path d="M34 38 H98 M34 86 H98" stroke="#e2a400" stroke-width="4"/><path d="M40 40 l14 44 l14 -44 l14 44 l12 -44" stroke="#fff3d6" stroke-width="2" fill="none"/></g><path d="M62 8 L96 40 M100 6 L76 38" stroke="#8a5a2a" stroke-width="5" stroke-linecap="round"/><circle cx="58" cy="6" r="5" fill="#e2a400"/><circle cx="104" cy="4" r="5" fill="#e2a400"/>`,
  lamp: (C) => `<g fill="#c9962e"><path d="M36 96 q28 -22 56 0z"/><rect x="59" y="42" width="10" height="46"/><ellipse cx="64" cy="64" rx="14" ry="5"/><path d="M28 38 q36 28 72 0 q-36 10 -72 0z"/></g>${[40, 64, 88].map((x) => `<path d="M${x} 36 q-8 -12 0 -26 q9 14 0 26" fill="#f58b00"/><path d="M${x} 34 q-4 -6 0 -13 q4 7 0 13" fill="#ffd54a"/>`).join('')}`,
  flowers: (C) => [[34, 70, 20], [70, 44, 24], [96, 76, 18]].map(([x, y, r]) => `<g>${range(0, 315, 45).map((a) => `<ellipse cx="${x}" cy="${y - r * 0.55}" rx="${r * 0.28}" ry="${r * 0.55}" fill="${C.cardJaali}" stroke="${C.cardJaaliD}" transform="rotate(${a} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="${r * 0.3}" fill="#e2a400"/></g>`).join('') + `<path d="M20 98 Q60 70 110 96" stroke="#3f8f4a" stroke-width="3" fill="none"/>`,
};

/* ---------- bottom border: 320 wide, 32 tall, drawn at y = 0 ---------- */
export function border(kind, C) {
  const g = C.cardGold, m = C.cardMaroon;
  const lotus = (x, c = '#f29bb0', c2 = '#ec7f9c') => `<g transform="translate(${x} 5)"><path d="M11 2 Q15 9 11 16 Q7 9 11 2Z" fill="${c}"/><path d="M11 16 Q3 14 2 6 Q9 8 11 16Z M11 16 Q19 14 20 6 Q13 8 11 16Z" fill="${c2}"/><path d="M2 19 H20 M11 19 v8" stroke="#6fa86a" stroke-width="1.8"/></g>`;
  const rep = (step, fn, from = 4) => range(from, 320 - step + from, step).map(fn).join('');
  const arts = {
    lotus: () => ['#e4efdb', rep(26, (x) => lotus(x))],
    mirror: () => [m, rep(26, (x, i) => `<path d="M${x + 11} 3 l11 13 l-11 13 l-11 -13z" fill="${['#f2b705', '#2f8f6b', '#2f6fbf'][i % 3]}"/><circle cx="${x + 11}" cy="16" r="5" fill="#eef8ff" stroke="#fff" stroke-width="1.4"/>`)],
    camel: () => ['#f6e0c4', rep(64, (x) => `<g transform="translate(${x} 4)" fill="#a0652a"><path d="M4 20 q4 -12 12 -8 q6 -12 14 0 q6 2 8 -4 l2 -6 h6 l2 4 l-5 1 l-1 9 q-3 6 -10 5 l-1 7 h-3 l-1 -7 h-12 l-1 7 h-3 l-1 -8z"/></g>${lotus(x + 38)}`)],
    phulkari: () => [m, rep(22, (x, i) => `<path d="M${x} 28 L${x + 10} 4 L${x + 20} 28Z" fill="${['#f2b705', '#e4532c', '#2f8f6b'][i % 3]}"/><path d="M${x + 6} 28 L${x + 10} 16 L${x + 14} 28Z" fill="#fff4dc"/>`, 0)],
    marigold: () => ['#fff3d6', rep(20, (x, i) => `<circle cx="${x + 6}" cy="${i % 2 ? 13 : 19}" r="8" fill="${i % 2 ? '#f7c948' : '#f39c12'}" stroke="#d9771a"/><circle cx="${x + 6}" cy="${i % 2 ? 13 : 19}" r="3" fill="#e67e22"/>`, 2)],
    wave: () => ['#e0f2ef', `${[8, 17, 26].map((y, i) => `<path d="M0 ${y} ${range(0, 300, 40).map(() => 'q10 -9 20 0 q10 9 20 0').join(' ')}" stroke="${['#3f9b94', g, '#14606a'][i]}" stroke-width="2.4" fill="none"/>`).join('')}`],
    madhubani: () => ['#fffaf0', `<path d="M0 3 H320 M0 29 H320" stroke="#2b1a10" stroke-width="2.4"/>${rep(24, (x, i) => `<path d="M${x} 16 q10 -12 20 0 q-10 12 -20 0z" fill="${i % 2 ? '#e0a526' : '#b71c1c'}" stroke="#2b1a10" stroke-width="1.4"/><circle cx="${x + 10}" cy="16" r="2.6" fill="#2b1a10"/>`, 2)}`],
    alpana: () => [m, rep(32, (x) => `<g fill="none" stroke="#fff" stroke-width="1.6"><circle cx="${x + 12}" cy="16" r="9"/><circle cx="${x + 12}" cy="16" r="4"/><path d="M${x + 24} 16 q4 -9 8 0 q-4 9 -8 0z"/></g><circle cx="${x + 12}" cy="4" r="1.6" fill="#fff"/><circle cx="${x + 12}" cy="28" r="1.6" fill="#fff"/>`)],
    kolam: () => ['#e8f4d8', rep(30, (x) => `<path d="M${x + 12} 4 Q${x + 24} 16 ${x + 12} 28 Q${x} 16 ${x + 12} 4Z M${x} 16 Q${x + 12} 7 ${x + 24} 16 Q${x + 12} 25 ${x} 16Z" fill="none" stroke="${m}" stroke-width="1.4"/><circle cx="${x + 12}" cy="16" r="2.2" fill="${g}"/>`)],
    jasmine: () => ['#e3f0d9', `<path d="M0 16 H320" stroke="#3f8f4a" stroke-width="2"/>${rep(16, (x, i) => `<ellipse cx="${x + 4}" cy="${i % 2 ? 11 : 21}" rx="4.5" ry="7" fill="#fff" stroke="#bdb89a" transform="rotate(${i % 2 ? 30 : -30} ${x + 4} ${i % 2 ? 11 : 21})"/>`, 2)}`],
    kasavu: () => ['#fdf8e7', `<rect y="6" width="320" height="14" fill="${g}"/><rect y="23" width="320" height="4" fill="${g}"/>${rep(20, (x) => `<path d="M${x + 6} 7 l6 6 l-6 6 l-6 -6z" fill="${m}"/>`, 2)}`],
  };
  const [bg, art] = (arts[kind] || arts.lotus)();
  return `<rect width="320" height="32" fill="${bg}"/><path d="M0 0 H320" stroke="${g}" stroke-width="1.2"/>${art}`;
}

/* ---------- top hangings and side plants ---------- */
export function hangings(kind, C) {
  const xs = [18, 48, 92, 232, 262, 300], len = [56, 40, 34, 48, 60, 44];
  if (kind === 'vines') return xs.map((x, i) => `<path d="M${x} 0 V${len[i]}" stroke="#7fb07a" stroke-width="1.2"/>${range(14, len[i], 14).map((y, k) => `<ellipse cx="${x + (k % 2 ? 3 : -3)}" cy="${y}" rx="3" ry="5" fill="#7fb07a"/>`).join('')}`).join('') + [[34, 10], [30, 24], [36, 36], [70, 12], [74, 26], [110, 8], [214, 10], [210, 24], [246, 12], [282, 10], [286, 26], [280, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#f29bb0"/><circle cx="${x}" cy="${y}" r="1.8" fill="#e8678a"/>`).join('');
  if (kind === 'marigold' || kind === 'jasmine') {
    const white = kind === 'jasmine';
    return [14, 34, 56, 80, 104, 216, 240, 264, 286, 306].map((x, i) => range(0, 2 + ((i * 3) % 4), 1).map((k) => `<circle cx="${x}" cy="${8 + k * 11}" r="5.5" fill="${white ? (k % 3 === 2 ? C.cardMaroon : '#fff') : k % 3 === 2 ? '#f7c948' : '#f39c12'}" stroke="${white ? '#bdb89a' : '#d9771a'}"/>`).join('')).join('');
  }
  return range(0, 288, 32).map((x, i) => (x > 96 && x < 192 ? '' : `<path d="M${x} 0 L${x + 16} ${28 + (i % 2) * 10} L${x + 32} 0Z" fill="${['#f2b705', '#e4532c', '#2f8f6b', '#d81b78'][i % 4]}"/><circle cx="${x + 16}" cy="9" r="3" fill="#fff"/>`)).join('');
}

export function plants(kind) {
  const one = (x, y, s) => {
    if (kind === 'banana') return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M30 120 V42" stroke="#7fae4f" stroke-width="9"/>${[[-26, 8], [24, 2], [-18, -22], [20, -24]].map(([dx, dy]) => `<path d="M30 44 Q${30 + dx * 0.4} ${dy + 6} ${30 + dx} ${44 + dy} Q${30 + dx * 0.8} ${60 + dy} 30 44Z" fill="#5f9c3e"/>`).join('')}</g>`;
    if (kind === 'mustard') return `<g transform="translate(${x} ${y}) scale(${s})">${[12, 24, 36, 48].map((sx, i) => `<path d="M${sx} 120 Q${sx + 6} 80 ${sx - 4 + i * 4} ${30 + (i % 2) * 18}" stroke="#6f9a3a" stroke-width="2.4" fill="none"/>${[0, 8, -8].map((d) => `<circle cx="${sx - 4 + i * 4 + d}" cy="${30 + (i % 2) * 18 + Math.abs(d)}" r="5" fill="#f2c405"/>`).join('')}`).join('')}</g>`;
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M30 120 Q28 80 32 40" stroke="#9b7a52" stroke-width="5" fill="none"/><g fill="#6fa86a"><path d="M32 40 Q10 30 2 46 Q16 38 32 42Z"/><path d="M32 40 Q50 28 58 44 Q46 36 32 42Z"/><path d="M32 40 Q14 16 4 24 Q20 26 32 40Z"/><path d="M32 40 Q46 14 58 22 Q42 26 32 40Z"/><path d="M32 40 Q30 18 34 6 Q38 20 32 40Z"/></g><g fill="#4f8a50"><path d="M32 40 Q20 44 12 60 Q22 48 32 42Z"/><path d="M32 40 Q44 44 50 60 Q42 48 32 42Z"/></g></g>`;
  };
  return kind === 'none' ? '' : one(-2, 136, 0.93) + one(266, 136, 0.93) + one(4, 190, 0.72) + one(272, 190, 0.72);
}

/* ---------- event icons, viewBox 80x80 ---------- */
export function icon(kind, C) {
  const g = C.gold, p = C.primary, f = (x, y) => `<path d="M${x} ${y} q-6 -9 0 -18 q8 10 0 18" fill="#f58b00"/>`;
  const art = {
    ring: `<circle cx="40" cy="48" r="20" fill="none" stroke="${g}" stroke-width="7"/><path d="M30 24 l10 -12 l10 12 l-10 8z" fill="${C.rose}" stroke="${g}" stroke-width="2"/>`,
    kalash: `<path d="M20 70 q-8 -34 20 -42 q28 8 20 42z" fill="${g}"/><rect x="30" y="24" width="20" height="6" fill="#d9771a"/><path d="M40 24 q-14 -8 -16 -18 M40 24 q14 -8 16 -18 M40 24 v-16" stroke="${C.leaf}" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="40" cy="8" r="7" fill="#a0652a"/><path d="M26 50 h28" stroke="${C.rose}" stroke-width="4"/>`,
    haldi: `<path d="M10 42 h60 q-4 30 -30 30 q-26 0 -30 -30z" fill="${g}"/><ellipse cx="40" cy="42" rx="30" ry="9" fill="#f7c200" stroke="${g}" stroke-width="3"/><path d="M52 38 q14 -26 22 -30" stroke="${C.leaf}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="30" cy="22" r="6" fill="#f7c200"/><circle cx="18" cy="30" r="4" fill="#f7c200"/>`,
    mehndi: `<path d="M24 74 V44 q-12 -10 -6 -18 q6 -4 10 8 V12 q4 -8 8 0 v22 V8 q4 -8 8 0 v26 V12 q4 -8 8 0 v24 V20 q5 -7 8 1 v30 q0 18 -12 23z" fill="${C.skin}" stroke="#a0603a" stroke-width="2"/><circle cx="40" cy="52" r="9" fill="none" stroke="#8a3a12" stroke-width="2.4"/><circle cx="40" cy="52" r="3" fill="#8a3a12"/>`,
    music: `<rect x="16" y="30" width="48" height="32" rx="5" fill="${p}"/><ellipse cx="16" cy="46" rx="7" ry="17" fill="#efe0bd" stroke="#8a5a2a" stroke-width="2"/><ellipse cx="64" cy="46" rx="7" ry="17" fill="#efe0bd" stroke="#8a5a2a" stroke-width="2"/><path d="M20 32 l10 28 l10 -28 l10 28 l10 -28" stroke="${C.accentL}" stroke-width="2" fill="none"/><path d="M26 8 l18 20 M60 8 l-12 20" stroke="#8a5a2a" stroke-width="4" stroke-linecap="round"/>`,
    dance: `<path d="M14 66 L56 12 M66 66 L24 12" stroke="${p}" stroke-width="8" stroke-linecap="round"/><path d="M14 66 L56 12 M66 66 L24 12" stroke="${C.accentL}" stroke-width="8" stroke-dasharray="4 10"/><circle cx="14" cy="68" r="6" fill="${C.leaf}"/><circle cx="66" cy="68" r="6" fill="${C.leaf}"/>`,
    fire: `${f(40, 52)}<path d="M40 56 q-20 -22 0 -46 q24 24 0 46" fill="#ff8a00"/><path d="M40 54 q-9 -12 0 -26 q11 14 0 26" fill="#ffd54a"/><path d="M14 56 H66 L58 72 H22Z" fill="#a84b24" stroke="${g}" stroke-width="3"/>`,
    couple: `<circle cx="28" cy="30" r="12" fill="${C.skin}"/><path d="M16 30 q12 -22 24 0" fill="${C.hair}"/><path d="M16 74 l6 -32 h12 l6 32z" fill="${p}"/><circle cx="52" cy="30" r="12" fill="${C.skinD}"/><path d="M40 28 q12 -22 24 0z" fill="${C.saffron}"/><path d="M42 74 l2 -32 h16 l2 32z" fill="${C.cream}" stroke="${g}"/><path d="M34 50 q6 8 12 0" stroke="#f39c12" stroke-width="4" fill="none"/>`,
    lamp: `${f(40, 30)}<path d="M18 34 q22 18 44 0 q-22 7 -44 0z" fill="${g}" stroke="#8a6110" stroke-width="2"/><rect x="37" y="44" width="6" height="22" fill="${g}"/><path d="M22 72 q18 -14 36 0z" fill="${g}"/>`,
    feast: `<ellipse cx="40" cy="46" rx="34" ry="24" fill="${C.leaf}" stroke="${C.leafD}" stroke-width="3"/><path d="M8 46 H72" stroke="${C.leafD}" stroke-width="2"/><circle cx="26" cy="38" r="7" fill="#fff6e0"/><circle cx="44" cy="34" r="6" fill="#f39c12"/><circle cx="58" cy="42" r="6" fill="${C.flowerC}"/><ellipse cx="38" cy="57" rx="15" ry="7" fill="#fff"/>`,
  };
  return `<svg viewBox="0 0 80 80" aria-hidden="true">${art[kind] || art.ring}</svg>`;
}
