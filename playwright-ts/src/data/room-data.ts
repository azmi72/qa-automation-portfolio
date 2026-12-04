import type { RoomPayload } from '../types/platform.types.ts';

// UI helper
export function buildRoomPayload(overrides: Partial<RoomPayload> = {}): RoomPayload {
    const stamp = Date.now();

    return {
        accessible: true,
        description: `this is my new room at ${stamp}`,
        features: [
            'TV',
            'Radio',
            'Safe'
        ],
        image: '/images/room2.jpg',
        roomName: `Room ${stamp}`,
        roomPrice: 72,
        type: 'Suite',
        ...overrides,
    };
}