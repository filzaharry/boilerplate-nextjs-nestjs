import { create } from "zustand";
import { GenParamService } from "@/services/gen-param.service";
import { GenParam, GenParamQuery } from "@/types/gen-param";

interface GenParamState {
  genParams: GenParam[];
  loading: boolean;
  pagination: {
    total: number;
    page: number;
    last_page: number;
    limit: number;
  };
  query: GenParamQuery;

  // Actions
  setQuery: (query: Partial<GenParamQuery>) => void;
  fetchGenParams: () => Promise<void>;
  resetQuery: () => void;
}

export const useGenParamStore = create<GenParamState>((set, get) => ({
  genParams: [],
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
    if (newQuery.search !== undefined) {
      set((state) => ({ query: { ...state.query, page: 1 } }));
    }
  },

  fetchGenParams: async () => {
    set({ loading: true });
    try {
      const { query } = get();
      const response = await GenParamService.findAll(query);
      set({
        genParams: response.data,
        pagination: response.meta,
        loading: false
      });
    } catch (error) {
      console.error("Failed to fetch gen params:", error);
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
