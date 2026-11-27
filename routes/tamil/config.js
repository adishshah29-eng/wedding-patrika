import { ui } from '../../engine/ui.js';

export default {
  id: 'tamil', lang: 'ta', locale: 'ta-IN', numerals: 'latn', palette: 'tamil',
  fonts: { display: "'Tiro Tamil'", body: "'Noto Serif Tamil'" },
  meta: { title: 'மீனாட்சி ❦ அர்ஜுன் · Tamil wedding invitation (sample)', description: 'A sample Tamil wedding invitation with a cartoon story and a 3D card.' },
  scene: { far: 'hills', mid: 'gopuram', ground: { floorArt: 'kolam', posts: 'banana', canopy: 'flat', label: 'சுப முகூர்த்தம்', strings: 'jasmine', stand: 'lamp' }, frame: { arch: 'gopuram', apex: 130, eave: 'stepped', toran: 'banana', pillar: 'banana', wall: 'kolam', hanger: 'bell', plate: 'ஸ்ரீ' } },
  bride: { attire: 'saree', main: '#b0103a', border: '#e9b422', pallu: '#b0103a', blouse: '#2f7a3c', pattern: 'checks', patternColor: '#f2c230', hair: 'plait', ornaments: ['gajra', 'tikka', 'belt', 'armlet'], bangles: ['#2e9a3e', '#e9b422'], garland: ['#ffffff', '#c8102e'] },
  groom: { attire: 'veshti', top: '#fdf6e0', bottom: '#fffdf5', stole: '#b0103a', trim: '#d99c14', ornaments: ['chandan', 'sash'], garland: ['#ffffff', '#c8102e'] },
  ambient: [{ type: 'horn', headKind: 'hair', wrap: true, top: '#fdf6e0', stole: '#b0103a' }, { type: 'barrel', headKind: 'hair', wrap: true, top: '#fdf6e0', stole: '#2f8f6b' }],
  ritual: { id: 'oonjal' },
  shower: ['#fffaf0', '#f7e7b0', '#fffaf0', '#f2c230', '#c8102e'],
  captions: [
    ['முதல் அத்தியாயம்', 'கோபுரங்களும் கோலங்களும் சூழ்ந்த ஊரில்', 'In a town of temple towers and kolams at every door'],
    ['மணமகள்', '{bride}', 'The beloved daughter of Ramesh and Latha'],
    ['மணமகன்', '{groom}', 'The beloved son of Senthil and Kavitha'],
    ['ஊஞ்சல்', 'மங்கள ஊஞ்சல்', 'The couple sway together on the wedding swing'],
    ['இறைவன் அருளால்', 'சுப முகூர்த்தம்', '{when}'],
    ['உங்களுக்கான அழைப்பு', 'திருமண அழைப்பிதழ்', 'Your invitation awaits'],
  ],
  events: [
    { icon: 'ring', name: 'நிச்சயதார்த்தம்', en: 'Nichayathartham', iso: '2027-03-20T17:00:00+05:30', end: '2027-03-20T19:00:00+05:30', time: 'மாலை 5:00 மணி' },
    { icon: 'lamp', name: 'காசி யாத்திரை', en: 'Kasi Yatra', iso: '2027-03-21T06:00:00+05:30', end: '2027-03-21T06:30:00+05:30', time: 'காலை 6:00 மணி' },
    { icon: 'music', name: 'ஊஞ்சல்', en: 'Oonjal', iso: '2027-03-21T06:45:00+05:30', end: '2027-03-21T07:20:00+05:30', time: 'காலை 6:45 மணி' },
    { icon: 'couple', name: 'முகூர்த்தம்', en: 'Muhurtham', iso: '2027-03-21T07:30:00+05:30', end: '2027-03-21T09:00:00+05:30', time: 'காலை 7:30 மணி', main: true },
  ],
  card: { hangings: 'jasmine', plants: 'banana', arch: 'gopuram', jaali: 'kolam', medallion: 'ganesha', plaque: ['ஸ்ரீ விநாயகர் துணை', 'மங்களம் உண்டாகட்டும்'], flank: 'parrot', border: 'kolam', heading: 'திருமண அழைப்பிதழ்', guest: 'திரு / திருமதி', hostLabel: 'அன்புடன் அழைப்பவர்', eventArch: 'gopuram' },
  text: {
    invocation: 'ஸ்ரீ விநாயகர் துணை', intro: 'இறைவன் திருவருளால் எங்கள் இல்லத் திருமணம்', bridePrefix: 'திருவளர்ச்செல்வி', and: 'மற்றும்', groomPrefix: 'திருவளர்ச்செல்வன்', wedding: 'திருமண விழா',
    request: 'தாங்கள் குடும்பத்துடன் வருகை தந்து மணமக்களை வாழ்த்தி அருளுமாறு அன்புடன் அழைக்கிறோம்.', signoff: 'அன்புடன்', venueLabel: 'திருமண இடம்', allRites: 'அனைத்து நிகழ்ச்சிகளும் மண்டபத்தில் நடைபெறும்.',
    residenceLabel: 'இல்ல முகவரி', familyHead: 'தங்கள் வருகையை விரும்பும்', kidsHead: 'குட்டிகளின் அழைப்பு', kidsLine: 'எங்கள் அக்கா திருமணத்திற்கு கட்டாயம் வாங்க!',
  },
  ui: ui({
    skip: 'அழைப்பிதழ்', cueStory: 'கதையைக் காண கீழே ஸ்க்ரோல் செய்யவும்', cueCard: 'அழைப்பிதழைத் திறக்க தொடர்ந்து ஸ்க்ரோல் செய்யவும்', patrika: 'திருமண அழைப்பிதழ்', tap: 'படிக்க ஒரு பக்கத்தைத் தட்டவும்',
    muhurat: 'சுப முகூர்த்தம்', units: ['நாள்', 'மணி', 'நிமிடம்', 'நொடி'], eventsHead: 'திருமண நிகழ்ச்சிகள்', eventsHeadEn: 'The ceremonies', calendar: 'நாட்காட்டி', directions: 'வழி காட்டு',
    blessing: ['மங்களம் உண்டாகட்டும்', 'மணமக்கள் பல்லாண்டு வாழ்க'], tabs: ['அழைப்பு', 'நிகழ்ச்சிகள்', 'உறவினர்'],
  }),
};
