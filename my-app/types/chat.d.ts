export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read';

export interface Message {
  id: string;
  content: string;
  senderId: string;
  timestamp: Date;
  status: MessageStatus;
}

export interface Contact {
  id: string;
  name: string;
  avatar: string;
  lastMessage?: string;
  lastActive: Date;
  isOnline: boolean;
  unreadCount: number;
}