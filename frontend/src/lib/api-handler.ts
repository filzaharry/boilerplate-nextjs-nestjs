export interface ApiResponse<T> {
  status_code: number;
  message: string;
  data: T;
}

export async function backendFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  // Use the internal proxy path from env
  const prefix = process.env.NEXT_PUBLIC_API_PROXY_PREFIX || 'be';
  const baseUrl = `/api/${prefix}`;
  const url = `${baseUrl}${endpoint}`;

  const headers = new Headers(options.headers);

  const defaultOptions: RequestInit = {
    ...options,
  };

  if (options.body instanceof FormData) {
    defaultOptions.headers = {
      ...Object.fromEntries(headers.entries()),
    };
  } else {
    defaultOptions.headers = {
      'Content-Type': 'application/json',
      ...Object.fromEntries(headers.entries()),
    };
  }

  const response = await fetch(url, defaultOptions);

  if (response.status === 401) {
    // Handle unauthorized globally if needed, though middleware handles initial entry
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  }

  const result: ApiResponse<T> = await response.json().catch(() => ({
    status_code: response.status,
    message: 'Failed to parse response',
    data: null
  }));

  if (!response.ok || (result.status_code && result.status_code >= 400)) {
    throw new Error(result.message || 'Something went wrong');
  }

  return result.data;
}
