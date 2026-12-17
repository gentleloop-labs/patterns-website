<script lang="ts">
  import ContentContainer from '$lib/components/ContentContainer.svelte';
  import Mascot from '$lib/components/Mascot.svelte';
  import DeviceFrame from '$lib/components/DeviceFrame.svelte';
  import StoreButton from '$lib/components/StoreButton.svelte';
  import { proPricing } from '$lib/data/pricing';
  import { logEvent } from '$lib/utils/analytics';

  function seePro(e: MouseEvent) {
    logEvent('offer_hero_click', { offer: 'pro_christmas_25_off' });
    const el = document.getElementById('pricing');
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // Lower sections use content-visibility: auto; correct once heights are known.
    window.addEventListener(
      'scrollend',
      () => el.scrollIntoView({ behavior: 'smooth', block: 'start' }),
      { once: true }
    );
  }
</script>

<section class="offer" aria-labelledby="offer-title">
  <ContentContainer>
    <div class="grid">
      <div class="copy">
        <h2 id="offer-title" class="headline serif">Patterns Pro is more than 60% off for Christmas, until the end of the year.</h2>

        <div class="price-block">
          <p class="doodle-note">
            <span class="note-text serif">Meet Doodle,<br />who keeps you company<br class="narrow-break" /> in Patterns</span>
            <svg class="note-arrow" viewBox="0 0 64 40" aria-hidden="true" focusable="false">
              <path d="M4 8 C 22 2, 44 6, 54 30" />
              <path d="M45 25 L 54.5 31 L 58 20" />
            </svg>
          </p>
          <Mascot pose="waving" size={72} loading="eager" class="offer-mascot" />

          <p class="price">
          <span class="now serif">{proPricing.currentUsd}</span>
          <span class="was"><span class="sr-only">Previously</span><s>{proPricing.previousUsd}</s></span>
          <span class="once">one payment, yours to keep</span>
          </p>
        </div>

        <p class="body">
          Exposure ladders, structured ERP programs, urge surfing, and uncertainty training. No
          subscription. The core app stays free.
        </p>

        <div class="actions">
          <StoreButton store="app_store" placement="hero" />
          <StoreButton store="play_store" placement="hero" />
        </div>

        <p class="meta">
          <a href="/#pricing" onclick={seePro}>What is in Pro</a>
          <span class="dot" aria-hidden="true">·</span>
          <span>US price. Your store shows your local price.</span>
        </p>
      </div>

      <div class="device">
        <DeviceFrame
          platform="ios"
          src="/assets/screens/ios-ladder.webp"
          alt="Patterns Pro on iPhone: an exposure ladder, with steps ordered from least to most distressing"
          loading="eager"
        />
      </div>
    </div>
  </ContentContainer>
</section>

<style>
  .offer {
    overflow: hidden;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
  }

  .grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 320px;
    align-items: end;
    gap: 64px;
    margin: 0 auto;
  }

  .copy {
    padding: 72px 0;
    align-self: center;
  }

  .headline {
    margin: 0;
    max-width: 560px;
    /* Keep the last line clear of the mascot sitting on the rule below. */
    padding-right: 76px;
    font-size: clamp(36px, 4.6vw, 54px);
    line-height: 1.08;
    font-weight: 500;
    letter-spacing: -0.02em;
  }

  .price-block {
    position: relative;
    /* Room between the headline and the rule for the note beside Doodle. */
    margin: 64px 0 0;
    padding-top: 24px;
    border-top: 1px solid var(--border);
  }

  .price {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 6px 14px;
    margin: 0;
  }

  /* Sits on the rule above the price, at its far end. */
  .price-block :global(.offer-mascot) {
    position: absolute;
    right: 8px;
    /* The pose image has ~3px of transparent padding under the shoes. */
    bottom: calc(100% - 4px);
  }

  /* A margin note to the left of Doodle, with a hand-drawn arrow curving
     down into it. Doodle also appears on the app's home screen and empty
     states, so the note names the mascot people will meet there. */
  .doodle-note {
    position: absolute;
    right: 70px;
    bottom: calc(100% + 20px);
    display: flex;
    align-items: flex-start;
    gap: 2px;
    margin: 0;
    color: var(--text-secondary);
    pointer-events: none;
  }

  .note-text {
    font-size: 17px;
    font-style: italic;
    line-height: 1.2;
    text-align: right;
    white-space: nowrap;
  }

  .narrow-break {
    display: none;
  }

  .note-arrow {
    flex: none;
    width: 46px;
    height: 29px;
    margin-top: 4px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .now {
    font-size: 44px;
    font-weight: 500;
    line-height: 1;
    letter-spacing: -0.02em;
  }

  .was {
    color: var(--text-secondary);
    font-size: 20px;
  }

  .once {
    color: var(--text-secondary);
    font-size: 15px;
  }

  .body {
    margin: 16px 0 0;
    max-width: 480px;
    color: var(--text-secondary);
    font-size: 17px;
    line-height: 1.6;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 28px;
  }

  .meta {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 10px;
    margin: 18px 0 0;
    color: var(--text-secondary);
    font-size: 13px;
  }

  .meta a {
    color: var(--accent);
    font-weight: 600;
  }

  .meta a:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  /* The phone sits on the section's bottom edge and is cropped by it, so the
     screen reads as the product rather than an illustration. */
  .device {
    margin-bottom: -38%;
    padding-top: 48px;
  }

  .device :global(img) {
    display: block;
    width: 100%;
    height: auto;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (max-width: 799px) {
    .grid {
      grid-template-columns: 1fr;
      gap: 0;
    }

    .copy {
      padding: 44px 0 36px;
    }

    .meta {
      flex-direction: column;
    }

    .dot {
      display: none;
    }

    /* Phones: the note's second line would run off the left edge, so it
       breaks once more and the headline moves up to make room. */
    @media (max-width: 459px) {
      .price-block {
        margin-top: 88px;
      }

      .narrow-break {
        display: inline;
      }
    }

    .device {
      width: 240px;
      margin: 0 auto -60%;
      padding-top: 0;
    }
  }
</style>
