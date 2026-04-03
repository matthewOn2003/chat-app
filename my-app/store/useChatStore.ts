import { create } from 'zustand';
import { Message } from '../types/chat';
import { INITIAL_MESSAGES, CURRENT_USER_ID } from '../constants/mock-users';

interface ChatState {
  // 结构为 { [chatId]: Message[] }
  messages: Record<string, Message[]>;
  // Actions
  sendMessage: (chatId: string, content: string) => void;
  receiveMessage: (chatId: string, content: string, senderId: string) => void;
  clearHistory: (chatId: string) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: INITIAL_MESSAGES,

  sendMessage: (chatId, content) => {
    const newMessage: Message = {
      id: Math.random().toString(36).substring(7),
      content,
      senderId: CURRENT_USER_ID,
      timestamp: new Date(),
      status: 'sending',
    };

    set((state) => ({
      messages: {
        ...state.messages,
        [chatId]: [...(state.messages[chatId] || []), newMessage],
      },
    }));

    // 模拟发送成功逻辑
    setTimeout(() => {
      set((state) => ({
        messages: {
          ...state.messages,
          [chatId]: state.messages[chatId].map(m => 
            m.id === newMessage.id ? { ...m, status: 'sent' } : m
          ),
        },
      }));
    }, 1000);
  },

  receiveMessage: (chatId, content, senderId) => {
    const newMessage: Message = {
      id: Math.random().toString(36).substring(7),
      content,
      senderId,
      timestamp: new Date(),
      status: 'delivered',
    };

    set((state) => ({
      messages: {
        ...state.messages,
        [chatId]: [...(state.messages[chatId] || []), newMessage],
      },
    }));
  },

  clearHistory: (chatId) => set((state) => ({
    messages: {
      ...state.messages,
      [chatId]: [],
    },
  })),
}));