import { create } from "zustand";
import { UserService } from "@/services/user.service";
import { User, UserQuery } from "@/types/user";

interface UserState {
  users: User[];
  loading: boolean;
  pagination: {
    total: number;
    page: number;
    last_page: number;
    limit: number;
  };
  query: UserQuery;

  // Actions
  setQuery: (query: Partial<UserQuery>) => void;
  fetchUsers: () => Promise<void>;
  resetQuery: () => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  loading: false,
  pagination: {
    total: 0,
    page: 1,
    last_page: 1,
    limit: 5,
  },
  query: {
    page: 1,
    limit: 5,
    search: "",
  },

  setQuery: (newQuery) => {
    set((state) => ({
      query: { ...state.query, ...newQuery },
    }));
    // Setiap kali query berubah (kecuali page), kita reset ke page 1
    if (newQuery.search !== undefined || newQuery.role_id !== undefined) {
      set((state) => ({ query: { ...state.query, page: 1 } }));
    }
  },

  fetchUsers: async () => {
    set({ loading: true });
    try {
      const { query } = get();
      const response = await UserService.findAll(query);
      set({
        users: response.data,
        pagination: response.meta,
        loading: false
      });
    } catch (error) {
      console.error("Failed to fetch users:", error);
      set({ loading: false });
    }
  },

  resetQuery: () => {
    set({
      query: {
        page: 1,
        limit: 5,
        search: "",
      }
    });
  }
}));
