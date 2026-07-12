import { test } from '@playwright/test';

test.setTimeout(180000); // 3 minutes

import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { FormPage } from '../pages/FormPage';

test('Case 2 - Form Rules Builder', async ({ page }) => {

    const login = new LoginPage(page);
    const dashboard = new DashboardPage(page);
    const form = new FormPage(page);

    await login.login(
    process.env.AA_USERNAME!,
    process.env.AA_PASSWORD!
);

    await dashboard.openAutomation();

    await dashboard.clickCreate();

    await dashboard.clickForm();

    const formName = `Form_${Date.now()}`;

    await form.enterFormName(formName);

    await form.clickCreateAndEdit();

    await form.dragTextBox();
   

});