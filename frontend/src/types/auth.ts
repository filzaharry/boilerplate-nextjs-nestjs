export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  username: string;
  password: string;
  name?: string;
}

export interface ResetPasswordRequest {
  email: string;
  token: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  expired_at: string;
}

export interface UserProfile {
  id: string;
  name: string;
  code: string;
  username: string;
  email: string;
  role_id: string;
  phone: string;
  permissions: string[];
  role: {
    name: string;
    description: string;
  };
}

export interface GenericResponse {
  message: string;
}

export interface MasterMenu {
  id: string;
  name: string;
  path: string;
  icon: string;
  type: 'item' | 'group' | 'sub';
  parent_id: string | null;
  sort_order: number;
  status: number;
  permission_slug: string | null;
  group_name: string | null;
}
