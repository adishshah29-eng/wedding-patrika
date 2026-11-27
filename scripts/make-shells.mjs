/* Writes routes/<id>/index.html from each route's config. Run after changing a title, description, font or palette.
   The generated files are committed, so hosting needs no build step.   node scripts/make-shells.mjs */
import { writeFileSync } from 'node:fs';
import { routes } from '../data/routes.js';
import { palettes } from '../art/palette.js';

/* families that need a specific weight; the rest are single-weight or fine at the default */
const WEIGHTS = { Rasa: 'wght@500', 'Mukta Mahee': 'wght@700', Manjari: 'wght@700' };
const bodyWeights = (f) => (f.startsWith('Noto Serif') ? 'wght@400;700' : '');
const family = (name, w) => `family=${name.replace(/ /g, '+')}${w ? `:${w}` : ''}`;
const bare = (s) => s.replace(/'/g, '');
export const fontHref = (fonts) => `https://fonts.googleapis.com/css2?${family('Cormorant Garamond', 'ital,wght@0,600;1,500')}&${family(bare(fonts.display), WEIGHTS[bare(fonts.display)])}&${family(bare(fonts.body), bodyWeights(bare(fonts.body)))}&display=swap`;

for (const { id } of routes) {
  const cfg = (await import(`../routes/${id}/config.js`)).default;
  const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  writeFileSync(new URL(`../routes/${id}/index.html`, import.meta.url), `<!doctype html>
<html lang="${cfg.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${attr(cfg.meta.title)}</title>
<meta name="description" content="${attr(cfg.meta.description)}">
<meta property="og:title" content="${attr(cfg.meta.title)}">
<meta property="og:description" content="${attr(cfg.meta.description)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="${palettes[cfg.palette].primary}">
<link rel="icon" href="/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${fontHref(cfg.fonts).replace(/&/g, '&amp;')}" rel="stylesheet">
<link rel="stylesheet" href="/engine/engine.css">
</head>
<body>
<div id="app"></div>
<noscript><p style="padding:2rem;font:18px/1.6 serif">This invitation is animated and needs JavaScript. <a href="/">All invitations</a></p></noscript>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"></script>
<script type="module">
import { boot } from '/engine/boot.js';
import config from '/routes/${id}/config.js';
boot(config);
</script>
</body>
</html>
`);
  console.log(`routes/${id}/index.html`);
}
