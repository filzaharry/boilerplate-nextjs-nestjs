import { NextResponse } from 'next/server';
import { AuthService } from '@/services/auth.service';
import { RegisterRequest } from '@/types/auth';

export async function POST(request: Request) {
  try {
    const body: RegisterRequest = await request.json();
    const result = await AuthService.register(body);
    return NextResponse.json(result);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Registration failed';
    return NextResponse.json(
      { message: errorMessage },
      { status: 400 }
    );
  }
}
