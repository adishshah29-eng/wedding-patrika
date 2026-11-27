import { ui } from '../../engine/ui.js';

/* Anand Karaj. No Guru is ever drawn; Guru Granth Sahib appears only as a covered palki sahib. */
export default {
  id: 'sikh', lang: 'pa', locale: 'pa-IN', numerals: 'latn', palette: 'sikh',
  fonts: { display: "'Mukta Mahee'", body: "'Noto Serif Gurmukhi'" },
  meta: { title: 'ਹਰਲੀਨ ❦ ਗੁਰਸਿਮਰ · Anand Karaj invitation (sample)', description: 'A sample Anand Karaj invitation with a cartoon story and a 3D card.' },
  scene: { far: 'hills', mid: 'gurdwara', ground: { floorArt: 'rangoli', posts: 'brass', canopy: 'dome', label: 'ਅਨੰਦ ਕਾਰਜ' }, frame: { arch: 'ogee', apex: 130, eave: 'brass', toran: 'marigold', pillar: 'stone', hanger: 'lamp', plate: 'ੴ' } },
  bride: { attire: 'lehenga', main: '#d4224a', border: '#d99a22', blouse: '#b5163a', dupatta: '#e8436a', pattern: 'flowers', patternColor: '#ffd95c', veil: '#e02a52', veilOpacity: 0.85, ornaments: ['tikka', 'nathRing', 'kaleere', 'armlet'], bangles: ['#c8102e', '#ffffff'] },
  groom: { attire: 'sherwani', head: 'dastar', headColor: '#f29a1f', headTrim: '#1f3f8f', top: '#f8ead0', bottom: '#fffaf0', stole: '#f29a1f', ornaments: ['beard', 'sash', 'sword', 'kada'] },
  ambient: [{ type: 'harmonium', headKind: 'dastar', head: '#1f3f8f', beard: true, wrap: true, top: '#fffaf0', stole: '#f29a1f' }, { type: 'barrel', headKind: 'dastar', head: '#f29a1f', beard: true, wrap: true, top: '#fffaf0', stole: '#1f3f8f' }],
  ritual: { id: 'laavan' },
  shower: ['#ff9514', '#ffc43d', '#e0431b', '#fffaf0'],
  captions: [
    ['ਪਹਿਲਾ ਅਧਿਆਇ', 'ਗੁਰੂ ਘਰ ਦੀ ਛਾਂ ਹੇਠ', 'In the shade of the Guru’s house'],
    ['ਲਾੜੀ', '{bride}', 'The beloved daughter of Balwinder Singh and Manjeet Kaur'],
    ['ਲਾੜਾ', '{groom}', 'The beloved son of Jaswant Singh and Ravinder Kaur'],
    ['ਲਾਵਾਂ', 'ਚਾਰ ਲਾਵਾਂ, ਇੱਕ ਜੋਤ', 'Four rounds, walked together'],
    ['ਵਾਹਿਗੁਰੂ ਦੀ ਮਿਹਰ ਨਾਲ', 'ਅਨੰਦ ਕਾਰਜ', '{when}'],
    ['ਆਪ ਜੀ ਲਈ ਸੱਦਾ', 'ਸੱਦਾ ਪੱਤਰ', 'Your invitation awaits'],
  ],
  events: [
    { icon: 'ring', name: 'ਕੁੜਮਾਈ', en: 'Kurmai', iso: '2027-10-23T11:00:00+05:30', end: '2027-10-23T13:00:00+05:30', time: 'ਸਵੇਰੇ 11:00 ਵਜੇ' },
    { icon: 'couple', name: 'ਅਨੰਦ ਕਾਰਜ', en: 'Anand Karaj (Laavan)', iso: '2027-10-24T09:30:00+05:30', end: '2027-10-24T12:00:00+05:30', time: 'ਸਵੇਰੇ 9:30 ਵਜੇ', main: true },
    { icon: 'feast', name: 'ਰਿਸੈਪਸ਼ਨ', en: 'Reception', iso: '2027-10-24T13:00:00+05:30', end: '2027-10-24T16:00:00+05:30', time: 'ਦੁਪਹਿਰ 1:00 ਵਜੇ' },
  ],
  card: { hangings: 'marigold', plants: 'none', arch: 'onion', jaali: 'flowers', medallion: 'onkar', plaque: ['ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ ॥', 'ਵਾਹਿਗੁਰੂ ਜੀ ਕੀ ਫ਼ਤਿਹ'], flank: 'flowers', border: 'marigold', heading: 'ਅਨੰਦ ਕਾਰਜ', guest: 'ਸਰਦਾਰ / ਸਰਦਾਰਨੀ', hostLabel: 'ਸੱਦਾ ਦੇਣ ਵਾਲੇ', eventArch: 'ogee' },
  text: {
    invocation: 'ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ ॥', intro: 'ਵਾਹਿਗੁਰੂ ਜੀ ਦੀ ਅਪਾਰ ਬਖ਼ਸ਼ਿਸ਼ ਸਦਕਾ', bridePrefix: 'ਬੀਬੀ', and: 'ਸੰਗ', groomPrefix: 'ਕਾਕਾ', wedding: 'ਅਨੰਦ ਕਾਰਜ',
    request: 'ਆਪ ਜੀ ਪਰਿਵਾਰ ਸਮੇਤ ਪਧਾਰ ਕੇ ਨਵ-ਵਿਆਹੀ ਜੋੜੀ ਨੂੰ ਅਸੀਸਾਂ ਦਿਓ ਜੀ।', signoff: 'ਦਰਸ਼ਨ ਅਭਿਲਾਸ਼ੀ', venueLabel: 'ਅਨੰਦ ਕਾਰਜ ਸਥਾਨ', allRites: 'ਗੁਰਦੁਆਰਾ ਸਾਹਿਬ ਆਉਣ ਸਮੇਂ ਸਿਰ ਢੱਕ ਕੇ ਰੱਖੋ ਜੀ।',
    residenceLabel: 'ਨਿਵਾਸ ਸਥਾਨ', familyHead: 'ਆਪ ਜੀ ਦੀ ਉਡੀਕ ਵਿੱਚ', kidsHead: 'ਭੁਜੰਗੀਆਂ ਦੀ ਬੇਨਤੀ', kidsLine: 'ਸਾਡੀ ਭੈਣ ਜੀ ਦੇ ਅਨੰਦ ਕਾਰਜ ਤੇ ਜ਼ਰੂਰ ਆਉਣਾ ਜੀ!',
  },
  ui: ui({
    skip: 'ਸੱਦਾ ਪੱਤਰ', cueStory: 'ਕਹਾਣੀ ਵੇਖਣ ਲਈ ਹੇਠਾਂ ਸਕ੍ਰੋਲ ਕਰੋ', cueCard: 'ਸੱਦਾ ਪੱਤਰ ਖੋਲ੍ਹਣ ਲਈ ਸਕ੍ਰੋਲ ਕਰਦੇ ਰਹੋ', patrika: 'ਸੱਦਾ ਪੱਤਰ', tap: 'ਪੜ੍ਹਨ ਲਈ ਪੰਨੇ ਤੇ ਟੈਪ ਕਰੋ',
    muhurat: 'ਸ਼ੁਭ ਸਮਾਂ', units: ['ਦਿਨ', 'ਘੰਟੇ', 'ਮਿੰਟ', 'ਸਕਿੰਟ'], eventsHead: 'ਸਮਾਗਮ', eventsHeadEn: 'The ceremonies', calendar: 'ਕੈਲੰਡਰ', directions: 'ਰਸਤਾ ਵੇਖੋ',
    blessing: ['ਵਾਹਿਗੁਰੂ ਜੀ ਕਾ ਖ਼ਾਲਸਾ', 'ਵਾਹਿਗੁਰੂ ਜੀ ਕੀ ਫ਼ਤਿਹ'], tabs: ['ਸੱਦਾ', 'ਸਮਾਗਮ', 'ਪਰਿਵਾਰ'],
  }),
};
