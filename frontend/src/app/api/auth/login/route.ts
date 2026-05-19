import { NextResponse } from 'next/server';
import { AuthService } from '@/services/auth.service';
import { LoginRequest } from '@/types/auth';

export async function POST(request: Request) {
  try {
    const body: LoginRequest = await request.json();
    const result = await AuthService.login(body);
    return NextResponse.json(result);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Authentication failed';
    return NextResponse.json(
      { message: errorMessage },
      { status: 401 }
    );
  }
}
