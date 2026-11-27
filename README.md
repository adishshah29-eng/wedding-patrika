# Shubh Patrika

Animated, cartoon-style wedding invitations for twelve Indian traditions, behind one landing page.
All names, dates, places and phone numbers are made up. See `REVIEW.md` before sharing: **no route has had a cultural or language review yet.**

## Run

Needs Node 22 or newer. No packages to install.

```
node scripts/serve.mjs
```

Open http://localhost:5180. Routes: `/marathi` `/gujarati` `/tamil` `/punjabi` `/bengali` `/telugu` `/kannada` `/malayali` `/rajasthani` `/sikh` `/sindhi` `/bihari`.

## Layout

| Folder | What it holds |
|---|---|
| `engine/` | page rendering, the scroll story, the 3D card, reader, scroll guide, shared CSS |
| `art/` | every drawing, as code: palettes, scenes, couple, performers, rituals, card |
| `routes/<id>/config.js` | one tradition's look, ceremonies and wording |
| `data/mock.js` | invented couples, families, venues |
| `landing/` | the landing page |
| `scripts/` | dev server, checks, generators |

## Change or add a tradition

1. Edit `routes/<id>/config.js` (and `data/mock.js` for people). The page reports missing fields on screen.
2. For a new one, also add it to `data/routes.js`, the font link in `index.html`, and the route list in `vercel.json`.
3. `node scripts/make-shells.mjs` and `node scripts/make-review.mjs`.

## Check before committing or deploying

```
node scripts/check-mock.mjs          # no real names or numbers (needs scripts/banned.local.txt)
node scripts/shoot-all.mjs           # screenshots + errors; server must be running
node scripts/check-behaviour.mjs     # taps, keyboard, reduced motion, links, page weight
```

`scripts/banned.local.txt` lists real details from a private invitation. It is ignored by git and by hosting; keep your own copy. The git pre-commit hook runs `check-mock.mjs`.

## Deploy (not done yet)

Static files, no build step. Import the repository in Vercel as an "Other" project; `vercel.json` provides the route rewrites. After the first deploy, open every route on a real iPhone and Android phone.
