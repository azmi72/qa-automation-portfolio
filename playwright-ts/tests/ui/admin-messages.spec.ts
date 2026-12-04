import { test, expect } from '../../src/fixtures/ui-fixtures.ts';
import { ADMIN_STATE } from '../../src/config.ts';

test.use({ storageState: ADMIN_STATE });

test('a contact message appears on the admin messages page', { tag: '@positive' }, async ({ homePage, adminMessagesPage, contactMessage }) => {
    await homePage.goto();
    await homePage.sendMessage(contactMessage);

    await expect(homePage.thanksHeading(contactMessage.name)).toBeVisible();
    await expect(homePage.sentSubject(contactMessage.subject)).toBeVisible();

    await adminMessagesPage.goto();

    await expect(adminMessagesPage.messageRow(contactMessage.subject)).toBeVisible();
    await expect(adminMessagesPage.nameCell(contactMessage.subject)).toHaveText(contactMessage.name);
    await expect(adminMessagesPage.subjectCell(contactMessage.subject)).toHaveText(contactMessage.subject);

    await adminMessagesPage.clickMessageDetail(contactMessage.subject);

    await expect(adminMessagesPage.detailDialog).toBeVisible();
    await expect(adminMessagesPage.detailDialog).toContainText(`From: ${contactMessage.name}`);
    await expect(adminMessagesPage.detailDialog).toContainText(`Phone: ${contactMessage.phone}`);
    await expect(adminMessagesPage.detailDialog).toContainText(`Email: ${contactMessage.email}`);
    await expect(adminMessagesPage.detailDialog).toContainText(contactMessage.subject);
    await expect(adminMessagesPage.detailDialog).toContainText(contactMessage.description);
});