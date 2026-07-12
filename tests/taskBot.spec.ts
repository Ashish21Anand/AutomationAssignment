import { test } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { TaskBotPage } from '../pages/TaskBotPage';
import { TaskBotEditorPage } from '../pages/TaskBotEditorPage';

test.setTimeout(120000);

test('Case 1 - Create Task Bot and Add Message Box', async ({ page }) => {

    const login = new LoginPage(page);
    const dashboard = new DashboardPage(page);
    const taskBot = new TaskBotPage(page);
    const editor = new TaskBotEditorPage(page);

    // Login
    await login.login(
        'ashish717189@gmail.com',
        'Ash7189@'
    );

    // Open Automation
    await dashboard.openAutomation();

    // Create Task Bot
    await dashboard.clickCreate();

    await dashboard.clickTaskBot();

    // Create Bot
    const botName = `AssignmentBot_${Date.now()}`;

    await taskBot.createBot(botName);

    // Wait for editor
    await editor.waitForEditor();

    // Add Message Box
    await editor.searchMessageBox();

    await editor.expandMessageCategory();

    await editor.addMessageBox();

    // Enter message
    const message = `Hello_${Date.now()}`;

    await editor.enterMessage(message);
 

    // Save
    await editor.saveBot();

    // Verify Save button is disabled
    await editor.verifySaveDisabled();

});