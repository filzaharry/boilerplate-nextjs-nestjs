export interface User {
  code: string;
  name: string;
  username: string;
  email: string;
  phone?: string;
  role_id?: string;
  created_at: string;
  updated_at: string;
  role?: {
    name: string;
  };
}

export interface UserQuery {
  page?: number;
  limit?: number;
  search?: string;
  role_id?: string;
  start_date?: string;
  end_date?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    last_page: number;
    limit: number;
  };
}
