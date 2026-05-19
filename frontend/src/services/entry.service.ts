import { backendFetch } from '@/lib/api-handler';
import { Entry, EntryQuery, PaginatedResponse } from '@/types/entry';

export class EntryService {
  static async findAll(query: EntryQuery): Promise<PaginatedResponse<Entry>> {
    const params = new URLSearchParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value.toString());
      }
    });

    return backendFetch(`/entries?${params.toString()}`);
  }

  static async findOne(id: number): Promise<Entry> {
    return backendFetch(`/entries/${id}`);
  }

  static async create(data: Partial<Entry>): Promise<Entry> {
    return backendFetch('/entries', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  static async update(id: number, data: Partial<Entry>): Promise<Entry> {
    return backendFetch(`/entries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  static async remove(id: number): Promise<{ message: string }> {
    return backendFetch(`/entries/${id}`, {
      method: 'DELETE',
    });
  }
}
