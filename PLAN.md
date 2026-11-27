# Shubh Patrika: implementation plan

A demo site of animated, cartoon-style wedding invitations, one route per Indian wedding tradition, behind a cartoon landing page. Every route uses mock data. It is built from the engine already proven in `../wedding-site` (a real couple's invitation), which stays a separate project and is never copied here with its real data.

---

## 0. Decisions this plan takes (change any before Phase 1)

| # | Decision | Default taken | Why |
|---|---|---|---|
| D1 | Where the real couple's site lives | Stays in `../wedding-site`, its own repo and URL. Nothing real enters `shubh-patrika` | This site is a public demo; real names, phones and addresses must never ship here |
| D2 | Stack | Static HTML + CSS + ES modules, GSAP + ScrollTrigger + Lenis from CDN, no build step | Same as the proven site; Vercel serves it as-is; nothing to compile |
| D3 | Local dev port | `5180` (3000 is `pawred`, 5173 is `wedding-site`) | No clashes with running projects |
| D4 | URLs | `/` landing, `/<tradition>` per route (clean URLs, no `.html`) | Matches the "/tamil, /gujarati" ask |
| D5 | First batch | Engine + landing + `/marathi`, `/gujarati`, `/tamil`, `/punjabi` | One West, one South, one North, plus the port of what exists; review before the rest |
| D6 | Card | The cartoon card (`../wedding-site/preview/cartoon-card.html`) becomes the card for every route, in each tradition's motifs | The user approved this direction for the mock sites |
| D7 | Card inside | Three tri-fold panels typeset in HTML/SVG (not scans), in the route's script and English | Crisp on phones, reads in the modal, no real data |
| D8 | Numerals | Native digits where they are customary on invitations: Devanagari (Marathi, Hindi), Gujarati, Bengali. Western digits for Tamil, Telugu, Kannada, Malayalam, Gurmukhi | Matches what printed cards in each community actually use |

---

## 1. What gets built

**Routes (12)**, each a full invitation: story hero → 3D cartoon card → countdown → ceremonies → venue → hosts → footer.

| Route | Tradition | Region (landing filter) |
|---|---|---|
| `/marathi` | Maharashtrian | West |
| `/gujarati` | Gujarati | West |
| `/rajasthani` | Marwari / Rajasthani | North |
| `/punjabi` | Punjabi (Hindu) | North |
| `/sikh` | Sikh, Anand Karaj | North |
| `/sindhi` | Sindhi | West |
| `/bihari` | Bihari / Maithili | East |
| `/bengali` | Bengali | East |
| `/tamil` | Tamil | South |
| `/telugu` | Telugu | South |
| `/kannada` | Kannada | South |
| `/malayali` | Kerala | South |

**Landing `/`:** a cartoon toran gateway hero, then a grid of all 12 cartoon cards that turn in 3D on hover/tap and open their route, filterable by region.

**Not in scope now:** RSVP or any form that stores data, guest-name personalisation (explicitly removed earlier), music, a CMS, custom-invite generation for real couples. Each is listed in section 12 as a later option.

---

## 2. Folder structure

```
shubh-patrika/
├─ PLAN.md                      this file
├─ index.html                   landing page
├─ vercel.json                  clean URLs, caching headers, 404
├─ 404.html                     cartoon "this patrika got lost" page
├─ engine/                      shared, tradition-agnostic code
│  ├─ boot.js                   reads the route config, mounts everything, starts GSAP/Lenis
│  ├─ story.js                  builds the pinned story timeline from config.story.beats
│  ├─ patrika.js                3D cover turn → insert slides out → tri-fold opens (desktop + phone pan)
│  ├─ sections.js               renders countdown, ceremonies, venue, hosts, footer from config
│  ├─ modal.js                  panel reader (typeset view only; no scans)
│  ├─ cue.js                    bilingual scroll guide, phase texts from config
│  ├─ calendar.js               Google Calendar links from config.events
│  └─ engine.css                layout, 3D, sections, modal, cue (ported from wedding-site/styles.css)
├─ art/                         SVG generators, all return strings
│  ├─ kit.js                    shared primitives: marigoldString, mangoLeaves, toran, rangoli, kandil, palm, banana, archOpening, cuspedArch, stars, fireflies, petals
│  ├─ palette.js                named palettes per tradition (CSS custom properties + JS values)
│  ├─ people/                   one module per tradition: bride(), groom(), ambient() figures
│  ├─ scenes/                   one module per tradition: sky(), far(), mid(), ground(), frame(), mandap()
│  └─ card/
│     ├─ cover.js               cartoon cover front/back from motif slots (section 5)
│     ├─ motifs.js              medallions, flanking animals, borders, corner florals
│     └─ panels.js              typesets the three tri-fold panels from config.card.panels
├─ routes/
│  ├─ marathi/  index.html  config.js
│  ├─ gujarati/ index.html  config.js
│  └─ …one folder per route
├─ data/
│  ├─ mock.js                   mock couples, families, dates, venues (section 7)
│  └─ routes.js                 the route registry used by the landing grid and nav
├─ fonts.css                    Google Fonts links per script, subset with &text= where possible
├─ scripts/
│  ├─ check-mock.mjs            fails if any real data from wedding-site appears (section 7)
│  └─ shoot-all.mjs             screenshots every route at 1440 and 390 (wraps the taste-skill shooter)
└─ reference/
   └─ cartoon-card.html         copy of the approved preview, the visual reference for the card
```

`routes/<name>/index.html` is a thin shell: head (title, description, og, theme-color, script font), the empty section skeleton, and

```html
<script type="module">import { boot } from '/engine/boot.js'; import config from './config.js'; boot(config);</script>
```

Vercel maps `/gujarati` → `routes/gujarati/index.html` with a rewrite (section 9), so URLs stay clean while files stay grouped.

---

## 3. Porting the engine from `wedding-site`

Reference files and what each becomes. The rule: anything that names a person, place, colour or ritual moves into config or art; the engine keeps only mechanics.

| Source (`../wedding-site`) | Lines | Becomes | What changes |
|---|---|---|---|
| `main.js` Lenis + mouse/tilt parallax | 1–33 | `engine/boot.js` | unchanged logic |
| `main.js` petal/akshata `burst()` | 35–52 | `engine/story.js` | colours from `config.story.shower.colors` |
| `main.js` story timeline | 54–128 | `engine/story.js` | hard-coded selectors and times become a beat list (below) |
| `main.js` patrika timeline | 129–193 | `engine/patrika.js` | unchanged sequence; cover faces become SVG, `drop()` and fit logic kept |
| `main.js` modal, countdown, calendar, skip, cue | 194–287 | `modal.js`, `sections.js`, `calendar.js`, `cue.js` | strings and dates from config; scan tab removed |
| `art.js` hills, village, ground/mandap, wada frame | 16–156, 308–365 | `art/scenes/marathi.js` + `art/kit.js` | generic pieces (toran, leaves, marigolds, cusped arch, rangoli, kandil) move to the kit |
| `art.js` dhol, antarpat, varmala, mundavalya, bride, groom | 157–307 | `art/people/marathi.js` | unchanged drawings, palette-driven |
| `art.js` decor exports (`window.ART`) | 373–433 | `art/kit.js` named exports | ES module exports instead of a global |
| `styles.css` | 350 | `engine/engine.css` + per-route `--vars` | every colour becomes a custom property set by `palette.js` |
| `preview/cartoon-card.html` | 148 | `art/card/cover.js` + `motifs.js` | split into slots (section 5) |

### Story timeline as data

The current timeline (`main.js` 54–128) is a fixed sequence. It becomes a list of beats that every tradition fills differently:

```js
story: {
  length: 7.5,                       // screens of pinned scroll
  beats: [
    { at: 0,   type: 'intro' },                                   // camera eases back from the frame
    { at: 0.9, type: 'caption', id: 'c1' },
    { at: 0.8, type: 'sky', to: 'sunset', dur: 3 },
    { at: 2.0, type: 'enter', actor: 'bride', from: -80, to: -24 },
    { at: 3.0, type: 'enter', actor: 'groom', from: 80, to: 24 },
    { at: 4.0, type: 'enter', actor: 'ambientL', to: -27 },       // dhol / garba pair / nadaswaram
    { at: 4.1, type: 'reveal', target: 'mandap' },
    { at: 4.2, type: 'ritual', id: 'antarpat' },                  // the tradition's signature moment (section 4)
    { at: 5.25, type: 'garland' },
    { at: 5.35, type: 'shower' },
    { at: 5.6, type: 'sky', to: 'night', dur: 1 },
    { at: 7.2, type: 'flythrough' }
  ]
}
```

`story.js` maps each `type` to a small function that adds tweens at `at`. The phone positions (`isSmall()` branches in `main.js`) become `{ to: -24, toPhone: -22 }` on the beat. A ritual is a named module in `art/people/<tradition>.js` exporting `{ svg(), timeline(tl, at) }`, so the antarpat drop and the Bengali paan-leaf reveal live next to their drawings.

### Patrika engine

`patrika.js` keeps the exact sequence that works today: the cover turns with a light sweep and its shadow thins, the insert slides out, the cover drops, the left flap opens, then the right, and phones pan left panel → middle → right → overview. Changes:

- Cover faces are inline SVG from `art/card/cover.js` instead of the photo-cutout WebP faces. The `.shine` mask switches from the WebP to an SVG `clipPath` of the card outline with the notch.
- The rope stays a separate plane that sways (`cv-rope`), drawn in SVG from the preview's rope paths.
- Panels are HTML from `art/card/panels.js`, keeping the wavy die-cut mask (`styles.css` `.panel, .pf` mask) and the fold shading.
- Card proportions come from `config.card.aspect`; the engine computes `--pw`, cover margins and edge offsets from it instead of the fixed `.6948`/`.548` constants in `styles.css`.

---

## 4. Per-tradition design sheet

What each route needs drawn. "Ritual moment" is the beat that replaces the Marathi antarpat; "ambient" replaces the dhol players. Each needs cultural review before it ships (section 10).

| Route | Scene (hero) | Frame | Bride | Groom | Ritual moment | Ambient | Shower | Palette |
|---|---|---|---|---|---|---|---|---|
| marathi | Sahyadri, Konkan houses, deepmal (exists) | wada doorway (exists) | nauvari, mundavalya, nath | Puneri pheta, mundavalya | antarpat lowers (exists) | dhol-tasha (exists) | akshata | maroon, green, saffron |
| gujarati | pol houses with carved wooden balconies, step-well | mirror-work toran on a carved haveli door | panetar (white, red border), chunari, bajubandh | jodhpuri, safa, kalgi | Hast Melap: hands joined under a cloth | garba dancers with dandiya | rice + rose | red, white, mirror silver, marigold |
| rajasthani | pink-city palace, jharokhas (from the first Jaipur version, git `5066f6e`) | scalloped Rajput arch (exists in history) | lehenga, borla, rakhdi | safa, sherwani, sword | pheras around the fire | decorated elephants (exist in history) | marigold petals | pink, teal, gold |
| punjabi | village fields, mustard, tubewell, havelis | phulkari-draped gate | lehenga, chooda, kaleere | sehra, safa, sherwani | kaleere shaken over bridesmaids | dhol + bhangra | phulkari confetti | phulkari orange, magenta, gold |
| sikh | Gurdwara with nishan sahib | arched gurdwara entrance | salwar-lehenga, chunni over head | dastar, sherwani, kirpan | Laavan: four rounds, shown as the couple walking a circle (the Guru Granth Sahib shown only as a covered palki, never drawn open) | raagi musicians | rose petals | saffron, royal blue, white |
| sindhi | riverside, Jhulelal temple outline | ornate arch with fish motif | red ghagra, nath | turban, sehra | Saanth: shoe-breaking with the earthen lamp | shehnai | rice | red, gold, deep teal |
| bihari | village, Madhubani-painted walls | kohbar-painted doorway | yellow-red saree, sindoor | dhoti, topi | Sindoordaan | shehnai | rice + turmeric | Madhubani red, ochre, black line art |
| bengali | Kolkata para, terracotta temple, tram | alpana-painted door | red Banarasi, mukut, sandalwood dots | topor, dhoti-panjabi | Shubho Drishti: paan leaves lower from the bride's face | dhaki with dhak | rice | red, white, shola white, gold |
| tamil | temple gopuram, banana-trunk entrance, kolam | gopuram-shaped gateway | kanjeevaram madisar, jasmine plait | veshti, angavastram | Oonjal: couple on the swing | nadaswaram + thavil | rice | temple maroon, turmeric yellow, green |
| telugu | village, coconut palms, temple | banana-leaf gate | pattu saree, basikam on forehead | pancha, basikam | Talambralu: rice poured over each other's heads | sannai melam | turmeric rice | yellow, red, green |
| kannada | Mysore palace silhouette, jasmine | palace arch | Mysore silk, jasmine | panche, peta (Mysore turban) | Kashi Yatre: groom with umbrella, stopped by the bride's brother | nadaswaram | rice | silk green, gold, plum |
| malayali | backwaters, houseboat, coconut palms | temple-gate with nilavilakku | kasavu saree, jasmine | mundu, kasavu shawl | Thalikettu under the nilavilakku | chenda | flower petals | kasavu cream, gold, temple brass |

### Card motifs per route (front cover slots, section 5)

| Route | Arch | Medallion | Flanking | Bottom border | Back heading |
|---|---|---|---|---|---|
| marathi | cusped Maratha | Ganesha | elephants (as approved preview) | lotus | ॥ शुभविवाह ॥ |
| gujarati | carved haveli door | Ganesha | peacocks | mirror-work band | શુભ લગ્ન |
| rajasthani | scalloped Rajput | Ganesha | elephants | camel-and-lotus band | शुभ विवाह |
| punjabi | phulkari arch | Ganesha or ੴ by family choice (config flag) | dhol drums | phulkari band | ਸ਼ੁਭ ਵਿਆਹ |
| sikh | gurdwara arch | ੴ (Ik Onkar) | khanda-free floral pair | marigold band | ਅਨੰਦ ਕਾਰਜ |
| sindhi | fish-motif arch | Ganesha | lamps | wave band | शुभ शादी |
| bihari | kohbar arch | Ganesha | fish pair (Madhubani) | Madhubani border | शुभ विवाह |
| bengali | terracotta arch | Ganesha or shankha | fish pair | alpana | শুভ বিবাহ |
| tamil | gopuram | Ganesha (Pillaiyar) | parrots | kolam | திருமண அழைப்பிதழ் |
| telugu | temple arch | Ganesha | parrots | kolam/muggulu | శుభ వివాహం |
| kannada | palace arch | Ganesha | elephants (Mysore Dasara) | jasmine | ಶುಭ ವಿವಾಹ |
| malayali | temple gate | nilavilakku | elephants (caparisoned, Thrissur) | kasavu stripe | ശുഭ വിവാഹം |

### Scripts and fonts

| Script | Display font | Body font | Routes |
|---|---|---|---|
| Devanagari | Rozha One | Tiro Devanagari Marathi / Hindi | marathi, rajasthani, sindhi, bihari |
| Gujarati | Rasa (display weight) | Noto Serif Gujarati | gujarati |
| Gurmukhi | Mukta Mahee (700) | Noto Serif Gurmukhi | punjabi, sikh |
| Bengali | Tiro Bangla | Noto Serif Bengali | bengali |
| Tamil | Tiro Tamil | Noto Serif Tamil | tamil |
| Telugu | Tiro Telugu | Noto Serif Telugu | telugu |
| Kannada | Tiro Kannada | Noto Serif Kannada | kannada |
| Malayalam | Manjari (700) | Noto Serif Malayalam | malayali |
| Latin | Cormorant Garamond | Cormorant Garamond | all |

Every route loads only its own script. Display fonts use `&text=` subsetting (only the glyphs in headings and names) to stay under ~40 KB each.

---

## 5. Cartoon card system

Built from `reference/cartoon-card.html`, split into slots so every tradition reuses one drawing program.

### Front (`cover.js`, viewBox 320 × 420, rope area above)
1. **Card shape:** rounded rectangle with the thumb notch (preview path `M0 8 Q0 0 8 0 H138 Q160 24 182 0 …`), fill `palette.card`.
2. **Top hangings:** vines with blossoms (Marathi, Gujarati), marigold strings (North), jasmine strands (South). Generator: `hangings(kind, palette)`.
3. **Side plants:** palms (coastal), banana (South), mustard stalks (Punjabi), none (Sikh).
4. **Arch:** `cuspedArch(spec)` from the kit, spec per row of the card-motif table, filled with a jaali pattern chosen per tradition (ogee for Marathi, mirror diamonds for Gujarati, kolam lattice for Tamil).
5. **Medallion:** oval gold frame + symbol from `motifs.js` (Ganesha cartoon from the preview, ੴ glyph, shankha, nilavilakku).
6. **Plaque:** two lines of shloka or blessing in the route's script (mock-safe, public-domain verses only).
7. **Flanking pair:** elephants (preview `#ele` symbol), peacocks, parrots, fish, drums; mirrored with `transform` on a wrapping `<g>` (the preview's working method).
8. **Bushes and bottom border:** border generator per row of the table.
9. **Rope:** two-strand gold rope (preview paths), always a separate element so it can sway.

### Back
Heading in script → date and time between scroll rules → names with a joined-hands icon → blank guest lines → host block → bottom border. Text from config; every value is mock (section 7).

### Inside tri-fold (`panels.js`)
- **Left:** ceremonies before the wedding day, with small icons per event (ring, kalash, haldi bowl, mehndi cone, dhol).
- **Middle:** the main invitation text, the families, the muhurat, the blessing line.
- **Right:** the family's request to attend (mock relatives list) and the children's line ("बालगोपाळांचा आग्रह" equivalent in each language).

Each panel: wavy die-cut top (existing CSS mask), corner florals, typeset text, 1001 × 1350 aspect as today.

### Outer faces of the flaps
Solid palette colour with a double gold border, the couple's mock names on one and the heading on the other (as today's `.pf.out`).

---

## 6. Config schema (`routes/<name>/config.js`)

```js
export default {
  id: 'gujarati',
  lang: 'gu',                                  // <html lang>
  script: 'gujarati',                          // picks fonts + numeral system
  numerals: 'native',                          // 'native' | 'western' (D8)
  meta: { title, description, ogImage },
  palette: 'gujarati',                         // key into art/palette.js
  couple: mock.couples.gujarati,               // { bride: {name, nameNative}, groom: {...} }
  families: mock.families.gujarati,            // parents, grandparents, relatives list
  dates: { muhurat: '2027-02-14T10:30:00+05:30' },
  events: [ { id, nameNative, nameEn, iso, endIso, icon } ],
  venue: { nameNative, nameEn, district, city, mapQuery },   // mock: "Sample Hall, Sample City"
  hosts: { names, residence, phones: ['+91 00000 00000'] },
  story: { length, beats, captions: { c1: {native, en}, … }, shower: { colors } },
  scene: 'gujarati',                           // art/scenes/<scene>.js
  people: 'gujarati',                          // art/people/<people>.js
  ritual: 'hastMelap',                         // export name in the people module
  card: { aspect: [900, 1137], front: { arch, medallion, flank, border, hangings, plaque }, back: {...}, panels: {...} },
  cue: { story: [native, en], card: [native, en] },
  footer: { blessing, kidsLine, kidsNames }
}
```

`boot.js` validates the config against a small schema (required keys, ISO dates parse, every event has both language names) and logs a clear error in dev, so a broken route fails loudly instead of rendering half a page.

---

## 7. Mock data policy

- **Names:** invented, common, non-celebrity, one couple per route (e.g. Gujarati: Riya and Karan; Tamil: Meenakshi and Arjun; Punjabi: Simran and Jasdeep). Stored once in `data/mock.js`.
- **Dates:** one sample muhurat in 2027 per route, real weekdays (computed, not typed).
- **Venue:** "Sample Hall" / "नमुना सभागृह" etc., district + city only, no street number, no PIN code.
- **Phones:** `+91 00000 00000` and `+91 00000 00001`. `tel:` links kept so the button behaves, pointing at those numbers.
- **Map:** the embed shows the city centre of a real city (no street), with "Get directions to the city" wording.
- **Relatives list:** 10–14 invented names per route, with relation labels in the native language.
- **Guard script** `scripts/check-mock.mjs`: fails the commit if any real name, address, phone number, postcode, venue or image filename from the private invitation appears anywhere in `shubh-patrika`, or any real-looking mobile number. The real strings are listed only in `scripts/banned.local.txt`, which is ignored by git and by hosting.

---

## 8. Landing page (`/`)

Same cartoon language as the routes, short and fast (no long pinned story).

1. **Hero (one screen):** the kit's tiled eave + mango-leaf toran + marigold swags over a lime wall, a cartoon wooden gateway in the centre. Title "Shubh Patrika", subtitle in English with one line in several scripts cycling slowly (शुभ विवाह → શુભ લગ્ન → ਸ਼ੁਭ ਵਿਆਹ → শুভ বিবাহ → திருமணம் …, a word-swap, not a ticker). One button: "See the invitations". Enters once on load: the gate doors open (a short GSAP timeline, not scroll-linked).
2. **The collection (the dealt moment):** region filter chips (All, North, South, East, West), then a grid of 12 cartoon cards (front covers rendered at small size from the same `cover.js`). Hover/tap: the card turns 12° in 3D and lifts; click: the card flips to its back (mock names and date), a second click or the "Open invitation" button goes to the route. 4 columns at 1440, 3 at 1024, 2 at 768, 2 small at 390.
3. **How each invitation unfolds:** three illustrated steps in a row (the story, the card opening, the ceremonies), each a small looping cartoon (2.5–4 s loops).
4. **Footer:** night village scene (kit `nightVillage`), the line "All names, dates and places on these pages are made up."

Performance: the 12 covers are generated once into one sprite of `<symbol>`s and referenced with `<use>`; nothing animates until a card is on screen.

---

## 9. Hosting and local dev

`vercel.json`:
```json
{
  "cleanUrls": true,
  "trailingSlash": false,
  "rewrites": [ { "source": "/:route(marathi|gujarati|rajasthani|punjabi|sikh|sindhi|bihari|bengali|tamil|telugu|kannada|malayali)", "destination": "/routes/:route/index.html" } ],
  "headers": [
    { "source": "/(engine|art|data)/(.*)", "headers": [ { "key": "Cache-Control", "value": "public, max-age=3600" } ] }
  ]
}
```

Local: a `shubh-patrika` entry in `../.claude/launch.json` on port 5180. The static server needs the same rewrites, so it runs `npx serve -l 5180 --config serve.json` (a `serve.json` mirroring the rewrites) rather than `python -m http.server`.

Repo: a new GitHub repo (name to confirm), its own Vercel project. Deploy previews per push; production on `main`.

---

## 10. Phases

Each phase ends with its acceptance check; nothing moves on until it passes.

### Phase 0: scaffold (½ day)
- Folder tree, `vercel.json`, `serve.json`, launch entry on 5180, git init, `.gitignore` (`.taste-skill/`, `node_modules/`).
- Copy `reference/cartoon-card.html` from `../wedding-site/preview/`.
- `scripts/check-mock.mjs` written first, wired as a git pre-commit hook.
- **Done when:** `/` and `/marathi` serve placeholder pages locally on 5180 with clean URLs; the mock check runs and passes.

### Phase 1: engine port with Marathi parity (1.5 days)
- Split `wedding-site` `main.js`, `art.js`, `styles.css` into `engine/` and `art/` as in section 3.
- Marathi config with mock data; beats reproduce today's timeline exactly.
- **Done when:** `/marathi` matches `wedding-site` beat for beat at 1440 and 390 (side-by-side screenshots at story 0.1, 0.3, 0.55, 0.8 and patrika 0.05, 0.3, 0.6, 1.0), with zero real data (mock check passes) and no console errors.

### Phase 2: cartoon card component (1.5 days)
- `cover.js`, `motifs.js`, `panels.js` from the preview, slot-driven.
- Swap the patrika's WebP faces and scan panels for SVG/HTML; remove the modal's scan tab.
- Recompute card geometry from `config.card.aspect`.
- **Done when:** `/marathi` runs the full card sequence with the cartoon card on desktop and phone, the shine and shadow still work, the panels read in the modal, and the page weight drops (no WebP/JPG card assets).

### Phase 3: landing page (1 day)
- Sections 8.1–8.4, region filter, card flip, route registry.
- **Done when:** all 12 cards render (unbuilt routes show "Coming soon" on the back and do not link), the filter works with keyboard, and the hero enters once on load.

### Phase 4: batch A, Gujarati, Tamil, Punjabi (3 days, 1 each)
Per route: palette, scene (sky, far, mid, ground, frame, mandap), people (bride, groom, ambient pair), ritual module, card motifs, config, captions in native + English, cue texts, fonts.
- **Done when (per route):** full scroll at 1440 and 390 with no overlaps; captions read correctly in script (no tofu boxes, checked in Chrome and Safari); the native-speaker review checklist (section 11) is filled in; mock check passes.
- **Checkpoint with you:** review the three routes and the landing before batch B.

### Phase 5: batch B, Bengali, Telugu, Kannada, Malayali (4 days)
### Phase 6: batch C, Rajasthani, Sikh, Sindhi, Bihari (3.5 days)
Rajasthani reuses the Jaipur scene, elephants and arch from `wedding-site` git history (commit `5066f6e`), so it is the lightest.

### Phase 7: QA, performance, deploy (1.5 days)
- Run section 11 on every route; fix.
- New GitHub repo, Vercel project, production deploy, share preview link.
- **Done when:** every route passes section 11 and the production URL serves all 13 pages.

**Total:** about 16–17 working days of build, with the main review after Phase 4.

---

## 11. Verification (every route, every phase that touches it)

| Check | How | Pass |
|---|---|---|
| Mock data | `node scripts/check-mock.mjs` | zero hits |
| Story and card at all widths | `scripts/shoot-all.mjs` (wraps the taste-skill `shoot.mjs` used on wedding-site) at 1440×900, 1024×768, 390×844; plus pane checks at pinned progress points | nothing cut, overlapping or blank; cover faces visible from the first frame |
| Script rendering | open each route in Chrome and Safari (iOS) | no missing glyphs, conjuncts correct (e.g. Tamil ஸ்ரீ, Bengali যুক্তাক্ষর) |
| Cultural accuracy | checklist per route: attire, ritual order, ritual names, auspicious symbols, colours to avoid (e.g. black at Hindu weddings), deity depiction rules (no Sikh Gurus drawn; ੴ only) | signed off by you or a native speaker you name |
| Copy | taste-skill `copy-lint.mjs` on each route | no FAIL; WARNs explained |
| Motion | every beat scrubs both ways without jumps; reduced-motion shows the final states with nothing hidden | pass |
| Performance | taste-skill `perf.mjs` | ≤ 900 KB transfer per route, no layout shift at load, no long task over 300 ms on a mid phone profile |
| Accessibility | keyboard through skip link, panels, modal (Esc closes, focus returns), filter chips; alt or aria-label on every control | pass |
| iOS Safari | real iPhone or BrowserStack: pinning with `100svh`, `normalizeScroll` for the address bar, 3D backface on the cover | pass |

---

## 12. Risks and how the plan handles them

| Risk | Where it bites | Handling |
|---|---|---|
| Cultural mistakes | people, rituals, symbols | the design sheet in section 4 is a draft; every route goes through the checklist and your sign-off before it ships; the riskiest (Sikh, Malayali, Bengali) are reviewed at sketch stage, not after |
| Drawing volume (12 couples, 12 scenes) | Phases 4–6 | shared body templates in `art/people/_base.js` (pose, proportions, hands, varmala) with per-tradition clothes, ornaments and headwear layered on top |
| SVG weight on phones | story hero | `<symbol>`/`<use>` for repeats, no SVG filters on moving layers, `will-change` only on the pinned stage, a node budget of ~2,500 per scene |
| 3D cover glitches | Safari backface, filters flattening 3D | no `filter` on any element inside `preserve-3d` except leaf faces; shadow drawn as a separate element (already done in wedding-site) |
| Font weight | 8 scripts | one script per route, `&text=` subsetting for display faces |
| Real data leaking in | copying from wedding-site | the guard script and pre-commit hook from Phase 0 |
| Pinned scroll on iOS | all routes | `ScrollTrigger.normalizeScroll(true)` on touch, `100svh`, test in Phase 4 before more routes depend on it |

---

## 13. Later options (not in this build)

- RSVP form per route (needs a store; would use an `.example` address until real).
- "Make your own": a form that fills the config for a real couple and exports a route.
- Kashmiri, Assamese, Odia, Goan Christian and Muslim Nikah routes (Nikah needs a non-figurative card and scene: calligraphy, arches and lanterns, no deity medallion).
- Background music with a visible mute control.
- Marathi-first language toggle on each route.

---

## 14. Open questions for you

1. GitHub repo name and whether it is public.
2. Who signs off cultural accuracy for each route: you, or someone you name per community?
3. For Punjabi: Ganesha or ੴ on the medallion as the default (the config supports both)?
4. The landing title "Shubh Patrika": keep, or another name?

---

## 15. Build status (27 Nov 2026)

| Phase | State |
|---|---|
| 0 Scaffold | done |
| 1 Engine port | done. The story timeline was lengthened so every ritual fits, so Marathi timing differs slightly from the original site |
| 2 Cartoon card | done |
| 3 Landing page | done |
| 4–6 All 12 routes | built; the checkpoint after batch A was skipped because the instruction was to implement the plan fully |
| 7 QA | automated checks pass (section 11), with the gaps below |
| 7 Deploy | **not done**: needs a repository name and your go-ahead |

**Differs from the plan**
- One shared scene, people and card library; each tradition's look is data in `routes/<id>/config.js`, not a module per tradition.
- A small built-in dev server (`scripts/serve.mjs`) replaces `npx serve`, so nothing is downloaded.
- Fonts are cut down to the needed letters on the landing page only; routes load their full script font.
- Madisar, Kashi Yatre and Saanth are drawn in simplified form (see `REVIEW.md`).

**Not met or not checked**
- Load tasks reach roughly 0.3–1.3 s on the development laptop; the target was under 0.3 s.
- No real iPhone, Android phone or Safari test; phone checks used Chrome emulation.
- No cultural or native-language review. `REVIEW.md` lists what each reviewer should check.
