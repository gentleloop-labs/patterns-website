import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { DRAFT_KEYS, clearDraft, loadDraft, saveDraft } from './draft';
import {
  RATING_HARD_LIMIT,
  SUDS_DESCRIPTIONS,
  describeSuds,
  emptyAnchors,
  minutesSinceStart,
  nearestAnchor,
  parseSudsDraft,
  summarizeRatings
} from './suds';
import {
  EXAMPLE_RUNGS,
  MAX_RUNGS,
  exampleRungs,
  findGaps,
  missingPrevention,
  parseHierarchyDraft,
  sortRungs,
  suggestedStart,
  type Rung
} from './hierarchy';

/** Node 26 ships its own global localStorage (empty without a backing file),
    which hides jsdom's. Give the tests a real in-memory Storage instead. */
function installMemoryStorage() {
  const data = new Map<string, string>();
  const store = {
    get length() {
      return data.size;
    },
    clear: () => data.clear(),
    getItem: (k: string) => (data.has(k) ? data.get(k)! : null),
    key: (i: number) => [...data.keys()][i] ?? null,
    removeItem: (k: string) => void data.delete(k),
    setItem: (k: string, v: string) => void data.set(k, String(v))
  };
  Object.defineProperty(window, 'localStorage', { value: store, configurable: true });
}

const rung = (id: string, suds: number, without = 'x'): Rung => ({
  id,
  exposure: `item ${id}`,
  without,
  suds
});

describe('SUDS logic', () => {
  it('has one description per point from 0 to 10, clamped at the ends', () => {
    expect(SUDS_DESCRIPTIONS).toHaveLength(11);
    expect(describeSuds(-3)).toBe(SUDS_DESCRIPTIONS[0]);
    expect(describeSuds(14)).toBe(SUDS_DESCRIPTIONS[10]);
  });

  it('finds the closest filled-in personal anchor', () => {
    const anchors = { ...emptyAnchors(), 3: 'driving test', 9: 'worst night' };
    expect(nearestAnchor(4, anchors)).toEqual({ level: 3, text: 'driving test' });
    expect(nearestAnchor(8, anchors)).toEqual({ level: 9, text: 'worst night' });
    expect(nearestAnchor(5, emptyAnchors())).toBeNull();
  });

  it('summarises start, peak and latest', () => {
    const ratings = [
      { value: 5, at: 0 },
      { value: 8, at: 120000 },
      { value: 4, at: 600000 }
    ];
    expect(summarizeRatings(ratings)).toEqual({ start: 5, peak: 8, end: 4, count: 3 });
    expect(summarizeRatings([])).toBeNull();
    expect(minutesSinceStart(ratings, 2)).toBe(10);
  });

  it('drops malformed or oversized stored drafts', () => {
    expect(parseSudsDraft(null)).toBeNull();
    const parsed = parseSudsDraft({
      anchors: { 3: 'a'.repeat(999), 6: 42 },
      ratings: [
        { value: 11, at: 1 },
        { value: 4, at: 'x' },
        ...Array.from({ length: 40 }, (_, i) => ({ value: 3, at: i }))
      ]
    });
    expect(parsed?.anchors[3]).toHaveLength(200);
    expect(parsed?.anchors[6]).toBe('');
    expect(parsed?.ratings.every((r) => r.value === 3)).toBe(true);
    expect(parsed!.ratings.length).toBeLessThanOrEqual(RATING_HARD_LIMIT);
  });
});

describe('hierarchy logic', () => {
  it('sorts by rating and keeps insertion order for ties', () => {
    const sorted = sortRungs([rung('a', 6), rung('b', 2), rung('c', 6), rung('d', 4)]);
    expect(sorted.map((r) => r.id)).toEqual(['b', 'd', 'a', 'c']);
  });

  it('flags jumps of three or more points', () => {
    const sorted = sortRungs([rung('a', 3), rung('b', 7), rung('c', 8), rung('d', 2)]);
    expect(findGaps(sorted)).toEqual([{ afterId: 'a', from: 3, to: 7 }]);
  });

  it('suggests the first step in the 3 to 4 band', () => {
    expect(suggestedStart(sortRungs([rung('a', 2), rung('b', 4), rung('c', 3)]))?.id).toBe('c');
    expect(suggestedStart([rung('a', 8)])).toBeNull();
  });

  it('notices a step that does not name the compulsion being prevented', () => {
    expect(missingPrevention(rung('a', 3, '  '))).toBe(true);
    expect(missingPrevention(rung('a', 3, 'No washing'))).toBe(false);
  });

  it("loads the article's example with response prevention on every step", () => {
    const rungs = exampleRungs();
    expect(rungs).toHaveLength(EXAMPLE_RUNGS.length);
    expect(rungs.every((r) => r.without.trim() !== '')).toBe(true);
    expect(new Set(rungs.map((r) => r.id)).size).toBe(rungs.length);
  });

  it('drops malformed stored items and caps the list', () => {
    expect(parseHierarchyDraft({})).toBeNull();
    const parsed = parseHierarchyDraft({
      rungs: [
        { id: 'ok', exposure: 'door', without: 'no wash', suds: 3 },
        { exposure: '', suds: 3 },
        { exposure: 'bad rating', suds: 3.5 },
        ...Array.from({ length: 60 }, (_, i) => ({ exposure: `e${i}`, suds: 5 }))
      ]
    });
    expect(parsed?.[0]).toEqual({ id: 'ok', exposure: 'door', without: 'no wash', suds: 3 });
    expect(parsed!.length).toBeLessThanOrEqual(MAX_RUNGS);
    expect(parsed!.every((r) => r.exposure !== '' && Number.isInteger(r.suds))).toBe(true);
  });
});

describe('on-device drafts', () => {
  beforeEach(() => installMemoryStorage());
  afterEach(() => localStorage.clear());

  it('round-trips through localStorage and clears completely', () => {
    expect(saveDraft(DRAFT_KEYS.hierarchy, { rungs: [rung('a', 3)] })).toBe(true);
    expect(loadDraft(DRAFT_KEYS.hierarchy, parseHierarchyDraft)).toHaveLength(1);
    clearDraft(DRAFT_KEYS.hierarchy);
    expect(localStorage.getItem(DRAFT_KEYS.hierarchy)).toBeNull();
  });

  it('ignores corrupt JSON', () => {
    localStorage.setItem(DRAFT_KEYS.suds, '{not json');
    expect(loadDraft(DRAFT_KEYS.suds, parseSudsDraft)).toBeNull();
  });
});
