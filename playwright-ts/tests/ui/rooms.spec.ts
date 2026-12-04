import { test, expect } from '../../src/fixtures/ui-fixtures.ts';
import { ADMIN_STATE } from '../../src/config.ts';

test.use({ storageState: ADMIN_STATE });

test('a room created through the API appears on the admin rooms page', { tag: '@positive' }, async ({ room, adminRoomsPage }) => {
    await adminRoomsPage.goto();

    await expect(adminRoomsPage.roomRow(room.roomName)).toBeVisible();
    await expect(adminRoomsPage.roomNameCell(room.roomName)).toHaveText(room.roomName);
    await expect(adminRoomsPage.typeCell(room.roomName)).toHaveText(room.type);
    await expect(adminRoomsPage.priceCell(room.roomName)).toHaveText(String(room.roomPrice));
});