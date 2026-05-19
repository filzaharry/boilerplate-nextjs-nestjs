import { backendFetch } from '@/lib/api-handler';
import { GenParam, GenParamQuery } from '@/types/gen-param';
import { PaginatedResponse } from '@/types/user';

export class GenParamService {
  static async findAll(query: GenParamQuery): Promise<PaginatedResponse<GenParam>> {
    const params = new URLSearchParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value) params.append(key, value.toString());
    });

    return backendFetch(`/gen-params?${params.toString()}`);
  }

  static async findOne(code: string): Promise<GenParam> {
    return backendFetch(`/gen-params/${code}`);
  }

  static async create(data: Partial<GenParam> | FormData): Promise<GenParam> {
    const isFormData = data instanceof FormData;
    return backendFetch('/gen-params', {
      method: 'POST',
      body: isFormData ? data : JSON.stringify(data),
    });
  }

  static async update(code: string, data: Partial<GenParam> | FormData): Promise<GenParam> {
    const isFormData = data instanceof FormData;
    return backendFetch(`/gen-params/${code}`, {
      method: 'PATCH',
      body: isFormData ? data : JSON.stringify(data),
    });
  }

  static async remove(code: string): Promise<{ message: string }> {
    return backendFetch(`/gen-params/${code}`, {
      method: 'DELETE',
    });
  }
}
