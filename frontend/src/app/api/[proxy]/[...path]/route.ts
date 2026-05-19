import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.API_BACKEND;
const PROXY_PREFIX = process.env.NEXT_PUBLIC_API_PROXY_PREFIX || 'be';

async function proxyRequest(req: NextRequest, { params }: { params: Promise<{ proxy: string; path: string[] }> }) {
  const resolvedParams = await params;
  
  // Validasi: Hanya izinkan jika prefix cocok dengan .env
  if (resolvedParams.proxy !== PROXY_PREFIX) {
    console.warn(`Proxy mismatch: expected ${PROXY_PREFIX}, got ${resolvedParams.proxy}`);
    return new NextResponse(null, { status: 404 });
  }

  const path = resolvedParams.path.join('/');
  const searchParams = req.nextUrl.search;
  
  let url = `${BACKEND_URL}/${path}${searchParams}`;
  if (path.startsWith('uploads/')) {
    const baseUrl = BACKEND_URL?.replace('/api/v1', '') || 'http://localhost:8000';
    url = `${baseUrl}/${path}${searchParams}`;
  }
  
  console.log(`BFF Proxy: ${req.method} ${req.url} -> ${url}`);
  
  const headers = new Headers(req.headers);
  headers.delete('host'); // Avoid host mismatch on backend

  // Ambil access_token dari HttpOnly cookie dan masukkan ke header Authorization
  const token = req.cookies.get('access_token')?.value;
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  try {
    let body: any = undefined;
    if (!['GET', 'DELETE'].includes(req.method)) {
      const contentType = req.headers.get('content-type');
      if (contentType && contentType.includes('multipart/form-data')) {
        body = await req.arrayBuffer();
      } else {
        body = await req.text();
      }
    }

    const response = await fetch(url, {
      method: req.method,
      headers: headers,
      body: body,
    });

    if (path.startsWith('uploads/')) {
      const blob = await response.blob();
      return new NextResponse(blob, {
        status: response.status,
        headers: {
          'Content-Type': response.headers.get('content-type') || 'application/octet-stream',
          'Cache-Control': response.headers.get('cache-control') || 'public, max-age=31536000',
        },
      });
    }

    let data;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      data = { message: await response.text() || 'No response body' };
    }

    if (!response.ok) {
      console.error(`Backend Error (${response.status}):`, data);
    }

    const nextResponse = NextResponse.json(data, {
      status: response.status,
    });

    // Intercept login untuk menyimpan token ke HttpOnly cookie
    const tokenToStore = data?.access_token || data?.data?.access_token;
    if (path === 'auth/login' && response.ok && tokenToStore) {
      nextResponse.cookies.set('access_token', tokenToStore, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 60 * 60 * 24, // 1 hari
        path: '/',
      });
    }

    // Jika 401 (Unauthorized) atau sedang logout, hapus cookie
    if (response.status === 401 || path === 'auth/logout') {
      nextResponse.cookies.delete('access_token');
    }

    return nextResponse;
  } catch (error) {
    console.error('BFF Proxy Error:', error);
    return NextResponse.json(
      { status_code: 500, message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PATCH = proxyRequest;
export const DELETE = proxyRequest;
