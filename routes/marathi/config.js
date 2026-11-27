import { ui } from '../../engine/ui.js';

export default {
  id: 'marathi', lang: 'mr', locale: 'mr-IN', numerals: 'deva', palette: 'marathi',
  fonts: { display: "'Rozha One'", body: "'Tiro Devanagari Marathi'" },
  meta: { title: 'ऋतुजा ❦ ओंकार · Marathi wedding invitation (sample)', description: 'A sample Maharashtrian wedding invitation with a cartoon story and a 3D patrika.' },
  scene: { far: 'sahyadri', mid: 'konkan', ground: { floorArt: 'rangoli', posts: 'banana', canopy: 'flat', label: '॥ शुभमंगल ॥' }, frame: { arch: 'cusped', eave: 'tiles', toran: 'mango', pillar: 'wood', hanger: 'kandil', plate: '॥ श्री ॥' } },
  bride: { attire: 'nauvari', main: '#1f7a3a', shade: '#155c2b', border: '#8a1538', blouse: '#8a1538', pattern: 'diamond', ornaments: ['chandrakor', 'nath', 'mundavalya', 'gajra'] },
  groom: { attire: 'dhoti', head: 'pheta', top: '#fbf1d8', stole: '#8a1538', ornaments: ['mundavalya', 'tilak'] },
  ambient: [{ type: 'dhol', head: '#f07c12' }, { type: 'dhol', head: '#f07c12' }],
  ritual: { id: 'antarpat', label: 'शुभमंगल सावधान' },
  shower: ['#fffaf0', '#f7e7b0', '#fffaf0', '#f2c230', '#c8102e'],
  captions: [
    ['पहिला अध्याय', 'सह्याद्री आणि सागराच्या मधल्या कोकणात', 'Once upon a time, between the Sahyadri and the sea'],
    ['वधू', '{bride}', 'The beloved daughter of the Deshmukh family'],
    ['वर', '{groom}', 'The beloved son of the Kulkarni family'],
    ['मंगलाष्टक', '॥ शुभमंगल सावधान ॥', 'The antarpat lowers, the akshata falls, and two families become one'],
    ['श्री गणेशाच्या कृपेने', '॥ शुभविवाह ॥', '{when}'],
    ['आपले आमंत्रण', 'निमंत्रण पत्रिका', 'Your invitation awaits'],
  ],
  events: [
    { icon: 'ring', name: 'साखरपुडा', en: 'Sakharpuda', iso: '2027-02-06T11:30:00+05:30', end: '2027-02-06T13:00:00+05:30', time: 'सकाळी ११:३० वाजता' },
    { icon: 'haldi', name: 'हळद', en: 'Haldi', iso: '2027-02-06T16:00:00+05:30', end: '2027-02-06T18:00:00+05:30', time: 'सायं. ४:०० वाजता' },
    { icon: 'couple', name: 'शुभविवाह', en: 'Mangalashtak and wedding', iso: '2027-02-07T11:20:00+05:30', end: '2027-02-07T13:30:00+05:30', time: 'सकाळी ११:२० वाजता', main: true },
  ],
  card: { hangings: 'vines', plants: 'palm', arch: 'cusped', jaali: 'ogee', medallion: 'ganesha', plaque: ['॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ', 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥'], flank: 'elephant', border: 'lotus', heading: '॥ शुभविवाह ॥', guest: 'सौ. / श्री.', hostLabel: 'निमंत्रक', eventArch: 'cusped' },
  text: {
    invocation: '॥ श्री गणेशाय नमः ॥', intro: 'श्री कृपेकरून आमचे येथे', bridePrefix: 'चि. सौ. कां.', and: 'आणि', groomPrefix: 'चि.', wedding: 'शुभविवाह',
    request: 'तरी आपण सहकुटुंब सहपरिवार उपस्थित राहून वधू-वरांस शुभाशीर्वाद द्यावेत, ही विनंती.', signoff: 'आपले स्नेहांकित', venueLabel: 'विवाह स्थळ', allRites: 'सर्व मंगल विधी कार्यालयात होतील.',
    residenceLabel: 'निवास स्थान', familyHead: 'अगत्य येण्याची कृपा करावी', kidsHead: 'बालगोपाळांचा आग्रह', kidsLine: 'आमच्या ताईच्या लग्नाला यायचं हां!',
  },
  ui: ui({
    skip: 'पत्रिकेकडे', cueStory: 'कथा पाहण्यासाठी खाली स्क्रोल करा', cueCard: 'पत्रिका उघडण्यासाठी स्क्रोल करत रहा', patrika: '॥ निमंत्रण पत्रिका ॥', tap: 'वाचण्यासाठी पानावर टॅप करा',
    muhurat: '॥ शुभमुहूर्त ॥', units: ['दिवस', 'तास', 'मिनिटे', 'सेकंद'], eventsHead: 'मंगल कार्यक्रम', eventsHeadEn: 'The ceremonies', calendar: 'कॅलेंडर', directions: 'मार्ग पहा',
    blessing: ['वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।', 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥'], tabs: ['निमंत्रण', 'कार्यक्रम', 'आग्रह'],
  }),
};
