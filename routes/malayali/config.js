import { ui } from '../../engine/ui.js';

export default {
  id: 'malayali', lang: 'ml', locale: 'ml-IN', numerals: 'latn', palette: 'malayali',
  fonts: { display: "'Manjari'", body: "'Noto Serif Malayalam'" },
  meta: { title: 'അഞ്ജലി ❦ വിഷ്ണു · Kerala wedding invitation (sample)', description: 'A sample Kerala wedding invitation with a cartoon story and a 3D card.' },
  scene: { far: 'backwaters', mid: 'keralaTemple', ground: { floorArt: 'pookalam', posts: 'brass', canopy: 'tiled', label: 'ശുഭ വിവാഹം', strings: 'jasmine', stand: 'lamp' }, frame: { arch: 'flat', apex: 150, eave: 'brass', toran: 'jasmine', pillar: 'lamp', hanger: 'bell', plate: 'ശ്രീ' } },
  bride: { attire: 'saree', main: '#fdf5df', border: '#c9a227', pallu: '#fdf5df', blouse: '#8a2e0e', pattern: 'plain', hair: 'plait', ornaments: ['gajra', 'belt', 'armlet', 'tikka'], bangles: ['#c9a227', '#ecd06a'], gajraSize: 4.4, garland: ['#ffffff', '#c8102e'] },
  groom: { attire: 'mundu', top: '#fbf4dc', bottom: '#fffdf3', stole: '#c9a227', trim: '#c9a227', ornaments: ['chandan'], garland: ['#ffffff', '#c8102e'] },
  ambient: [{ type: 'chenda', headKind: 'hair', wrap: true, top: '#e7b48c', sleeve: '#d99a63', stole: '#c9a227' }, { type: 'chenda', headKind: 'hair', wrap: true, top: '#e7b48c', sleeve: '#d99a63', stole: '#c9a227' }],
  ritual: { id: 'thalikettu' },
  shower: ['#fffaf0', '#f7c948', '#f39c12', '#ffffff'],
  captions: [
    ['ഒന്നാം അധ്യായം', 'കായലും തെങ്ങുകളും കാവലുള്ള നാട്ടിൽ', 'In a land watched over by backwaters and coconut palms'],
    ['വധു', '{bride}', 'The beloved daughter of Suresh Kumar and Bindu'],
    ['വരൻ', '{groom}', 'The beloved son of Rajeev Menon and Sindhu'],
    ['താലികെട്ട്', 'നിലവിളക്കിൻ സാക്ഷിയായി', 'The thali is tied by the light of the nilavilakku'],
    ['ഈശ്വരാനുഗ്രഹത്താൽ', 'ശുഭ വിവാഹം', '{when}'],
    ['നിങ്ങൾക്കുള്ള ക്ഷണം', 'വിവാഹ ക്ഷണക്കത്ത്', 'Your invitation awaits'],
  ],
  events: [
    { icon: 'couple', name: 'താലികെട്ട്', en: 'Thalikettu', iso: '2027-08-29T10:30:00+05:30', end: '2027-08-29T11:00:00+05:30', time: 'രാവിലെ 10:30', main: true },
    { icon: 'kalash', name: 'പുടവകൊട', en: 'Pudavakoda', iso: '2027-08-29T11:00:00+05:30', end: '2027-08-29T11:45:00+05:30', time: 'രാവിലെ 11:00' },
    { icon: 'feast', name: 'വിവാഹ സദ്യ', en: 'Sadya', iso: '2027-08-29T12:00:00+05:30', end: '2027-08-29T14:30:00+05:30', time: 'ഉച്ചയ്ക്ക് 12:00' },
  ],
  card: { hangings: 'jasmine', plants: 'palm', arch: 'roof', jaali: 'flowers', medallion: 'lamp', plaque: ['ശ്രീ ഗണേശായ നമഃ', 'ശുഭമസ്തു'], flank: 'elephant', border: 'kasavu', heading: 'ശുഭ വിവാഹം', guest: 'ശ്രീ / ശ്രീമതി', hostLabel: 'ക്ഷണിക്കുന്നത്', eventArch: 'flat' },
  text: {
    invocation: 'ശ്രീ ഗണേശായ നമഃ', intro: 'ഈശ്വരാനുഗ്രഹത്താൽ ഞങ്ങളുടെ വീട്ടിൽ', bridePrefix: 'സൗഭാഗ്യവതി', and: 'ഒപ്പം', groomPrefix: 'ചിരഞ്ജീവി', wedding: 'ശുഭ വിവാഹം',
    request: 'ഈ മംഗള മുഹൂർത്തത്തിൽ കുടുംബസമേതം പങ്കെടുത്ത് വധൂവരന്മാരെ അനുഗ്രഹിക്കണമെന്ന് സ്നേഹപൂർവ്വം അഭ്യർത്ഥിക്കുന്നു.', signoff: 'സ്നേഹപൂർവ്വം', venueLabel: 'വിവാഹ വേദി', allRites: 'എല്ലാ ചടങ്ങുകളും മണ്ഡപത്തിൽ നടക്കും.',
    residenceLabel: 'വസതി', familyHead: 'നിങ്ങളുടെ സാന്നിധ്യം ആഗ്രഹിക്കുന്നവർ', kidsHead: 'കുട്ടികളുടെ ക്ഷണം', kidsLine: 'ഞങ്ങളുടെ ചേച്ചിയുടെ കല്യാണത്തിന് വരണേ!',
  },
  ui: ui({
    skip: 'ക്ഷണക്കത്ത്', cueStory: 'കഥ കാണാൻ താഴേക്ക് സ്ക്രോൾ ചെയ്യൂ', cueCard: 'ക്ഷണക്കത്ത് തുറക്കാൻ സ്ക്രോൾ തുടരൂ', patrika: 'വിവാഹ ക്ഷണക്കത്ത്', tap: 'വായിക്കാൻ ഒരു താളിൽ തൊടൂ',
    muhurat: 'ശുഭ മുഹൂർത്തം', units: ['ദിവസം', 'മണിക്കൂർ', 'മിനിറ്റ്', 'സെക്കൻഡ്'], eventsHead: 'മംഗള ചടങ്ങുകൾ', eventsHeadEn: 'The ceremonies', calendar: 'കലണ്ടർ', directions: 'വഴി കാണൂ',
    blessing: ['ശുഭമസ്തു', 'വധൂവരന്മാർക്ക് ആശംസകൾ'], tabs: ['ക്ഷണം', 'ചടങ്ങുകൾ', 'ബന്ധുക്കൾ'],
  }),
};
