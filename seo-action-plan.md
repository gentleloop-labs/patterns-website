# patternsocd.com: SEO action plan

This plan comes from [`seo-audit.md`](./seo-audit.md) (5 Dec 2026). It is ordered by expected impact on **app downloads**, not on traffic volume.

**Confidence labels.** High = supported by direct data. Medium = supported by data plus reasoning. Low = an experiment.

---

## Baseline (frozen 5 Dec 2026, GSC web search)

| Metric | Last 28 days (6 Nov – 3 Dec) | How to read it |
|---|---|---|
| Clicks | 29 | GSC Performance, 28 days |
| Clicks excluding homepage (non-branded proxy) | 23 | Pages tab, total minus `/` |
| Impressions | 3,415 | |
| CTR | 0.85% | |
| Average position | 22.8 | |
| Visible queries in the top 10 | 51 | Queries tab, position ≤ 10 |
| Visible queries in the top 3 | 13 | Queries tab, position ≤ 3 |
| Clicks via AI features | 37 in 3 months | Performance → "Generative AI report" |
| Pages with ≥1 click | 16 | Pages tab |
| Organic store clicks | **unknown: no tracking** | See M1 |
| Downloads from patternsocd.com | **not yet read** | App Store Connect → Sources → Web Referrer; Play Console third-party referrals (see M1) |

Most queries are anonymised. Only 5 of the 101 3-month clicks have a visible query. For that reason, the **page** is the primary unit of measurement, not the keyword.

## Targets

Targets are set against the baseline above. They are estimates, not promises: rankings depend on Google and competitors.

| Metric | 30 days | 60 days | 90 days |
|---|---|---|---|
| Clicks excluding homepage, per 28 days | 30 | 45 | 65 |
| Total clicks, per 28 days | 38 | 55 | 80 |
| Impressions, per 28 days | flat to +10% (quality matters more than volume) | +15% | +25% |
| Visible queries in the top 10 | 55 | 65 | 80 |
| Visible queries in the top 3 | 15 | 20 | 25 |
| CTR on priority pages (P-list below) at position ≤10 | ≥2% | ≥3% | ≥4% |
| `/erp` average position | ≤18 | ≤14 | ≤10 |
| Monthly downloads with patternsocd.com as web referrer (iOS) | record baseline | +25% vs baseline | +50% vs baseline |
| Organic conversion rate (store clicks ÷ organic landings) | define after M1 decision | baseline | +25% vs baseline |

**Priority pages (P-list):**

- `/erp`
- `/blog/suds-scale-ocd`
- `/blog/how-to-build-an-exposure-hierarchy`
- `/blog/compulsion-delay-technique`
- `/blog/ocd-flare-up-or-relapse`
- `/blog/why-change-of-plans-feels-hard-with-ocd`
- `/blog/ocd-and-sleep-bedtime-rituals`
- `/blog/can-ocd-themes-change`
- `/blog/ocd-at-work`
- `/blog/ocd-avoidance`
- `/blog/ocd-and-social-media`
- `/blog/mental-review-ocd`

**Per-page baseline** (GSC, last 28 days, 6 Nov – 3 Dec 2026, read on 5 Dec). Compare each page with this row, 28 days after the change shipped to production:

| Page | Clicks | Impressions | CTR | Position | Changed on 5 Dec? |
|---|---|---|---|---|---|
| `/erp` | 0 | 63 | 0% | 25.4 | Yes: D1, D2 |
| `/blog/suds-scale-ocd` | 0 | 211 | 0% | 6.4 | Yes: D3, D7 (tool, title, description) |
| `/blog/how-to-build-an-exposure-hierarchy` | 3 | 74 | 4.1% | 6.3 | Yes: D3, D8 (tool, description) |
| `/blog/compulsion-delay-technique` | 1 | 64 | 1.6% | 7.8 | Yes: D3 |
| `/blog/ocd-flare-up-or-relapse` | 2 | 165 | 1.2% | 8.0 | Link added from it (D4) |
| `/blog/why-change-of-plans-feels-hard-with-ocd` | 6 | 110 | 5.5% | 3.6 | No (performing; leave alone) |
| `/blog/ocd-and-sleep-bedtime-rituals` | 0 | 108 | 0% | 12.8 | Gained an inbound link (D4) |
| `/blog/can-ocd-themes-change` | 0 | 100 | 0% | 11.4 | Link added from it (D4) |
| `/blog/ocd-and-social-media` | 0 | 92 | 0% | 7.6 | No (S1 candidate) |
| `/blog/ocd-avoidance` | 0 | 70 | 0% | 9.3 | No |
| `/blog/mental-review-ocd` | 0 | 61 | 0% | 7.0 | Gained inbound links (D4) |
| `/blog/ocd-at-work` | 0 | 28 | 0% | 7.3 | Gained an inbound link (D4) |
| `/blog/real-event-ocd` | 1 | 12 | 8.3% | 29.7 | Yes: D9 (not indexed) |
| `/blog/pure-o-mental-compulsions` | — | 0 | — | — | Yes: D10 |
| `/blog/doubting-you-have-ocd` | — | 0 | — | — | Inbound link added (D11; not indexed) |
| `/blog/what-is-a-compulsion-in-ocd` | 0 | 697 | 0% | 24.8 | Link added from it (D4) |
| `/blog/why-ocd-makes-simple-tasks-take-so-long` | 1 | 22 | 4.5% | 5.9 | Link added from it (D4) |
| `/blog/hit-and-run-ocd` | 0 | 31 | 0% | 47.9 | Link added from it (D4) |
| `/blog/do-i-have-ocd-or-just-intrusive-thoughts` | 0 | 12 | 0% | 16.2 | Link added from it (D11) |
| `/ocd` | 0 | 11 | 0% | 55.2 | D2, D6 |
| `/cbt` | 0 | 10 | 0% | 12.2 | D2 |
| `/faq` | 0 | 8 | 0% | 16.1 | D6 |
| `/privacy` | 0 | 3 | 0% | 26.3 | D12 (policy rewrite) |
| `/blog/sexual-orientation-ocd` | 0 | 49 | 0% | 10.0 | D15 (lead link fix only) |
| `/blog/ocd-guilt-and-shame` | 0 | 48 | 0% | 13.5 | D15 |
| `/blog/harm-ocd-intrusive-thoughts` | 0 | 23 | 0% | 8.9 | D15 |
| `/blog/intrusive-thoughts-mean-i-want-it` | 0 | 8 | 0% | 36.4 | D15 |
| `/blog/scrupulosity-religious-ocd` | 0 | 1 | 0% | 1.0 | D15 |
| `/blog/existential-ocd`, `/blog/relationship-ocd-rocd` | — | 0 | — | — | D15 |

Site totals for the same window: 29 clicks, 3,415 impressions, 0.85% CTR, position 22.8.

---

## Done (5 Dec 2026)

| # | Change | Files | Evidence | Expected impact | Confidence |
|---|---|---|---|---|---|
| D1 | `/erp` repositioned as the commercial page: title "ERP App for OCD - Track Exposures & Compulsions | Patterns"; description no longer opens with "What is ERP?"; "for OCD" made explicit; hierarchy feature listed; habituation-only wording replaced with inhibitory-learning wording | `src/routes/erp/+page.svelte`, `src/lib/sections/ErpGuide.svelte` | `/erp` visible queries are mostly enterprise-software "ERP"; it duplicated the "what is ERP" post; "erp tracker app ocd" has no Patterns site page in the top 10 | Fewer irrelevant impressions; better relevance for "erp app / tracker for OCD" | Medium |
| D2 | Direct App Store and Play buttons on `/erp`, `/ocd`, `/cbt` | `src/lib/components/GuidePage.svelte` | These pages only linked to `/#download` | Shorter path to the store | High (UX), unmeasured (no analytics) |
| D3 | Transparent product note in the first-person section of the SUDS, hierarchy and compulsion-delay posts | 3 posts in `src/content/blog/` | These posts are the top ERP-practice performers and had 0 in-body product links | More product discovery from the highest-intent articles | Medium |
| D4 | Five contextual internal links to near-page-one pages | `ocd-flare-up-or-relapse`, `what-is-a-compulsion-in-ocd`, `why-ocd-makes-simple-tasks-take-so-long`, `can-ocd-themes-change`, `hit-and-run-ocd` | Targets rank 7–13 with 1–2 internal links | Small ranking support | Medium |
| D5 | `robots.txt` comment corrected; `/dev/` deliberately stays crawlable so its `noindex` is seen (guarded by `e2e/qa-tools.spec.ts`) | `static/robots.txt` | Comment and rule disagreed | Hygiene | High |
| D6 | Habituation-only wording ("anxiety fades on its own") replaced on `/faq` and `/ocd` | `src/lib/data/faq.ts`, `src/lib/sections/OcdGuide.svelte` | Contradicted the site's own SUDS article (inhibitory learning) | Clinical accuracy | High |
| D7 | **Free SUDS rater** embedded in the SUDS article: personal 3/6/9 anchors, a 0–10 slider with descriptions, an exposure log (start/peak/latest), before/after reflection, print or save as PDF. Title "SUDS Scale for ERP: How to Rate Distress (Free Rater)"; description mentions the free private rater; a jump link sits under the intro; `updated` 2026-12-05 | `src/lib/components/tools/SudsRater.svelte`, `src/lib/tools/{suds,draft,print}.ts`, `suds-scale-ocd.md` | SERP top results for "suds scale" are worksheets and an interactive rater; the page lost all clicks at position 6.4 (0/211) | CTR at the same position; a linkable asset | Medium |
| D8 | **Free exposure-hierarchy template** embedded in the hierarchy article: add situation, the compulsion skipped and a 0–10 rating. It sorts itself, flags jumps of 3 or more, highlights a 3–4 starting step, warns when response prevention is missing, and loads the article's own example. Print sheet with a "Done" column; description and `updated` changed | `src/lib/components/tools/HierarchyBuilder.svelte`, `src/lib/tools/hierarchy.ts`, `how-to-build-an-exposure-hierarchy.md` | Same SERP pattern (TherapistAid, IOCDF, Psychology Tools) | As D7 | Medium |
| D9 | **`/blog/real-event-ocd` refreshed** (URL kept): searcher-language title "Real-Event OCD: Signs, Examples, and How ERP Helps"; a "How do you get over real-event OCD?" FAQ (matches People Also Ask); a paragraph separating it from false-memory OCD with a link; links to compulsive confessing, compulsion delay, checking OCD and `/erp`; IOCDF ERP guide and van den Hout & Kindt (2003) added to sources; related posts changed to the three closest siblings | `src/content/blog/real-event-ocd.md` | See "Why `real-event-ocd` was dropped" below | Re-indexing, then recovery of its former clicks | Medium |
| D10 | `pure-o-mental-compulsions` title and description now lead with "Mental Compulsions in OCD". The compulsion page already links to it with the anchor "mental compulsions", so no link was added | `src/content/blog/pure-o-mental-compulsions.md` | "mental compulsions ocd" lands on `what-is-a-compulsion-in-ocd` at 75–92; this page had 0 impressions | Consolidates the subtopic | Medium |
| D11 | One contextual link from `do-i-have-ocd-or-just-intrusive-thoughts` to `doubting-you-have-ocd` (the doubting post had one inbound link) | `do-i-have-ocd-or-just-intrusive-thoughts.md` | See R2 below | Helps Google find and value the page | Medium |
| D12 | Privacy page: hosting is now Vercel, with a one-line description of what a host processes; "Last updated" 5 Dec 2026 | `src/lib/sections/PrivacyContent.svelte` | Said GitHub Pages | Accuracy | High |
| D13 | Sitemap `lastmod` set to 2026-12-05 for `/ocd`, `/erp`, `/cbt`, `/faq`, `/privacy` (the only static pages changed) | `src/routes/sitemap.xml/+server.ts` | They still showed 22 Nov | Re-crawl hint | High |
| D14 | Tests: unit tests for the tool logic and privacy contract (19), and `e2e/free-tools.spec.ts` (6 tests × 3 devices) which checks the tools make **no network request**, store nothing unless "Keep on this device" is ticked, and fit a 360 px screen | `src/lib/tools/tools.test.ts`, `src/lib/components/tools/tools.test.ts`, `e2e/free-tools.spec.ts` | User input is sensitive | Guards the privacy promise | High |
| D15 | Markdown links inside the `<p class="lead">` HTML block weren't parsed, so 10 posts showed raw `[text](/url)` in their first paragraph, and those links weren't crawlable. They are now `<a>` tags. Found during production verification; it was a pre-existing bug, not introduced by this work | 10 posts in `src/content/blog/` (incl. SUDS, hierarchy, compulsion delay) | Visible on production; also on posts this work didn't otherwise touch | Readability; crawlable links from the intro | High |
| D16 | Public contact email `hello@gentlelooplabs.com` (6 Dec) in the footer on every page, a new "Contact" section in the privacy policy, and the editorial policy's corrections box. Set once in `src/lib/data/links.ts` | `links.ts`, `Footer.svelte`, `PrivacyContent.svelte`, `editorial-policy/+page.svelte` | The site offered no way to reach anyone privately, only public GitHub issues; health sites are expected to give a clear contact | Trust (YMYL); privacy requests no longer need a public issue | High |

---

## Next 30 days

| ID | Action | Evidence | Affected | Exact change | Impact | Effort | Priority | Confidence |
|---|---|---|---|---|---|---|---|---|
| M1 | **Read the store-side referral data now (no code needed)** · *Decided 5 Dec: this is the measurement for now* | No site analytics since 25 Nov | Measurement | Record weekly: App Store Connect → App Analytics → Acquisition → Sources → Web Referrer → patternsocd.com (impressions, product page views, downloads). Play Console → Grow → Store analysis → traffic sources → third-party referrals | Gives a download baseline per week | 15 min/week | **P0** | High |
| M2 | **Privacy-preserving page measurement** · *Deferred 5 Dec: revisit later; cookieless only; never tie a reader's topic to identifiable or attribution data* | Conversion is unmeasurable per page | Whole site | Options: (a) campaign tokens on store links, coarse values only (`ct=blog` / `ct=product` / `ct=home`, needs the App Store provider token `pt`; Play `referrer=utm_source%3Dpatternsocd.com%26utm_campaign%3Dblog`). Never put article slugs in them, because a slug like `postpartum-ocd` would tell Google or Apple what the reader was reading. (b) Cookieless page-view analytics on the first-party path (Vercel Web Analytics or a self-hosted Worker matching the app's D1 analytics). Either option requires updating the privacy page | Lets you see which page type drives downloads | 1–3 h | **P0** | High |
| M3 | ~~Fix the privacy-policy hosting statement~~ · *Done (D12); other flags below* | Says "hosted on GitHub Pages"; production is Vercel | `/privacy` | Replace with "hosted on Vercel, which, like any web host, processes your IP address…" | Trust and accuracy | 10 min | **P0** | High |
| C1 | **At most one post a week** · *Decided 5 Dec* | 25 November posts → 3 clicks; broad explainers rank 43–84 | Content strategy | Publish ≤1 post a week, and only for a query with a practical or situational angle and visible demand (GSC impressions or a weak SERP) | Frees time for the actions below; avoids diluting crawl and quality signals | — | **P1** | Medium |
| C2 | ~~Free SUDS rater~~ · *Done (D7), on the existing page* | SUDS SERP top results are worksheets and an interactive rater; SUDS page lost all clicks while holding position 6–7 | `/blog/suds-scale-ocd` (keep URL; add a tool section) or a new `/tools/suds-scale` linked from it | Client-side only, no storage, no network; "Print / Save as PDF" anchors sheet; CTA "Track ratings privately in Patterns" | Matches the format searchers choose; creates a linkable asset | 1 day | **P1** | Medium |
| C3 | ~~Exposure-hierarchy template~~ · *Done (D8), on the existing page* | Same SERP pattern (TherapistAid, IOCDF, Psychology Tools) | `/blog/how-to-build-an-exposure-hierarchy` | Same approach as C2; hand-off to the Pro hierarchy feature | Same | 1 day | **P1** | Medium |
| R1 | Request re-indexing of `/blog/real-event-ocd` · *Refreshed (D9); request indexing after the production deploy* | Crawled – not indexed since 2 Nov despite clicks | That page | Update `updated:`; add 2–3 concrete examples and a link from `false-memory-ocd`; then URL Inspection → Request indexing | Recovers a page that was earning clicks | 1 h | **P1** | Medium |
| R2 | `doubting-you-have-ocd` · *Recommendation: keep, do not 301 (see below); D11 added a link; request indexing after deploy* | Not indexed; overlaps `do-i-have-ocd-or-just-intrusive-thoughts` | Both | Either refocus it on "what if I'm faking my OCD" doubt (a distinct query) or 301 it to the stronger page | Removes a low-quality signal | 1 h | P2 | Medium |
| S1 | Snippet experiment, one page at a time | Pages at position 7–9 with CTR ≤0.5% (`ocd-and-social-media` 0/187, `ocd-at-work` 1/211, `can-ocd-themes-change` 1/255, `ocd-and-sleep…` 1/280) | Those four pages | Change only title and description; lead with the specific situation and what the reader gets (e.g. "examples", "what to try tonight"). Change one page per fortnight and compare 14-day CTR before and after | CTR | 30 min each | P2 | **Low (experiment)** |

## Days 31–60

| ID | Action | Evidence | Affected | Exact change | Impact | Effort | Priority | Confidence |
|---|---|---|---|---|---|---|---|---|
| A1 | **Recruit a real clinical reviewer** · *Decided 5 Dec: keep the `reviewedBy` infrastructure; add nothing until a qualified professional has actually reviewed a page* | 0 of 80 reviewed; YMYL; competitors are clinician-authored | P-list first | Paid review by a licensed OCD-specialised clinician. Fill `reviewedBy` (name, credentials, date, URL) only after they have actually reviewed the page, and record any edits they ask for | Trust signal; likely backlink | Ongoing | **P1** | Medium |
| A2 | **Commercial landing content on `/erp`** | "erp tracker app ocd" / "ocd tracker app" SERPs are product pages and listicles | `/erp` | Add real screenshots of the logging, SUDS, delay and hierarchy screens; a short honest comparison ("what Patterns does not do"); FAQ about privacy and pricing | Ranking for the most download-proximate queries | 1 day | **P1** | Medium |
| A3 | Outreach for listings | See audit §10 | Off-site | Pitch C2/C3 tools and the app to IOCDF resources, OCD-UK/OCD Action, app-list pages already ranking (obsessless, dauntlesscounseling, healthify.nz), privacy/local-first lists | Authority | 2 h/week | P1 | Medium |
| A4 | ~~Fix the compulsion-cluster mis-assignment~~ · *Done (D10)* | "mental compulsions ocd" lands on `what-is-a-compulsion-in-ocd` at pos 75–92 | `pure-o-mental-compulsions` | Make the H1 and title lead with "Mental Compulsions in OCD (Pure O)"; link to it from the compulsion page using "mental compulsions" anchor text | Consolidates the subtopic | 30 min | P2 | Medium |
| A5 | Homepage: review whether the offer hero should lead (*Needs decision*) | Homepage position 3.6 → 12.8 and clicks 10 → 6 since the offer went live | `/` | Consider moving the offer below the product hero after 31 Dec, when the offer ends anyway | Brand/app SERP CTR | 15 min | P2 | Low |

## Days 61–90

| ID | Action | Detail | Priority | Confidence |
|---|---|---|---|---|
| B1 | Expand only what is ranking | For each P-list page holding position ≤10 with CTR still <2%, add the missing sub-question the AI Overview doesn't answer well (worked examples, "what to do when…"), refreshed with the reviewer | P1 | Medium |
| B2 | New content only where research shows a gap | Candidates: "ERP at home / between sessions" practice pages that pair with app features; situational pieces like `change-of-plans` that rank in weak SERPs. Each needs ≥1 visible GSC query or a SERP without strong, on-topic results | P2 | Medium |
| B3 | Broad explainers: stop investing | Leave ocd-and-depression, what-causes-ocd, can-ocd-go-away, ocd-vs-ocpd and magical-thinking as they are. Revisit only once there is a clinical reviewer and some backlinks. **Do not delete them.** They do no harm and may rise as authority grows | P3 | Medium |
| B4 | Localised landing page test | Germany/Netherlands rank unusually well (pos 9–12); the app supports six languages | P3 | Low |
| B5 | Tag-archive hygiene | If tag pages still get <5 impressions each, consider `noindex, follow` on them | P3 | Low |

---

## Deployment and measurement record

**Shipped to production on 5 Dec 2026** by pushing to `master`. Vercel's Git integration built and deployed it, and both builds reached Ready.

| Commit | What |
|---|---|
| `232f527` | Free on-device SUDS rater and exposure hierarchy template |
| `49bcfb6` | real-event refresh, `/erp` repositioning, internal links, sitemap `lastmod`, robots comment |
| `c50982e` | Privacy policy aligned with the implementation |
| `c5c4e8d` | `bun.lock` synced |
| `7e1288a` | Audit, action plan, known e2e failures |
| `088f39b` | Lead-paragraph link rendering fix (D15) |

**Production checks (5 Dec):**
- Every changed URL returns 200, with `index, follow`, a self-referencing canonical and the new titles.
- `sitemap.xml` returns 200 with 118 URLs and `lastmod` 2026-12-05 on the changed pages.
- `robots.txt` allows everything.
- Both tools were used on production at phone and desktop widths: they produced no network requests, and `localStorage` held only `patterns-theme` until opting in.

**Search Console requests (5 Dec 2026):**

| URL | State before | Request |
|---|---|---|
| `/blog/real-event-ocd` | Crawled – currently not indexed (last crawl 2 Nov) | Indexing requested |
| `/blog/doubting-you-have-ocd` | Crawled – currently not indexed (last crawl 11 Nov) | Indexing requested |
| `/blog/suds-scale-ocd` | Indexed | Recrawl requested |
| `/blog/how-to-build-an-exposure-hierarchy` | Indexed | Recrawl requested |
| `sitemap.xml` | Submitted 11 Aug; last read 5 Dec; Success; 118 discovered | No resubmission needed |

**Change freeze:** no further SEO changes to these pages and no new articles until the 28-day checkpoint, unless something is broken. Otherwise the before/after comparison can't be read.

**Checkpoints.** Compare each page in the per-page baseline using the same GSC view (Pages tab, with the date range set to the period since deploy). GSC data lags about 2 days, so read each checkpoint 2 days after its date.

| Checkpoint | Date | Window to read | What to look at |
|---|---|---|---|
| 7 days | 12 Dec 2026 | 6–12 Dec | Indexing status of the two requested URLs; position on the four tool and refresh pages. Too early for CTR conclusions |
| 14 days | 19 Dec 2026 | 6–19 Dec | Is `real-event-ocd` indexed? If not, look again on the 28-day check; don't re-request |
| 28 days | 2 Jan 2027 | 6 Dec – 2 Jan | Full comparison with the per-page baseline (clicks, impressions, CTR, position); store referrals vs the same period before. Decide on S1 |
| 60 days | 3 Feb 2027 | 6 Dec – 3 Feb, compared with the previous 60 days | Targets table; decide what to keep, revert or expand |

Christmas and New Year usually depress search traffic, so judge the 28-day checkpoint on position and CTR more than on raw clicks.

## Why `real-event-ocd` was dropped, and what changed

Google's "Crawled – currently not indexed" never states a reason, so this is a reasoned diagnosis, not a verified one.

| Check | Result | Verdict |
|---|---|---|
| Technical | `index, follow`; self canonical; 200; in the sitemap; URL Inspection on 2 Nov: fetch OK, indexing allowed, no Google-selected canonical | Not the cause **[Verified]** |
| Duplication | 5-word shingle overlap with every other post ≤3.5% (highest: `ocd-guilt-and-shame`) | Not the cause **[Verified]** |
| Timing | `false-memory-ocd` was published 31 Oct, two days before the 2 Nov crawl, covering the adjacent "OCD about the past" topic, with a link to this page but no link back | Plausible contributor **[Hypothesis]** |
| Search intent | The US top 10 for "real event ocd" are clinic pages (OCD & Anxiety Center, NOCD, Manhattan CBT, IOCDF, GoodRx, ADAA). People Also Ask includes "How to get over real event OCD". The old title led with a framing ("When the Obsession Is Something You Did") rather than the searcher's words, and no section answered "how to get over it" directly | Likely contributor **[Inference]** |
| Quality and trust | A YMYL page with no clinical reviewer and 4 sources, 3 of them unlinked. One claim ("reliably produces a version that is darker and less accurate") went further than the evidence | Likely contributor **[Inference]** |

The refresh (D9) addresses the last three. The overstated memory claim now matches the evidence: repeated checking lowers confidence and vividness, not accuracy (van den Hout & Kindt, 2003). The first-person section, which is the page's main originality, is unchanged.

**After the production deploy:** GSC → URL Inspection → `https://patternsocd.com/blog/real-event-ocd` → Request indexing. Do the same for `/blog/doubting-you-have-ocd`. If either is still not indexed after 4 weeks, treat it as a quality or authority signal, not a technical one. Don't re-request repeatedly.

## R2 recommendation: keep `doubting-you-have-ocd` (no 301)

The page targets a distinct question, "what if I'm wrong about having OCD / OCD about having OCD". Its 5-word overlap with `do-i-have-ocd-or-just-intrusive-thoughts` is ≤2.5%, and the two serve different readers: one is asking whether they have OCD, the other is stuck re-checking a diagnosis. Merging would discard that intent. Its likely problem is discoverability (one inbound link, published 10 Nov in the daily-post run), which D11 starts to fix. Revisit a 301 only if it is still unindexed by mid-January **and** shows no impressions.

## Privacy policy: flags resolved (5 Dec 2026)

Each line of the policy was checked against the code in this repo and the app repo. The policy only states what the code shows.

| # | Finding | Evidence | Policy change |
|---|---|---|---|
| P1 | Website storage | `localStorage`: `patterns-theme`, plus tool drafts (`patterns-tool-suds-v1`, `patterns-tool-hierarchy-v1`) **only** after the reader ticks "Keep on this device". `sessionStorage`: `patterns_referral`, `patterns_attribution`, `patterns_last_store_navigation`. None is sent anywhere: store links are fixed URLs (`src/lib/data/links.ts`), and `logEvent` writes only to a local debug log because GA4 is gone. The tools import no analytics or network code; unit and e2e tests check they make no network request | New "Website storage" section. Tool input is "never sent to Patterns or anyone else" |
| P2 | IP addresses (analytics Worker) | `networkKey()` makes a SHA-256 hash (truncated to 16 bytes, fixed prefix) of `cf-connecting-ip` in memory and passes it to the Cloudflare rate limiter (600 requests per 60 s window). Neither the IP nor the hash is stored in D1 (see the insert statement) or logged by the Worker's code. `observability.enabled` is on, so Cloudflare Workers Logs keep invocation logs, which Cloudflare documents as kept for up to **7 days** | New "IP addresses and abuse prevention" section. It states the 7-day Cloudflare log retention, and that neither the IP nor the hash goes into the database or the service's own logs |
| P3 | Analytics `context` field | Server-side allowlist (`backend/analytics/src/events.ts`). The field is only allowed on 12 event types, with 22 possible values: feature names (`exposure_hierarchy`, `journal`, `guided_erp`, `self_check`, …) and `success`/`unavailable`/`error`. Any other value, or any unknown field, is rejected with a 400. It cannot carry free text, journal content or identifiers | The analytics section now describes the label and gives examples |
| P4 | Google Play purchase acknowledgement (`backend/play-rtdn`) | Code and README exist. **Not verified as deployed:** the local `gcloud` account is denied access to project `patterns-play-rtdn` | **Unchanged: needs you to check.** If deployed, add one line saying Google Play sends purchase notifications to a Google Cloud function that acknowledges the purchase, and that no app content is involved |
| P5 | RevenueCat | No reference in code, `pubspec.lock`, `ios/` and `macos/Podfile.lock`, `apple/` `Package.resolved` or the Android Gradle files. Mentions exist only in internal docs | Removed from the Purchases section |

**Still open (Cloudflare-side facts not stated in Cloudflare's docs, so not claimed in the policy):**

- Whether Workers Logs invocation logs include the client IP.
- How long the rate limiter keeps a key's counter.

If you want a stronger promise, set `"observability": {"logs": {"invocation_logs": false}}` in `backend/analytics/wrangler.jsonc`. The policy line about Cloudflare's 7-day request logs could then be removed. That is an app-repo change and was not made here.

## Content and publishing rules (decided 5 Dec)

- **At most one article a week.** It must target a practical, situational or product-relevant search with visible demand (a GSC query, or a SERP without strong, on-topic results).
- **Improving existing pages comes before new ones.** For each new post, at least one existing P-list page should be improved that week.
- **Don't rewrite pages that are performing** (`why-change-of-plans-feels-hard-with-ocd`, homepage) unless the data turns.
- **Never add reviewer information** until a qualified professional has actually reviewed the page.

## Prioritised backlog (as of 5 Dec 2026)

| Rank | ID | Item | Why now | Effort |
|---|---|---|---|---|
| 1 | R1 | ~~Deploy, then request indexing~~ Done 5 Dec. Check indexing at the 7- and 14-day checkpoints | Two pages out of the index | 5 min |
| 2 | M1 | Start the weekly store-referral reading | No conversion baseline yet | 15 min/week |
| 3 | P4 | Check whether `play-rtdn` is deployed; update the policy if so | Policy accuracy | 15 min |
| 4 | A3 | Outreach for the two free tools (IOCDF resources, OCD-UK, OCD Action, therapists who list worksheets) | The tools are the first assets worth linking to | 2 h/week |
| 5 | S1 | Snippet experiment on `ocd-and-social-media` (0/92 at 7.6) | Position is good; CTR is zero | 30 min |
| 6 | A2 | `/erp` commercial content: real screenshots, "what Patterns does not do", privacy and pricing FAQ | Most download-adjacent page | 1 day |
| 7 | A1 | Find a qualified clinical reviewer | YMYL ceiling on broad pages | Ongoing |
| 8 | — | Fix the 47 stale e2e tests (GA4 era) | Test noise hides regressions | 2 h |
| 9 | A5 | Homepage offer hero, after 31 Dec | Position 3.6 → 12.8 | 15 min |
| 10 | B1–B5 | As below | | |

---

## Known issue: pre-existing e2e failures

47 browser tests fail because they watch the removed GA4 `dataLayer`, not because anything is broken. Details, the full list and a suggested fix are in [`e2e/KNOWN-FAILURES.md`](./e2e/KNOWN-FAILURES.md). They are not part of this work.

## Weekly measurement routine (≈20 minutes, every Monday)

Record each week in a row of a sheet:

1. **GSC → Performance → Last 7 days vs previous 7 days**: clicks, impressions, CTR, position.
2. **GSC → Pages tab, filtered to the P-list**: clicks, impressions, CTR and position for each page.
3. **GSC → Queries**: count of queries at position ≤10 and ≤3 (sort by position; "1–N of M" after filtering by position ≤ 10).
4. **GSC → Generative AI report**: clicks and impressions.
5. **GSC → Page indexing**: indexed count; anything new under "Crawled – not indexed".
6. **App Store Connect → Sources → Web Referrer (patternsocd.com)**: product page views and first-time downloads, last 7 days.
7. **Play Console → third-party referrals**: store listing visitors and acquisitions.
8. **URL Inspection** for `real-event-ocd` and `doubting-you-have-ocd` until both are indexed.
9. Note any change shipped that week, with its date, so before/after comparisons stay honest.

The free tools deliberately have **no usage tracking**, so judge them from their pages' GSC clicks and CTR, and from the store referral numbers. Don't add per-tool events.

**Decision rules:**

- A snippet experiment (S1) is judged on a 14-day CTR at a similar position (±2). If position moved more than that, extend the test.
- If impressions rise but P-list clicks don't, check whether the new impressions are at position >30 before celebrating.
- Judge a new post after 8 weeks. If it has <20 impressions by then, stop producing that kind of post.
