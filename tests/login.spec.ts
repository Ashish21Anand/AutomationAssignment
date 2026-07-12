import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.setTimeout(60000);

test('Login to Automation Anywhere', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        'ashish717189@gmail.com',
        'Ash7189@'
    );

    await page.waitForURL(/home/, {
    timeout: 60000
});
    await expect(page).toHaveURL(/home/);

});