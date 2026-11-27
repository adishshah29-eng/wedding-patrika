/* Turns a route config + its mock people into the strings the page prints. No DOM here, so scripts can use it too. */

/* Chrome ships no Punjabi date data, so those names are written out here rather than left to Intl. */
const NAMES = {
  'pa-IN': {
    weekdays: ['ਐਤਵਾਰ', 'ਸੋਮਵਾਰ', 'ਮੰਗਲਵਾਰ', 'ਬੁੱਧਵਾਰ', 'ਵੀਰਵਾਰ', 'ਸ਼ੁੱਕਰਵਾਰ', 'ਸ਼ਨਿੱਚਰਵਾਰ'],
    months: ['ਜਨਵਰੀ', 'ਫ਼ਰਵਰੀ', 'ਮਾਰਚ', 'ਅਪ੍ਰੈਲ', 'ਮਈ', 'ਜੂਨ', 'ਜੁਲਾਈ', 'ਅਗਸਤ', 'ਸਤੰਬਰ', 'ਅਕਤੂਬਰ', 'ਨਵੰਬਰ', 'ਦਸੰਬਰ'],
  },
};
/* the calendar day in India, as numbers */
function indiaDay(iso) {
  const d = new Date(Date.parse(iso) + 5.5 * 36e5);
  return { weekday: d.getUTCDay(), day: d.getUTCDate(), month: d.getUTCMonth(), year: d.getUTCFullYear() };
}

function longDate(cfg, iso) {
  const own = NAMES[cfg.dateLocale || cfg.locale];
  if (own) { const d = indiaDay(iso); return `${own.weekdays[d.weekday]}, ${d.day} ${own.months[d.month]} ${d.year}`; }
  const p = Object.fromEntries(new Intl.DateTimeFormat(`${cfg.dateLocale || cfg.locale}-u-nu-${cfg.numerals}`, { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    .formatToParts(new Date(iso)).map((x) => [x.type, x.value]));
  return `${p.weekday}, ${p.day} ${p.month} ${p.year}`;
}
function shortDate(cfg, iso) {
  if (NAMES[cfg.dateLocale || cfg.locale]) { const d = indiaDay(iso); return [d.day, d.month + 1].map((v) => String(v).padStart(2, '0')).concat(d.year).join(' · '); }
  const p = Object.fromEntries(dateParts(cfg, iso).map((x) => [x.type, x.value]));
  return `${p.day} · ${p.month} · ${p.year}`;
}
const dateParts = (cfg, iso) => new Intl.DateTimeFormat(`${cfg.dateLocale || cfg.locale}-u-nu-${cfg.numerals}`, { timeZone: 'Asia/Kolkata', day: '2-digit', month: '2-digit', year: 'numeric' }).formatToParts(new Date(iso));

export function resolveData(cfg, m) {
  const events = cfg.events.map((e) => ({
    ...e,
    date: longDate(cfg, e.iso),
    short: shortDate(cfg, e.iso),
  }));
  const main = events.find((e) => e.main) || events[events.length - 1];
  const tel = ['+91 00000 00000', '+91 00000 00001'];
  return {
    ...m,
    bride: m.bride[0], brideEn: m.bride[1], groom: m.groom[0], groomEn: m.groom[1],
    events, main,
    whenEn: new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(main.iso)),
    hosts: { ...m.hosts, tel, phones: tel.join(' / ') },
  };
}

const NEED = ['id', 'lang', 'locale', 'numerals', 'palette', 'fonts', 'scene', 'bride', 'groom', 'ambient', 'ritual', 'shower', 'captions', 'text', 'events', 'card', 'ui'];
const TEXT = ['invocation', 'intro', 'bridePrefix', 'and', 'groomPrefix', 'wedding', 'request', 'signoff', 'venueLabel', 'allRites', 'residenceLabel', 'familyHead', 'kidsHead', 'kidsLine'];
const UI = ['skip', 'cue', 'patrikaEyebrow', 'tap', 'muhurat', 'units', 'eventsHead', 'calendar', 'directions', 'blessing', 'tabs'];
const MOCK = ['bride', 'groom', 'brideElders', 'brideParents', 'groomParents', 'venue', 'hosts', 'relatives', 'allFamilies', 'kids'];

export function validate(cfg, m) {
  const out = [];
  NEED.forEach((k) => cfg[k] === undefined && out.push(`missing "${k}"`));
  if (!m) out.push(`no mock data for "${cfg.id}"`);
  else MOCK.forEach((k) => m[k] === undefined && out.push(`mock data missing "${k}"`));
  if (out.length) return out;
  TEXT.forEach((k) => cfg.text[k] === undefined && out.push(`missing text.${k}`));
  UI.forEach((k) => cfg.ui[k] === undefined && out.push(`missing ui.${k}`));
  if (cfg.captions.length !== 6) out.push('captions must have 6 entries');
  if (cfg.ambient.length !== 2) out.push('ambient must have 2 performers');
  cfg.events.forEach((e, i) => {
    ['name', 'en', 'iso', 'end', 'time', 'icon'].forEach((k) => !e[k] && out.push(`event ${i + 1} missing "${k}"`));
    if (e.iso && Number.isNaN(Date.parse(e.iso))) out.push(`event ${i + 1}: bad date "${e.iso}"`);
    if (e.end && Date.parse(e.end) <= Date.parse(e.iso)) out.push(`event ${i + 1}: ends before it starts`);
  });
  return out;
}
