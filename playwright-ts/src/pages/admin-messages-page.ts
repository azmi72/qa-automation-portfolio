import type { Locator, Page } from '@playwright/test';

// UI helper
export class AdminMessagesPage {
    // Static locators: declare the properties
    readonly detailDialog: Locator;
    readonly closeButton: Locator;

    constructor(private readonly page: Page) {
        this.detailDialog = page.getByRole('dialog');
        this.closeButton = page.getByRole('button', { name: 'Close' });
    }

    // Dynamic locators
    messageRow(subject: string): Locator {
        // The row has no role or test id, and its id has an index, so the class is the only stable marker
        return this.page.locator('.detail').filter({ hasText: subject });
    }

    nameCell(subject: string): Locator {
        return this.messageRow(subject).getByTestId(/^message\d+$/);
    }

    subjectCell(subject: string): Locator {
        return this.messageRow(subject).getByTestId(/^messageDescription\d+$/);
    }

    // Action methods
    async goto(): Promise<void> {
        await this.page.goto('/admin/message');
    }

    async clickMessageDetail(subject: string): Promise<void> {
        await this.messageRow(subject).click();
    }
}