import { ui } from '../../engine/ui.js';

export default {
  id: 'bihari', lang: 'hi', locale: 'hi-IN', numerals: 'deva', palette: 'bihari',
  fonts: { display: "'Rozha One'", body: "'Tiro Devanagari Hindi'" },
  meta: { title: 'प्रिया ❦ आदित्य · Maithili wedding invitation (sample)', description: 'A sample Bihari / Maithili wedding invitation with a cartoon story and a 3D card.' },
  scene: { far: 'hills', mid: 'mithila', ground: { floorArt: 'madhubani', posts: 'bamboo', canopy: 'tiled', label: 'शुभ विवाह' }, frame: { arch: 'round', apex: 150, spring: 520, eave: 'parapet', toran: 'mango', pillar: 'painted', wall: 'madhubani', hanger: 'bell', plate: '॥ श्री ॥' } },
  bride: { attire: 'saree', main: '#f2ae00', border: '#b71c1c', pallu: '#f2ae00', blouse: '#b71c1c', pattern: 'flowers', patternColor: '#b71c1c', veil: '#c62828', ornaments: ['tikka', 'nathRing', 'armlet', 'belt'], bangles: ['#c8102e', '#e0a526'] },
  groom: { attire: 'dhoti', head: 'cap', headColor: '#fffaf0', top: '#fdf3d6', stole: '#b71c1c', bottom: '#ffe9a8', ornaments: ['tilak'] },
  ambient: [{ type: 'shehnai', headKind: 'safa', head: '#b71c1c', wrap: true, top: '#fffaf0', stole: '#e0a526' }, { type: 'barrel', headKind: 'safa', head: '#e0a526', wrap: true, top: '#fffaf0', stole: '#b71c1c' }],
  ritual: { id: 'sindoor' },
  shower: ['#fffaf0', '#f7c948', '#e0a526', '#c8102e'],
  captions: [
    ['पहिल अध्याय', 'मधुबनी रंग सँ सजल गाम मे', 'In a village painted in Madhubani colours'],
    ['कनिया', '{bride}', 'The beloved daughter of the Jha family'],
    ['वर', '{groom}', 'The beloved son of the Mishra family'],
    ['सिन्दूरदान', 'सिन्दूर सँ जुड़ल दू जीवन', 'With a pinch of sindoor, two lives are joined'],
    ['भगवती कृपा सँ', 'शुभ विवाह', '{when}'],
    ['अपनेक आमन्त्रण', 'निमन्त्रण पत्र', 'Your invitation awaits'],
  ],
  events: [
    { icon: 'kalash', name: 'तिलक', en: 'Tilak', iso: '2027-12-10T11:00:00+05:30', end: '2027-12-10T13:00:00+05:30', time: 'दिन ११:०० बजे' },
    { icon: 'haldi', name: 'हरदी', en: 'Haldi', iso: '2027-12-11T09:00:00+05:30', end: '2027-12-11T11:00:00+05:30', time: 'भोर ९:०० बजे' },
    { icon: 'couple', name: 'सिन्दूरदान', en: 'Wedding: Sindoordaan', iso: '2027-12-12T22:00:00+05:30', end: '2027-12-13T00:30:00+05:30', time: 'राति १०:०० बजे', main: true },
    { icon: 'lamp', name: 'कोहबर', en: 'Kohbar', iso: '2027-12-13T01:00:00+05:30', end: '2027-12-13T02:00:00+05:30', time: 'राति १:०० बजे' },
  ],
  card: { hangings: 'vines', plants: 'banana', arch: 'round', jaali: 'phulkari', medallion: 'ganesha', plaque: ['॥ मंगलम् भगवान विष्णुः', 'मंगलम् गरुणध्वजः ॥'], flank: 'fish', border: 'madhubani', heading: 'शुभ विवाह', guest: 'श्री / श्रीमती', hostLabel: 'निमन्त्रक', eventArch: 'round' },
  text: {
    invocation: '॥ श्री गणेशाय नमः ॥', intro: 'भगवती केर असीम कृपा सँ हमरा सभक आँगन मे', bridePrefix: 'सौ. कां.', and: 'संग', groomPrefix: 'चि.', wedding: 'शुभ विवाह',
    request: 'एहि शुभ अवसर पर सपरिवार पधारि वर-कनिया केँ आशीर्वाद देबाक कृपा करी।', signoff: 'दर्शनाभिलाषी', venueLabel: 'विवाह स्थल', allRites: 'सभ विधि-विधान एहि स्थान पर होयत।',
    residenceLabel: 'निवास', familyHead: 'अपनेक बाट तकैत', kidsHead: 'धिया-पुता केर आग्रह', kidsLine: 'हमर दीदीक बियाह मे जरूर आएब!',
  },
  ui: ui({
    skip: 'पत्र देखू', cueStory: 'कथा देखबाक लेल नीचाँ स्क्रोल करू', cueCard: 'पत्र खोलबाक लेल स्क्रोल करैत रहू', patrika: '॥ निमन्त्रण पत्र ॥', tap: 'पढ़बाक लेल पन्ना पर टैप करू',
    muhurat: '॥ शुभ मुहूर्त ॥', units: ['दिन', 'घंटा', 'मिनट', 'सेकेंड'], eventsHead: 'मांगलिक विधि', eventsHeadEn: 'The ceremonies', calendar: 'कैलेंडर', directions: 'बाट देखू',
    blessing: ['मंगलम् भगवान विष्णुः मंगलम् गरुणध्वजः।', 'मंगलम् पुण्डरीकाक्षः मंगलाय तनो हरिः॥'], tabs: ['निमन्त्रण', 'विधि', 'परिवार'],
  }),
};
