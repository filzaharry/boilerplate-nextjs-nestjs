import { BadRequestException, Injectable, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { MailService } from '../mail/mail.service';
import { PrismaService } from '../prisma.service';
import { ForgotPasswordDto, LoginDto, ResetPasswordDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private mailService: MailService,
  ) { }

  async login(dto: LoginDto) {
    const trimmedUsername = dto.username?.trim();
    const trimmedPassword = dto.password?.trim();

    const user = await this.prisma.user.findFirst({
      where: {
        OR: [
          { email: trimmedUsername },
          { username: trimmedUsername },
        ],
      },
      include: {
        role: {
          include: {
            permissions: {
              include: {
                permission: true
              }
            }
          }
        }
      }
    });

    if (!user || !(await bcrypt.compare(trimmedPassword, user.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user.id.toString(), email: user.email };
    const token = this.jwtService.sign(payload);

    // Calculate expiration time
    const expiresIn = process.env.JWT_EXPIRES_IN || '1d';
    const expirationMs = this.parseExpiresIn(expiresIn);
    const expiredAt = new Date(Date.now() + expirationMs).toISOString();

    return {
      access_token: token,
      expired_at: expiredAt,
    };
  }

  private parseExpiresIn(expiresIn: string): number {
    const unit = expiresIn.slice(-1);
    const value = parseInt(expiresIn.slice(0, -1));
    switch (unit) {
      case 's': return value * 1000;
      case 'm': return value * 60 * 1000;
      case 'h': return value * 60 * 60 * 1000;
      case 'd': return value * 24 * 60 * 60 * 1000;
      default: return 24 * 60 * 60 * 1000; // Default 1 day
    }
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) throw new BadRequestException('User not found');

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiredAt = new Date();
    expiredAt.setMinutes(expiredAt.getMinutes() + 10);

    await this.prisma.otp.create({
      data: {
        email: user.email,
        code,
        expired_at: expiredAt,
      },
    });

    await this.mailService.sendOtpEmail(user.email, code);
    return { message: 'OTP sent to your email' };
  }

  async resetPassword(dto: ResetPasswordDto) {
    // Note: In this flow, ResetPasswordDto should probably include email and code
    // Let's assume dto.token is the OTP code for now
    const otp = await this.prisma.otp.findFirst({
      where: {
        email: dto.email,
        code: dto.token, // using token field for OTP code
        expired_at: { gt: new Date() },
      },
      orderBy: { created_at: 'desc' }
    });

    if (!otp) throw new BadRequestException('Invalid or expired OTP');

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) throw new NotFoundException('User not found');

    await this.prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword },
    });

    // Delete used OTP
    await this.prisma.otp.delete({ where: { id: otp.id } });

    return { message: 'Password reset successful' };
  }

  async getMe(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: BigInt(userId) },
      select: {
        id: true,
        name: true,
        code: true,
        username: true,
        email: true,
        role_id: true,
        phone: true,
        role: {
          select: {
            name: true,
            description: true,
            permissions: {
              select: {
                permission: {
                  select: {
                    slug: true,
                  }
                }
              }
            }
          }
        }
      }
    });

    if (!user) throw new NotFoundException('User not found');

    const permissions = user.role?.permissions?.map((p) => p.permission.slug) || [];

    if (user.role) {
      delete (user.role as any).permissions;
    }

    return {
      ...user,
      permissions,
    };
  }

  async getMenus(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: BigInt(userId) },
      include: {
        role: {
          include: {
            permissions: {
              include: {
                permission: true
              }
            }
          }
        }
      }
    });

    if (!user || !user.role) return [];

    const userPermissions = user.role.permissions.map((rp: any) => rp.permission.slug);

    const allMenus = await this.prisma.masterMenu.findMany({
      where: { status: 1n },
      orderBy: { sort_order: 'asc' }
    });

    // Filter menus based on permissions
    const filteredMenus = allMenus.filter((menu: any) => {
      if (!menu.permission_slug) return true; // Menu without permission is public (like Dashboard)
      return userPermissions.includes(menu.permission_slug);
    });

    return filteredMenus;
  }
}
