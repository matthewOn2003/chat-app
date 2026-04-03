import { create } from 'zustand';
import { Contact } from '../types/chat';
import { MOCK_CONTACTS } from '../constants/mock-users';

interface ContactState {
  contacts: Contact[];
  activeChatId: string | null;
  searchQuery: string;
  // Actions
  setActiveChat: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  updateLastMessage: (contactId: string, message: string) => void;
}

export const useContactStore = create<ContactState>((set) => ({
  contacts: MOCK_CONTACTS,
  activeChatId: null,
  searchQuery: '',

  setActiveChat: (id) => set({ activeChatId: id }),

  setSearchQuery: (query) => set({ searchQuery: query }),

  updateLastMessage: (contactId, message) => set((state) => ({
    contacts: state.contacts.map((c) =>
      c.id === contactId ? { ...c, lastMessage: message, lastActive: new Date() } : c
    ),
  })),
}));