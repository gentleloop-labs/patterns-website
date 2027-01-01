import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { links } from './links';

/**
 * `/doodle` is the Instagram bio link. It exists only as Vercel redirects, so
 * nothing else in the build notices a typo in it.
 */
interface Redirect {
  source: string;
  destination: string;
  permanent: boolean;
  has?: { type: string; key: string; value: string }[];
}

const config = JSON.parse(readFileSync('vercel.json', 'utf8')) as { redirects: Redirect[] };
const rules = config.redirects.filter((rule) => rule.source === '/doodle');

/** First match wins and `has` values match the whole header, as on Vercel. */
function resolve(userAgent: string): URL {
  const rule = rules.find((r) =>
    (r.has ?? []).every((h) => h.key === 'user-agent' && new RegExp(`^${h.value}$`).test(userAgent))
  );
  if (!rule) throw new Error('no /doodle redirect matched');
  return new URL(rule.destination, links.site);
}

const IPHONE =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 400.0.0.0 (iPhone15,2; iOS 18_5; en_US)';
const ANDROID =
  'Mozilla/5.0 (Linux; Android 15; Pixel 9; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/140.0.0.0 Mobile Safari/537.36 Instagram 400.0.0.0 Android';
const MAC =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Safari/605.1.15';

describe('/doodle bio link', () => {
  it('sends iPhones to our App Store listing, tagged for App Analytics', () => {
    const url = resolve(IPHONE);
    expect(url.origin + url.pathname).toBe(links.ios);
    expect(url.searchParams.get('ct')).toBe('doodle');
    // Apple ignores `ct` unless the provider token comes with it.
    expect(url.searchParams.get('pt')).toMatch(/^\d+$/);
  });

  it('sends Android phones to our Play listing with an install referrer', () => {
    const url = resolve(ANDROID);
    const listing = new URL(links.playStore);
    expect(url.origin + url.pathname).toBe(listing.origin + listing.pathname);
    expect(url.searchParams.get('id')).toBe(listing.searchParams.get('id'));
    const referrer = new URLSearchParams(url.searchParams.get('referrer') ?? '');
    expect(referrer.get('utm_source')).toBe('instagram');
    expect(referrer.get('utm_campaign')).toBe('doodle');
  });

  it('sends everything else to /get with campaign tags', () => {
    const url = resolve(MAC);
    expect(url.pathname).toBe('/get');
    expect(url.searchParams.get('utm_source')).toBe('instagram');
    expect(url.searchParams.get('utm_campaign')).toBe('doodle');
  });

  it('stays temporary, so browsers never cache an old destination', () => {
    expect(rules).toHaveLength(3);
    for (const rule of rules) expect(rule.permanent).toBe(false);
  });
});
