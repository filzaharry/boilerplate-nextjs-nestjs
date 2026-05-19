import { NextResponse } from 'next/server';
import { AuthService } from '@/services/auth.service';
import { ResetPasswordRequest } from '@/types/auth';

export async function POST(request: Request) {
  try {
    const body: ResetPasswordRequest = await request.json();
    const result = await AuthService.resetPassword(body);
    return NextResponse.json(result);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Reset failed';
    return NextResponse.json(
      { message: errorMessage },
      { status: 400 }
    );
  }
}
