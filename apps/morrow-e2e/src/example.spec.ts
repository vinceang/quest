import { expect, test } from '@playwright/test';

test('renders Morrow identity and accessible shell', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Morrow/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Morrow');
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
  ).toBe('#c98b5b');
});
