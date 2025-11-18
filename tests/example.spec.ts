import { test, expect } from '@playwright/test';
import {faker} from "@faker-js/faker/locale/ar";

test.only('authorization error popup verification', async ({ page }) => {
    const randomUsername = faker.internet.username();
    const randomPassword = faker.internet.password();

    await page.goto(process.env.APP_URL);
    console.log("ENV APP_URL:", process.env.APP_URL);
    await page.getByTestId('username-input').fill(randomUsername);
    await page.getByTestId('password-input').fill(randomPassword);
    await page.getByTestId('signIn-button').click();
    await expect(page.getByTestId('authorizationError-popup-close-button')).toBeVisible()
});

test('Error message in case of chars are not enough', async ({ page }) => {
    await page.goto(process.env.APP_URL);
    await page.getByTestId('username-input').fill('AAA');
    await page.getByTestId('password-input').fill('1234567');

    await expect(page.getByTestId('signIn-button')).toBeDisabled()
    await expect(page.getByText('The field must contain at least of characters: 8')).toBeVisible()
});


// extra test
test('get started link', async ({ page }) => {
    await page.goto('https://playwright.dev/');

    // Click the get started link.
    await page.getByRole('link', { name: 'Get started' }).click();

    // Expects page to have a heading with the name of Installation.
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});