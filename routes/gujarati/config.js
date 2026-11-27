import { ui } from '../../engine/ui.js';

export default {
  id: 'gujarati', lang: 'gu', locale: 'gu-IN', numerals: 'gujr', palette: 'gujarati',
  fonts: { display: "'Rasa'", body: "'Noto Serif Gujarati'" },
  meta: { title: 'રિયા ❦ કરણ · Gujarati wedding invitation (sample)', description: 'A sample Gujarati wedding invitation with a cartoon story and a 3D kankotri.' },
  scene: { far: 'hills', mid: 'pol', ground: { floorArt: 'rangoli', posts: 'carved', canopy: 'mirror', label: 'શુભ લગ્ન' }, frame: { arch: 'flat', apex: 140, eave: 'mirror', toran: 'mirror', pillar: 'wood', wall: 'jaali', hanger: 'mirror', plate: '॥ શ્રી ॥' } },
  bride: { attire: 'saree', main: '#fdf4ea', border: '#c8102e', pallu: '#fdf4ea', blouse: '#c8102e', pattern: 'bandhani', patternColor: '#d7152f', veil: '#d7152f', ornaments: ['tikka', 'nathRing', 'gajra', 'armlet'], bangles: ['#c8102e', '#ffffff'] },
  groom: { attire: 'sherwani', head: 'safa', headColor: '#c8102e', headTrim: '#f2b705', top: '#f8ead0', bottom: '#fffaf0', stole: '#c8102e', ornaments: ['sash', 'tilak'] },
  ambient: [{ type: 'dandiya', headKind: 'woman', skirt: true, top: '#2f8f6b', bottom: '#c8102e', stole: '#f2b705' }, { type: 'dandiya', headKind: 'safa', head: '#2f6fbf', top: '#f2b705', bottom: '#fffaf0', stole: '#c8102e' }],
  ritual: { id: 'hastMelap' },
  shower: ['#fffaf0', '#f7c948', '#c8102e', '#e94e77', '#fffaf0'],
  captions: [
    ['પ્રથમ અધ્યાય', 'પોળની ગલીઓ અને ગરબાના તાલે', 'Where carved balconies lean over the lanes and garba fills the night'],
    ['કન્યા', '{bride}', 'The beloved daughter of the Patel family'],
    ['વર', '{groom}', 'The beloved son of the Shah family'],
    ['હસ્ત મેળાપ', 'બે હાથ, એક વચન', 'Two hands are joined under a red cloth'],
    ['શ્રી ગણેશની કૃપાથી', 'શુભ લગ્ન', '{when}'],
    ['આપને આમંત્રણ', 'કંકોત્રી', 'Your invitation awaits'],
  ],
  events: [
    { icon: 'kalash', name: 'મંડપ મુહૂર્ત', en: 'Mandvo Mahurat', iso: '2027-02-12T09:30:00+05:30', end: '2027-02-12T11:00:00+05:30', time: 'સવારે ૯:૩૦ કલાકે' },
    { icon: 'haldi', name: 'પીઠી', en: 'Pithi', iso: '2027-02-12T11:30:00+05:30', end: '2027-02-12T13:00:00+05:30', time: 'સવારે ૧૧:૩૦ કલાકે' },
    { icon: 'dance', name: 'ગરબા રાસ', en: 'Garba Raas', iso: '2027-02-13T19:00:00+05:30', end: '2027-02-13T23:00:00+05:30', time: 'સાંજે ૭:૦૦ કલાકે' },
    { icon: 'couple', name: 'હસ્ત મેળાપ', en: 'Wedding: Hast Melap', iso: '2027-02-14T10:30:00+05:30', end: '2027-02-14T13:00:00+05:30', time: 'સવારે ૧૦:૩૦ કલાકે', main: true },
  ],
  card: { hangings: 'vines', plants: 'palm', arch: 'haveli', jaali: 'mirror', medallion: 'ganesha', plaque: ['વક્રતુંડ મહાકાય સૂર્યકોટિ સમપ્રભ', 'નિર્વિઘ્નં કુરુ મે દેવ સર્વકાર્યેષુ સર્વદા'], flank: 'peacock', border: 'mirror', heading: '॥ શુભ લગ્ન ॥', guest: 'શ્રી / શ્રીમતી', hostLabel: 'નિમંત્રક', eventArch: 'flat' },
  text: {
    invocation: '॥ શ્રી ગણેશાય નમઃ ॥', intro: 'પરમ કૃપાળુ પરમાત્માની કૃપાથી અમારે આંગણે', bridePrefix: 'ચિ.', and: 'સંગ', groomPrefix: 'ચિ.', wedding: 'શુભ લગ્ન',
    request: 'આ શુભ પ્રસંગે સહકુટુંબ પધારી નવદંપતીને આશીર્વાદ આપવા નમ્ર વિનંતી.', signoff: 'દર્શનાભિલાષી', venueLabel: 'લગ્ન સ્થળ', allRites: 'બધી વિધિઓ આ જ સ્થળે થશે.',
    residenceLabel: 'નિવાસ સ્થાન', familyHead: 'આપની ઉપસ્થિતિ પ્રાર્થનીય', kidsHead: 'નાના ભૂલકાંઓનો આગ્રહ', kidsLine: 'અમારી બેનના લગ્નમાં જરૂર આવજો!',
  },
  ui: ui({
    skip: 'કંકોત્રી જુઓ', cueStory: 'વાર્તા જોવા નીચે સ્ક્રોલ કરો', cueCard: 'કંકોત્રી ખોલવા સ્ક્રોલ કરતા રહો', patrika: '॥ કંકોત્રી ॥', tap: 'વાંચવા માટે પાના પર ટેપ કરો',
    muhurat: '॥ શુભ મુહૂર્ત ॥', units: ['દિવસ', 'કલાક', 'મિનિટ', 'સેકન્ડ'], eventsHead: 'શુભ પ્રસંગો', eventsHeadEn: 'The ceremonies', calendar: 'કેલેન્ડર', directions: 'રસ્તો જુઓ',
    blessing: ['વક્રતુંડ મહાકાય સૂર્યકોટિ સમપ્રભ।', 'નિર્વિઘ્નં કુરુ મે દેવ સર્વકાર્યેષુ સર્વદા॥'], tabs: ['આમંત્રણ', 'પ્રસંગો', 'પરિવાર'],
  }),
};
