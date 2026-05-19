import { NextResponse } from 'next/server';
import { AuthService } from '@/services/auth.service';

export async function POST(request: Request) {
  try {
    const { email }: { email: string } = await request.json();
    const result = await AuthService.forgotPassword(email);
    return NextResponse.json(result);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Request failed';
    return NextResponse.json(
      { message: errorMessage },
      { status: 400 }
    );
  }
}
