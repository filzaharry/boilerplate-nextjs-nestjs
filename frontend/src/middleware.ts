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

  // Rute API (/api/...) selalu dilewatkan dari pengalihan middleware halaman web
  if (pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  const isAuthPage = pathname === '/login' || pathname === '/register';
  const hasValidToken = token && !isTokenExpired(token);

  if (!hasValidToken && !isAuthPage) {
    const response = NextResponse.redirect(new URL('/login', request.url));
    if (tokenCookie) {
      response.cookies.delete('access_token');
    }
    return response;
  }

  if (hasValidToken && isAuthPage) {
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
