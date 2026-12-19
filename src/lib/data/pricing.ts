/**
 * Patterns Pro pricing, kept in one place so the page, the FAQ, and the
 * JSON-LD offer cannot drift apart.
 *
 * Pro's regular price is $39.99. On 16 December 2026 it dropped to $14.99 for
 * Christmas (more than 60% off), until 31 December 2026. From 1 January 2027
 * Pro is $24.99, still one time. The old figure stays
 * here on purpose: a drop is only legible if the site says what the price used
 * to be.
 *
 * Only the US price is published. Every other storefront is priced off Apple's
 * equalized ladder, and India is priced manually, so quoting local figures on
 * the site is more upkeep than it is worth.
 */
export const proPricing = {
  previousUsd: '$39.99',
  currentUsd: '$14.99',
  currentUsdAmount: '14.99',
  currency: 'USD',
  /** The Christmas price runs to the end of 2026. On 1 January 2027 make
   *  $24.99 the current price and remove the offer strip, OfferHero, and the
   *  "after the sale" notes that quote afterOfferUsd. */
  offerEnds: '31 December',
  /** What Pro costs once the Christmas price ends (from 1 January 2027).
   *  Quoted in the pricing section, toolkit, FAQ and roadmap, not in the
   *  offer bar or offer hero. */
  afterOfferUsd: '$24.99'
} as const;
