# Anna · Digital Outlaw — portfolio

A static, mobile-first portfolio site. Plain HTML, CSS and a little JavaScript. No build step needed to deploy.

## Structure

- `index.html`: home, with the strongest work and verified counts
- `story.html`: how it started, with a dated timeline
- `work.html`: every project, filterable
- `the-veil.html`, `frickfake.html`, `uaom.html`, `outlaw-tools.html`, `digital-outlaw.html`: case studies
- `skills.html`: each skill tied to evidence, and an honest split of what Anna did and what AI tools did
- `contact.html`: public business emails and links for each brand
- `404.html`: not-found page
- `css/site.css`, `js/site.js`, `img/*.webp`, `favicon.svg`, `robots.txt`: shared assets

## Evidence labels

Every claim carries one of these: Verified live (with the date it was checked), Vercel record, Anna's account, Needs proof, or Test record. Status stamps: Live, In progress, Prototype, Concept, Private tool, Needs proof.

## Editing

Page content lives in `../tools/build.py`. Edit it, then run:

```
python3 ../tools/build.py
```

## Deploying

Import this folder as a Vercel project (framework preset: Other, no build command, output directory: this folder). `vercel.json` turns on clean URLs.

Nothing here contains keys, passwords or private contact details.
