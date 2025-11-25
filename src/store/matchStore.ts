import { create } from 'zustand';
import { Match, Message } from '../types';
import { apiClient } from '../api/client';

interface MatchStore {
  matches: Match[];
  currentChatUserId: string | null;
  messages: Message[];
  isLoading: boolean;
  error: string | null;

  // Actions
  loadMatches: () => Promise<void>;
  setCurrentChatUserId: (userId: string | null) => void;
  loadMessages: (userId: string) => Promise<void>;
  sendMessage: (recipientId: string, content: string) => Promise<void>;
  addMessage: (message: Message) => void;
  reset: () => void;
}

export const useMatchStore = create<MatchStore>((set, get) => ({
  matches: [],
  currentChatUserId: null,
  messages: [],
  isLoading: false,
  error: null,

  loadMatches: async () => {
    try {
      set({ isLoading: true, error: null });
      const response = await apiClient.getMatches();
      set({ matches: response, isLoading: false });
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Failed to load matches';
      set({ error: errorMessage, isLoading: false });
    }
  },

  setCurrentChatUserId: (userId) => {
    set({ currentChatUserId: userId });
  },

  loadMessages: async (userId: string) => {
    try {
      set({ isLoading: true, error: null });
      const response = await apiClient.getMessages(userId);
      set({ messages: response, isLoading: false });
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Failed to load messages';
      set({ error: errorMessage, isLoading: false });
    }
  },

  sendMessage: async (recipientId: string, content: string) => {
    try {
      const response = await apiClient.sendMessage(recipientId, content);
      get().addMessage(response);
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Failed to send message';
      set({ error: errorMessage });
      throw error;
    }
  },

  addMessage: (message) => {
    const { messages } = get();
    set({ messages: [...messages, message] });
  },

  reset: () => {
    set({ matches: [], currentChatUserId: null, messages: [], error: null });
  },
}));
