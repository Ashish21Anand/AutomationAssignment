import { Page } from '@playwright/test';

export class LoginPage {

    constructor(private page: Page) {}

    async navigate() {
        await this.page.goto(
            'https://community.cloud.automationanywhere.digital/#/login?next=/home'
        );
    }

    async enterUsername(username: string) {
        await this.page
            .getByRole('textbox', { name: 'Username' })
            .fill(username);
    }

    async enterPassword(password: string) {
        await this.page
            .getByRole('textbox', { name: 'Password' })
            .fill(password);
    }

    async clickLogin() {
        await this.page
            .getByRole('button', { name: 'Log in' })
            .click();
    }

    async login(username: string, password: string) {
        await this.navigate();    
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }
}