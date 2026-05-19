import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Fungsi pembantu untuk memvalidasi JWT secara struktural dan masa aktif (expiration)
function isTokenExpired(tokenValue: string): boolean {
  try {
    const parts = tokenValue.split('.');
    if (parts.length !== 3) return true; // Bukan JWT yang valid secara struktur

    // Konversi Base64URL ke Base64 standar
    let base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    
    // Tambahkan padding '=' agar panjangnya berkelipatan 4
    const pad = base64.length % 4;
    if (pad === 2) {
      base64 += '==';
    } else if (pad === 3) {
      base64 += '=';
    } else if (pad === 1) {
      return true; // Base64 tidak valid
    }

    // Decode base64 payload menggunakan atob yang didukung oleh Edge Runtime
    const payloadJson = atob(base64);
    const payload = JSON.parse(payloadJson);

    if (typeof payload.exp !== 'number') return false; // Tanpa expiry dianggap valid

    const now = Math.floor(Date.now() / 1000);
    return now >= payload.exp;
  } catch {
    return true;
  }
}

export function middleware(request: NextRequest) {
  const tokenCookie = request.cookies.get('access_token');
  const token = tokenCookie?.value;
  const { pathname } = request.nextUrl;

  const prefix = process.env.NEXT_PUBLIC_API_PROXY_PREFIX || 'be';
  const loginApiPath = `/api/${prefix}/auth/login`;

  // Paths that don't require authentication
  const isPublicPath = pathname === '/login' || pathname === '/register' || pathname.startsWith(loginApiPath);

  const hasValidToken = token && !isTokenExpired(token);

  if (!hasValidToken && !isPublicPath) {
    const response = NextResponse.redirect(new URL('/login', request.url));
    // Proaktif menghapus cookie jika ada tetapi terdeteksi tidak valid/kadaluwarsa
    if (tokenCookie) {
      response.cookies.delete('access_token');
    }
    return response;
  }

  if (hasValidToken && isPublicPath && pathname !== loginApiPath) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

// Config to match all paths except for static files
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|public).*)',
  ],
};
