---
name: patterns-blog
description: Choose topics for, write, review, refresh, or publish Patterns (patternsocd.com) blog posts about OCD. Use for any blog work in this repo, including topic ideas, drafts, edits to existing posts, and checking how posts are performing in search.
---

# Patterns blog

The goal of a post is to help someone stuck in a specific OCD moment, and through that to earn app downloads. Impressions alone are not success.

Read these before writing. They are the source of truth for format, so follow them over this file if they differ:

- `src/content/POST_TEMPLATE.md`: frontmatter and house rules
- `src/lib/data/blog.test.ts` and `src/lib/data/copy-guards.test.ts`: what fails the build
- `src/routes/editorial-policy/+page.svelte`: promises made to readers
- `seo-action-plan.md`: current targets, checkpoints, and pages to leave alone

Then read `ocd-and-texting.md` and `ocd-and-social-media.md` in `src/content/blog/` as models for scope and tone.

## 1. Choose the topic

Publish at most one post a week. Pair it with an improvement to one existing priority page that week, unless the action plan has a change freeze.

**Pick an everyday situation where OCD takes over**, such as texting, scrolling, or a change of plans. Searchers recognise themselves in these, and big health sites cover them thinly.

**Avoid:**
- Definitions ("what is a compulsion"). They draw dictionary searches and no clicks.
- Broad explainers and "OCD and/vs [condition]" posts. NHS, Cleveland Clinic, IOCDF and NOCD own these.
- Anything where "ERP" could be read as business software. Write "ERP for OCD" or "exposure and response prevention" in titles.

Evidence, 4 to 31 Dec 2026 (28 days, Search Console). Replace it when newer data exists:

| Post | Type | Impressions | Clicks | Position |
|---|---|---|---|---|
| `ocd-and-texting` | situation | 558 | 9 | 7.5 |
| `ocd-and-social-media` | situation | 271 | 4 | 7.7 |
| `what-is-a-compulsion-in-ocd` | definition | 2,011 | 0 | 18 |
| `ocd-and-depression` | broad | 275 | 0 | 69 |

These are small numbers, so treat them as a direction, not proof. A good situation is not a guarantee either.

**Check every candidate for:**
1. **Demand.** A Search Console query, or several specific Google autocomplete phrases. Autocomplete shows that people search, not how many. Never invent search volumes.
2. **Winnable results.** Good signs: forums, old personal blogs, general pages that mention the topic in passing. Bad signs: a dedicated IOCDF or NOCD page.
3. **Overlap.** Search `src/content/blog/` for the topic and its synonyms, and read the closest posts. If one already answers the question, improve that post instead of creating a competitor.
4. **Fit.** The reader could plausibly want to note a trigger, an urge, and what they did.

When suggesting topics, show the evidence for each and recommend one.

## 2. Research

- Open every source and confirm it says what the post claims. Never cite from a search snippet or memory.
- Prefer NHS, NIMH, IOCDF, guidelines and peer-reviewed papers. Clinic blogs, forums and content farms can show how people describe a problem, but do not cite them as clinical evidence.
- One study about the exact situation is worth more than another general OCD link. State its limits, for example if it tested people without OCD.

## 3. Write

**Opening.** Answer the search in the first two or three sentences, inside `<p class="lead">`. Use the search phrase naturally in the title, the lead and one H2.

**Body.** Usually 1,000 to 1,300 words. Cover the question, then stop. Choose headings that fit this topic; do not reuse one outline for every post. Most situational posts need:
- One concrete moment, followed step by step. Label invented examples as fictional.
- Why the loop keeps going in *this* situation, not OCD in general.
- How ordinary care differs from a ritual. Function matters, not a number of repeats or minutes.
- What help can look like, with a link to `/erp`.

**Voice.** Plain, calm and specific. Write for someone anxious and tired. Name the exact action ("you go back to the top of the paragraph"), not the category ("compulsive behaviours may occur"). Vary sentence openings. Cut stacked caveats: say a limit once, where it matters.

**Safety.**
- Never diagnose, promise an outcome, or prescribe an exposure or a repeat limit.
- Say when checking is sensible: medication, legal, money and safety tasks.
- Do not write a self-test, or reassure the reader that their specific fear is untrue. Either can feed the loop.
- Other causes may explain the same behaviour. Mention the relevant ones briefly.

**First-person experience.** Only Aftaab can supply it. Never invent, embellish or infer it, including from other posts. If it would strengthen the piece, ask for a few lines; otherwise leave the section out and say so.

**Reviewer.** Never add `reviewedBy` unless a named professional has reviewed this page.

## 4. Lead to the app

Blog posts produced 2 of 28 store clicks from 21 Dec 2026 to 1 Jan 2027; the homepage produced 25. So make this step deliberate:

- Mention Patterns once in the body, where noting the loop would help, after the question has been answered.
- Link it as `[Patterns](/get), the app we make,` ("the app I build" in first-person posts).
- Say exactly what the reader would record in this situation.
- Be honest that it cannot diagnose or confirm anything. If logging could become a ritual, link `/blog/when-an-ocd-app-becomes-a-compulsion`.
- Check any feature or privacy claim against the site. Avoid prices; they go stale.
- The page already adds store buttons, the medical disclaimer and the byline. Do not add them again.

## 5. Link and package

- Link to `/erp` and two to four closely related posts, using descriptive link text.
- Add at least one link to the new post from a relevant existing one, when it goes live. Skip pages the action plan says to leave alone. A published post must not link to a draft; the tests fail.
- Title: 60 characters or fewer, search phrase first, then the felt experience.
- Description: 51 to 160 characters. Say what the reader will learn.
- FAQ: two to four real questions the body does not already answer word for word. Each answer must stand alone and exceed 80 characters.
- Reuse existing tags. Set `related` to three published posts.
- The filename is the permanent URL. Keep it short, like `ocd-and-texting`.
- No em dashes anywhere, including the FAQ and frontmatter.

## 6. Draft, review, publish

**Draft.** Save with `draft: true`. Drafts are hidden from every public page, and the tests skip most checks on them, so a passing run does not prove a draft is ready. Check the title, description, FAQ and em dash rules by hand.

Reread once as the searcher: is the answer in the lead, is anything generic enough to fit any OCD post, does any line sound like a diagnosis? Then give Aftaab the file path, the sources and any open questions.

**Publish only when Aftaab asks.** Pushing to `master` deploys the live site.
1. Set `draft: false`, and set `date` and `updated` to today in India time. Never use a future date.
2. Run `npm run og:blog` and look at the new image in `static/og/blog/`. Keep only the images that should change.
3. Add the post to `newArticles` in `e2e/blog-seo.spec.ts`.
4. Add the inbound link from an existing post.
5. Run `npm run check`, `npm test`, `npm run build` and `npx playwright test e2e/blog-seo.spec.ts`.
6. Once live, offer to request indexing in Search Console.

**Refreshing a post.** Change `updated` only for a meaningful edit. Do not rewrite a page that is performing.

## 7. Measure

- Use Search Console, property `sc-domain:patternsocd.com`, Pages tab. If access is denied, try the other signed-in Google accounts. Data lags by about two days.
- Compare equal periods. Read clicks and position per page: a new page-five search can drag down the average while good rankings hold.
- Use Google Analytics for `app_store_click` and `play_store_click` by page. This shows the page where the click happened, not where the visit began, and is not a download.
- Judge a post after eight weeks. Under 20 impressions means stop making that kind of post.
- When results contradict this skill, tell Aftaab and propose an update to it.
