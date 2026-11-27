import { ui } from '../../engine/ui.js';

export default {
  id: 'sindhi', lang: 'sd-Deva', locale: 'sd-Deva', dateLocale: 'hi-IN', numerals: 'deva', palette: 'sindhi',
  fonts: { display: "'Rozha One'", body: "'Tiro Devanagari Hindi'" },
  meta: { title: 'कविता ❦ नीरज · Sindhi wedding invitation (sample)', description: 'A sample Sindhi wedding invitation with a cartoon story and a 3D card.' },
  scene: { far: 'river', mid: 'riverTemple', ground: { floorArt: 'rangoli', posts: 'carved', canopy: 'pointed', label: 'शुभ शादी' }, frame: { arch: 'ogee', apex: 140, eave: 'brass', toran: 'marigold', pillar: 'wood', hanger: 'lamp', plate: '॥ श्री ॥' } },
  bride: { attire: 'lehenga', main: '#b3141b', border: '#d9a93f', blouse: '#8f0f14', dupatta: '#d6336c', pattern: 'dots', patternColor: '#f2d27a', veil: '#c82030', ornaments: ['tikka', 'nathRing', 'gajra', 'belt', 'armlet'], bangles: ['#c8102e', '#ffffff'] },
  groom: { attire: 'sherwani', head: 'sehra', headColor: '#9d1b1f', headTrim: '#d9a93f', top: '#f6e8c8', bottom: '#fffaf0', stole: '#14606a', ornaments: ['sash', 'tilak'] },
  ambient: [{ type: 'shehnai', headKind: 'safa', head: '#14606a', wrap: true, top: '#fffaf0', stole: '#9d1b1f' }, { type: 'barrel', headKind: 'safa', head: '#9d1b1f', wrap: true, top: '#fffaf0', stole: '#14606a' }],
  ritual: { id: 'saanth' },
  shower: ['#fffaf0', '#f7e7b0', '#d9a93f', '#c8102e'],
  captions: [
    ['पहिरियों बाबु', 'नदीअ जे किनारे, ॾीअनि जी रोशनीअ में', 'By the riverside, in the light of earthen lamps'],
    ['कुंवारि', '{bride}', 'The beloved daughter of the Lalwani family'],
    ['घोटु', '{groom}', 'The beloved son of the Mirchandani family'],
    ['सांठ', 'सांठ जी रस्म', 'The Saanth ceremony, with lamps and blessings'],
    ['झूलेलाल जी कृपा सां', 'शुभ शादी', '{when}'],
    ['तव्हां खे नींढ', 'कंकोट्री', 'Your invitation awaits'],
  ],
  events: [
    { icon: 'kalash', name: 'बेराना साहिब', en: 'Berana Sahib', iso: '2027-12-03T18:00:00+05:30', end: '2027-12-03T20:00:00+05:30', time: 'शाम जो ६:०० वॻे' },
    { icon: 'lamp', name: 'सांठ', en: 'Saanth', iso: '2027-12-04T10:00:00+05:30', end: '2027-12-04T12:00:00+05:30', time: 'सुबुह जो १०:०० वॻे' },
    { icon: 'ring', name: 'दातार', en: 'Datar', iso: '2027-12-04T19:00:00+05:30', end: '2027-12-04T20:30:00+05:30', time: 'शाम जो ७:०० वॻे' },
    { icon: 'fire', name: 'लावां', en: 'Wedding: Laavan', iso: '2027-12-05T11:30:00+05:30', end: '2027-12-05T14:00:00+05:30', time: 'सुबुह जो ११:३० वॻे', main: true },
  ],
  card: { hangings: 'marigold', plants: 'palm', arch: 'ogee', jaali: 'scales', medallion: 'ganesha', plaque: ['॥ श्री गणेशाय नमः ॥', '॥ जय झूलेलाल ॥'], flank: 'lamp', border: 'wave', heading: 'शुभ शादी', guest: 'श्री / श्रीमती', hostLabel: 'नींढ ॾींदड़', eventArch: 'ogee' },
  text: {
    invocation: '॥ जय झूलेलाल ॥', intro: 'झूलेलाल साईंअ जी कृपा सां असां जे घर', bridePrefix: 'सौ. कां.', and: 'ऐं', groomPrefix: 'चि.', wedding: 'शुभ शादी',
    request: 'हिन मंगल मौक़े ते परिवार सणु अची घोट-कुंवारि खे आसीस ॾियण जी कृपा कयो।', signoff: 'तव्हां जा स्नेही', venueLabel: 'शादीअ जो हंधु', allRites: 'सभु रस्मूं इन्हीअ हंधि थींदियूं।',
    residenceLabel: 'घर', familyHead: 'तव्हां जे अचण जा चाहींदड़', kidsHead: 'ॿारनि जी वेनती', kidsLine: 'असां जी दीदीअ जी शादीअ में ज़रूर अचिजो!',
  },
  ui: ui({
    skip: 'कंकोट्री ॾिसो', cueStory: 'आखाणी ॾिसण लाइ हेठि स्क्रोल कयो', cueCard: 'कंकोट्री खोलण लाइ स्क्रोल कंदा रहो', patrika: '॥ कंकोट्री ॥', tap: 'पढ़ण लाइ पने ते टैप कयो',
    muhurat: '॥ शुभ महूरत ॥', units: ['ॾींहं', 'कलाक', 'मिंट', 'सेकंड'], eventsHead: 'मंगल रस्मूं', eventsHeadEn: 'The ceremonies', calendar: 'कैलेंडर', directions: 'रस्तो ॾिसो',
    blessing: ['आयोलाल झूलेलाल', 'जोड़ी सलामत रहे'], tabs: ['नींढ', 'रस्मूं', 'परिवार'],
  }),
};
