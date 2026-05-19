import { backendFetch } from '@/lib/api-handler';
import { Role, RoleQuery } from '@/types/role';
import { PaginatedResponse } from '@/types/user';

export class RoleService {
  static async findAll(query: RoleQuery): Promise<PaginatedResponse<Role>> {
    const params = new URLSearchParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value) params.append(key, value.toString());
    });

    return backendFetch(`/roles?${params.toString()}`);
  }

  static async findOne(code: string): Promise<Role> {
    return backendFetch(`/roles/${code}`);
  }

  static async getOptions(): Promise<{ id: string; name: string }[]> {
    return backendFetch('/roles/options');
  }

  static async create(data: Partial<Role>): Promise<Role> {
    return backendFetch('/roles', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  static async update(code: string, data: Partial<Role>): Promise<Role> {
    return backendFetch(`/roles/${code}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  static async remove(code: string): Promise<{ message: string }> {
    return backendFetch(`/roles/${code}`, {
      method: 'DELETE',
    });
  }
}
