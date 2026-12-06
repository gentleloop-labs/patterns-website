import { expect, test, type Page } from '@playwright/test';

/**
 * The free tools on the SUDS and exposure-hierarchy articles take sensitive
 * input. In a real browser, against the production build, check that they
 * work after hydration, keep everything on the device, and stay usable.
 */

/** Records every request made after the page has loaded. */
function watchRequests(page: Page) {
  const seen: string[] = [];
  page.on('request', (request) => seen.push(request.url()));
  return seen;
}

test.describe('SUDS rater', () => {
  test('rates, compares with an anchor, and logs without any network request', async ({ page }) => {
    await page.goto('/blog/suds-scale-ocd');
    await page.waitForLoadState('networkidle');
    const requests = watchRequests(page);

    const tool = page.locator('section[aria-labelledby="suds-tool-title"]');
    await expect(tool.getByRole('heading', { name: 'Build your own SUDS scale' })).toBeVisible();

    await tool.getByLabel(/^6 out of 10 felt like/).fill('the week before my driving test');
    await tool.getByLabel('Distress right now, 0 to 10').fill('5');
    await expect(tool.getByText(/Clearly anxious/)).toBeVisible();
    await expect(tool.locator('.near')).toContainText('the week before my driving test');

    await tool.getByRole('button', { name: 'Log 5 now' }).click();
    await expect(tool.getByText(/Start 5 · peak 5 · latest 5/)).toBeVisible();

    expect(await page.evaluate(() => localStorage.getItem('patterns-tool-suds-v1'))).toBeNull();
    expect(requests).toEqual([]);
  });

  test('keeps a copy only after opting in, and erases it on opt-out', async ({ page }) => {
    await page.goto('/blog/suds-scale-ocd');
    const tool = page.locator('section[aria-labelledby="suds-tool-title"]');
    await tool.getByLabel(/^3 out of 10 felt like/).fill('private memory');

    await tool.getByLabel('Keep on this device').check();
    await page.reload();
    await expect(tool.getByLabel(/^3 out of 10 felt like/)).toHaveValue('private memory');

    await tool.getByLabel('Keep on this device').uncheck();
    expect(await page.evaluate(() => localStorage.getItem('patterns-tool-suds-v1'))).toBeNull();
  });

  test('the jump link in the introduction reaches the tool', async ({ page }) => {
    await page.goto('/blog/suds-scale-ocd');
    await expect(page.locator('a[href="#suds-tool-title"]')).toHaveCount(1);
    await expect(page.locator('#suds-tool-title')).toHaveCount(1);
  });
});

test.describe('exposure hierarchy builder', () => {
  test('sorts steps, flags a gap and suggests a start, without any network request', async ({
    page
  }) => {
    await page.goto('/blog/how-to-build-an-exposure-hierarchy');
    await page.waitForLoadState('networkidle');
    const requests = watchRequests(page);

    const tool = page.locator('section[aria-labelledby="hierarchy-tool-title"]');
    const add = async (exposure: string, without: string, suds: string) => {
      await tool.getByLabel('Situation to face').fill(exposure);
      await tool.getByLabel(/^Without/).fill(without);
      await tool.getByLabel('Distress (SUDS)').selectOption(suds);
      await tool.getByRole('button', { name: 'Add step' }).click();
    };

    await add('Bus handrail', 'No sanitiser', '7');
    await add('Front door', 'Wait 30 minutes', '3');

    const steps = tool.locator('ol.rungs > li');
    await expect(steps).toHaveCount(2);
    await expect(steps.first()).toContainText('Front door');
    await expect(tool.getByText(/Jump from 3 to 7/)).toBeVisible();
    await expect(tool.getByText(/Many people start around here/)).toBeVisible();
    // Focus returns to the first field so the next step can be typed at once.
    await expect(tool.getByLabel('Situation to face')).toBeFocused();

    expect(await page.evaluate(() => localStorage.getItem('patterns-tool-hierarchy-v1'))).toBeNull();
    expect(requests).toEqual([]);
  });

  test("loads the article's example", async ({ page }) => {
    await page.goto('/blog/how-to-build-an-exposure-hierarchy');
    // A click before hydration hits the static HTML and does nothing.
    await page.waitForLoadState('networkidle');
    const tool = page.locator('section[aria-labelledby="hierarchy-tool-title"]');
    await tool.getByRole('button', { name: /contamination example/ }).click();
    await expect(tool.locator('ol.rungs > li')).toHaveCount(8);
  });

  test('fits a phone screen without horizontal scrolling', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto('/blog/how-to-build-an-exposure-hierarchy');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
