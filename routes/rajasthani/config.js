import { ui } from '../../engine/ui.js';

export default {
  id: 'rajasthani', lang: 'hi', locale: 'hi-IN', numerals: 'deva', palette: 'rajasthani',
  fonts: { display: "'Rozha One'", body: "'Tiro Devanagari Hindi'" },
  meta: { title: 'अनन्या ❦ विक्रम · Rajasthani wedding invitation (sample)', description: 'A sample Rajasthani wedding invitation with a cartoon story and a 3D card.' },
  scene: { far: 'fortRidge', mid: 'hawaMahal', ground: { floorArt: 'rangoli', posts: 'carved', canopy: 'dome', label: 'शुभ विवाह' }, frame: { arch: 'scallop', apex: 120, spring: 470, eave: 'parapet', toran: 'marigold', pillar: 'stone', wall: 'jaali', hanger: 'lantern', plate: '॥ श्री ॥' } },
  bride: { attire: 'lehenga', main: '#c2185b', border: '#d9a93f', blouse: '#8a1538', dupatta: '#f07c12', pattern: 'mirror', patternColor: '#f2d27a', veil: '#e94e77', ornaments: ['borla', 'nathRing', 'armlet', 'belt'], bangles: ['#ffffff', '#c8102e'] },
  groom: { attire: 'sherwani', head: 'safa', headColor: '#f07c12', headTrim: '#c8102e', top: '#fbe9c6', bottom: '#f7ead0', stole: '#8a1538', ornaments: ['sash', 'sword', 'tilak'] },
  ambient: [{ type: 'elephant' }, { type: 'elephant' }],
  ritual: { id: 'pheras' },
  shower: ['#f39c12', '#f7c948', '#c2185b', '#fff4e6'],
  captions: [
    ['पहला अध्याय', 'गुलाबी महलों और झरोखों के शहर में', 'In a city of pink palaces and latticed windows'],
    ['वधू', '{bride}', 'The beloved daughter of Mahendra Singh and Sunita'],
    ['वर', '{groom}', 'The beloved son of Rajendra Singh and Mamta'],
    ['फेरे', 'अग्नि के साक्षी सात वचन', 'Around the sacred fire, seven promises'],
    ['श्री गणेश की कृपा से', 'शुभ विवाह', '{when}'],
    ['पधारो म्हारे देस', 'निमंत्रण पत्रिका', 'Your invitation awaits'],
  ],
  events: [
    { icon: 'kalash', name: 'तिलक', en: 'Tilak', iso: '2027-11-18T11:00:00+05:30', end: '2027-11-18T13:00:00+05:30', time: 'प्रातः ११:०० बजे' },
    { icon: 'music', name: 'महफ़िल', en: 'Mehfil', iso: '2027-11-19T19:30:00+05:30', end: '2027-11-19T23:00:00+05:30', time: 'सायं ७:३० बजे' },
    { icon: 'dance', name: 'बारात', en: 'Baraat', iso: '2027-11-20T18:00:00+05:30', end: '2027-11-20T20:00:00+05:30', time: 'सायं ६:०० बजे' },
    { icon: 'fire', name: 'पाणिग्रहण (फेरे)', en: 'Pheras', iso: '2027-11-20T21:15:00+05:30', end: '2027-11-20T23:45:00+05:30', time: 'रात्रि ९:१५ बजे', main: true },
  ],
  card: { hangings: 'marigold', plants: 'palm', arch: 'scallop', jaali: 'ogee', medallion: 'ganesha', plaque: ['॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ', 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥'], flank: 'elephant', border: 'camel', heading: 'शुभ विवाह', guest: 'श्री / श्रीमती', hostLabel: 'विनीत', eventArch: 'scallop' },
  text: {
    invocation: '॥ श्री गणेशाय नमः ॥', intro: 'परम पिता परमेश्वर की असीम कृपा से हमारे आँगन में', bridePrefix: 'सौ. कां.', and: 'संग', groomPrefix: 'चि.', wedding: 'शुभ विवाह',
    request: 'इस मंगल अवसर पर सपरिवार पधारकर वर-वधू को आशीर्वाद प्रदान करने की कृपा करें।', signoff: 'दर्शनाभिलाषी', venueLabel: 'विवाह स्थल', allRites: 'सभी मांगलिक कार्यक्रम इसी स्थान पर होंगे।',
    residenceLabel: 'निवास', familyHead: 'आपकी उपस्थिति के अभिलाषी', kidsHead: 'बाल मनुहार', kidsLine: 'म्हारी बुआ री शादी में जलूल-जलूल आजो!',
  },
  ui: ui({
    skip: 'पत्रिका देखें', cueStory: 'कहानी देखने के लिए नीचे स्क्रोल करें', cueCard: 'पत्रिका खोलने के लिए स्क्रोल करते रहें', patrika: '॥ निमंत्रण पत्रिका ॥', tap: 'पढ़ने के लिए पन्ने पर टैप करें',
    muhurat: '॥ शुभ मुहूर्त ॥', units: ['दिन', 'घंटे', 'मिनट', 'सेकंड'], eventsHead: 'मांगलिक कार्यक्रम', eventsHeadEn: 'The ceremonies', calendar: 'कैलेंडर', directions: 'रास्ता देखें',
    blessing: ['वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।', 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥'], tabs: ['निमंत्रण', 'कार्यक्रम', 'मनुहार'],
  }),
};
