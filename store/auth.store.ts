import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import api from '@/lib/axios';
import { router } from 'expo-router';

export interface User {
  user_id: string;
  email: string;
  role: string;
  is_active: boolean;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: false,

  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user } = response.data.data;

      // Store both token and user in secure storage
      await SecureStore.setItemAsync('auth_token', token);
      await SecureStore.setItemAsync('auth_user', JSON.stringify(user));

      // Update Zustand state
      set({ user, token, isLoading: false });

      // Redirect to borrower dashboard
      router.replace('/(borrower)/(tabs)/dashboard');
    } catch (error: any) {
      set({ isLoading: false });
      throw error;
    }
  },

  logout: async () => {
    await SecureStore.deleteItemAsync('auth_token');
    await SecureStore.deleteItemAsync('auth_user');
    set({ user: null, token: null });
    router.replace('/(auth)/login');
  },

  hydrate: async () => {
    const token = await SecureStore.getItemAsync('auth_token');
    const userStr = await SecureStore.getItemAsync('auth_user');
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        set({ token, user });
      } catch (e) {
        // Invalid JSON, clear storage
        await SecureStore.deleteItemAsync('auth_user');
      }
    }
  },
}));