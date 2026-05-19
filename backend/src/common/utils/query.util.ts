export interface PaginationOptions {
  page?: number;
  limit?: number;
  start_date?: string;
  end_date?: string;
  status?: string;
  search?: string;
  searchField?: string;
}

export function handlePaginationAndFilters(options: PaginationOptions) {
  const page = Number(options.page) || 1;
  const limit = Number(options.limit) || 10;
  const skip = (page - 1) * limit;

  const where: any = {
    deleted_at: null, // Default soft delete filter
  };

  // Date Filter
  if (options.start_date || options.end_date) {
    where.created_at = {};
    if (options.start_date) {
      where.created_at.gte = new Date(options.start_date);
    }
    if (options.end_date) {
      // Set to end of day
      const end = new Date(options.end_date);
      end.setHours(23, 59, 59, 999);
      where.created_at.lte = end;
    }
  }

  // Status Filter (Assuming status column exists, otherwise can be used for custom logic)
  if (options.status) {
    where.status = Number(options.status);
  }

  // Search Filter
  if (options.search && options.searchField) {
    where[options.searchField] = {
      contains: options.search,
      mode: 'insensitive',
    };
  }

  return {
    skip,
    take: limit,
    where,
    page,
    limit,
  };
}

export function formatPaginatedResponse(data: any[], total: number, page: number, limit: number) {
  return {
    data,
    meta: {
      total,
      page,
      last_page: Math.ceil(total / limit),
      limit,
    },
  };
}
