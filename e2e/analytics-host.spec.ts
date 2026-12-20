import { expect, test } from '@playwright/test';

test('a local build queues events but never contacts Google Analytics', async ({ page }) => {
  const requests: string[] = [];
  await page.route(/googletagmanager\.com|google-analytics\.com/, (route) => {
    requests.push(route.request().url());
    return route.abort();
  });

  // /get calls the loader immediately on mount, so there is no idle wait.
  await page.goto('/get', { waitUntil: 'networkidle' });

  expect(
    await page.evaluate(() => (window as unknown as { dataLayer: unknown[] }).dataLayer.length)
  ).toBeGreaterThan(0);
  expect(requests).toEqual([]);
});

test('the live domain loads the Patterns Analytics tag', async ({ page, baseURL }) => {
  // Serve the local build under the live hostname; nothing leaves the machine.
  await page.route('https://patternsocd.com/**', async (route) => {
    const { pathname, search } = new URL(route.request().url());
    const response = await page.request.get(`${baseURL}${pathname}${search}`);
    await route.fulfill({ response });
  });
  await page.route(/google-analytics\.com/, (route) => route.abort());
  let tag = '';
  await page.route('**://www.googletagmanager.com/**', (route) => {
    tag = route.request().url();
    return route.abort();
  });

  await page.goto('https://patternsocd.com/get');

  await expect.poll(() => tag).toContain('id=G-CGS962TNLY');
});
