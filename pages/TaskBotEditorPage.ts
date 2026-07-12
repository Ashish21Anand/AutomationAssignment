import { Page, expect } from '@playwright/test';

export class TaskBotEditorPage {

    constructor(private page: Page) {}

    async waitForEditor() {

        await expect(
            this.page.getByPlaceholder('Search actions')
        ).toBeVisible({ timeout: 60000 });

    }

    async searchMessageBox() {

        await this.page
            .getByPlaceholder('Search actions')
            .fill('Mess');

    }

    async expandMessageCategory() {

        await this.page
            .getByRole('button', {
                name: ' Message box'
            })
            .click();

    }

    async addMessageBox() {

        await this.page
            .getByRole('button', {
                name: 'Message box',
                exact: true
            })
            .dblclick();

    }

    async enterMessage(message: string) {

        await this.page
            .getByRole('textbox')
            .nth(2)
            .fill(message);

    }

    async saveBot() {

        await this.page
            .getByRole('button', {
                name: 'Save'
            })
            .click();

    }

    async verifySaveDisabled() {

        await expect(
            this.page.getByRole('button', {
                name: 'Save'
            })
        ).toHaveAttribute(
            'data-input-status',
            'DISABLED'
        );

    }

}