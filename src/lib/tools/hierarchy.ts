import { cleanRating, cleanText } from './draft';

/**
 * Logic for the exposure hierarchy builder on
 * /blog/how-to-build-an-exposure-hierarchy. It follows the article: every item
 * names the compulsion being prevented, the list is sorted by SUDS, big jumps
 * are flagged so they can be filled, and around 3 to 4 is the usual start.
 */

export const MAX_RUNGS = 40;
export const MAX_RUNG_TEXT = 200;
/** A jump of this many points or more between neighbouring items is a gap. */
export const GAP_THRESHOLD = 3;
export const START_BAND = { min: 3, max: 4 } as const;

export type Rung = {
  id: string;
  /** The situation faced, e.g. "Touch the front door". */
  exposure: string;
  /** The compulsion being prevented, e.g. "No washing for 30 minutes". */
  without: string;
  suds: number;
};

export type Gap = { afterId: string; from: number; to: number };

/** Ascending by SUDS; items with the same rating keep the order they were added. */
export function sortRungs(rungs: Rung[]): Rung[] {
  return rungs
    .map((rung, index) => ({ rung, index }))
    .sort((a, b) => a.rung.suds - b.rung.suds || a.index - b.index)
    .map(({ rung }) => rung);
}

/** Jumps of GAP_THRESHOLD or more between neighbours in a sorted list. */
export function findGaps(sorted: Rung[]): Gap[] {
  const gaps: Gap[] = [];
  for (let i = 1; i < sorted.length; i++) {
    const from = sorted[i - 1].suds;
    const to = sorted[i].suds;
    if (to - from >= GAP_THRESHOLD) gaps.push({ afterId: sorted[i - 1].id, from, to });
  }
  return gaps;
}

/** The first item in the usual starting band, if there is one. */
export function suggestedStart(sorted: Rung[]): Rung | null {
  return sorted.find((r) => r.suds >= START_BAND.min && r.suds <= START_BAND.max) ?? null;
}

export function missingPrevention(rung: Rung): boolean {
  return rung.without.trim() === '';
}

export function newRungId(): string {
  return `r${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * The article's contamination example, split into exposure and response
 * prevention so readers can see how a finished list reads.
 */
export const EXAMPLE_RUNGS: Omit<Rung, 'id'>[] = [
  { exposure: 'Touch the outside of my own front door', without: 'Wait 5 minutes before washing', suds: 2 },
  { exposure: 'Touch the front door', without: 'Wait 30 minutes before washing', suds: 3 },
  { exposure: 'Touch a shared stair rail in the building', without: 'Wait 30 minutes before washing', suds: 4 },
  { exposure: 'Touch the stair rail, then eat a snack', without: 'No washing first', suds: 5 },
  { exposure: 'Use a public bus handrail', without: 'No hand sanitiser for the rest of the journey', suds: 6 },
  { exposure: 'Use a public restroom door handle', without: 'Do not wash after; go about the afternoon', suds: 7 },
  { exposure: 'Sit on public transport in clothes I will later sit on my bed in', without: 'No changing or washing the clothes first', suds: 8 },
  { exposure: 'Handle money, then prepare food at home', without: 'No washing in between', suds: 9 }
];

export function exampleRungs(): Rung[] {
  return EXAMPLE_RUNGS.map((r) => ({ ...r, id: newRungId() }));
}

/** Validates a stored draft. Anything malformed is dropped rather than trusted. */
export function parseHierarchyDraft(raw: unknown): Rung[] | null {
  if (!raw || typeof raw !== 'object') return null;
  const list = (raw as Record<string, unknown>).rungs;
  if (!Array.isArray(list)) return null;
  return list
    .slice(0, MAX_RUNGS)
    .map((x) => {
      const item = (x ?? {}) as Record<string, unknown>;
      const suds = cleanRating(item.suds);
      const exposure = cleanText(item.exposure, MAX_RUNG_TEXT).trim();
      if (suds === null || !exposure) return null;
      const id = typeof item.id === 'string' && item.id.length <= 40 ? item.id : newRungId();
      return { id, exposure, without: cleanText(item.without, MAX_RUNG_TEXT), suds };
    })
    .filter((x): x is Rung => x !== null);
}
