/**
 * Opt-in, on-device persistence for the free tools on the blog.
 *
 * Everything a reader types into a tool is sensitive: triggers, fears, distress
 * ratings. By default it lives only in the page's memory and disappears when the
 * tab closes. Only if the reader ticks "Keep on this device" is it written to
 * this browser's localStorage, and unticking it erases the copy. Nothing here
 * makes a network request, and nothing is ever sent to analytics.
 */

export const DRAFT_KEYS = {
  suds: 'patterns-tool-suds-v1',
  hierarchy: 'patterns-tool-hierarchy-v1'
} as const;

export type DraftKey = (typeof DRAFT_KEYS)[keyof typeof DRAFT_KEYS];

function storage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    // Storage can throw in private modes or when blocked by the browser.
    return null;
  }
}

/** Returns the stored draft if one exists and passes `parse`, otherwise null. */
export function loadDraft<T>(key: DraftKey, parse: (raw: unknown) => T | null): T | null {
  const store = storage();
  if (!store) return null;
  try {
    const raw = store.getItem(key);
    if (raw === null) return null;
    return parse(JSON.parse(raw));
  } catch {
    return null;
  }
}

/** Returns false when the browser refused to store it. */
export function saveDraft(key: DraftKey, value: unknown): boolean {
  const store = storage();
  if (!store) return false;
  try {
    store.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function clearDraft(key: DraftKey): void {
  try {
    storage()?.removeItem(key);
  } catch {
    // Nothing to clear.
  }
}

/** Trims and caps free text so a stored draft can never grow without bound. */
export function cleanText(value: unknown, max: number): string {
  return typeof value === 'string' ? value.slice(0, max) : '';
}

/** A whole number from 0 to 10, or null. */
export function cleanRating(value: unknown): number | null {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 10
    ? value
    : null;
}
