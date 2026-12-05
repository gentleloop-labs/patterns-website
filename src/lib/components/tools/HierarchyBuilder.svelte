<script lang="ts">
  import { onMount, tick } from 'svelte';
  import StoreLink from '$lib/components/StoreLink.svelte';
  import BrandIcon from '$lib/components/BrandIcon.svelte';
  import { siAppstore, siGoogleplay } from 'simple-icons';
  import { DRAFT_KEYS, clearDraft, loadDraft, saveDraft } from '$lib/tools/draft';
  import { printSheet } from '$lib/tools/print';
  import {
    MAX_RUNGS,
    MAX_RUNG_TEXT,
    START_BAND,
    exampleRungs,
    findGaps,
    missingPrevention,
    newRungId,
    parseHierarchyDraft,
    sortRungs,
    suggestedStart,
    type Rung
  } from '$lib/tools/hierarchy';

  /**
   * Exposure hierarchy builder for /blog/how-to-build-an-exposure-hierarchy.
   *
   * Privacy: everything typed here stays in this page. Nothing is sent over the
   * network or to analytics; it is only written to localStorage if the reader
   * opts in with "Keep on this device", and unticking that erases it.
   */

  let rungs = $state<Rung[]>([]);
  let exposure = $state('');
  let without = $state('');
  let rating = $state('');
  let formError = $state('');
  let remember = $state(false);
  let storageFailed = $state(false);
  let confirmClear = $state(false);
  let announcement = $state('');
  let exposureInput: HTMLInputElement | undefined = $state();
  let sheet: HTMLElement | undefined = $state();

  const sorted = $derived(sortRungs(rungs));
  const gaps = $derived(findGaps(sorted));
  const gapAfter = $derived(new Map(gaps.map((g) => [g.afterId, g])));
  const start = $derived(suggestedStart(sorted));
  const full = $derived(rungs.length >= MAX_RUNGS);
  const ratings = Array.from({ length: 11 }, (_, i) => i);

  onMount(() => {
    const saved = loadDraft(DRAFT_KEYS.hierarchy, parseHierarchyDraft);
    if (saved && saved.length) {
      rungs = saved;
      remember = true;
    }
  });

  // Persist only while the reader has opted in.
  $effect(() => {
    const snapshot = $state.snapshot(rungs);
    if (remember) storageFailed = !saveDraft(DRAFT_KEYS.hierarchy, { rungs: snapshot });
  });

  function toggleRemember(event: Event) {
    remember = (event.currentTarget as HTMLInputElement).checked;
    if (!remember) {
      clearDraft(DRAFT_KEYS.hierarchy);
      storageFailed = false;
      announcement = 'Removed from this device. Your list stays on the page until you close it.';
    } else {
      announcement = 'Kept on this device only.';
    }
  }

  async function add(event: SubmitEvent) {
    event.preventDefault();
    const text = exposure.trim();
    if (!text) {
      formError = 'Describe the situation first.';
      exposureInput?.focus();
      return;
    }
    if (rating === '') {
      formError = 'Give it a rating from 0 to 10.';
      return;
    }
    if (full) return;
    const suds = Number(rating);
    rungs.push({ id: newRungId(), exposure: text, without: without.trim(), suds });
    announcement = `Added at ${suds}: ${text}. ${rungs.length} ${rungs.length === 1 ? 'step' : 'steps'}.`;
    exposure = '';
    without = '';
    rating = '';
    formError = '';
    await tick();
    exposureInput?.focus();
  }

  function rerate(id: string, value: string) {
    const rung = rungs.find((r) => r.id === id);
    if (!rung) return;
    rung.suds = Number(value);
    announcement = `Moved to ${rung.suds}: ${rung.exposure}.`;
  }

  async function edit(id: string) {
    const rung = rungs.find((r) => r.id === id);
    if (!rung) return;
    exposure = rung.exposure;
    without = rung.without;
    rating = String(rung.suds);
    rungs = rungs.filter((r) => r.id !== id);
    announcement = `Editing: ${rung.exposure}. Change it, then add it back.`;
    await tick();
    exposureInput?.focus();
  }

  function remove(id: string) {
    const rung = rungs.find((r) => r.id === id);
    rungs = rungs.filter((r) => r.id !== id);
    if (rung) announcement = `Removed: ${rung.exposure}.`;
  }

  function loadExample() {
    rungs = exampleRungs();
    announcement = `Example loaded: ${rungs.length} steps from the contamination example.`;
  }

  function clearAll() {
    if (!confirmClear) {
      confirmClear = true;
      return;
    }
    rungs = [];
    confirmClear = false;
    clearDraft(DRAFT_KEYS.hierarchy);
    remember = false;
    announcement = 'List cleared.';
  }

  function print() {
    if (sheet) printSheet(sheet);
  }
</script>

<section class="tool" aria-labelledby="hierarchy-tool-title">
  <header class="tool-head">
    <p class="tool-eyebrow">Free tool · stays on your device</p>
    <h2 id="hierarchy-tool-title" class="tool-title">Build your exposure hierarchy</h2>
    <p class="tool-intro">
      Add each situation with the compulsion you will skip, and rate it from 0 to 10. The list
      sorts itself and points out big jumps. Nothing you type is sent anywhere.
    </p>
    <p class="tool-intro">
      Its notes are suggestions, not rules. If you work with a clinician, build and adjust the
      list together.
    </p>
  </header>

  <form class="add" onsubmit={add} novalidate>
    <div class="field">
      <label for="hier-exposure">Situation to face</label>
      <input
        id="hier-exposure"
        type="text"
        maxlength={MAX_RUNG_TEXT}
        placeholder="e.g. Touch the handle of the kitchen bin"
        bind:value={exposure}
        bind:this={exposureInput}
        aria-describedby={formError ? 'hier-error' : undefined}
        autocomplete="off"
      />
    </div>
    <div class="field">
      <label for="hier-without">Without… <span class="optional">the compulsion you will skip</span></label>
      <input
        id="hier-without"
        type="text"
        maxlength={MAX_RUNG_TEXT}
        placeholder="e.g. No washing for an hour"
        bind:value={without}
        autocomplete="off"
      />
    </div>
    <div class="add-row">
      <div class="field field-rating">
        <label for="hier-rating">Distress (SUDS)</label>
        <select id="hier-rating" bind:value={rating}>
          <option value="" disabled>0 to 10</option>
          {#each ratings as n (n)}<option value={String(n)}>{n}</option>{/each}
        </select>
      </div>
      <button type="submit" class="btn btn-primary" disabled={full}>Add step</button>
    </div>
    {#if formError}<p id="hier-error" class="error" role="alert">{formError}</p>{/if}
    {#if full}<p class="hint">That is {MAX_RUNGS} steps, plenty for one hierarchy.</p>{/if}
    <p class="hint">
      Rate it as if you did it <em>without</em> the compulsion. A rough number is fine; perfecting
      the list can become a ritual of its own.
    </p>
  </form>

  {#if sorted.length}
    <h3 class="list-title">Your hierarchy <span class="count">{sorted.length} {sorted.length === 1 ? 'step' : 'steps'}, easiest first</span></h3>
    <ol class="rungs">
      {#each sorted as rung (rung.id)}
        <li class="rung" class:is-start={start?.id === rung.id}>
          <div class="rung-main">
            <span class="badge" aria-hidden="true">{rung.suds}</span>
            <div class="rung-text">
              <p class="rung-exposure">{rung.exposure}</p>
              {#if missingPrevention(rung)}
                <p class="rung-warn">You might add the compulsion you will skip. In ERP, facing the trigger is paired with not doing the ritual.</p>
              {:else}
                <p class="rung-without">Without: {rung.without}</p>
              {/if}
              {#if start?.id === rung.id}
                <p class="rung-start">Many people start around here ({START_BAND.min} to {START_BAND.max})</p>
              {/if}
            </div>
          </div>
          <div class="rung-actions">
            <label class="sr-only" for="rate-{rung.id}">Rating for {rung.exposure}</label>
            <select
              id="rate-{rung.id}"
              class="mini-select"
              value={String(rung.suds)}
              onchange={(e) => rerate(rung.id, (e.currentTarget as HTMLSelectElement).value)}
            >
              {#each ratings as n (n)}<option value={String(n)}>{n}</option>{/each}
            </select>
            <button type="button" class="btn btn-quiet" onclick={() => edit(rung.id)}
              aria-label="Edit {rung.exposure}">Edit</button
            >
            <button type="button" class="btn btn-quiet" onclick={() => remove(rung.id)}
              aria-label="Remove {rung.exposure}">Remove</button
            >
          </div>
          {#if gapAfter.get(rung.id)}
            {@const gap = gapAfter.get(rung.id)!}
            <p class="gap" role="note">
              Jump from {gap.from} to {gap.to}. Big jumps are where people often stall. If it
              helps, you could add a step in between by changing one thing, such as duration,
              distance, certainty, who is around, or support.
            </p>
          {/if}
        </li>
      {/each}
    </ol>
    {#if !start}
      <p class="hint">
        Nothing at {START_BAND.min} or {START_BAND.max} yet. Many people start around there:
        enough that the exposure is real, little enough that skipping the ritual is doable.
      </p>
    {/if}
  {:else}
    <div class="empty">
      <p>Your steps will appear here, sorted from easiest to hardest.</p>
      <button type="button" class="btn btn-secondary" onclick={loadExample}>
        See the article's contamination example
      </button>
    </div>
  {/if}

  <div class="tool-controls">
    {#if sorted.length}
      <button type="button" class="btn btn-secondary" onclick={print}>Print or save as PDF</button>
    {/if}
    <label class="remember">
      <input type="checkbox" checked={remember} onchange={toggleRemember} />
      Keep on this device
    </label>
    {#if sorted.length}
      <button type="button" class="btn btn-quiet" onclick={clearAll}>
        {confirmClear ? 'Tap again to clear the list' : 'Clear list'}
      </button>
    {/if}
  </div>
  <p class="privacy">
    {#if remember}
      Saved in this browser only. Untick to erase it.
    {:else}
      Not saved: your list disappears when you close this tab.
    {/if}
    Nothing is uploaded or tracked.
    {#if storageFailed}<strong>This browser would not save it.</strong>{/if}
  </p>
  <p class="sr-only" aria-live="polite">{announcement}</p>

  <aside class="tool-cta" aria-label="Patterns app">
    <p>
      Working through it over weeks? <a href="/toolkit">Patterns Pro</a> keeps your hierarchy on
      your phone, privately, with a log of each practice and what you learned.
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

  <!-- Plain-text copy of the list, used only for printing. -->
  <div class="print-sheet" bind:this={sheet} aria-hidden="true">
    <h2>My exposure hierarchy</h2>
    <p>Easiest first. Distress rated 0 to 10, as if done without the compulsion.</p>
    <table>
      <thead>
        <tr><th>SUDS</th><th>Situation</th><th>Without</th><th>Done</th></tr>
      </thead>
      <tbody>
        {#each sorted as rung (rung.id)}
          <tr><td>{rung.suds}</td><td>{rung.exposure}</td><td>{rung.without}</td><td></td></tr>
        {/each}
      </tbody>
    </table>
    <p class="print-foot">
      From patternsocd.com/blog/how-to-build-an-exposure-hierarchy. Not medical advice; build
      and use it with your clinician.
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

  .tool .add {
    margin-top: 20px;
    padding-top: 18px;
    border-top: 1px solid color-mix(in srgb, var(--border) 70%, transparent);
  }

  .tool .field {
    margin-top: 12px;
  }

  .tool .field label {
    display: block;
    margin-bottom: 6px;
    font-size: 15px;
    font-weight: 600;
  }

  .tool .optional {
    font-weight: 400;
    color: var(--text-secondary);
  }

  .tool input[type='text'],
  .tool select {
    display: block;
    width: 100%;
    box-sizing: border-box;
    min-height: 44px;
    padding: 10px 12px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border);
    background: var(--bg);
    color: var(--text);
    font: inherit;
    font-size: 16px; /* 16px stops iOS zooming into the field */
  }

  .tool input[type='text']::placeholder {
    color: color-mix(in srgb, var(--text-secondary) 75%, transparent);
  }

  .tool input:focus-visible,
  .tool select:focus-visible,
  .tool .btn:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  .tool .add-row {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    gap: 12px;
  }

  .tool .field-rating {
    flex: 0 0 150px;
  }

  .tool .add-row .btn {
    flex: 0 0 auto;
  }

  .tool .error {
    margin: 10px 0 0;
    font-size: 15px;
    font-weight: 600;
    color: var(--text);
  }

  .tool .error::before {
    content: '! ';
    color: var(--accent);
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
    min-height: 40px;
    padding: 6px 8px;
    background: none;
    color: var(--text-secondary);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .tool .list-title {
    margin: 26px 0 10px;
    font-family: var(--font-body);
    font-size: 17px;
    font-weight: 600;
    line-height: 1.3;
  }

  .tool .count {
    margin-left: 6px;
    font-size: 14px;
    font-weight: 400;
    color: var(--text-secondary);
  }

  .tool .rungs {
    margin: 0;
    padding: 0;
    list-style: none;
    display: grid;
    gap: 10px;
  }

  .tool .rung {
    margin: 0;
    padding: 14px;
    border-radius: var(--radius);
    border: 1px solid color-mix(in srgb, var(--border) 70%, transparent);
    background: var(--bg);
  }

  .tool .rung.is-start {
    border-color: var(--accent);
  }

  .tool .rung-main {
    display: flex;
    gap: 12px;
    align-items: flex-start;
  }

  .tool .badge {
    flex: 0 0 36px;
    display: grid;
    place-items: center;
    height: 36px;
    border-radius: 10px;
    background: var(--accent-soft);
    color: var(--accent);
    font-weight: 700;
  }

  .tool .rung-text {
    min-width: 0;
  }

  .tool .rung-text p {
    margin: 0;
    overflow-wrap: anywhere;
  }

  .tool .rung-exposure {
    font-weight: 600;
  }

  .tool .rung-without,
  .tool .rung-start {
    font-size: 14px;
    color: var(--text-secondary);
  }

  .tool .rung-start {
    margin-top: 4px !important;
    color: var(--accent);
    font-weight: 600;
  }

  .tool .rung-warn {
    font-size: 14px;
    color: var(--text);
  }

  .tool .rung-warn::before {
    content: '! ';
    color: var(--accent);
    font-weight: 700;
  }

  .tool .rung-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 8px;
    margin-top: 10px;
    padding-left: 48px;
  }

  .tool .mini-select {
    width: auto;
    min-width: 72px;
    min-height: 40px;
    padding: 6px 10px;
  }

  .tool .gap {
    margin: 12px 0 0;
    padding: 10px 12px;
    border-left: 3px solid var(--accent);
    border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
    background: var(--accent-soft);
    font-size: 14px;
  }

  .tool .empty {
    margin-top: 20px;
    padding: 18px;
    border-radius: var(--radius);
    border: 1px dashed var(--border);
    text-align: center;
    color: var(--text-secondary);
  }

  .tool .empty p {
    margin: 0 0 12px;
    font-size: 15px;
  }

  .tool .tool-controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px 14px;
    margin-top: 18px;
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

    .tool .rung-actions {
      padding-left: 0;
    }

    .tool .field-rating {
      flex: 1 1 120px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .tool .btn {
      transition: none;
    }
  }
</style>
