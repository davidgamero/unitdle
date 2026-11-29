import { test, expect } from '@playwright/test';

test('installable Unitdle loads daily and practice after an offline restart', async ({ page, context }) => {
  test.setTimeout(60000);
  await page.goto('/unitdle/');
  const response = await page.request.get('/unitdle/manifest.webmanifest');
  expect(response.ok()).toBe(true);
  expect((await response.json()).display).toBe('standalone');
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null, null, { timeout: 30000 });
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole('button', { name: 'Daily', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Practice', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Practice', exact: true })).toHaveAttribute('aria-pressed', 'true');
});
