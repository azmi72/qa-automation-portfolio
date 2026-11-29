import { test, expect } from '../../src/ui-fixtures.ts';
import { buildMessage } from '../../src/message-data.ts';
import { ADMIN_STATE } from '../../src/config.ts';

test.use({ storageState: ADMIN_STATE });

test('a contact message appears on the admin messages page', { tag: '@positive' }, async ({ homePage, adminMessagesPage, page }) => {
    const message = buildMessage();
    await homePage.goto();

    try {
        await homePage.sendMessage(message);

        await expect(homePage.thanksHeading(message.name)).toBeVisible();
        await expect(homePage.sentSubject(message.subject)).toBeVisible();

        await adminMessagesPage.goto();

        await expect(adminMessagesPage.messageRow(message.subject)).toBeVisible();
        await expect(adminMessagesPage.nameCell(message.subject)).toHaveText(message.name);
        await expect(adminMessagesPage.subjectCell(message.subject)).toHaveText(message.subject);

        await adminMessagesPage.clickMessageDetail(message.subject);

        await expect(adminMessagesPage.detailDialog).toBeVisible();
        await expect(adminMessagesPage.detailDialog).toContainText(`From: ${message.name}`);
        await expect(adminMessagesPage.detailDialog).toContainText(`Phone: ${message.phone}`);
        await expect(adminMessagesPage.detailDialog).toContainText(`Email: ${message.email}`);
        await expect(adminMessagesPage.detailDialog).toContainText(message.subject);
        await expect(adminMessagesPage.detailDialog).toContainText(message.description);
    } finally {
        const response = await page.request.get('/api/message');
        const body = await response.json();
        const item = body.messages.find((listItem: { id: number, name: string, read: boolean, subject: string }) => listItem.subject === message.subject);
        console.log(item)

        if (item != null) {
            await page.request.delete(`/api/message/${item.id}`);
        }
    }
});