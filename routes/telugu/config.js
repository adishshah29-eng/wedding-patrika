import { ui } from '../../engine/ui.js';

export default {
  id: 'telugu', lang: 'te', locale: 'te-IN', numerals: 'latn', palette: 'telugu',
  fonts: { display: "'Tiro Telugu'", body: "'Noto Serif Telugu'" },
  meta: { title: 'శ్రావణి ❦ కార్తీక్ · Telugu wedding invitation (sample)', description: 'A sample Telugu wedding invitation with a cartoon story and a 3D card.' },
  scene: { far: 'hills', mid: 'teluguVillage', ground: { floorArt: 'kolam', posts: 'banana', canopy: 'flat', label: 'శుభ వివాహం', stand: 'lamp' }, frame: { arch: 'cusped', eave: 'tiles', toran: 'banana', pillar: 'banana', hanger: 'bell', plate: 'శ్రీ' } },
  bride: { attire: 'saree', main: '#f2ae00', border: '#c8102e', pallu: '#f2ae00', blouse: '#c8102e', pattern: 'dots', patternColor: '#c8102e', ornaments: ['basikam', 'gajra', 'nathRing', 'belt', 'armlet'], bangles: ['#c8102e', '#2e9a3e'] },
  groom: { attire: 'veshti', top: '#fdf3d2', bottom: '#fffdf2', stole: '#c8102e', trim: '#c8102e', ornaments: ['basikam', 'tilak', 'sash'] },
  ambient: [{ type: 'horn', headKind: 'hair', wrap: true, top: '#fdf6e0', stole: '#c8102e' }, { type: 'barrel', headKind: 'hair', wrap: true, top: '#fdf6e0', stole: '#2f8f6b' }],
  ritual: { id: 'talambralu' },
  shower: ['#fffbe8', '#f7c948', '#fff1b0', '#c8102e'],
  captions: [
    ['మొదటి అధ్యాయం', 'కొబ్బరి చెట్లు, గుడి గోపురం ఉన్న పల్లెలో', 'In a village of coconut palms and a temple tower'],
    ['వధువు', '{bride}', 'The beloved daughter of Srinivas and Padmaja'],
    ['వరుడు', '{groom}', 'The beloved son of Ramana and Sujatha'],
    ['తలంబ్రాలు', 'ముత్యాల తలంబ్రాలు', 'The couple shower rice over each other’s heads'],
    ['శ్రీ గణేశుని ఆశీస్సులతో', 'శుభ వివాహం', '{when}'],
    ['మీకు ఆహ్వానం', 'శుభలేఖ', 'Your invitation awaits'],
  ],
  events: [
    { icon: 'haldi', name: 'పెళ్ళికూతురు', en: 'Pellikuthuru', iso: '2027-04-17T10:00:00+05:30', end: '2027-04-17T12:00:00+05:30', time: 'ఉదయం 10:00 గంటలకు' },
    { icon: 'kalash', name: 'జీలకర్ర బెల్లం', en: 'Jeelakarra Bellam', iso: '2027-04-18T09:45:00+05:30', end: '2027-04-18T10:10:00+05:30', time: 'ఉదయం 9:45 గంటలకు' },
    { icon: 'couple', name: 'ముహూర్తం', en: 'Muhurtham and Talambralu', iso: '2027-04-18T10:15:00+05:30', end: '2027-04-18T13:00:00+05:30', time: 'ఉదయం 10:15 గంటలకు', main: true },
  ],
  card: { hangings: 'marigold', plants: 'banana', arch: 'cusped', jaali: 'kolam', medallion: 'ganesha', plaque: ['శ్రీ గణేశాయ నమః', 'శుభమస్తు అవిఘ్నమస్తు'], flank: 'parrot', border: 'kolam', heading: 'శుభ వివాహం', guest: 'శ్రీ / శ్రీమతి', hostLabel: 'ఆహ్వానించువారు', eventArch: 'cusped' },
  text: {
    invocation: 'శ్రీ గణేశాయ నమః', intro: 'భగవంతుని కృపతో మా ఇంట', bridePrefix: 'చి. ల. సౌ.', and: 'మరియు', groomPrefix: 'చి.', wedding: 'శుభ వివాహం',
    request: 'మీరు సకుటుంబ సమేతంగా విచ్చేసి నూతన దంపతులను ఆశీర్వదించవలసిందిగా కోరుతున్నాము.', signoff: 'ఇట్లు మీ శ్రేయోభిలాషులు', venueLabel: 'వివాహ వేదిక', allRites: 'అన్ని కార్యక్రమాలు మండపంలో జరుగును.',
    residenceLabel: 'నివాసం', familyHead: 'మీ రాకను కోరువారు', kidsHead: 'చిన్నారుల ఆహ్వానం', kidsLine: 'మా అక్క పెళ్ళికి తప్పకుండా రావాలి!',
  },
  ui: ui({
    skip: 'శుభలేఖ', cueStory: 'కథ చూడటానికి కిందికి స్క్రోల్ చేయండి', cueCard: 'శుభలేఖ తెరవడానికి స్క్రోల్ చేస్తూ ఉండండి', patrika: 'శుభలేఖ', tap: 'చదవడానికి పేజీని తాకండి',
    muhurat: 'సుముహూర్తం', units: ['రోజులు', 'గంటలు', 'నిమిషాలు', 'సెకన్లు'], eventsHead: 'శుభ కార్యక్రమాలు', eventsHeadEn: 'The ceremonies', calendar: 'క్యాలెండర్', directions: 'దారి చూడండి',
    blessing: ['శుభమస్తు అవిఘ్నమస్తు', 'నూతన దంపతులు చిరకాలం వర్ధిల్లాలి'], tabs: ['ఆహ్వానం', 'కార్యక్రమాలు', 'బంధువులు'],
  }),
};
