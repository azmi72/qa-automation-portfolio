import { test, expect } from '../../src/fixtures/ui-fixtures.ts';
import type { Room } from '../../src/types/platform.types.ts';

// Corrects finding P2 from the playbook: creating a message returns 201 Created, as expected
test('sending a contact message through the API returns 201', { tag: '@positive' }, async ({ platformApiClient, contactMessage }) => {
    const response = await platformApiClient.createMessage(contactMessage);

    expect(response.status()).toBe(201);
});

// Finding P3: wrong credentials return 403 Forbidden, but 401 Unauthorized is the usual status for a failed login
test('platform login with a wrong password returns 403', { tag: '@negative' }, async ({ platformApiClient }) => {
    const response = await platformApiClient.login({ username: 'admin', password: 'wrong-password' });

    expect(response.status()).toBe(403);
});

// Corrects finding P4 from the playbook: creating a room returns 201 with the created room, including its roomid
test('creating a room through the API returns 201 with the created room', { tag: '@positive' }, async ({ platformApiClient, platformToken, roomPayload }) => {
    const response = await platformApiClient.createRoom(roomPayload, platformToken);
    const body: Room = await response.json();

    try {
        expect(response.status()).toBe(201);
        expect(body).toMatchObject(roomPayload);
        expect(typeof body.roomid).toBe('number');
    } finally {
        await platformApiClient.deleteRoom(body.roomid, platformToken);
    }
});