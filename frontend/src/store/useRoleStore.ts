import { create } from "zustand";
import { RoleService } from "@/services/role.service";
import { Role, RoleQuery } from "@/types/role";

interface RoleState {
  roles: Role[];
  loading: boolean;
  pagination: {
    total: number;
    page: number;
    last_page: number;
    limit: number;
  };
  query: RoleQuery;

  // Actions
  setQuery: (query: Partial<RoleQuery>) => void;
  fetchRoles: () => Promise<void>;
  resetQuery: () => void;
}

export const useRoleStore = create<RoleState>((set, get) => ({
  roles: [],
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
    // Reset to page 1 if search changes
    if (newQuery.search !== undefined) {
      set((state) => ({ query: { ...state.query, page: 1 } }));
    }
  },

  fetchRoles: async () => {
    set({ loading: true });
    try {
      const { query } = get();
      const response = await RoleService.findAll(query);
      set({
        roles: response.data,
        pagination: response.meta,
        loading: false
      });
    } catch (error) {
      console.error("Failed to fetch roles:", error);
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
