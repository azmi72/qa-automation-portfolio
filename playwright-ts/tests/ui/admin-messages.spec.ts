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

test('a message sent through the API shows its sender, email, and text to the admin', { tag: '@positive' }, async ({ platformApiClient, contactMessage, adminMessagesPage }) => {
    // Same subject as contactMessage, so the fixture still finds and deletes this message
    const message = { ...contactMessage, name: 'API Sender' };

    const response = await platformApiClient.createMessage(message);
    expect(response.status()).toBe(201);

    await adminMessagesPage.goto();

    await expect(adminMessagesPage.messageRow(message.subject)).toBeVisible();
    await expect(adminMessagesPage.nameCell(message.subject)).toHaveText('API Sender');

    await adminMessagesPage.clickMessageDetail(message.subject);

    await expect(adminMessagesPage.detailDialog).toBeVisible();
    await expect(adminMessagesPage.detailDialog).toContainText(`Email: ${message.email}`);
    await expect(adminMessagesPage.detailDialog).toContainText(message.description);
});
