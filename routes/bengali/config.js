import { ui } from '../../engine/ui.js';

export default {
  id: 'bengali', lang: 'bn', locale: 'bn-IN', numerals: 'beng', palette: 'bengali',
  fonts: { display: "'Tiro Bangla'", body: "'Noto Serif Bengali'" },
  meta: { title: 'মৌমিতা ❦ অনির্বাণ · Bengali wedding invitation (sample)', description: 'A sample Bengali wedding invitation with a cartoon story and a 3D card.' },
  scene: { far: 'skyline', mid: 'terracotta', ground: { floorArt: 'alpana', posts: 'banana', canopy: 'flat', label: 'শুভ বিবাহ' }, frame: { arch: 'ogee', apex: 130, eave: 'parapet', toran: 'marigold', pillar: 'wood', wall: 'alpana', hanger: 'bell', plate: 'শ্রী' } },
  bride: { attire: 'saree', main: '#c8102e', border: '#d4a537', pallu: '#b00d23', blouse: '#8f0a1c', pattern: 'diamond', patternColor: '#e9c45a', veil: '#d0132f', ornaments: ['mukut', 'sandaldots', 'nathRing', 'armlet', 'belt'], mukutColor: '#fdfaf0', bangles: ['#ffffff', '#c8102e'], garland: ['#ffffff', '#c8102e'] },
  groom: { attire: 'dhoti', head: 'topor', top: '#fbf3e2', stole: '#c8102e', ornaments: ['chandan'], garland: ['#ffffff', '#c8102e'] },
  ambient: [{ type: 'dhak', headKind: 'hair', wrap: true, top: '#fdf6e8', stole: '#c8102e' }, { type: 'dhak', headKind: 'hair', wrap: true, top: '#fdf6e8', stole: '#c8102e' }],
  ritual: { id: 'shubhoDrishti' },
  shower: ['#fffaf0', '#f7c948', '#c8102e', '#fffaf0'],
  captions: [
    ['প্রথম অধ্যায়', 'পুরনো পাড়া, টেরাকোটার মন্দির আর ঢাকের বোল', 'Old neighbourhoods, a terracotta temple and the beat of the dhak'],
    ['কনে', '{bride}', 'The beloved daughter of the Sen family'],
    ['বর', '{groom}', 'The beloved son of the Basu family'],
    ['শুভদৃষ্টি', 'প্রথম চোখের মিলন', 'The paan leaves lower and their eyes meet'],
    ['প্রজাপতির আশীর্বাদে', 'শুভ বিবাহ', '{when}'],
    ['আপনার আমন্ত্রণ', 'নিমন্ত্রণ পত্র', 'Your invitation awaits'],
  ],
  events: [
    { icon: 'feast', name: 'আইবুড়োভাত', en: 'Aiburobhaat', iso: '2027-02-20T13:00:00+05:30', end: '2027-02-20T15:00:00+05:30', time: 'দুপুর ১টা' },
    { icon: 'haldi', name: 'গায়ে হলুদ', en: 'Gaye Holud', iso: '2027-02-21T09:00:00+05:30', end: '2027-02-21T11:00:00+05:30', time: 'সকাল ৯টা' },
    { icon: 'couple', name: 'শুভদৃষ্টি ও মালাবদল', en: 'Wedding: Shubho Drishti', iso: '2027-02-21T19:30:00+05:30', end: '2027-02-21T22:00:00+05:30', time: 'সন্ধ্যা ৭:৩০', main: true },
    { icon: 'lamp', name: 'সিঁদুর দান', en: 'Sindoor Daan', iso: '2027-02-21T22:30:00+05:30', end: '2027-02-21T23:30:00+05:30', time: 'রাত ১০:৩০' },
  ],
  card: { hangings: 'marigold', plants: 'banana', arch: 'ogee', jaali: 'flowers', medallion: 'shankha', plaque: ['শ্রী শ্রী প্রজাপতয়ে নমঃ', 'শুভমস্তু'], flank: 'fish', border: 'alpana', heading: 'শুভ বিবাহ', guest: 'শ্রী / শ্রীমতী', hostLabel: 'নিমন্ত্রণকর্তা', eventArch: 'ogee' },
  text: {
    invocation: 'শ্রী শ্রী প্রজাপতয়ে নমঃ', intro: 'ঈশ্বরের কৃপায় আমাদের বাড়িতে', bridePrefix: 'কল্যাণীয়া', and: 'ও', groomPrefix: 'কল্যাণীয়', wedding: 'শুভ বিবাহ',
    request: 'এই শুভ অনুষ্ঠানে সপরিবারে উপস্থিত থেকে নবদম্পতিকে আশীর্বাদ করার জন্য সাদর আমন্ত্রণ জানাই।', signoff: 'বিনীত', venueLabel: 'অনুষ্ঠান স্থল', allRites: 'সমস্ত অনুষ্ঠান এই ভবনেই হবে।',
    residenceLabel: 'বাসস্থান', familyHead: 'আপনার উপস্থিতি প্রার্থনীয়', kidsHead: 'খুদেদের আবদার', kidsLine: 'আমাদের দিদির বিয়েতে আসতেই হবে!',
  },
  ui: ui({
    skip: 'পত্র দেখুন', cueStory: 'গল্প দেখতে নিচে স্ক্রোল করুন', cueCard: 'পত্র খুলতে স্ক্রোল করতে থাকুন', patrika: 'নিমন্ত্রণ পত্র', tap: 'পড়তে একটি পাতায় ট্যাপ করুন',
    muhurat: 'শুভ লগ্ন', units: ['দিন', 'ঘণ্টা', 'মিনিট', 'সেকেন্ড'], eventsHead: 'শুভ অনুষ্ঠান', eventsHeadEn: 'The ceremonies', calendar: 'ক্যালেন্ডার', directions: 'পথ দেখুন',
    blessing: ['শুভমস্তু', 'নবদম্পতির জীবন সুখের হোক'], tabs: ['আমন্ত্রণ', 'অনুষ্ঠান', 'পরিজন'],
  }),
};
