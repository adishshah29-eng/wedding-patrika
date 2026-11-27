import { ui } from '../../engine/ui.js';

export default {
  id: 'kannada', lang: 'kn', locale: 'kn-IN', numerals: 'latn', palette: 'kannada',
  fonts: { display: "'Tiro Kannada'", body: "'Noto Serif Kannada'" },
  meta: { title: 'ಸಹನಾ ❦ ವಿಕ್ರಮ್ · Kannada wedding invitation (sample)', description: 'A sample Kannada wedding invitation with a cartoon story and a 3D card.' },
  scene: { far: 'palace', mid: 'mysore', ground: { floorArt: 'kolam', posts: 'brass', canopy: 'dome', label: 'ಶುಭ ವಿವಾಹ', strings: 'jasmine', stand: 'lamp' }, frame: { arch: 'cusped', eave: 'stepped', toran: 'jasmine', pillar: 'stone', hanger: 'lamp', plate: 'ಶ್ರೀ' } },
  bride: { attire: 'saree', main: '#14633f', border: '#e0ab24', pallu: '#14633f', blouse: '#6d1f70', pattern: 'dots', patternColor: '#f2cf5a', ornaments: ['gajra', 'tikka', 'nathRing', 'belt', 'armlet'], bangles: ['#2e9a3e', '#e0ab24'], garland: ['#ffffff', '#c2185b'] },
  groom: { attire: 'veshti', head: 'peta', headColor: '#6d1f70', top: '#fbf3da', bottom: '#fffdf4', stole: '#14633f', trim: '#cf9a12', ornaments: ['tilak', 'sash'], garland: ['#ffffff', '#c2185b'] },
  ambient: [{ type: 'horn', headKind: 'cap', head: '#6d1f70', wrap: true, top: '#fbf3da', stole: '#14633f' }, { type: 'barrel', headKind: 'cap', head: '#14633f', wrap: true, top: '#fbf3da', stole: '#6d1f70' }],
  ritual: { id: 'kashiYatre' },
  shower: ['#fffaf0', '#f7e7b0', '#ffffff', '#c2185b'],
  captions: [
    ['ಮೊದಲ ಅಧ್ಯಾಯ', 'ಅರಮನೆ ಮತ್ತು ಮಲ್ಲಿಗೆಯ ಊರಿನಲ್ಲಿ', 'In the city of the palace and the jasmine'],
    ['ವಧು', '{bride}', 'The beloved daughter of Manjunath and Veena'],
    ['ವರ', '{groom}', 'The beloved son of Raghavendra and Shobha'],
    ['ಕಾಶಿ ಯಾತ್ರೆ', 'ಛತ್ರಿ ಹಿಡಿದು ಹೊರಟ ವರ', 'He sets off for Kashi with an umbrella, and is happily called back'],
    ['ದೇವರ ಕೃಪೆಯಿಂದ', 'ಶುಭ ವಿವಾಹ', '{when}'],
    ['ನಿಮಗೆ ಆಮಂತ್ರಣ', 'ಲಗ್ನ ಪತ್ರಿಕೆ', 'Your invitation awaits'],
  ],
  events: [
    { icon: 'kalash', name: 'ನಾಂದಿ', en: 'Naandi', iso: '2027-05-08T09:00:00+05:30', end: '2027-05-08T11:00:00+05:30', time: 'ಬೆಳಿಗ್ಗೆ 9:00 ಗಂಟೆ' },
    { icon: 'lamp', name: 'ಕಾಶಿ ಯಾತ್ರೆ', en: 'Kashi Yatre', iso: '2027-05-09T08:30:00+05:30', end: '2027-05-09T09:15:00+05:30', time: 'ಬೆಳಿಗ್ಗೆ 8:30 ಗಂಟೆ' },
    { icon: 'couple', name: 'ಧಾರೆ ಮುಹೂರ್ತ', en: 'Dhare Herdu: the wedding', iso: '2027-05-09T10:45:00+05:30', end: '2027-05-09T12:30:00+05:30', time: 'ಬೆಳಿಗ್ಗೆ 10:45 ಗಂಟೆ', main: true },
  ],
  card: { hangings: 'jasmine', plants: 'palm', arch: 'cusped', jaali: 'flowers', medallion: 'ganesha', plaque: ['ಶ್ರೀ ಗಣೇಶಾಯ ನಮಃ', 'ಶುಭಮಸ್ತು'], flank: 'elephant', border: 'jasmine', heading: 'ಶುಭ ವಿವಾಹ', guest: 'ಶ್ರೀ / ಶ್ರೀಮತಿ', hostLabel: 'ಆಹ್ವಾನಿಸುವವರು', eventArch: 'cusped' },
  text: {
    invocation: 'ಶ್ರೀ ಗಣೇಶಾಯ ನಮಃ', intro: 'ದೇವರ ಕೃಪೆಯಿಂದ ನಮ್ಮ ಮನೆಯಲ್ಲಿ', bridePrefix: 'ಚಿ. ಸೌ.', and: 'ಮತ್ತು', groomPrefix: 'ಚಿ.', wedding: 'ಶುಭ ವಿವಾಹ',
    request: 'ತಾವು ಕುಟುಂಬ ಸಮೇತರಾಗಿ ಆಗಮಿಸಿ ನವ ದಂಪತಿಗಳನ್ನು ಆಶೀರ್ವದಿಸಬೇಕಾಗಿ ವಿನಂತಿ.', signoff: 'ತಮ್ಮ ವಿಶ್ವಾಸಿಗಳು', venueLabel: 'ವಿವಾಹ ಸ್ಥಳ', allRites: 'ಎಲ್ಲಾ ಕಾರ್ಯಕ್ರಮಗಳು ಮಂಟಪದಲ್ಲಿ ನಡೆಯುತ್ತವೆ.',
    residenceLabel: 'ನಿವಾಸ', familyHead: 'ತಮ್ಮ ಆಗಮನವನ್ನು ಬಯಸುವವರು', kidsHead: 'ಪುಟಾಣಿಗಳ ಆಹ್ವಾನ', kidsLine: 'ನಮ್ಮ ಅಕ್ಕನ ಮದುವೆಗೆ ಖಂಡಿತ ಬನ್ನಿ!',
  },
  ui: ui({
    skip: 'ಪತ್ರಿಕೆ', cueStory: 'ಕಥೆ ನೋಡಲು ಕೆಳಗೆ ಸ್ಕ್ರೋಲ್ ಮಾಡಿ', cueCard: 'ಪತ್ರಿಕೆ ತೆರೆಯಲು ಸ್ಕ್ರೋಲ್ ಮಾಡುತ್ತಿರಿ', patrika: 'ಲಗ್ನ ಪತ್ರಿಕೆ', tap: 'ಓದಲು ಪುಟವನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ',
    muhurat: 'ಶುಭ ಮುಹೂರ್ತ', units: ['ದಿನ', 'ಗಂಟೆ', 'ನಿಮಿಷ', 'ಸೆಕೆಂಡು'], eventsHead: 'ಶುಭ ಕಾರ್ಯಕ್ರಮಗಳು', eventsHeadEn: 'The ceremonies', calendar: 'ಕ್ಯಾಲೆಂಡರ್', directions: 'ದಾರಿ ನೋಡಿ',
    blessing: ['ಶುಭಮಸ್ತು', 'ನವ ದಂಪತಿಗಳು ಸುಖವಾಗಿ ಬಾಳಲಿ'], tabs: ['ಆಮಂತ್ರಣ', 'ಕಾರ್ಯಕ್ರಮ', 'ಬಂಧುಗಳು'],
  }),
};
