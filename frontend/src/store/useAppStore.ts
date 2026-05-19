import { create } from 'zustand';
import { RoleService } from '@/services/role.service';

interface RoleOption {
  id: string;
  name: string;
}

interface SnackbarState {
  isOpen: boolean;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface NavItem {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: any; // Type 'any' to avoid circular dependencies with lucide-react in store
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
}

interface AppState {
  isSidebarCollapsed: boolean;
  toggleSidebar: () => void;

  // Navigation
  navItems: NavItem[];
  isNavLoading: boolean;
  setNavItems: (items: NavItem[]) => void;
  setNavLoading: (loading: boolean) => void;

  // Page Header
  pageTitle: string;
  setPageTitle: (title: string) => void;

  roleOptions: RoleOption[];
  fetchRoleOptions: () => Promise<void>;

  // Snackbar
  snackbar: SnackbarState;
  showSnackbar: (message: string, type?: 'success' | 'error' | 'info') => void;
  hideSnackbar: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  isSidebarCollapsed: false,
  toggleSidebar: () => set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),

  navItems: [],
  isNavLoading: true,
  setNavItems: (items) => set({ navItems: items, isNavLoading: false }),
  setNavLoading: (loading) => set({ isNavLoading: loading }),

  pageTitle: "Overview",
  setPageTitle: (title) => set({ pageTitle: title }),

  roleOptions: [],
  fetchRoleOptions: async () => {
    try {
      const options = await RoleService.getOptions();
      set({ roleOptions: options });
    } catch (error) {
      console.error("Failed to fetch role options:", error);
    }
  },

  snackbar: {
    isOpen: false,
    message: '',
    type: 'success',
  },
  showSnackbar: (message, type = 'success') => set({
    snackbar: { isOpen: true, message, type }
  }),
  hideSnackbar: () => set((state) => ({
    snackbar: { ...state.snackbar, isOpen: false }
  })),
}));
