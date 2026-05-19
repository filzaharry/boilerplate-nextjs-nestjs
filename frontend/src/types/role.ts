export interface Role {
  code: string;
  name: string;
  description?: string;
  is_active: number;
  created_at: string;
  updated_at: string;
}

export interface RoleQuery {
  page?: number;
  limit?: number;
  search?: string;
}
