import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { ContactMessage, RoomPayload } from '../types/platform.types.ts';
import type { Credentials } from '../types/booking.types.ts';
import { buildAuthHeaders } from '../utils/auth.ts';

// UI helper
export class PlatformApiClient {
    constructor(private readonly request: APIRequestContext) {}

    async login(credentials: Credentials): Promise<APIResponse> {
        return this.request.post('/api/auth/login', { data: credentials });
    }

    async getRooms(): Promise<APIResponse> {
        return this.request.get('/api/room');
    }

    async createRoom(payload: RoomPayload, token?: string): Promise<APIResponse> {
        return this.request.post('/api/room', { headers: buildAuthHeaders(token), data: payload });
    }

    async deleteRoom(id: number, token?: string): Promise<APIResponse> {
        return this.request.delete(`/api/room/${id}`, { headers: buildAuthHeaders(token) });
    }

    async getMessages(): Promise<APIResponse> {
        return this.request.get('/api/message');
    }

    async createMessage(message: ContactMessage): Promise<APIResponse> {
        return this.request.post('/api/message', { data: message });
    }

    async deleteMessage(id: number, token?: string): Promise<APIResponse> {
        return this.request.delete(`/api/message/${id}`, { headers: buildAuthHeaders(token) });
    }
}