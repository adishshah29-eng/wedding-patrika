/* Background performers. viewBox 0 0 240 320. ".beat" moves in time, ".drum" pulses. */
const origin = (x, y) => `style="transform-origin:${x}px ${y}px"`;

function figure(o, C, parts) {
  const skin = o.skin || C.skinD, top = o.top || C.white, bottom = o.bottom || C.white;
  const legs = o.skirt
    ? `<path d="M86 200 H154 L186 300 Q120 318 54 300Z" fill="${bottom}"/><path d="M62 288 Q120 306 178 288" stroke="${C.gold}" stroke-width="5" fill="none"/><path d="M100 204 L84 304 M120 204 V308 M140 204 L156 304" stroke="${C.accentL}" stroke-width="2"/>`
    : o.wrap
      ? `<path d="M88 196 H152 L160 304 Q120 312 80 304Z" fill="${bottom}" stroke="#00000018" stroke-width="2"/><path d="M82 294 Q120 302 158 294" stroke="${C.gold}" stroke-width="5" fill="none"/>`
      : `<rect x="98" y="232" width="20" height="74" rx="7" fill="${bottom}" stroke="#00000018"/><rect x="122" y="232" width="20" height="74" rx="7" fill="${bottom}" stroke="#00000018"/>`;
  const head = {
    pheta: `<path d="M88 70 C84 30 156 30 152 70 C140 60 100 60 88 70Z" fill="${o.head}"/><path d="M92 60 C108 46 134 46 150 58" stroke="${C.flowerC}" stroke-width="4" fill="none"/><path d="M148 56 C168 70 170 110 160 130" stroke="${o.head}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M100 40 L94 18 L112 30 L118 12 L126 32 L140 20 L136 42Z" fill="${o.head}" stroke="${C.flowerC}" stroke-width="2"/>`,
    safa: `<path d="M86 72 C82 28 158 28 154 72 C140 60 100 60 86 72Z" fill="${o.head}"/><path d="M90 60 C108 44 134 44 150 56" stroke="${C.gold}" stroke-width="5" fill="none"/><circle cx="120" cy="46" r="6" fill="${C.rose}" stroke="${C.gold}" stroke-width="2"/>`,
    dastar: `<path d="M86 74 C78 34 100 16 120 12 C140 16 162 34 154 74 C140 62 100 62 86 74Z" fill="${o.head}"/><path d="M120 16 L94 66 M120 16 L146 66" stroke="#00000030" stroke-width="3"/>`,
    cap: `<path d="M92 66 C92 36 148 36 148 66Z" fill="${o.head}"/><path d="M94 62 H146" stroke="${C.gold}" stroke-width="3"/>`,
    woman: `<path d="M88 80 C80 28 160 28 152 80 C140 56 100 56 88 80Z" fill="${C.hair}"/><circle cx="148" cy="56" r="14" fill="${C.hair}"/><g fill="${C.white}">${[0, 1, 2, 3, 4].map((i) => `<circle cx="${142 + i * 5}" cy="${44 + i * i}" r="3"/>`).join('')}</g><circle cx="120" cy="64" r="2.6" fill="${C.flowerC}"/>`,
    hair: `<path d="M90 74 C84 36 156 36 150 74 C140 56 104 62 90 74Z" fill="${C.hair}"/><path d="M110 54 h20" stroke="#f3e7c0" stroke-width="3"/>`,
  }[o.headKind || 'pheta'];
  const mouth = o.headKind === 'woman' ? `<path d="M110 90 q10 8 20 0" stroke="#a0303a" stroke-width="3" fill="none" stroke-linecap="round"/>` : `<path d="M108 90 q12 -6 24 0" stroke="${C.hair}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const beard = o.beard ? `<path d="M92 82 C96 118 144 118 148 82 C138 96 102 96 92 82Z" fill="${C.hair}"/>` : '';
  return `<svg viewBox="0 0 240 320" class="amb-svg">
    <ellipse cx="106" cy="308" rx="15" ry="6" fill="#7a4a22"/><ellipse cx="134" cy="308" rx="15" ry="6" fill="#7a4a22"/>${legs}
    ${parts.behind || ''}
    <path d="M84 118 Q120 108 156 118 L${o.skirt ? '152 204 Q120 212 88 204' : '164 240 Q120 250 76 240'}Z" fill="${top}" stroke="#00000018" stroke-width="2"/>
    ${o.sash === false ? '' : `<path d="M90 122 L150 ${o.skirt ? 196 : 206}" stroke="${o.stole || C.saffron}" stroke-width="12" stroke-linecap="round"/>`}
    <rect x="110" y="96" width="20" height="22" rx="6" fill="${skin}"/><circle cx="120" cy="76" r="30" fill="${skin}"/>
    ${beard}${head}<circle cx="110" cy="78" r="2.8" fill="${C.hair}"/><circle cx="130" cy="78" r="2.8" fill="${C.hair}"/>${mouth}
    ${parts.front}</svg>`;
}

const arm = (d, sleeve) => `<path d="${d}" stroke="${sleeve}" stroke-width="15" fill="none" stroke-linecap="round"/>`;
const hand = (x, y, skin) => `<circle cx="${x}" cy="${y}" r="8" fill="${skin}"/>`;

export function performer(kind, spec, C) {
  const skin = spec.skin || C.skinD, sleeve = spec.sleeve || spec.top || C.white;
  const o = { ...spec };
  let front = '';
  if (kind === 'dhol') {
    front = `${arm('M86 126 C70 150 66 180 76 194', sleeve)}${hand(76, 196, skin)}<path d="M90 124 L170 190" stroke="${C.woodD}" stroke-width="4"/>
      <g class="drum" ${origin(120, 196)}><rect x="76" y="172" width="88" height="48" fill="${spec.drum || C.flowerC}"/><path d="M76 172 H164 M76 220 H164" stroke="${C.gold}" stroke-width="4"/>${[84, 96, 108, 120, 132, 144].map((x) => `<path d="M${x} 178 l6 36" stroke="#fff3d6" stroke-width="2.5"/>`).join('')}<ellipse cx="76" cy="196" rx="11" ry="25" fill="#efe0bd" stroke="${C.woodD}" stroke-width="3"/><ellipse cx="164" cy="196" rx="11" ry="25" fill="#efe0bd" stroke="${C.woodD}" stroke-width="3"/></g>
      <g class="beat" ${origin(154, 126)}>${arm('M154 126 C176 132 186 120 190 104', sleeve)}${hand(190, 102, skin)}<path d="M190 102 L172 170" stroke="${C.woodD}" stroke-width="5" stroke-linecap="round"/></g>`;
  } else if (kind === 'dhak') {
    front = `<g class="drum" ${origin(150, 170)}><path d="M70 150 Q60 190 78 226 L190 206 Q210 168 186 128Z" fill="${C.wood}" stroke="${C.woodD}" stroke-width="3"/><ellipse cx="74" cy="188" rx="16" ry="40" fill="#efe0bd" stroke="${C.woodD}" stroke-width="3" transform="rotate(-12 74 188)"/><path d="M82 160 L186 140 M84 188 L194 168 M80 214 L188 196" stroke="${C.flowerC}" stroke-width="4"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M${180 + i * 8} ${132 - i * 4} q${24 + i * 4} ${-34} ${14 + i * 6} ${-62 + i * 8}" stroke="${i % 2 ? '#f4f1e8' : '#cfe3ee'}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}</g>
      <g class="beat" ${origin(90, 126)}>${arm('M90 126 C60 130 48 148 54 164', sleeve)}${hand(54, 166, skin)}<path d="M54 166 L74 196 M60 160 L84 184" stroke="${C.woodD}" stroke-width="4" stroke-linecap="round"/></g>${arm('M154 128 C176 150 172 170 160 180', sleeve)}${hand(160, 182, skin)}`;
  } else if (kind === 'horn' || kind === 'shehnai') {
    const len = kind === 'horn' ? 108 : 78;
    front = `<g class="beat" ${origin(122, 92)}><path d="M122 92 L${122 + len * 0.55} ${92 + len} " stroke="${C.woodD}" stroke-width="9" stroke-linecap="round"/><path d="M${116 + len * 0.55} ${88 + len} l${kind === 'horn' ? 26 : 18} ${kind === 'horn' ? 26 : 18} l${kind === 'horn' ? -34 : -24} ${kind === 'horn' ? 6 : 4}z" fill="${C.gold}" stroke="#8a6110" stroke-width="2.5"/><path d="M128 104 l10 18 M138 122 l10 18" stroke="${C.gold}" stroke-width="12"/>
      ${arm('M88 126 C84 160 110 150 138 132', sleeve)}${hand(140, 130, skin)}${arm('M154 126 C180 150 176 164 158 164', sleeve)}${hand(156, 162, skin)}</g>`;
  } else if (kind === 'barrel') { /* thavil / mridangam across the waist */
    front = `<g class="drum" ${origin(120, 190)}><path d="M72 166 Q120 150 168 166 V214 Q120 232 72 214Z" fill="${spec.drum || C.wood}" stroke="${C.woodD}" stroke-width="3"/><ellipse cx="72" cy="190" rx="10" ry="25" fill="#efe0bd" stroke="${C.woodD}" stroke-width="3"/><ellipse cx="168" cy="190" rx="10" ry="25" fill="#efe0bd" stroke="${C.woodD}" stroke-width="3"/><path d="M94 160 V222 M146 160 V222" stroke="${C.gold}" stroke-width="4"/></g>
      ${arm('M86 126 C58 146 56 176 66 188', sleeve)}${hand(66, 190, skin)}<g class="beat" ${origin(154, 126)}>${arm('M154 126 C188 140 196 166 178 184', sleeve)}${hand(178, 186, skin)}<path d="M178 186 l-12 14" stroke="${C.woodD}" stroke-width="6" stroke-linecap="round"/></g>`;
  } else if (kind === 'chenda') {
    front = `<g class="drum" ${origin(120, 210)}><rect x="86" y="170" width="68" height="88" rx="8" fill="${C.wood}" stroke="${C.woodD}" stroke-width="3"/><ellipse cx="120" cy="172" rx="34" ry="11" fill="#efe0bd" stroke="${C.woodD}" stroke-width="3"/><path d="M90 184 L110 250 L130 184 L150 250" stroke="#fff3d6" stroke-width="2.5" fill="none"/></g>
      <g class="beat" ${origin(90, 126)}>${arm('M90 126 C60 140 62 164 84 160', sleeve)}${hand(86, 160, skin)}<path d="M86 160 l24 8" stroke="${C.woodD}" stroke-width="5" stroke-linecap="round"/></g>${arm('M152 126 C180 140 178 164 156 162', sleeve)}${hand(154, 162, skin)}<path d="M154 162 l-24 8" stroke="${C.woodD}" stroke-width="5" stroke-linecap="round"/>`;
  } else if (kind === 'harmonium') {
    front = `<g class="drum" ${origin(120, 200)}><rect x="70" y="172" width="100" height="52" rx="6" fill="${C.wood}" stroke="${C.woodD}" stroke-width="3"/><rect x="78" y="182" width="84" height="18" fill="#fffaf0"/>${[88, 98, 108, 118, 128, 138, 148].map((x) => `<path d="M${x} 182 v18" stroke="#333" stroke-width="2"/>`).join('')}<path d="M80 210 H160" stroke="${C.gold}" stroke-width="4"/></g><g class="beat" ${origin(90, 126)}>${arm('M90 126 C68 150 74 176 96 186', sleeve)}${hand(98, 188, skin)}</g>${arm('M152 126 C176 150 166 176 144 186', sleeve)}${hand(142, 188, skin)}`;
  } else if (kind === 'dandiya') {
    front = `<g class="beat" ${origin(90, 126)}>${arm('M90 126 C64 128 52 108 56 84', sleeve)}${hand(56, 82, skin)}<path d="M40 112 L82 40" stroke="${C.flowerC}" stroke-width="8" stroke-linecap="round"/><path d="M40 112 L82 40" stroke="${C.accentL}" stroke-width="8" stroke-dasharray="4 12"/></g>
      ${arm('M152 126 C180 140 194 130 198 108', sleeve)}${hand(198, 106, skin)}<path d="M214 136 L174 70" stroke="${C.leaf}" stroke-width="8" stroke-linecap="round"/><path d="M214 136 L174 70" stroke="${C.accentL}" stroke-width="8" stroke-dasharray="4 12"/>`;
  } else if (kind === 'bhangra') {
    front = `<g class="beat" ${origin(90, 126)}>${arm('M90 126 C56 118 48 92 56 66', sleeve)}${hand(56, 62, skin)}</g>${arm('M152 126 C186 118 192 92 184 66', sleeve)}${hand(184, 62, skin)}<path d="M96 206 Q120 216 144 206" stroke="${C.gold}" stroke-width="6" fill="none"/>`;
  } else {
    front = `${arm('M90 126 C74 160 90 178 112 168', sleeve)}${arm('M152 126 C168 160 150 178 128 168', sleeve)}${hand(114, 168, skin)}${hand(126, 168, skin)}`;
  }
  return figure(o, C, { front });
}

/* Decorated elephant, faces right. */
export function elephant(C) {
  const teal = '#4a86a8', tealD = '#3a6d8c';
  let dots = '';
  for (let i = 0; i < 9; i++) dots += `<circle cx="${100 + (i % 3) * 40}" cy="${94 + Math.floor(i / 3) * 24}" r="5" fill="${C.accentL}"/><circle cx="${100 + (i % 3) * 40}" cy="${94 + Math.floor(i / 3) * 24}" r="2" fill="${C.rose}"/>`;
  let tassels = '';
  for (let x = 76; x <= 206; x += 13) tassels += `<circle cx="${x}" cy="${176 + Math.sin((x - 76) / 41) * 6}" r="4.5" fill="${C.gold}"/>`;
  const leg = (x, cls, fill) => `<g class="leg ${cls}"><rect x="${x}" y="150" width="34" height="86" rx="15" fill="${fill}"/><rect x="${x - 2}" y="222" width="38" height="14" rx="7" fill="#f3e3c3"/><path d="M${x + 4} 214 h26" stroke="${C.gold}" stroke-width="5"/></g>`;
  return `<svg viewBox="0 0 330 250" class="el-svg">${leg(78, 'l1', tealD)}${leg(178, 'l2', tealD)}
    <path d="M42 112 C22 130 24 160 32 176" stroke="${tealD}" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="140" cy="122" rx="102" ry="72" fill="${teal}"/>${leg(58, 'l3', teal)}${leg(158, 'l4', teal)}
    <path d="M68 62 Q140 40 214 62 L220 172 Q140 194 62 172Z" fill="${C.flowerC}" stroke="${C.gold}" stroke-width="7"/><path d="M86 80 Q140 66 196 80 L198 152 Q140 166 84 152Z" fill="${C.green}" stroke="${C.accentL}" stroke-width="2"/>${dots}${tassels}
    <circle cx="236" cy="92" r="54" fill="${teal}"/><path d="M208 52 C170 64 168 136 206 148 C224 136 228 72 208 52Z" fill="${tealD}"/><path d="M204 66 C184 78 184 130 204 138" stroke="#e98ca0" stroke-width="5" fill="none" opacity=".7"/>
    <path d="M268 112 C300 130 312 90 300 58 C294 42 306 30 318 40" stroke="${teal}" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M262 124 C274 136 286 136 296 128" stroke="#fffaf0" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path d="M226 40 Q244 34 262 46 L250 78 Q240 82 232 76Z" fill="${C.flowerC}" stroke="${C.gold}" stroke-width="3"/><circle cx="245" cy="58" r="6" fill="${C.accentL}"/>
    <ellipse cx="254" cy="92" rx="5" ry="7" fill="#1b1b1b"/><circle cx="256" cy="89" r="2" fill="#fff"/><ellipse cx="262" cy="108" rx="8" ry="5" fill="#f08a8a" opacity=".55"/></svg>`;
}
