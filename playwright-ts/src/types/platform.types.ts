// UI helper
export type RoomType = 'Single' | 'Twin' | 'Double' | 'Family' | 'Suite';

// UI helper
export type Room = {
    accessible: boolean;
    description: string;
    features: string[];
    image: string;
    roomName: string;
    roomPrice: number;
    roomid: number;
    type: RoomType;
};

// UI helper
export type RoomPayload = Omit<Room, 'roomid'>;

// UI helper
export type MessageSummary = {
    id: number;
    name: string;
    read: boolean;
    subject: string;
};

// UI helper
export type ContactMessage = {
    name: string;
    email: string;
    phone: string;
    subject: string;
    description: string;
};