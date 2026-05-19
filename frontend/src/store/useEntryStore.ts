import { create } from "zustand";
import { EntryService } from "@/services/entry.service";
import { Entry, EntryQuery } from "@/types/entry";

interface EntryState {
  entries: Entry[];
  loading: boolean;
  pagination: {
    total: number;
    page: number;
    last_page: number;
    limit: number;
  };
  query: EntryQuery;

  // Actions
  setQuery: (query: Partial<EntryQuery>) => void;
  fetchEntries: () => Promise<void>;
  resetQuery: () => void;
}

export const useEntryStore = create<EntryState>((set, get) => ({
  entries: [],
  loading: false,
  pagination: {
    total: 0,
    page: 1,
    last_page: 1,
    limit: 10,
  },
  query: {
    page: 1,
    limit: 10,
    search: "",
  },

  setQuery: (newQuery) => {
    set((state) => ({
      query: { ...state.query, ...newQuery },
    }));
    // Reset ke page 1 jika parameter filter berubah
    if (
      newQuery.search !== undefined ||
      newQuery.status !== undefined ||
      newQuery.is_approved !== undefined ||
      newQuery.start_date !== undefined ||
      newQuery.end_date !== undefined
    ) {
      set((state) => ({ query: { ...state.query, page: 1 } }));
    }
  },

  fetchEntries: async () => {
    set({ loading: true });
    try {
      const { query } = get();
      const response = await EntryService.findAll(query);
      set({
        entries: response.data,
        pagination: response.meta,
        loading: false
      });
    } catch (error) {
      console.error("Failed to fetch entries:", error);
      set({ loading: false });
    }
  },

  resetQuery: () => {
    set({
      query: {
        page: 1,
        limit: 10,
        search: "",
      }
    });
  }
}));
