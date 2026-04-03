import { Contact, Message } from '../types/chat';

export const CURRENT_USER_ID = 'user-me';

export const MOCK_CONTACTS: Contact[] = [
  {
    id: '1',
    name: 'Sarah Wilson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    lastMessage: 'Sounds like a plan! See you then.',
    lastActive: new Date(),
    isOnline: true,
    unreadCount: 2,
  },
  {
    id: '2',
    name: 'Tech Group',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=Tech',
    lastMessage: 'Matthew: I just pushed the new components.',
    lastActive: new Date(Date.now() - 3600000),
    isOnline: false,
    unreadCount: 0,
  },
];

// 初始化一些演示消息
export const INITIAL_MESSAGES: Record<string, Message[]> = {
  '1': [
    {
      id: 'm1',
      content: 'Hey! How is the new Next.js project going?',
      senderId: '1',
      timestamp: new Date(Date.now() - 86400000),
      status: 'read',
    },
    {
      id: 'm2',
      content: 'It is going great, just setting up the chat UI.',
      senderId: CURRENT_USER_ID,
      timestamp: new Date(Date.now() - 86000000),
      status: 'read',
    },
  ],
};