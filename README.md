# Patterns Website

Marketing site and blog for [Patterns](https://patternsocd.com/), built with SvelteKit.
The apps live in [gentleloop-labs/patterns](https://github.com/gentleloop-labs/patterns);
this repo was split from its `website/` folder on 2026-12-05, history included.

**Preferred host is the apex domain:** `https://patternsocd.com/` (no `www`).
Canonicals, Open Graph URLs, the sitemap, and `robots.txt` all use apex. DNS
should 308 `www.patternsocd.com` → `patternsocd.com`, not the other way around.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Creator download links

The `/get` page accepts a `ref` query parameter. Future creator links are
created by changing the value after `?ref=` - no new page is required.

```
https://patternsocd.com/get?ref=shahhyashvi
https://patternsocd.com/get?ref=anothercreator
```

Locally: `http://localhost:5173/get?ref=shahhyashvi`

The first valid `ref` is kept in `sessionStorage` for the rest of the tab and
stamped on `get_landing_view`, `app_store_click`, and `play_store_click` in GA4.
Invalid or missing values leave the page behaving as it does today.

## Instagram bio link

`https://patternsocd.com/doodle` is the @patternsocd bio link. The redirects in
`vercel.json` send iPhones and iPads to the App Store and Android phones to
Google Play, both tagged `doodle`. Everything else, including iPads that report
themselves as a Mac, goes to `/get`.

- iOS results: App Store Connect > Analytics > Acquisition > Campaigns. Apple waits
  at least 24 hours and hides campaigns with fewer than five first-time downloads.
- Android results: Play Console's acquisition reports, campaign `doodle`.
- GA4 only sees the visits that land on `/get`; direct hand-offs never load the site.

The redirects run on Vercel only, so `npm run dev` and `npm run preview` return 404.

## Build

```bash
npm run build
npm run preview
```

Static output is written to `build/`.

Brand images (logo, favicons, app icons, and a light and a dark file for each
of the nine mascot poses, plus `src/lib/data/mascotPoses.ts`) are generated from
the approved Doodle artwork in `brand-source/` with `npm run brand:assets` (Python 3
with Pillow). Don't edit the source files; when the artwork changes, add new
sources and bump `brand.version` in `src/lib/data/site.ts`, `src/app.html` and
`static/manifest.json`.

The shared social preview image is generated from existing product artwork with
`npm run og:site`. Keep its URL versioned when replacing it so social platforms
can fetch the new card instead of a cached older image. Blog articles use their
own cards, generated with `npm run og:blog`.

## Deploy

Production deploys via Vercel: every push to `master` rebuilds the site, and other
branches get preview deployments. After domain changes, confirm:

```bash
curl -sI https://patternsocd.com/          # 200
curl -sI https://www.patternsocd.com/      # 308 → https://patternsocd.com/
```
