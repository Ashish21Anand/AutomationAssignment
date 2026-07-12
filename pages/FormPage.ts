import { Page, expect } from '@playwright/test';

export class FormPage {

    constructor(private page: Page) {}

    async waitForEditor() {

        await expect(
            this.page.getByText('Properties - Form')
        ).toBeVisible({ timeout: 60000 });

    }

    async enterFormName(name: string) {

        await this.page
            .getByRole('textbox', {
                name: 'Name'
            })
            .fill(name);

    }

    async clickCreateAndEdit() {

    await this.page
        .getByRole('button', {
            name: 'Create & edit'
        })
        .click();

    await this.page.waitForURL(/form\/edit/, {
        timeout: 60000
    });

}

    


async dragTextBox() {

    // Get the correct iframe
    const frame = this.page.frameLocator('iframe.modulepage-frame');

    // Locate Text Box
    const source = frame.getByRole('button', {
        name: /Text Box/
    });

    await source.waitFor();

    const sourceBox = await source.boundingBox();

    if (!sourceBox) {
        throw new Error("Text Box not found");
    }

    // Move to Text Box
    await this.page.mouse.move(
        sourceBox.x + sourceBox.width / 2,
        sourceBox.y + sourceBox.height / 2
    );

    // Hold mouse
    await this.page.mouse.down();

    // Slowly drag into designer
    await this.page.mouse.move(
        sourceBox.x + 500,
        sourceBox.y + 120,
        { steps: 40 }
    );

    // Drop
    await this.page.mouse.up();
}

async saveForm() {

        await this.page
            .getByRole('button', {
                name: 'Save'
            })
            .click();

    }
}