import { expect, test } from '@playwright/test';

test('renders Portfolio Hub identity and accessible shell', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Portfolio Hub/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Portfolio Hub',
  );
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
  ).toBe('#3157d5');
});
