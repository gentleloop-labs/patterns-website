# patternsocd.com: SEO audit

**Date:** 5 December 2026
**Data window:** Google Search Console (domain property `sc-domain:patternsocd.com`), 4 Sep to 3 Dec 2026 (web search). Live SERPs were checked on 5 Dec 2026 (US, English, non-personalised). The codebase is at commit `217636b`.
**Companion document:** [`seo-action-plan.md`](./seo-action-plan.md) has the prioritised plan, targets, and the weekly measurement routine.

Each claim is labelled as one of:

- **[Verified]**: read directly from GSC, the live site, a live SERP, or the code.
- **[Inference]**: reasoned from verified data, but not directly observable.
- **[Hypothesis]**: plausible, but untested. Treat it as an experiment.

---

## 1. Executive summary

Impressions are rising, but clicks are not, and the reason is not a technical fault. It is **where** the new impressions come from.

1. **The impression growth is mostly low-quality visibility.** Across three consecutive 28-day windows, impressions per day rose 44 → 81 → 122. Over the same windows, average position fell 14.8 → 18.8 → 22.8 and clicks stayed flat (29 → 37 → 29) **[Verified]**. In the last 28 days, 234 new queries appeared, at an impression-weighted average position of **40.8** **[Verified]**. A result at position 40 is on page 4 and is almost never clicked.
2. **About a third of the visible-query impressions have the wrong intent.** Dictionary lookups ("what is compulsion", "compulsions", "magical thinking") account for 301 impressions. Enterprise-software "ERP" queries ("erp tracking", "erp activity monitoring", "erp self service", "erp for skin care") account for another 222. Together that is **31% of the 1,715 impressions with a visible query**, and none of them can become an app download **[Verified]**.
3. **The broad-topic articles cannot compete in this niche yet.** "OCD and depression", "what causes OCD", "can OCD go away", "magical thinking", "ADHD vs OCD" and "OCD vs OCPD" sit at positions 43–84 **[Verified]**. They are up against NHS, Mayo, Cleveland Clinic, IOCDF, NOCD and university clinics. Patterns has essentially **no editorial backlinks**: 515 of its 669 external links come from apple.com app listings and point to `/` and `/privacy` **[Verified]**. It also has no clinical reviewer on any of its 80 articles **[Verified]**. For YMYL topics, that combination usually caps rankings **[Inference]**.
4. **What does work is specific and practical.** Pages that answer a specific ERP-practice or lived-situation question rank on page 1 and earn clicks. Examples: exposure hierarchy (pos 6.5, CTR 5.5%), SUDS scale (pos 7.6), change of plans (pos 3.6, CTR 5.5%), flare-up vs relapse (pos 8.6), simple tasks taking long (pos 5.9). The SERPs for these queries have weaker competition or reward practical tools **[Verified]**.
5. **Generative AI surfaces are already a real channel.** 37 of the 101 clicks (37%) came through Google's AI features (AI Overviews / AI Mode), at a **4.4% CTR, three times the site average**. Those include 16 of the homepage's 31 clicks **[Verified]**. Visible queries such as "are there any apps for this?" and "show me the apps" are AI Mode follow-ups **[Verified]**.
6. **Commercial-intent visibility is close to zero.** Queries like "ocd app", "ocd tracker app" and "erp app" produced **11 impressions in 3 months** **[Verified]**. On the live SERP for "erp tracker app ocd", the Patterns App Store listing ranks #4, but no patternsocd.com page appears **[Verified]**.
7. **Conversion cannot be measured today.** GA4 was removed on 25 Nov 2026 for privacy reasons, and nothing replaced it **[Verified]**. No organic landing page can currently be tied to an App Store or Play Store click.

**The strategic conclusion:** the near-daily publishing of broad explainers (25 posts in November) adds impressions at positions 40–90. That is not the bottleneck. The bottleneck is (a) authority and trust signals for YMYL, (b) ranking the commercial and ERP-practice pages that sit closest to a download, and (c) measurement. My recommendation is to slow publishing, put effort into the pages that already rank 4–15, and build authority and measurement.

---

## 2. Current performance

### 2.1 Headline numbers [Verified]

| Window | Clicks | Impressions | CTR | Avg. position | Impr./day |
|---|---|---|---|---|---|
| Last 7 days (27 Nov – 3 Dec) | 13 | 1,146 | 1.13% | 23.2 | 164 |
| Previous 7 days | 8 | 911 | 0.88% | 24.3 | 130 |
| **Last 28 days (6 Nov – 3 Dec)** | **29** | **3,415** | **0.85%** | **22.8** | **122** |
| Previous 28 days (9 Oct – 5 Nov) | 37 | 2,273 | 1.63% | 18.8 | 81 |
| 28 days before that (11 Sep – 8 Oct) | 29 | 1,221 | 2.38% | 14.8 | 44 |
| 3 months | 101 | 7,130 | 1.42% | 20.0 | 78 |

- **Rankings are declining on average.** This is mostly a mix effect: new queries are entering at deep positions. It is not mainly existing pages losing ground (see 2.2).
- **Device split:** mobile 63 clicks, 3,428 impressions, **pos 11.4**. Desktop 37 clicks, 3,651 impressions, **pos 28.3**. Desktop impressions are mainly the deep-ranking broad explainers. Mobile is where Patterns actually ranks, which suits a mobile app.
- **Countries:** US 46 clicks / 2,859 impressions (pos 22.4). UK 12 / 977 (26.2). Canada 4 / 422. Australia 5 / 316. India 4 / 169. Germany 6 / 132 (pos 11.8). Netherlands 2 / 107. Commercial potential is concentrated in US, UK, CA and AU: English-speaking markets with high iOS share and paid-app willingness **[Inference]**. Germany and the Netherlands rank unusually well. The app ships in six languages, so localised landing pages could be a later test **[Hypothesis]**.

### 2.2 Where the new impressions come from [Verified]

The figures below compare the last 28 days with the previous 28 days, using only queries GSC reports. GSC hides most queries for privacy, so only 1,062 of the 3,415 impressions in the last 28 days have a visible query.

| Segment | Queries | Impressions (last 28d) | Weighted position |
|---|---|---|---|
| New queries (0 impressions before) | 234 | 697 | 40.8 |
| Continuing queries | 46 | 365 (was 238) | 61.1 (was 59.3) |
| Lost queries | 64 | 0 (was 162) | (was 68.0) |

By position band, last 28 days compared with the previous 28 days (queries / impressions):

| Position band | Last 28d | Previous 28d |
|---|---|---|
| 1–3 | 13 / 21 | 7 / 7 |
| 3–10 | 38 / 264 | 13 / 34 |
| 10–20 | 23 / 45 | 4 / 6 |
| 20–50 | 53 / 141 | 16 / 68 |
| 50–100 | 153 / 591 | 70 / 285 |

**Reading:** the growth comes mainly from **new keywords**, not from better visibility for existing ones. Most of the new keywords sit beyond position 20. The top-10 band also grew (20 → 51 queries). That is a genuine positive, but those top-10 impressions are dominated by one dictionary query ("what is compulsion": 199 impressions, pos 8.3, 0 clicks).

At page level, the biggest impression gains in the last 28 days were:

| Page | Impressions gained | Position | Clicks |
|---|---|---|---|
| `/blog/what-is-a-compulsion-in-ocd` | +697 (new) | 24.8 | 0 |
| `/blog/ocd-and-depression` | +153 | 50.3 | 0 |
| `/blog/ocd-or-adhd` | +83 | 43.4 | — |
| `/blog/compulsive-confessing-ocd` | +72 | 26 | — |
| `/blog/magical-thinking-ocd` | +55 | 57.2 | — |

### 2.3 Why impressions are not turning into clicks [Verified + Inference]

1. **Position.** 59% of the visible-query impressions over 3 months were at position >50, and only 19% were in the top 10 **[Verified]**.
2. **Wrong intent.** The dictionary and enterprise-ERP impressions described in the summary (31% of visible impressions) cannot convert **[Verified]**.
3. **AI Overviews and SERP layout.** Every informational query checked has an AI Overview. "What is compulsion" also has a dictionary box **[Verified, 5 Dec SERPs]**. On the SUDS SERP, the AI Overview answers the question in full and links to IOCDF, Exposure Therapy Consortium and MoodSmith worksheets. The SUDS page held its position (7.7 → 6.4), yet its clicks fell **6 → 0** between the two 28-day windows **[Verified]**. That pattern fits answer absorption by the AI Overview **[Inference]**.
4. **SERP intent mismatch on the best pages.** For "suds scale ocd" and "exposure hierarchy ocd", the top organic results are **worksheets and interactive tools**: IOCDF worksheet, TherapistAid packet, Psychology Tools, Psychology.com's interactive SUDS rater **[Verified]**. Patterns offers an article where searchers are choosing a tool **[Inference]**.
5. **Homepage position slipped** from 3.6 to 12.8, with clicks 10 → 6 **[Verified]**. The cause is unknown. Possible factors are the "Pro half price" offer hero now leading the page (commit `4e05801`) and a shift in query mix, but this is **[Hypothesis]**. Most homepage queries are anonymised.

### 2.4 Branded vs non-branded [Verified, with a limitation]

- Branded queries that GSC shows are negligible ("pattern ocd": 5 impressions). Brand searches are low-volume and mostly anonymised. A large share of the homepage's 307 impressions are probably brand or app-name searches **[Inference]**.
- On the brand SERP for "patterns ocd app", Patterns owns positions 1–5 (Play, App Store, homepage, two articles) **[Verified]**. Brand protection is fine.
- **Limitation:** only 5 of the 101 clicks have a visible query. Clicks by query cannot be analysed directly. Page-level data is the reliable unit here.

---

## 3. What is working [Verified]

| Page | 3-month clicks / impressions | Position | Why it works |
|---|---|---|---|
| `/` | 31 / 307 | 6.1 | Brand + AI Mode app recommendations (16 of 31 clicks via AI features) |
| `/blog/suds-scale-ocd` | 9 / 618 | 7.6 | Specific ERP tool term; closest to the app's core feature |
| `/blog/how-to-build-an-exposure-hierarchy` | 9 / 165 | 6.5 | Practical how-to; CTR 5.5% |
| `/erp` | 9 / 263 | 16.9 | 7 of 9 clicks via AI features |
| `/blog/why-change-of-plans-feels-hard-with-ocd` | 6 / 110 | 3.6 | Situational long tail with a weak SERP (Reddit, off-topic pages) |
| `/blog/ocd-flare-up-or-relapse` | 4 / 502 | 8.6 | Recovery-stage query; audience likely already in treatment |
| `/blog/ocd-avoidance`, `/blog/real-event-ocd`, `/blog/checking-ocd` | 2–3 each | 8–15 | Subtype / mechanism pages |

Other things already in place:

- **Technical foundation is solid.** Clean apex canonicals, a 308 redirect from www and http to apex, a sitemap with 118 URLs (all submitted and read), 114 pages indexed, and no "discovered – not indexed" backlog. Breadcrumb and ProfilePage structured data are valid with zero errors. There are no manual actions and the site is served over HTTPS.
- **The content system is unusually careful for a small site.** 73 of 80 posts have a Sources section with primary references (NHS, IOCDF, PubMed). Every post renders a medical disclaimer. There is a visible author page (`/about/aftaab-siddiqui`), an editorial policy, clearly labelled first-person sections, and FAQPage schema only where the questions actually render.

## 4. What is not working

| Problem | Evidence | Confidence |
|---|---|---|
| Broad explainers rank 40–90 | ocd-and-depression 54.1, magical-thinking 50.6, ocd-or-adhd 47.3, what-causes-ocd 51.7, can-ocd-go-away 74.5, ocd-vs-ocpd 72 | Verified |
| Publishing cadence isn't converting into traffic | 25 posts published in November; of those, only `why-change-of-plans` (6 clicks), `why-ocd-makes-simple-tasks…` (1) and `remember-checking…` (1) earned clicks | Verified |
| `/erp` attracts enterprise-software queries | Its visible queries include "erp tracking", "erp activity monitoring", "erp script", "erp self service", "daily erp"; pos 25.4, 0 clicks last 28d (was 4) | Verified |
| No commercial-intent visibility | "ocd app", "ocd tracker app" and "erp tracker app ocd" are won by App Store / Play listings and competitor product sites (ocd.app, claritydtx.com, ocdfeat.com, obsessless.com, human.health) | Verified |
| No editorial authority | External links: apple.com 515, google.com 87, vercel.app 11, reddit.com 10, appagg.com 9. No links point to any article | Verified |
| No clinical review | `reviewedBy` is set on 0 of 80 posts; the template supports it | Verified |
| Conversion is not measurable | No analytics since 25 Nov; store links carry no campaign identifiers | Verified |
| A page with clicks dropped out of the index | `/blog/real-event-ocd` ("Crawled – currently not indexed", last crawl 2 Nov) despite 3 clicks and 7 internal links | Verified |

## 5. Technical issues

| # | Issue | Evidence | Severity |
|---|---|---|---|
| T1 | Two articles are "Crawled – currently not indexed": `/blog/real-event-ocd`, `/blog/doubting-you-have-ocd` | GSC Page indexing + URL Inspection (fetch OK, indexing allowed, canonical self) | Medium: a quality or duplication signal, not a technical block. `doubting-you-have-ocd` overlaps `do-i-have-ocd-or-just-intrusive-thoughts` **[Inference]** |
| T2 | Product pages (`/erp`, `/ocd`, `/cbt`) have no direct store buttons; their only CTA is a text link to `/#download` | `GuidePage.svelte` / `ErpGuide.svelte` | Medium (conversion) |
| T3 | `robots.txt` comment claimed `/dev/` is disallowed, but there is no `Disallow` line. Not disallowing is the deliberate choice (Google must be able to see the `noindex`, and `e2e/qa-tools.spec.ts` asserts it), so the comment was the error | `static/robots.txt` | Low: comment corrected |
| T4 | 22 tag archives and 7 pagination pages are indexable and in the sitemap; they get only 1–3 impressions each | GSC pages report | Low. They are not harmful at this size; revisit later |
| T5 | Core Web Vitals: "not enough usage data" on both mobile and desktop | GSC CWV | Not measurable in the field. The site is static and self-hosts its fonts; lab checks are recommended |
| T6 | Old `www` and `http` URLs and `?ref=` variants show as "Page with redirect" / "Alternate canonical" | GSC | No action needed; this is the intended behaviour |
| T7 | **The privacy policy says the site "is hosted on GitHub Pages"**, but production is served by Vercel | `PrivacyContent.svelte` line 59; Vercel production deployments | High for trust and accuracy (not ranking). Needs owner sign-off because it is legal text |

## 6. Keyword opportunities

The table below groups the visible GSC queries plus SERP checks by intent.

| Intent | Examples | Current state | Fit for downloads |
|---|---|---|---|
| **Transactional / commercial** | ocd app, ocd tracker app, erp app, erp tracker, ocd journal app, ocd erp app | Almost no site visibility; the App Store listing ranks #4 for "erp tracker app ocd" | **Highest** |
| **ERP practice (informational, close to the product)** | suds scale, exposure hierarchy, compulsion delay, erp at home / between sessions, erp tracker | Ranks 6–8; SERP rewards worksheets and tools | **High** |
| **Situational lived experience** | ocd change of plans, ocd simple tasks take long, ocd bedtime rituals adults, ocd at work, mental reviewing | Ranks 3–11 in weaker SERPs | Medium-high |
| **Recovery stage** | ocd flare up, ocd relapse, can ocd themes change | Ranks 8–12 | Medium-high (audience already doing ERP) |
| **Broad condition explainers** | ocd and depression, what causes ocd, can ocd go away, adhd vs ocd | Ranks 43–84 against major health institutions | Low (now) |
| **Irrelevant** | what is compulsion, compulsions, magical thinking, erp tracking / erp self service | Inflates impressions | None |

**Near page one (positions 4–15) with demonstrated impressions** (3-month page data) **[Verified]**:

| Page | Impressions | Position | Clicks | Visible queries / note |
|---|---|---|---|---|
| `/blog/ocd-and-sleep-bedtime-rituals` | 280 | 9.2 | 1 | Slipped 6.9 → 12.8; "ocd bedtime rituals adults" pos 10.9 |
| `/blog/can-ocd-themes-change` | 255 | 9.3 | 1 | — |
| `/blog/ocd-at-work` | 211 | 8.9 | 1 | — |
| `/blog/ocd-avoidance` | 211 | 8.8 | 3 | — |
| `/blog/ocd-and-social-media` | 187 | 7.5 | 0 | — |
| `/blog/compulsion-delay-technique` | 139 | 7.3 | 1 | — |
| `/blog/mental-review-ocd` | 95 | 7.8 | 0 | "mental reviewing" pos 3.6 |
| `/blog/sensorimotor-ocd` | 67 | 7.8 | 0 | — |
| `/blog/harm-ocd-intrusive-thoughts` | 64 | 9.6 | 0 | — |
| `/blog/what-to-expect-first-erp-sessions` | 88 | 13.7 | 0 | — |
| `/blog/ocd-guilt-and-shame` | 115 | 12.7 | 0 | — |

On these pages, CTR near zero at positions 7–9 is consistent with AI Overview absorption plus snippets that don't stand out **[Inference]**.

### Cannibalisation [Verified, limited]

- **"ERP" cluster:** `/blog/what-is-erp-exposure-response-prevention` (244 impressions, pos 48.6) and `/erp` (57, 52.6) both collect "what is ERP" style queries. The `/erp` meta description literally opens "What is ERP…?" **[Verified]**. `/erp` should be the commercial page and the blog post the explainer.
- **"Compulsion" cluster:** `/blog/what-is-a-compulsion-in-ocd` collects "mental compulsions ocd" at pos 75–92. Meanwhile `/blog/pure-o-mental-compulsions`, the dedicated page, gets no impressions for those queries **[Verified]**. This is a weak but real mis-assignment.
- **"Do I have OCD":** `doubting-you-have-ocd` (not indexed) overlaps `do-i-have-ocd-or-just-intrusive-thoughts` **[Inference]**.

## 7. Competitor and SERP findings (5 Dec 2026, US, non-personalised) [Verified]

| Query | AI Overview | Top organic results | Takeaway |
|---|---|---|---|
| suds scale ocd | Yes; cites IOCDF, MoodSmith, ETC | IOCDF worksheet; exposuretherapyinfo.org worksheets; MoodSmith; PMC paper; psychology.com interactive rater | Searchers want a **worksheet or interactive tool** |
| exposure hierarchy ocd | Yes | TherapistAid packet; IOCDF worksheet; Psychology Tools; NHS ELFT; PMC | Same: **templates win** |
| ocd flare up | Yes | NOCD (treatmyocd.com), small clinics (counselingca, thewoolfcenter, cbtsocal), Reddit | Small clinic blogs rank, so it is beatable with depth and trust |
| ocd change of plans | Yes | Reddit, NOCD, ADAA, clinics; nothing directly on topic | Patterns already competes well here |
| what is compulsion | Yes + dictionary | Merriam-Webster, Cambridge, cancer.gov, OCD-UK | Dictionary intent, not winnable or useful |
| ocd app / ocd tracker app | Yes | App Store / Play listings, ocd.app, claritydtx.com, human.health, obsessless.com ("OCD Apps: What to Look For [2026]"), dauntlesscounseling.com list | Commercial SERP; listicles + store pages |
| erp tracker app ocd | No | Play listings, claritydtx, **Patterns App Store listing #4**, Reddit r/OCD "Apps that help with ERP", ocdfeat, obsessless, ocdserenity | Most winnable commercial query; the site needs a page that targets it |

**Why they outperform** **[Inference]**:

- **Authority:** IOCDF, NHS, NOCD and TherapistAid have deep backlink profiles.
- **Format:** downloadable or interactive tools match the intent.
- **Credentials:** clinician-authored, or a named reviewer.
- **Commercial pages:** dedicated "OCD tracker app" landing pages with feature lists and screenshots.

**Patterns' natural advantage:**

- It is the only product in the set that is local-first, needs no account, and lets you practise ERP privately.
- It is built by someone with lived experience.
- It has native SUDS, hierarchy and compulsion-delay tools. That makes it able to offer **free, private, in-browser worksheets** that hand off to the app: the format the SERP rewards, with a product as the next step.

## 8. E-E-A-T and YMYL review

| Signal | Status | Notes |
|---|---|---|
| Author transparency | Good | Named author, author page, Person schema, honest "the person building Patterns" byline |
| First-hand experience | Good | Labelled first-person sections in each guide |
| Editorial policy | Present | `/editorial-policy` |
| References | Good | 73 of 80 posts cite primary sources; mostly NHS, IOCDF, PubMed |
| Medical disclaimer | Present on all posts and guide pages | |
| Clinical review | **Missing** | 0 of 80. The template already renders `reviewedBy` and emits schema. A qualified, real reviewer is the single strongest trust upgrade available. **Do not add one until it is real.** |
| Clinical accuracy | One inconsistency | `/erp` describes ERP purely as habituation ("anxiety rises, peaks, and then comes down by itself"). The site's own SUDS article correctly notes that inhibitory-learning approaches put less weight on distress falling. The product page should match. |
| Legal accuracy | **Incorrect hosting statement** in the privacy policy (T7) | |
| Independent validation | Missing | No press coverage, clinician mentions or organisation listings link to articles |

## 9. Conversion analysis

- **No website analytics exist** **[Verified]**. GA4 was removed on 25 Nov 2026. `logEvent` now only writes to a local debug log. No GSC landing page can be connected to a store click or a download.
- **CTA coverage:**
  - Every blog post ends with a store-button CTA ("Track the loop in a place that stays private").
  - Posts from Oct–Dec carry 1–4 in-body links to product pages. **All 19 posts from August have zero in-body product links**, and those include the best performers (SUDS, hierarchy, compulsion delay).
  - Product pages `/erp`, `/ocd` and `/cbt` have no store buttons **[Verified]**.
- **Audience fit:**
  - The pages that get clicks (ERP tools, flare-ups, situational OCD) attract people who already know they have OCD and are often in ERP. That is exactly the app's user **[Inference]**.
  - The broad explainers attract earlier-stage, often desktop, often curious-not-diagnosed searchers **[Inference]**.
- **Privacy-preserving measurement already available without any site change:**
  - **App Store Connect → Analytics → Acquisition → Sources → Web Referrer** lists downloads by referring domain (patternsocd.com).
  - **Play Console → Store analysis / Acquisition** shows third-party referrer traffic.
  - Both are aggregate, first-party to the stores, and need no tracker on the site.

## 10. Backlink and authority opportunities [Hypothesis: each needs outreach]

These are ranked by fit; none should be bought.

1. **Clinician review partnership.** Ask an OCD-specialised therapist (e.g. IOCDF directory members) to review the ~10 ERP-practice pages, credited and dated. This earns both a trust signal and a likely link from their site.
2. **Directory and resource listings:** IOCDF resource directory, OCD-UK, OCD Action, Made of Millions, and university or clinic "apps for OCD" pages. Also app-review sites already ranking for "ocd app" (obsessless.com list, dauntlesscounseling.com, healthify.nz "Obsessive compulsive disorder apps").
3. **Linkable assets:** the free SUDS rater and the exposure-hierarchy builder (see the action plan). Therapists link to worksheets; they rarely link to essays.
4. **Open-source and privacy angle:** the app is open source. Privacy-focused communities (Hacker News "Show HN" already links), "local-first software" lists, Privacy Guides-style app lists, and Mozilla's *Privacy Not Included*.
5. **Founder story:** podcast and newsletter guesting in the OCD-recovery space, with a link to `/about/aftaab-siddiqui`.

## 11. Changes implemented in this pass

See the action plan's "Done" section for file-level detail. All are low-risk, reversible, and involve no URL changes:

1. `/erp` repositioned as the commercial "ERP app for OCD" page:
   - The title, description, schema and intro now say "for OCD" / "exposure and response prevention" explicitly, so the page stops competing for enterprise "ERP" queries and stops duplicating the "what is ERP" blog post.
   - The clinical wording now follows inhibitory learning, matching the site's own articles.
   - Exposure hierarchies (Pro) are listed among the features.
2. Direct App Store and Google Play buttons added to the `/erp`, `/ocd` and `/cbt` guide pages, measured through the existing `StoreLink` (placement `body`).
3. A transparent product note was added to the first-person sections of the three best-performing ERP-practice posts (SUDS, exposure hierarchy, compulsion delay). Each links to the relevant product page.
4. Five contextual internal links now point to near-page-one pages (sleep, at work, exposure hierarchy, mental review) from topically matching sentences.
5. The `robots.txt` comment was corrected. `/dev/` stays crawlable on purpose, so crawlers can see its `noindex`.
6. The same habituation-only claim ("anxiety fades on its own") was also corrected in the `/faq` ERP answer and on `/ocd`.

### Second pass (5 Dec 2026, after the owner's decisions)

7. Free, on-device **SUDS rater** and **exposure-hierarchy template** built into their existing articles. No registration and no network requests; saved only if the reader opts in.
8. `/blog/real-event-ocd` diagnosed and refreshed with the same URL (see the action plan). An overstated memory claim was corrected to match the cited evidence.
9. `pure-o-mental-compulsions` retitled around "mental compulsions"; `doubting-you-have-ocd` kept and linked rather than redirected.
10. Privacy page hosting statement corrected to Vercel. Other privacy-policy discrepancies are listed for discussion, not changed.
11. Sitemap `lastmod` updated for changed static pages; tests added for the tools' privacy guarantees.

Full detail, reasoning and the backlog are in `seo-action-plan.md` (D7–D14).
