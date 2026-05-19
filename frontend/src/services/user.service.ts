import { backendFetch } from '@/lib/api-handler';
import { User, UserQuery, PaginatedResponse } from '@/types/user';

export class UserService {
  static async findAll(query: UserQuery): Promise<PaginatedResponse<User>> {
    const params = new URLSearchParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value) params.append(key, value.toString());
    });

    return backendFetch(`/users?${params.toString()}`);
  }

  static async findOne(code: string): Promise<User> {
    return backendFetch(`/users/${code}`);
  }

  static async create(data: Partial<User>): Promise<User> {
    return backendFetch('/users', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  static async update(code: string, data: Partial<User>): Promise<User> {
    return backendFetch(`/users/${code}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  static async remove(code: string): Promise<{ message: string }> {
    return backendFetch(`/users/${code}`, {
      method: 'DELETE',
    });
  }
}
