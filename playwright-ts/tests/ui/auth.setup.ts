import { test as setup, expect } from '../../src/fixtures/ui-fixtures.ts';
import { ADMIN_STATE, PLATFORM_CREDENTIALS } from '../../src/config.ts';

setup('log in as admin and save the session', async ({ adminLoginPage, page }) => {
    await adminLoginPage.goto();
    await adminLoginPage.login(PLATFORM_CREDENTIALS);

    await expect(page).toHaveURL(/\/admin\/rooms$/);

    await page.context().storageState({ path: ADMIN_STATE });
});