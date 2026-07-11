import { expect, test } from '@playwright/test';

test('renders Fieldwork identity and accessible shell', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Fieldwork/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Fieldwork');
  const skipLink = page.getByRole('link', { name: 'Skip to main content' });
  await skipLink.focus();
  await skipLink.click();
  await expect(page.locator('#main')).toBeFocused();
  expect(
    await page.evaluate(() =>
      getComputedStyle(document.documentElement)
        .getPropertyValue('--color-accent')
        .trim(),
    ),
  ).toBe('#2f6b52');
});
