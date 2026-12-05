import { cleanRating, cleanText } from './draft';

/**
 * Logic for the SUDS rater on /blog/suds-scale-ocd. The wording mirrors the
 * article's anchor table and its guidance, so the tool and the text agree.
 */

/** "What it tends to feel like", 0 to 10, from the article's anchor table. */
export const SUDS_DESCRIPTIONS = [
  'Completely calm. Asleep, or close to it.',
  'Baseline. Aware of nothing in particular.',
  'A background flicker. Noticeable if you look for it.',
  'Uncomfortable but entirely functional. Could hold a conversation.',
  'Distracting. The thought keeps pulling at your attention.',
  'Clearly anxious. Body involved: chest, stomach, hands.',
  'Hard to concentrate on anything else. The urge to ritualise is loud.',
  'Very distressed. Focused almost entirely on making it stop.',
  'Close to overwhelmed. Strong urge to leave or to perform the compulsion.',
  'Overwhelmed. Feels unbearable rather than merely awful.',
  'The worst distress you have ever experienced.'
] as const;

/** The article asks for a personal memory at 3, 6 and 9. */
export const ANCHOR_LEVELS = [3, 6, 9] as const;
export type AnchorLevel = (typeof ANCHOR_LEVELS)[number];
export type Anchors = Record<AnchorLevel, string>;

/** "A few ratings per exposure is plenty." Past this, the tool says so once. */
export const RATING_SOFT_LIMIT = 6;
/** Hard cap so a log cannot turn into an endless checking record. */
export const RATING_HARD_LIMIT = 20;

export const MAX_ANCHOR_TEXT = 200;
export const MAX_REFLECTION_TEXT = 600;

export type Rating = { value: number; at: number };

export type SudsDraft = {
  anchors: Anchors;
  expected: string;
  happened: string;
  learned: string;
  ratings: Rating[];
};

export function emptyAnchors(): Anchors {
  return { 3: '', 6: '', 9: '' };
}

export function emptySudsDraft(): SudsDraft {
  return { anchors: emptyAnchors(), expected: '', happened: '', learned: '', ratings: [] };
}

export function describeSuds(value: number): string {
  return SUDS_DESCRIPTIONS[Math.min(10, Math.max(0, Math.round(value)))];
}

/** The closest filled-in personal anchor to a rating, or null if none is filled. */
export function nearestAnchor(
  value: number,
  anchors: Anchors
): { level: AnchorLevel; text: string } | null {
  let best: { level: AnchorLevel; text: string } | null = null;
  for (const level of ANCHOR_LEVELS) {
    const text = anchors[level].trim();
    if (!text) continue;
    if (!best || Math.abs(level - value) < Math.abs(best.level - value)) {
      best = { level, text };
    }
  }
  return best;
}

export type SudsSummary = { start: number; peak: number; end: number; count: number };

export function summarizeRatings(ratings: Rating[]): SudsSummary | null {
  if (ratings.length === 0) return null;
  return {
    start: ratings[0].value,
    peak: Math.max(...ratings.map((r) => r.value)),
    end: ratings[ratings.length - 1].value,
    count: ratings.length
  };
}

/** Whole minutes since the first rating, for a plain "+12 min" label. */
export function minutesSinceStart(ratings: Rating[], index: number): number {
  if (index <= 0 || ratings.length === 0) return 0;
  return Math.max(0, Math.round((ratings[index].at - ratings[0].at) / 60000));
}

/** Validates a stored draft. Anything malformed is dropped rather than trusted. */
export function parseSudsDraft(raw: unknown): SudsDraft | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const a = (r.anchors ?? {}) as Record<string, unknown>;
  const ratings = Array.isArray(r.ratings)
    ? r.ratings
        .slice(0, RATING_HARD_LIMIT)
        .map((x) => {
          const item = (x ?? {}) as Record<string, unknown>;
          const value = cleanRating(item.value);
          const at = typeof item.at === 'number' && Number.isFinite(item.at) ? item.at : null;
          return value === null || at === null ? null : { value, at };
        })
        .filter((x): x is Rating => x !== null)
    : [];
  return {
    anchors: {
      3: cleanText(a['3'], MAX_ANCHOR_TEXT),
      6: cleanText(a['6'], MAX_ANCHOR_TEXT),
      9: cleanText(a['9'], MAX_ANCHOR_TEXT)
    },
    expected: cleanText(r.expected, MAX_REFLECTION_TEXT),
    happened: cleanText(r.happened, MAX_REFLECTION_TEXT),
    learned: cleanText(r.learned, MAX_REFLECTION_TEXT),
    ratings
  };
}
