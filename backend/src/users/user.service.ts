import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateUserDto, UpdateUserDto, UserQueryDto } from './dto/user.dto';
import * as bcrypt from 'bcrypt';
import { handlePaginationAndFilters, formatPaginatedResponse } from '../common/utils/query.util';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) { }

  async create(dto: CreateUserDto) {
    const existingUser = await this.prisma.user.findFirst({
      where: {
        OR: [
          { email: dto.email },
          { username: dto.username }
        ]
      }
    });

    if (existingUser) {
      throw new BadRequestException('Email or Username already exists');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const code = await this.generateCode();

    const { role_id, ...userData } = dto;

    const user = await this.prisma.user.create({
      data: {
        ...userData,
        code,
        password: hashedPassword,
        role_id: role_id ? BigInt(role_id) : null,
      },
      select: this.userSelect,
    });

    return user;
  }

  private get userSelect() {
    return {
      code: true,
      name: true,
      username: true,
      email: true,
      phone: true,
      role_id: true,
      created_at: true,
      updated_at: true,
      role: {
        select: {
          name: true,
        }
      }
    };
  }

  private async generateCode() {
    const date = new Date();
    const prefix = `USR-${date.getFullYear()}${(date.getMonth() + 1).toString().padStart(2, '0')}${date.getDate().toString().padStart(2, '0')}`;

    const lastUser = await this.prisma.user.findFirst({
      where: { code: { startsWith: prefix } },
      orderBy: { code: 'desc' },
    });

    let sequence = 1;
    if (lastUser) {
      const lastSequence = parseInt(lastUser.code.split('-').pop() || '0');
      sequence = lastSequence + 1;
    }

    return `${prefix}-${sequence.toString().padStart(3, '0')}`;
  }

  async findAll(query: UserQueryDto) {
    const { page, limit, ...prismaFilters } = handlePaginationAndFilters({
      ...query,
      searchField: 'name',
    });

    // Handle role_id explicitly if present
    if (query.role_id) {
      prismaFilters.where = {
        ...prismaFilters.where,
        role_id: BigInt(query.role_id),
      };
    }

    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        ...prismaFilters,
        select: this.userSelect,
        orderBy: { created_at: 'desc' },
      }),
      this.prisma.user.count({ where: prismaFilters.where }),
    ]);

    return formatPaginatedResponse(
      users,
      total,
      page,
      limit
    );
  }

  async findOne(code: string) {
    const user = await this.prisma.user.findFirst({
      where: { code, deleted_at: null },
      select: this.userSelect,
    });

    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async update(code: string, dto: UpdateUserDto) {
    await this.findOne(code);

    const data: any = { ...dto };
    if (dto.password) {
      data.password = await bcrypt.hash(dto.password, 10);
    }
    if (dto.role_id) {
      data.role_id = BigInt(dto.role_id);
    }

    const updatedUser = await this.prisma.user.update({
      where: { code },
      data,
      select: this.userSelect,
    });

    return updatedUser;
  }

  async remove(code: string) {
    await this.findOne(code);

    await this.prisma.user.update({
      where: { code },
      data: { deleted_at: new Date() },
    });

    return { message: 'User deleted successfully (soft delete)' };
  }

}

