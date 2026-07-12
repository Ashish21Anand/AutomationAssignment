# Automation Anywhere UI Automation Assignment

This repository contains my solution for the Automation Anywhere UI Automation Assignment.

The project is built using Playwright with TypeScript and follows the Page Object Model (POM) design pattern to keep the automation organized and reusable.

---

## Project Structure

```
pages/
    LoginPage.ts
    DashboardPage.ts
    TaskBotPage.ts
    TaskBotEditorPage.ts
    FormPage.ts
    RulesBuilderPage.ts

tests/
    login.spec.ts
    taskBot.spec.ts
    formRules.spec.ts
```

---

## Test Scenarios

### Login
- Login to Automation Anywhere Community Edition.

### Case 1 - Create Task Bot
- Login to the application.
- Navigate to Automation.
- Create a Task Bot.
- Add a Message Box action.
- Save the Task Bot.

### Case 2 - Form Rules Builder
- Login to the application.
- Navigate to Automation.
- Create a Form.
- Open the Form Editor.

---

## Prerequisites

- Node.js
- Playwright

Install the required packages:

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the project root using the values below.

```text
AA_USERNAME=your_email@example.com
AA_PASSWORD=your_password
```

A sample `.env.example` file is included for reference.

---

## Running the Tests

Run all tests:

```bash
npx playwright test
```

Run Login test:

```bash
npx playwright test tests/login.spec.ts
```

Run Task Bot test:

```bash
npx playwright test tests/taskBot.spec.ts
```

Run Form Rules test:

```bash
npx playwright test tests/formRules.spec.ts
```

---

## Test Report

After execution, open the Playwright HTML report:

```bash
npx playwright show-report
```

---

## Technologies Used

- Playwright
- TypeScript
- Node.js

---

## Author

Ashish Anand
NIT Jamshedpur