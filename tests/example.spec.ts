import { test, expect } from '@playwright/test';

test.only('authorization error popup verification', async ({ page }) => {
  await page.goto('https://fe-delivery.tallinn-learning.ee/signin');
  await page.getByTestId('username-input').fill('AAA');
  await page.getByTestId('password-input').fill('12345678');
  await page.getByTestId('signIn-button').click();
  await expect(page.getByTestId('authorizationError-popup-close-button')).toBeVisible()
});

test('Error message in case of chars are not enough', async ({ page }) => {
    await page.goto('https://fe-delivery.tallinn-learning.ee/signin');
    await page.getByTestId('username-input').fill('AAA');
    await page.getByTestId('password-input').fill('1234567');

    await expect(page.getByTestId('signIn-button')).toBeDisabled()
    await expect(page.getByText('The field must contain at least of characters: 8')).toBeVisible()
});



test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
