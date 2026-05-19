import { create } from 'zustand';
import { AuthService } from '@/services/auth.service';
import { UserProfile } from '@/types/auth';

interface AuthState {
  user: UserProfile | null;
  loading: boolean;
  fetchMe: () => Promise<void>;
  setUser: (user: UserProfile | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  fetchMe: async () => {
    set({ loading: true });
    try {
      const user = await AuthService.getMe();
      set({ user, loading: false });
    } catch (error) {
      console.error("Failed to fetch user profile:", error);
      set({ user: null, loading: false });
    }
  },
  setUser: (user) => set({ user }),
}));
