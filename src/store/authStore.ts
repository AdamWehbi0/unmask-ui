import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { User, LoginResponse, SignUpData } from '../types';
import { apiClient } from '../api/client';

interface AuthStore {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isSignout: boolean;
  error: string | null;

  // Actions
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setIsLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;

  // Auth methods
  login: (email: string, password: string) => Promise<void>;
  register: (data: SignUpData) => Promise<any>;
  logout: () => Promise<void>;
  restoreToken: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  token: null,
  isLoading: true,
  isSignout: false,
  error: null,

  setUser: (user) => set({ user }),
  setToken: (token) => set({ token }),
  setIsLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),

  login: async (email: string, password: string) => {
    try {
      set({ isLoading: true, error: null });
      const response: LoginResponse = await apiClient.login(email, password);
      
      // Save token to secure storage
      await SecureStore.setItemAsync('auth_token', response.access_token);
      
      set({ 
        token: response.access_token,
        user: { 
          id: response.user_id, 
          email: response.email,
          name: '',
          age: 0,
          gender: 'M'
        },
        isLoading: false 
      });
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Login failed';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  register: async (data: SignUpData) => {
    try {
      set({ isLoading: true, error: null });
      
      const response = await apiClient.signup(
        data.email, 
        data.password,
        data.name,
        data.age,
        data.gender,
        data.location,
        data.interests,
        data.bio,
        data.height_cm,
        data.looking_for,
        data.traits,
        data.values,
        data.green_flags,
        data.red_flags,
        data.religion,
        data.politics,
        data.languages,
        data.education,
        data.job_title,
        data.company
      );
      
      // Save token to secure storage
      const token = response.access_token || response.id;
      await SecureStore.setItemAsync('auth_token', token);
      
      set({ 
        token,
        user: { 
          id: response.id, 
          email: response.email,
          name: data.name,
          age: data.age,
          gender: data.gender
        },
        isLoading: false 
      });
      
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Registration failed';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  logout: async () => {
    try {
      set({ isLoading: true });
      await SecureStore.deleteItemAsync('auth_token');
      set({ user: null, token: null, isLoading: false, isSignout: true });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  restoreToken: async () => {
    try {
      set({ isLoading: true });
      const token = await SecureStore.getItemAsync('auth_token');
      
      if (token) {
        set({ token, isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch (error) {
      set({ isLoading: false });
    }
  },
}));
