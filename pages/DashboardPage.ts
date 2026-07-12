

import { Page, expect } from '@playwright/test';

export class DashboardPage {

    constructor(private page: Page) {}

    async openAutomation() {

        await this.page.getByRole('link', {
            name: 'Automation',
            exact: true
        }).click();

        await expect(
            this.page.getByRole('heading', {
                name: 'Automation Create Manage'
            })
        ).toBeVisible({ timeout: 60000 });
    }

    async clickCreate() {

        await this.page
            .getByRole('heading', {
                name: 'Automation Create Manage'
            })
            .getByLabel('Create')
            .click();
    }

    async clickTaskBot() {

        await this.page
            .getByRole('button', {
                name: /Task Bot/
            })
            .click();
    }

   async clickForm() {

    await this.page.getByRole('button', {
        name: ' Form…'
    }).click();

}
}