'use strict';

// Pressing Enter in either login field submits the form.
const { test, expect } = require('../fixtures');

for (const field of ['text', 'password']) {
    test(`login: Enter in the ${field} field signs in`, async ({ page, seed }) => {
        const { primary } = await seed();
        await page.goto('/login');
        await page.locator('input[type=text]').fill(primary.username);
        await page.locator('input[type=password]').fill(primary.password);
        await page.locator(`input[type=${field}]`).press('Enter');
        await expect(page).toHaveURL(/\/user\//);
    });
}

test('login: Enter with a wrong password shows the error', async ({ page, seed }) => {
    const { primary } = await seed();
    await page.goto('/login');
    await page.locator('input[type=text]').fill(primary.username);
    await page.locator('input[type=password]').fill('wrong-password');
    await page.locator('input[type=password]').press('Enter');
    await expect(page.getByRole('alert')).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
});
