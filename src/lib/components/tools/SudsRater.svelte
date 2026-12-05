<script lang="ts">
  import { onMount } from 'svelte';
  import StoreLink from '$lib/components/StoreLink.svelte';
  import BrandIcon from '$lib/components/BrandIcon.svelte';
  import { siAppstore, siGoogleplay } from 'simple-icons';
  import { DRAFT_KEYS, clearDraft, loadDraft, saveDraft } from '$lib/tools/draft';
  import { printSheet } from '$lib/tools/print';
  import {
    ANCHOR_LEVELS,
    MAX_ANCHOR_TEXT,
    MAX_REFLECTION_TEXT,
    RATING_HARD_LIMIT,
    RATING_SOFT_LIMIT,
    describeSuds,
    emptySudsDraft,
    minutesSinceStart,
    nearestAnchor,
    parseSudsDraft,
    summarizeRatings,
    type SudsDraft
  } from '$lib/tools/suds';

  /**
   * Interactive SUDS rater for /blog/suds-scale-ocd.
   *
   * Privacy: everything typed here stays in this page. Nothing is sent over the
   * network or to analytics; it is only written to localStorage if the reader
   * opts in with "Keep on this device", and unticking that erases it.
   */

  let draft = $state<SudsDraft>(emptySudsDraft());
  let current = $state(0);
  let remember = $state(false);
  let storageFailed = $state(false);
  let confirmClear = $state(false);
  let announcement = $state('');
  let sheet: HTMLElement | undefined = $state();

  const anchorPrompts: Record<number, string> = {
    3: 'e.g. waiting for a reply to an awkward message',
    6: 'e.g. the week before my driving test',
    9: 'e.g. the worst night of a past flare-up'
  };

  const summary = $derived(summarizeRatings(draft.ratings));
  const near = $derived(nearestAnchor(current, draft.anchors));
  const atSoftLimit = $derived(draft.ratings.length >= RATING_SOFT_LIMIT);
  const atHardLimit = $derived(draft.ratings.length >= RATING_HARD_LIMIT);
  const hasAnchors = $derived(ANCHOR_LEVELS.some((l) => draft.anchors[l].trim() !== ''));
  const hasAnything = $derived(
    hasAnchors ||
      draft.ratings.length > 0 ||
      [draft.expected, draft.happened, draft.learned].some((t) => t.trim() !== '')
  );

  onMount(() => {
    const saved = loadDraft(DRAFT_KEYS.suds, parseSudsDraft);
    if (saved) {
      draft = saved;
      remember = true;
    }
  });

  // Persist only while the reader has opted in.
  $effect(() => {
    const snapshot = $state.snapshot(draft);
    if (remember) storageFailed = !saveDraft(DRAFT_KEYS.suds, snapshot);
  });

  function toggleRemember(event: Event) {
    remember = (event.currentTarget as HTMLInputElement).checked;
    if (!remember) {
      clearDraft(DRAFT_KEYS.suds);
      storageFailed = false;
      announcement = 'Removed from this device. Your entries stay on the page until you close it.';
    } else {
      announcement = 'Kept on this device only.';
    }
  }

  function logRating() {
    if (atHardLimit) return;
    draft.ratings.push({ value: current, at: Date.now() });
    const index = draft.ratings.length - 1;
    const minutes = minutesSinceStart(draft.ratings, index);
    announcement = `Logged ${current} out of 10${index > 0 ? ` at ${minutes} minutes` : ''}.`;
  }

  function clearLog() {
    draft.ratings = [];
    draft.expected = '';
    draft.happened = '';
    draft.learned = '';
    announcement = 'Exposure log cleared.';
  }

  function clearEverything() {
    if (!confirmClear) {
      confirmClear = true;
      return;
    }
    draft = emptySudsDraft();
    current = 0;
    confirmClear = false;
    clearDraft(DRAFT_KEYS.suds);
    remember = false;
    announcement = 'Everything cleared.';
  }

  function print() {
    if (sheet) printSheet(sheet);
  }
</script>

<section class="tool" aria-labelledby="suds-tool-title">
  <header class="tool-head">
    <p class="tool-eyebrow">Free tool · stays on your device</p>
    <h2 id="suds-tool-title" class="tool-title">Build your own SUDS scale</h2>
    <p class="tool-intro">
      Anchor the scale to your own memories, rate how you feel right now, and, if you like,
      log a few ratings during one exposure. Nothing you type is sent anywhere.
    </p>
    <p class="tool-intro">
      Ratings are optional. They can help you plan and notice what you learn, but an exposure
      does not need a number to count, and the aim is not to get it down.
    </p>
  </header>

  <fieldset class="step">
    <legend><span class="step-num">1</span> Your anchors</legend>
    <p class="hint">
      Pick one specific memory for 3, one for 6 and one for 9. Specific beats abstract:
      "the week before my driving test" is steadier than "moderate".
    </p>
    {#each ANCHOR_LEVELS as level (level)}
      <div class="field">
        <label for="suds-anchor-{level}"><strong>{level}</strong> out of 10 felt like…</label>
        <textarea
          id="suds-anchor-{level}"
          rows="2"
          maxlength={MAX_ANCHOR_TEXT}
          placeholder={anchorPrompts[level]}
          bind:value={draft.anchors[level]}
        ></textarea>
      </div>
    {/each}
  </fieldset>

  <div class="step" role="group" aria-labelledby="suds-now-title">
    <h3 id="suds-now-title" class="step-title"><span class="step-num">2</span> Rate right now</h3>
    <div class="rater">
      <label class="sr-only" for="suds-current">Distress right now, 0 to 10</label>
      <output class="rating-value" for="suds-current" aria-hidden="true">{current}</output>
      <input
        id="suds-current"
        class="slider"
        type="range"
        min="0"
        max="10"
        step="1"
        bind:value={current}
        aria-valuetext="{current} out of 10: {describeSuds(current)}"
        style="--fill: {current * 10}%"
      />
      <div class="scale-ends" aria-hidden="true"><span>0 calm</span><span>10 worst</span></div>
    </div>
    <p class="describe">{describeSuds(current)}</p>
    {#if near}
      <p class="near">
        Compare with your {near.level}: <q>{near.text}</q>
      </p>
    {/if}
  </div>

  <div class="step" role="group" aria-labelledby="suds-log-title">
    <h3 id="suds-log-title" class="step-title">
      <span class="step-num">3</span> During an exposure <span class="optional">optional</span>
    </h3>
    <p class="hint">
      Rate at the start, now and then, and at the end. A few ratings is plenty; checking the
      number every minute turns it into another ritual.
    </p>

    <div class="field">
      <label for="suds-expected">Before: what do you expect will happen?</label>
      <textarea id="suds-expected" rows="2" maxlength={MAX_REFLECTION_TEXT} bind:value={draft.expected}
      ></textarea>
    </div>

    <div class="log-actions">
      <button type="button" class="btn btn-primary" onclick={logRating} disabled={atHardLimit}>
        Log {current} now
      </button>
      {#if draft.ratings.length}
        <button type="button" class="btn btn-quiet" onclick={clearLog}>Clear log</button>
      {/if}
    </div>

    {#if draft.ratings.length}
      <div class="chart" aria-hidden="true">
        {#each draft.ratings as rating, index (rating.at + '-' + index)}
          <span class="bar" style="--h: {Math.max(rating.value, 0.25) * 10}%">
            <span class="bar-label">{rating.value}</span>
          </span>
        {/each}
      </div>
      <ol class="log-list">
        {#each draft.ratings as rating, index (rating.at + '-' + index)}
          <li>
            <span class="log-value">{rating.value}</span>
            <span class="log-time"
              >{index === 0 ? 'start' : `+${minutesSinceStart(draft.ratings, index)} min`}</span
            >
          </li>
        {/each}
      </ol>
      {#if summary}
        <p class="summary">
          Start <strong>{summary.start}</strong> · peak <strong>{summary.peak}</strong> · latest
          <strong>{summary.end}</strong>
        </p>
      {/if}
      {#if atSoftLimit}
        <p class="note" role="note">
          That is {draft.ratings.length} ratings. If you notice yourself checking the number,
          that is worth noticing too: let the next one wait until the end.
        </p>
      {/if}
    {/if}

    <div class="field">
      <label for="suds-happened">After: what actually happened?</label>
      <textarea id="suds-happened" rows="2" maxlength={MAX_REFLECTION_TEXT} bind:value={draft.happened}
      ></textarea>
    </div>
    <div class="field">
      <label for="suds-learned">What did you learn that you did not know before?</label>
      <textarea id="suds-learned" rows="2" maxlength={MAX_REFLECTION_TEXT} bind:value={draft.learned}
      ></textarea>
    </div>
    <p class="hint">
      A rating that stays at 7 can still be a successful exposure, if you found you could
      carry a 7 without the ritual.
    </p>
  </div>

  <div class="tool-controls">
    <button type="button" class="btn btn-secondary" onclick={print}>Print or save as PDF</button>
    <label class="remember">
      <input type="checkbox" checked={remember} onchange={toggleRemember} />
      Keep on this device
    </label>
    {#if hasAnything}
      <button type="button" class="btn btn-quiet" onclick={clearEverything}>
        {confirmClear ? 'Tap again to clear everything' : 'Clear everything'}
      </button>
    {/if}
  </div>
  <p class="privacy">
    {#if remember}
      Saved in this browser only. Untick to erase it.
    {:else}
      Not saved: your entries disappear when you close this tab.
    {/if}
    Nothing is uploaded or tracked.
    {#if storageFailed}<strong>This browser would not save it.</strong>{/if}
  </p>
  <p class="sr-only" aria-live="polite">{announcement}</p>

  <aside class="tool-cta" aria-label="Patterns app">
    <p>
      Practising over weeks? <a href="/erp">Patterns</a> keeps your exposures, ratings and what
      you learned privately on your phone.
    </p>
    <div class="cta-buttons">
      <StoreLink store="app_store" placement="body" class="store-btn">
        <BrandIcon icon={siAppstore} size={16} color="#000" /> App Store
      </StoreLink>
      <StoreLink store="play_store" placement="body" class="store-btn">
        <BrandIcon icon={siGoogleplay} size={16} color="#000" /> Google Play
      </StoreLink>
    </div>
  </aside>

  <!-- Plain-text copy of the entries, used only for printing. -->
  <div class="print-sheet" bind:this={sheet} aria-hidden="true">
    <h2>My SUDS scale</h2>
    <p>Subjective units of distress, 0 to 10. My own anchors:</p>
    <table>
      <tbody>
        <tr><th>0</th><td>Completely calm.</td></tr>
        {#each ANCHOR_LEVELS as level (level)}
          <tr>
            <th>{level}</th>
            <td>
              {#if draft.anchors[level].trim()}{draft.anchors[level]}{:else}<span class="print-blank"
                ></span>{/if}
            </td>
          </tr>
        {/each}
        <tr><th>10</th><td>The worst distress I have experienced.</td></tr>
      </tbody>
    </table>
    {#if draft.ratings.length || draft.expected || draft.happened || draft.learned}
      <h3>One exposure</h3>
      <p><strong>Expected:</strong> {draft.expected}</p>
      {#if draft.ratings.length}
        <p>
          <strong>Ratings:</strong>
          {draft.ratings
            .map((r, i) => `${r.value} (${i === 0 ? 'start' : `+${minutesSinceStart(draft.ratings, i)} min`})`)
            .join(', ')}
        </p>
      {/if}
      <p><strong>What happened:</strong> {draft.happened}</p>
      <p><strong>What I learned:</strong> {draft.learned}</p>
    {/if}
    <p class="print-foot">
      From patternsocd.com/blog/suds-scale-ocd. Not medical advice; use with your clinician.
    </p>
  </div>
</section>

<style>
  .tool {
    margin: 40px 0 48px;
    padding: 28px 24px;
    border-radius: var(--radius-lg);
    border: 1px solid color-mix(in srgb, var(--border) 70%, transparent);
    background: var(--surface);
    font-family: var(--font-body);
    font-size: 16px;
    line-height: 1.55;
    color: var(--text);
  }

  .tool .tool-head {
    margin-bottom: 8px;
  }

  .tool .tool-eyebrow {
    margin: 0 0 6px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--accent);
  }

  .tool .tool-title {
    scroll-margin-top: calc(var(--header-h) + 56px); /* clear the sticky header and offer bar */
    margin: 0;
    font-family: var(--font-display);
    font-size: 28px;
    line-height: 1.2;
  }

  .tool .tool-intro,
  .tool .hint {
    margin: 8px 0 0;
    font-size: 15px;
    color: var(--text-secondary);
  }

  .tool .step {
    margin: 24px 0 0;
    padding: 20px 0 0;
    border: 0;
    border-top: 1px solid color-mix(in srgb, var(--border) 70%, transparent);
    min-width: 0;
  }

  .tool legend,
  .tool .step-title {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0;
    padding: 0;
    font-family: var(--font-body);
    font-size: 17px;
    font-weight: 600;
    line-height: 1.3;
    color: var(--text);
  }

  .tool legend {
    float: left;
    width: 100%;
  }

  .tool legend + .hint {
    clear: both;
    padding-top: 6px;
  }

  .tool .step-num {
    display: inline-grid;
    place-items: center;
    width: 26px;
    height: 26px;
    border-radius: 999px;
    background: var(--accent-soft);
    color: var(--accent);
    font-size: 14px;
    font-weight: 700;
  }

  .tool .optional {
    font-size: 13px;
    font-weight: 500;
    color: var(--text-secondary);
  }

  .tool .field {
    margin-top: 14px;
  }

  .tool .field label {
    display: block;
    margin-bottom: 6px;
    font-size: 15px;
  }

  .tool textarea {
    display: block;
    width: 100%;
    box-sizing: border-box;
    padding: 10px 12px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border);
    background: var(--bg);
    color: var(--text);
    font: inherit;
    font-size: 16px; /* 16px stops iOS zooming into the field */
    line-height: 1.45;
    resize: vertical;
  }

  .tool textarea::placeholder {
    color: color-mix(in srgb, var(--text-secondary) 75%, transparent);
  }

  .tool textarea:focus-visible,
  .tool .slider:focus-visible,
  .tool .btn:focus-visible,
  .tool .remember input:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  .tool .rater {
    margin-top: 14px;
  }

  .tool .rating-value {
    display: block;
    font-family: var(--font-display);
    font-size: 56px;
    line-height: 1;
    color: var(--text);
  }

  .tool .slider {
    width: 100%;
    height: 28px;
    margin: 10px 0 0;
    background: transparent;
    accent-color: var(--accent-fill);
    cursor: pointer;
  }

  .tool .scale-ends {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    color: var(--text-secondary);
  }

  .tool .describe {
    margin: 12px 0 0;
    font-size: 17px;
    color: var(--text);
  }

  .tool .near {
    margin: 8px 0 0;
    padding: 10px 12px;
    border-left: 3px solid var(--accent);
    background: var(--accent-soft);
    border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
    font-size: 15px;
  }

  .tool .log-actions,
  .tool .tool-controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px 14px;
    margin-top: 16px;
  }

  .tool .btn {
    min-height: 44px;
    padding: 10px 18px;
    border-radius: 12px;
    border: 1px solid transparent;
    font: inherit;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.2s, border-color 0.2s;
  }

  .tool .btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .tool .btn-primary {
    background: var(--accent-fill);
    color: var(--on-accent);
  }

  .tool .btn-primary:hover:not(:disabled) {
    background: var(--accent-fill-hover);
  }

  .tool .btn-secondary {
    background: transparent;
    border-color: var(--border);
    color: var(--text);
  }

  .tool .btn-secondary:hover {
    border-color: var(--accent);
  }

  .tool .btn-quiet {
    padding-inline: 6px;
    background: none;
    color: var(--text-secondary);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .tool .chart {
    display: flex;
    align-items: flex-end;
    gap: 6px;
    height: 96px;
    margin-top: 18px;
    padding-bottom: 2px;
    border-bottom: 1px solid var(--border);
  }

  .tool .bar {
    position: relative;
    flex: 1 1 0;
    max-width: 36px;
    height: var(--h);
    border-radius: 6px 6px 0 0;
    background: var(--accent-fill);
  }

  .tool .bar-label {
    position: absolute;
    top: -20px;
    left: 0;
    right: 0;
    text-align: center;
    font-size: 12px;
    color: var(--text-secondary);
  }

  .tool .log-list {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 14px;
    margin: 10px 0 0;
    padding: 0;
    list-style: none;
    font-size: 14px;
    color: var(--text-secondary);
  }

  .tool .log-list li {
    margin: 0;
  }

  .tool .log-value {
    font-weight: 700;
    color: var(--text);
  }

  .tool .summary {
    margin: 10px 0 0;
    font-size: 15px;
  }

  .tool .note {
    margin: 10px 0 0;
    padding: 10px 12px;
    border-radius: var(--radius-sm);
    background: var(--surface-alt);
    font-size: 15px;
  }

  .tool .remember {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    font-size: 15px;
    cursor: pointer;
  }

  .tool .remember input {
    width: 18px;
    height: 18px;
    accent-color: var(--accent-fill);
  }

  .tool .privacy {
    margin: 6px 0 0;
    font-size: 13px;
    color: var(--text-secondary);
  }

  .tool .tool-cta {
    margin-top: 24px;
    padding: 16px 18px;
    border-radius: var(--radius);
    background: var(--surface-alt);
    font-size: 15px;
  }

  .tool .tool-cta p {
    margin: 0;
  }

  .tool .tool-cta p a {
    color: var(--text);
    text-decoration: underline;
    text-decoration-color: var(--accent);
    text-underline-offset: 3px;
  }

  .tool .cta-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 12px;
  }

  .tool .cta-buttons :global(.store-btn) {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 40px;
    padding: 8px 14px;
    border-radius: 10px;
    background: var(--accent-fill);
    color: var(--on-accent);
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;
  }

  .tool .print-sheet {
    display: none;
  }

  @media (max-width: 599px) {
    .tool {
      margin-inline: -8px;
      padding: 22px 16px;
    }

    .tool .tool-title {
      font-size: 24px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .tool .btn {
      transition: none;
    }
  }
</style>
