/**
 * Patterns Pro pricing, kept in one place so the page, the FAQ, and the
 * JSON-LD offer cannot drift apart.
 *
 * Pro is $24.99, one time, since 1 January 2027, when the Christmas 2026 price
 * ended. App Store Connect and Play Console hold the prices people are actually
 * charged; change this in step with them.
 *
 * Only the US price is published. Every other storefront is priced off Apple's
 * equalized ladder, and India is priced manually, so quoting local figures on
 * the site is more upkeep than it is worth.
 */
export const proPricing = {
  currentUsd: '$24.99',
  currentUsdAmount: '24.99',
  currency: 'USD'
} as const;
