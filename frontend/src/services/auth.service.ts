import { backendFetch } from '@/lib/api-handler';
import {
  LoginRequest,
  RegisterRequest,
  ResetPasswordRequest,
  AuthResponse,
  GenericResponse,
  UserProfile,
  MasterMenu
} from '@/types/auth';

export class AuthService {
  static async login(data: LoginRequest): Promise<AuthResponse> {
    return backendFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  static async register(data: RegisterRequest): Promise<AuthResponse> {
    return backendFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  static async forgotPassword(email: string): Promise<GenericResponse> {
    return backendFetch('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  static async resetPassword(data: ResetPasswordRequest): Promise<GenericResponse> {
    return backendFetch('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  static async getMe(): Promise<UserProfile> {
    return backendFetch('/auth/me');
  }

  static async getMenus(): Promise<MasterMenu[]> {
    return backendFetch('/auth/menus');
  }
}
