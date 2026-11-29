import { test as base } from '@playwright/test';
import { HomePage } from './pages/home-page.ts';
import { AdminLoginPage } from './pages/admin-login-page.ts';
import { AdminMessagesPage } from './pages/admin-messages-page.ts';

type TestFixtures = { homePage: HomePage, adminLoginPage: AdminLoginPage, adminMessagesPage: AdminMessagesPage };

// UI helper
export const test = base.extend<TestFixtures>({
    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },

    adminLoginPage: async ({ page }, use) => {
        await use(new AdminLoginPage(page));
    },

    adminMessagesPage: async ({ page }, use) => {
        await use(new AdminMessagesPage(page));
    },
});

// UI helper
export { expect } from '@playwright/test';