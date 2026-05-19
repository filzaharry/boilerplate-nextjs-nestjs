export interface GenParam {
  code: string;
  key: string;
  value: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface GenParamQuery {
  page?: number;
  limit?: number;
  search?: string;
}
