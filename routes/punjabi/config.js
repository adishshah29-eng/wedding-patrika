import { ui } from '../../engine/ui.js';

export default {
  id: 'punjabi', lang: 'pa', locale: 'pa-IN', numerals: 'latn', palette: 'punjabi',
  fonts: { display: "'Mukta Mahee'", body: "'Noto Serif Gurmukhi'" },
  meta: { title: 'ਸਿਮਰਨ ❦ ਜਸਦੀਪ · Punjabi wedding invitation (sample)', description: 'A sample Punjabi wedding invitation with a cartoon story and a 3D card.' },
  scene: { far: 'fields', mid: 'pind', ground: { floorArt: 'rangoli', posts: 'carved', canopy: 'dome', label: 'ਸ਼ੁਭ ਵਿਆਹ' }, frame: { arch: 'pointed', apex: 140, eave: 'stepped', toran: 'phulkari', pillar: 'wood', wall: 'phulkari', hanger: 'lantern', plate: 'ਸ਼੍ਰੀ' } },
  bride: { attire: 'lehenga', main: '#c8102e', border: '#e2a400', blouse: '#a50d24', dupatta: '#d81b78', pattern: 'flowers', veil: '#e0263f', ornaments: ['tikka', 'nathRing', 'kaleere', 'belt', 'armlet'], bangles: ['#c8102e', '#ffffff'] },
  groom: { attire: 'sherwani', head: 'sehra', headColor: '#d81b78', headTrim: '#e2a400', top: '#f7e6bd', bottom: '#fffaf0', stole: '#c8102e', ornaments: ['sash', 'sword'] },
  ambient: [{ type: 'dhol', headKind: 'safa', head: '#e4532c', top: '#2f8f6b', stole: '#f2b705', wrap: true, bottom: '#d81b78' }, { type: 'bhangra', headKind: 'safa', head: '#f2b705', top: '#d81b78', stole: '#2f6fbf', wrap: true, bottom: '#2f8f6b' }],
  ritual: { id: 'kaleere' },
  shower: ['#ff8a00', '#ffd23f', '#d81b78', '#2f8f6b', '#fffaf0'],
  captions: [
    ['ਪਹਿਲਾ ਅਧਿਆਇ', 'ਸਰ੍ਹੋਂ ਦੇ ਖੇਤਾਂ ਵਾਲੇ ਪਿੰਡ ਵਿੱਚ', 'In a village ringed by yellow mustard fields'],
    ['ਲਾੜੀ', '{bride}', 'The beloved daughter of the Khanna family'],
    ['ਲਾੜਾ', '{groom}', 'The beloved son of the Sharma family'],
    ['ਕਲੀਰੇ', 'ਖੁਸ਼ੀਆਂ ਛਣਕ ਪਈਆਂ', 'The bride shakes her kaleere over her friends'],
    ['ਵਾਹਿਗੁਰੂ ਦੀ ਮਿਹਰ ਨਾਲ', 'ਸ਼ੁਭ ਵਿਆਹ', '{when}'],
    ['ਤੁਹਾਡੇ ਲਈ ਸੱਦਾ', 'ਵਿਆਹ ਦਾ ਕਾਰਡ', 'Your invitation awaits'],
  ],
  events: [
    { icon: 'ring', name: 'ਰੋਕਾ', en: 'Roka', iso: '2027-01-29T11:00:00+05:30', end: '2027-01-29T13:00:00+05:30', time: 'ਸਵੇਰੇ 11:00 ਵਜੇ' },
    { icon: 'mehndi', name: 'ਮਹਿੰਦੀ', en: 'Mehndi', iso: '2027-01-30T15:00:00+05:30', end: '2027-01-30T18:00:00+05:30', time: 'ਦੁਪਹਿਰ 3:00 ਵਜੇ' },
    { icon: 'music', name: 'ਜਾਗੋ', en: 'Jaggo', iso: '2027-01-30T20:00:00+05:30', end: '2027-01-30T23:00:00+05:30', time: 'ਰਾਤ 8:00 ਵਜੇ' },
    { icon: 'fire', name: 'ਬਰਾਤ ਤੇ ਫੇਰੇ', en: 'Baraat and Pheras', iso: '2027-01-31T11:00:00+05:30', end: '2027-01-31T14:00:00+05:30', time: 'ਸਵੇਰੇ 11:00 ਵਜੇ', main: true },
  ],
  card: { hangings: 'phulkari', plants: 'mustard', arch: 'pointed', jaali: 'phulkari', medallion: 'ganesha', plaque: ['ਸ਼੍ਰੀ ਗਣੇਸ਼ਾਏ ਨਮਃ', 'ਸ਼ੁਭ ਵਿਆਹ ਮੁਬਾਰਕ'], flank: 'drum', border: 'phulkari', heading: 'ਸ਼ੁਭ ਵਿਆਹ', guest: 'ਸ੍ਰੀ / ਸ੍ਰੀਮਤੀ', hostLabel: 'ਸੱਦਾ ਦੇਣ ਵਾਲੇ', eventArch: 'pointed' },
  text: {
    invocation: '॥ ਸ਼੍ਰੀ ਗਣੇਸ਼ਾਏ ਨਮਃ ॥', intro: 'ਪਰਮਾਤਮਾ ਦੀ ਅਪਾਰ ਕਿਰਪਾ ਨਾਲ ਸਾਡੇ ਘਰ', bridePrefix: 'ਸੌਭਾਗਿਆਵਤੀ', and: 'ਅਤੇ', groomPrefix: 'ਚਿਰੰਜੀਵ', wedding: 'ਸ਼ੁਭ ਵਿਆਹ',
    request: 'ਆਪ ਪਰਿਵਾਰ ਸਮੇਤ ਪਧਾਰ ਕੇ ਨਵ-ਵਿਆਹੀ ਜੋੜੀ ਨੂੰ ਅਸ਼ੀਰਵਾਦ ਦੇਣ ਦੀ ਕਿਰਪਾਲਤਾ ਕਰੋ।', signoff: 'ਉਡੀਕਵਾਨ', venueLabel: 'ਵਿਆਹ ਸਥਾਨ', allRites: 'ਸਾਰੀਆਂ ਰਸਮਾਂ ਇਸੇ ਸਥਾਨ ਤੇ ਹੋਣਗੀਆਂ।',
    residenceLabel: 'ਨਿਵਾਸ ਸਥਾਨ', familyHead: 'ਤੁਹਾਡੀ ਹਾਜ਼ਰੀ ਦੇ ਚਾਹਵਾਨ', kidsHead: 'ਨਿੱਕਿਆਂ ਦੀ ਬੇਨਤੀ', kidsLine: 'ਸਾਡੀ ਦੀਦੀ ਦੇ ਵਿਆਹ ਵਿੱਚ ਜ਼ਰੂਰ ਆਉਣਾ!',
  },
  ui: ui({
    skip: 'ਕਾਰਡ ਵੇਖੋ', cueStory: 'ਕਹਾਣੀ ਵੇਖਣ ਲਈ ਹੇਠਾਂ ਸਕ੍ਰੋਲ ਕਰੋ', cueCard: 'ਕਾਰਡ ਖੋਲ੍ਹਣ ਲਈ ਸਕ੍ਰੋਲ ਕਰਦੇ ਰਹੋ', patrika: 'ਵਿਆਹ ਦਾ ਸੱਦਾ', tap: 'ਪੜ੍ਹਨ ਲਈ ਪੰਨੇ ਤੇ ਟੈਪ ਕਰੋ',
    muhurat: 'ਸ਼ੁਭ ਮਹੂਰਤ', units: ['ਦਿਨ', 'ਘੰਟੇ', 'ਮਿੰਟ', 'ਸਕਿੰਟ'], eventsHead: 'ਵਿਆਹ ਦੀਆਂ ਰਸਮਾਂ', eventsHeadEn: 'The ceremonies', calendar: 'ਕੈਲੰਡਰ', directions: 'ਰਸਤਾ ਵੇਖੋ',
    blessing: ['ਖੁਸ਼ੀਆਂ ਖੇੜੇ ਵਸਦੇ ਰਹਿਣ', 'ਜੋੜੀ ਸਦਾ ਸਲਾਮਤ ਰਹੇ'], tabs: ['ਸੱਦਾ', 'ਰਸਮਾਂ', 'ਪਰਿਵਾਰ'],
  }),
};
