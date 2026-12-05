import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import SudsRater from './SudsRater.svelte';
import HierarchyBuilder from './HierarchyBuilder.svelte';
import { DRAFT_KEYS } from '$lib/tools/draft';

/**
 * The tools handle sensitive input. These tests pin the privacy contract:
 * nothing is stored unless the reader opts in, opting out erases it, and no
 * input ever triggers a network request.
 */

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

let fetchSpy: ReturnType<typeof vi.fn>;
let beaconSpy: ReturnType<typeof vi.fn>;

beforeEach(() => {
  cleanup();
  installMemoryStorage();
  localStorage.clear();
  fetchSpy = vi.fn();
  beaconSpy = vi.fn();
  vi.stubGlobal('fetch', fetchSpy);
  Object.defineProperty(navigator, 'sendBeacon', { value: beaconSpy, configurable: true });
  window.gtag = vi.fn();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('SudsRater', () => {
  it('describes the current rating and compares it with a personal anchor', async () => {
    const user = userEvent.setup();
    const { getByLabelText, getByText, container } = render(SudsRater);

    await user.type(getByLabelText(/^6 out of 10 felt like/), 'the week before my driving test');
    await fireEvent.input(getByLabelText('Distress right now, 0 to 10'), { target: { value: '5' } });

    expect(getByText(/Clearly anxious/)).toBeTruthy();
    expect(container.querySelector('.near')?.textContent).toMatch(
      /Compare with your 6:.*the week before my driving test/
    );
  });

  it('logs ratings and summarises them', async () => {
    const user = userEvent.setup();
    const { getByLabelText, getByRole, getByText } = render(SudsRater);
    const slider = getByLabelText('Distress right now, 0 to 10');

    await fireEvent.input(slider, { target: { value: '7' } });
    await user.click(getByRole('button', { name: 'Log 7 now' }));
    await fireEvent.input(slider, { target: { value: '4' } });
    await user.click(getByRole('button', { name: 'Log 4 now' }));

    expect(getByText(/Start/).textContent).toMatch(/Start 7 · peak 7 · latest 4/);
  });

  it('stores nothing unless "Keep on this device" is ticked, and erases on untick', async () => {
    const user = userEvent.setup();
    const { getByLabelText } = render(SudsRater);

    await user.type(getByLabelText(/^3 out of 10 felt like/), 'private memory');
    expect(localStorage.getItem(DRAFT_KEYS.suds)).toBeNull();

    await user.click(getByLabelText('Keep on this device'));
    expect(localStorage.getItem(DRAFT_KEYS.suds)).toContain('private memory');

    await user.click(getByLabelText('Keep on this device'));
    expect(localStorage.getItem(DRAFT_KEYS.suds)).toBeNull();

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(beaconSpy).not.toHaveBeenCalled();
    expect(window.gtag).not.toHaveBeenCalled();
  });
});

describe('HierarchyBuilder', () => {
  async function addStep(
    user: ReturnType<typeof userEvent.setup>,
    get: (text: string | RegExp) => HTMLElement,
    exposure: string,
    without: string,
    suds: string
  ) {
    await user.type(get('Situation to face'), exposure);
    if (without) await user.type(get(/^Without/), without);
    await user.selectOptions(get('Distress (SUDS)'), suds);
    await user.click(document.querySelector('button[type="submit"]') as HTMLElement);
  }

  it('sorts steps, flags a gap, and suggests where to start', async () => {
    const user = userEvent.setup();
    const { getByLabelText, getAllByRole, getByText } = render(HierarchyBuilder);
    const get = (t: string | RegExp) => getByLabelText(t);

    await addStep(user, get, 'Bus handrail', 'No sanitiser', '7');
    await addStep(user, get, 'Front door', 'Wait 30 minutes', '3');

    const items = getAllByRole('listitem').map((li) => li.textContent ?? '');
    expect(items[0]).toContain('Front door');
    expect(items[1]).toContain('Bus handrail');
    expect(getByText(/Jump from 3 to 7/)).toBeTruthy();
    expect(getByText(/Many people start around here/)).toBeTruthy();
  });

  it('asks for the compulsion being prevented', async () => {
    const user = userEvent.setup();
    const { getByLabelText, getByText } = render(HierarchyBuilder);
    await addStep(user, (t) => getByLabelText(t), 'Kitchen bin', '', '4');
    expect(getByText(/You might add the compulsion you will skip/)).toBeTruthy();
  });

  it('refuses a step without a rating', async () => {
    const user = userEvent.setup();
    const { getByLabelText, getByRole } = render(HierarchyBuilder);
    await user.type(getByLabelText('Situation to face'), 'Kitchen bin');
    await user.click(getByRole('button', { name: 'Add step' }));
    expect(getByRole('alert').textContent).toMatch(/rating/);
  });

  it('keeps the list in memory only, and never makes a network request', async () => {
    const user = userEvent.setup();
    const { getByLabelText } = render(HierarchyBuilder);
    await addStep(user, (t) => getByLabelText(t), 'Kitchen bin', 'No washing', '4');

    expect(localStorage.getItem(DRAFT_KEYS.hierarchy)).toBeNull();
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(beaconSpy).not.toHaveBeenCalled();
    expect(window.gtag).not.toHaveBeenCalled();
  });
});
