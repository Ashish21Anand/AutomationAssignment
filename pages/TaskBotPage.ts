import { Page, expect } from '@playwright/test';

export class TaskBotPage {

    constructor(private page: Page) {}

    async createBot(name: string) {

        await expect(
            this.page.getByLabel('Name')
        ).toBeVisible({ timeout: 60000 });

        await this.page
            .getByLabel('Name')
            .fill(name);

        await this.page
            .getByRole('button', {
                name: 'Create & edit'
            })
            .click();
    }
}