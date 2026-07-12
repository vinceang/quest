import { expect, test } from '@playwright/test';

test('renders Fieldwork identity and accessible shell', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Fieldwork/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Buildings',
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
  ).toBe('#1848ff');

  await page.getByRole('button', { name: 'Dwell' }).click();
  await expect(page.getByRole('button', { name: 'Dwell' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.getByRole('button', { name: 'Entry threshold: 11.4 sec' }).click();
  await expect(page.locator('.reading')).toContainText('11.4 sec');
});
