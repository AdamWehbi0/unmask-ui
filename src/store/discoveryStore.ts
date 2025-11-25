import { create } from 'zustand';
import { DiscoveryProfile } from '../types';
import { apiClient } from '../api/client';

interface DiscoveryStore {
  profiles: DiscoveryProfile[];
  currentIndex: number;
  isLoading: boolean;
  error: string | null;

  // Actions
  loadProfiles: (distance?: number) => Promise<void>;
  nextProfile: () => void;
  previousProfile: () => void;
  getCurrentProfile: () => DiscoveryProfile | undefined;
  swipeRight: (profileId: string) => Promise<void>;
  swipeLeft: (profileId: string) => Promise<void>;
  reset: () => void;
}

export const useDiscoveryStore = create<DiscoveryStore>((set, get) => ({
  profiles: [],
  currentIndex: 0,
  isLoading: false,
  error: null,

  loadProfiles: async (distance = 25) => {
    try {
      set({ isLoading: true, error: null });
      const response = await apiClient.getDiscovery(distance, 10, 0);
      set({ profiles: response, currentIndex: 0, isLoading: false });
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Failed to load profiles';
      set({ error: errorMessage, isLoading: false });
    }
  },

  nextProfile: () => {
    const { profiles, currentIndex } = get();
    if (currentIndex < profiles.length - 1) {
      set({ currentIndex: currentIndex + 1 });
    }
  },

  previousProfile: () => {
    const { currentIndex } = get();
    if (currentIndex > 0) {
      set({ currentIndex: currentIndex - 1 });
    }
  },

  getCurrentProfile: () => {
    const { profiles, currentIndex } = get();
    return profiles[currentIndex];
  },

  swipeRight: async (profileId: string) => {
    try {
      set({ isLoading: true });
      await apiClient.swipeRight(profileId);
      get().nextProfile();
      set({ isLoading: false });
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Swipe failed';
      set({ error: errorMessage, isLoading: false });
    }
  },

  swipeLeft: async (profileId: string) => {
    try {
      set({ isLoading: true });
      await apiClient.swipeLeft(profileId);
      get().nextProfile();
      set({ isLoading: false });
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Swipe failed';
      set({ error: errorMessage, isLoading: false });
    }
  },

  reset: () => {
    set({ profiles: [], currentIndex: 0, error: null });
  },
}));
