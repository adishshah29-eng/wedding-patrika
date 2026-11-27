/* Writes REVIEW.md: for each tradition, the checklist and every native-language line on the page, for a reviewer to proofread.
   node scripts/make-review.mjs   (run again after changing any config or mock text) */
import { writeFileSync } from 'node:fs';
import { routes } from '../data/routes.js';
import { mock } from '../data/mock.js';
import { resolveData } from '../engine/data.js';

/* what each tradition's reviewer should look at first */
const FOCUS = {
  marathi: ['Nauvari drape, mundavalya, nath, Puneri pheta', 'Antarpat lowering, then garlands, during mangalashtak'],
  gujarati: ['Panetar (white, red border), bandhani chunari, safa', 'Hast Melap drawn as joined hands under a red cloth; order Mandvo, Pithi, Garba, wedding'],
  tamil: ['Kanjeevaram (drawn as a simple drape, not a true madisar), veshti, jasmine', 'Order of Kasi Yatra, Oonjal, Muhurtham; the swing is behind the couple'],
  punjabi: ['Lehenga, chooda, kaleere, sehra', 'Kaleere moment; Ganesha medallion by default (set card.medallion to "onkar" to change)'],
  bengali: ['Banarasi, mukut, sandalwood dots, topor', 'Paan leaves lower for Shubho Drishti; Prajapati invocation; Sindoor Daan listed after the garlands'],
  telugu: ['Basikam on both, pattu saree, pancha', 'Talambralu drawn as rice poured from two plates; Jeelakarra Bellam time before muhurtham'],
  kannada: ['Mysore silk, Mysore peta, panche', 'Kashi Yatre: only the umbrella and the groom stepping away are shown (the bride’s brother is not drawn)'],
  malayali: ['Kasavu saree, mundu', 'Thali appears by the nilavilakku; whether the "ശ്രീ ഗണേശായ നമഃ" invocation suits the family'],
  rajasthani: ['Borla, safa, sword, elephants', 'Pheras around the fire; Marwari phrases in the children’s line'],
  sikh: ['HIGHEST PRIORITY. No Guru is drawn. Guru Granth Sahib appears only as a covered palki sahib', 'Whether a palki, the couple circling it, petals, Ik Onkar on the card and doorway, a rangoli, and a sword as kirpan are all appropriate; head covering'],
  sindhi: ['HIGH PRIORITY. Sindhi in Devanagari needs a native reader', 'Saanth is only suggested (lamps and a pot; the shoe-breaking is not drawn)'],
  bihari: ['Maithili wording', 'Sindoordaan drawing; Kohbar listed after the wedding'],
};

let out = `# Cultural and language review

None of these pages has been checked by a native speaker or a community member. The text was written by an AI and the drawings
are simplified cartoons. **Do not share a route publicly as representing a tradition until someone from it has signed it off.**

Open each page (\`node scripts/serve.mjs\`, then http://localhost:5180/<route>) and tick:

- [ ] attire and ornaments  - [ ] ritual drawing  - [ ] ceremony names, order and times  - [ ] symbols and colours  - [ ] every line of text below  - [ ] letters render correctly on an iPhone and an Android phone

`;
for (const r of routes) {
  const cfg = (await import(`../routes/${r.id}/config.js`)).default;
  const d = resolveData(cfg, mock[r.id]);
  const lines = new Set();
  const add = (v) => { if (typeof v === 'string') { if (/[^\x00-ɏ -⯿]/.test(v)) lines.add(v); } else if (v && typeof v === 'object') Object.values(v).forEach(add); };
  add(cfg.captions); add(cfg.text); add(cfg.ui); add(cfg.card); add(cfg.events.map((e) => [e.name, e.time])); add(cfg.ritual.label); add(cfg.scene.ground.label); add(mock[r.id]);
  out += `## ${r.name} · \`/${r.id}\`

Reviewer: ______________  Date: ________  Result: [ ] approved  [ ] changes needed

${FOCUS[r.id].map((f) => `- [ ] ${f}`).join('\n')}
- [ ] Sample muhurat: ${d.whenEn}, ${d.main.time} (invented; confirm it is not an inauspicious period for this community)

<details><summary>${lines.size} lines to proofread (edit in routes/${r.id}/config.js and data/mock.js)</summary>

${[...lines].map((l) => `- ${l}`).join('\n')}

</details>

`;
}
writeFileSync(new URL('../REVIEW.md', import.meta.url), out);
console.log('REVIEW.md written');
