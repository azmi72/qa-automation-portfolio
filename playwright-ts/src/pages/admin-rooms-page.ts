import type { Locator, Page } from '@playwright/test';

// UI helper
export class AdminRoomsPage {
    // Static locators: declare the properties
    readonly roomListing: Locator;

    constructor(private readonly page: Page) {
        // Static locators: assign the properties
        this.roomListing = page.getByTestId('roomlisting');
    }

    // Dynamic locators
    roomRow(roomName: string): Locator {
        return this.roomListing.filter({ hasText: roomName });
    }

    // Each cell is a <p> without a role or test id. Its id is the field name plus the cell value
    // (for example roomPrice100), so only the start of the id is stable
    roomNameCell(roomName: string): Locator {
        return this.roomRow(roomName).locator('[id^="roomName"]');
    }

    typeCell(roomName: string): Locator {
        return this.roomRow(roomName).locator('[id^="type"]');
    }

    priceCell(roomName: string): Locator {
        return this.roomRow(roomName).locator('[id^="roomPrice"]');
    }

    // The delete icon is a <span> without a role or aria-label, so its class is the only stable marker
    deleteIcon(roomName: string): Locator {
        return this.roomRow(roomName).locator('.roomDelete');
    }

    // Action methods
    async goto(): Promise<void> {
        await this.page.goto('/admin/rooms');
    }
}