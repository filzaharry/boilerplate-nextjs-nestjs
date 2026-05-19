import { create } from 'zustand';
import { RoleService } from '@/services/role.service';
import { GenParam } from '@/types/gen-param';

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

  // Project branding
  projectLogo: string;
  projectTitle: string;
  projectSubtitle: string;
  fetchProjectSettings: () => Promise<void>;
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

  projectLogo: "",
  projectTitle: "Fluidity UI",
  projectSubtitle: "Premium Analytics",
  fetchProjectSettings: async () => {
    try {
      const prefix = process.env.NEXT_PUBLIC_API_PROXY_PREFIX || 'be';
      const response = await fetch(`/api/${prefix}/gen-params?limit=100`);
      const json = await response.json();
      if (json && json.data) {
        const paramsArray = Array.isArray(json.data.data) ? json.data.data : [];
        const logoParam = paramsArray.find((p: GenParam) => p.key === 'LOGO_IMAGE_PATH');
        const titleParam = paramsArray.find((p: GenParam) => p.key === 'PROJECT_TITLE');
        const subtitleParam = paramsArray.find((p: GenParam) => p.key === 'PROJECT_SUBTITLE');
        set({
          projectLogo: logoParam ? logoParam.value : "",
          projectTitle: titleParam ? titleParam.value : "Fluidity UI",
          projectSubtitle: subtitleParam ? subtitleParam.value : "Premium Analytics",
        });
      }
    } catch (error) {
      console.error("Failed to fetch project settings:", error);
    }
  },
}));
