import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/home-page.ts';
import { AdminLoginPage } from '../pages/admin-login-page.ts';
import { AdminMessagesPage } from '../pages/admin-messages-page.ts';
import { PlatformApiClient } from '../clients/platform-api-client.ts';
import { PLATFORM_CREDENTIALS, UI_BASE_URL } from '../config.ts';
import { buildRoomPayload } from '../data/room-data.ts';
import { buildMessage } from '../data/message-data.ts';
import type { ContactMessage, MessageSummary, Room, RoomPayload } from '../types/platform.types.ts';
import { AdminRoomsPage } from '../pages/admin-rooms-page.ts';

type TestFixtures = {
    homePage: HomePage, adminLoginPage: AdminLoginPage, adminMessagesPage: AdminMessagesPage, adminRoomsPage: AdminRoomsPage,
    platformApiClient: PlatformApiClient, room: Room, roomPayload: RoomPayload, contactMessage: ContactMessage
};
type WorkerFixtures = { platformToken: string };

// UI helper
export const test = base.extend<TestFixtures, WorkerFixtures>({
    roomPayload: async ({}, use) => {
        const roomPayload: RoomPayload = buildRoomPayload();
        await use(roomPayload);
    },

    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },

    adminLoginPage: async ({ page }, use) => {
        await use(new AdminLoginPage(page));
    },

    adminMessagesPage: async ({ page }, use) => {
        await use(new AdminMessagesPage(page));
    },

    adminRoomsPage: async ({ page }, use) => {
        await use(new AdminRoomsPage(page));
    },

    platformApiClient: async ({ request }, use) => {
        await use(new PlatformApiClient(request));
    },

    room: async ({ roomPayload, platformApiClient, platformToken }, use) => {
        const response = await platformApiClient.createRoom(roomPayload, platformToken);

        expect(response.status()).toBe(201);

        // POST /api/room returns the created room, including the roomid from the server
        const createdRoom: Room = await response.json();
        const roomid = createdRoom.roomid;

        await use({ ...roomPayload, roomid });
        await platformApiClient.deleteRoom(roomid, platformToken);
    },

    contactMessage: async ({ platformApiClient, platformToken }, use) => {
        const contactMessage: ContactMessage = buildMessage();

        await use(contactMessage);

        // The test sends this message through the contact form, so find its id by the unique subject
        const response = await platformApiClient.getMessages();
        const body: { messages: MessageSummary[] } = await response.json();
        const sentMessage = body.messages.find((message) => message.subject === contactMessage.subject);

        if (sentMessage !== undefined) {
            await platformApiClient.deleteMessage(sentMessage.id, platformToken);
        }
    },

    platformToken: [async ({ playwright }, use) => {
        const context = await playwright.request.newContext({ baseURL: UI_BASE_URL });
        const platformApiClient = new PlatformApiClient(context);
        const response = await platformApiClient.login(PLATFORM_CREDENTIALS);

        expect(response.status()).toBe(200);

        // The platform sends the token in the Set-Cookie header, not in the response body
        const cookieHeader = response.headers()['set-cookie'];

        if (cookieHeader === undefined) {
            throw new Error('Platform login did not return a Set-Cookie header');
        }

        const tokenMatch = cookieHeader.match(/token=([^;]+)/);

        if (tokenMatch === null) {
            throw new Error('Set-Cookie header from platform login has no token');
        }

        const token: string = tokenMatch[1];
        await use(token);
        await context.dispose();
    }, { scope: 'worker' }]
});

// UI helper
export { expect } from '@playwright/test';