# SensAI — launch package

Drop-in folder ready for Vercel (or any static host).

## Contents

```
launch/
├── index.html        # main landing (was SensAI-v2.html)
├── planner.html      # inventory planner demo
├── favicon.svg
├── og-image.svg      # social share preview
├── robots.txt        # disallows /v1/, allows everything else
├── sitemap.xml
├── vercel.json       # clean URLs + noindex on /v1/
├── v1/
│   └── index.html    # original landing — preserved but unlinked + noindex
└── README.md
```

## Deploy to Vercel

### Option A — drag & drop
1. Go to https://vercel.com/2026sensai2026/sensai
2. Drag the `launch/` folder onto the dashboard
3. Done.

### Option B — via your GitHub repo
1. Copy the **contents** of `launch/` (not the folder itself) into the root of
   `kevinonderbeke081183/sensai`.
2. Commit and push.
3. In Vercel, link the repo. No build step — it's static HTML.
4. Set the production domain on the project.

## Notes

- **v1 is preserved** at `/v1/index.html` but is **not linked** anywhere on the
  live site. It also carries `X-Robots-Tag: noindex, nofollow` (via
  `vercel.json`) and is blocked in `robots.txt`, so it won't be indexed.
  You can still reach it directly if you remember the URL.
- **Update the canonical URL.** All `og:url`, `canonical`, and sitemap entries
  currently point to `https://sensai.vercel.app/`. If you set a custom domain,
  do a find-and-replace on that string across `index.html`, `planner.html`,
  `sitemap.xml`, and `robots.txt`.
- **OG image** is an SVG. Most platforms render it fine, but if a specific
  social network (e.g. older LinkedIn crawlers) refuses, export it to a 1200×630
  PNG and update the `og:image` paths.
- The mailto CTA still points at `pilot@sensai.tech` — make sure that inbox is
  live before you publish.
