import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateRoleDto, UpdateRoleDto, RoleQueryDto } from './dto/role.dto';
import { handlePaginationAndFilters, formatPaginatedResponse } from '../common/utils/query.util';

@Injectable()
export class RoleService {
  constructor(private prisma: PrismaService) { }

  async create(dto: CreateRoleDto) {
    const existingRole = await this.prisma.role.findFirst({
      where: { name: dto.name, deleted_at: null }
    });

    if (existingRole) {
      throw new BadRequestException('Role name already exists');
    }

    const code = await this.generateCode();

    const role = await this.prisma.role.create({
      data: {
        name: dto.name,
        description: dto.description,
        code,
        is_active: dto.is_active !== undefined ? BigInt(dto.is_active) : 1n,
      },
      select: this.roleSelect,
    });

    return role;
  }

  private get roleSelect() {
    return {
      code: true,
      name: true,
      description: true,
      is_active: true,
      created_at: true,
      updated_at: true,
    };
  }

  private async generateCode() {
    const prefix = 'ROL';
    const lastRole = await this.prisma.role.findFirst({
      where: { code: { startsWith: prefix } },
      orderBy: { code: 'desc' },
    });

    let sequence = 1;
    if (lastRole) {
      const lastSequence = parseInt(lastRole.code.split('-').pop() || '0');
      sequence = lastSequence + 1;
    }

    return `${prefix}-${sequence.toString().padStart(3, '0')}`;
  }

  async findAll(query: RoleQueryDto) {
    const { page, limit, ...prismaFilters } = handlePaginationAndFilters({
      ...query,
      searchField: 'name',
    });

    const [roles, total] = await Promise.all([
      this.prisma.role.findMany({
        ...prismaFilters,
        select: this.roleSelect,
        orderBy: { created_at: 'desc' },
      }),
      this.prisma.role.count({ where: prismaFilters.where }),
    ]);

    return formatPaginatedResponse(
      roles,
      total,
      page,
      limit
    );
  }

  async findOne(code: string) {
    const role = await this.prisma.role.findFirst({
      where: { code, deleted_at: null },
      select: this.roleSelect,
    });

    return role;
  }

  async update(code: string, dto: UpdateRoleDto) {
    await this.findOne(code);

    const data: any = { ...dto };
    if (dto.is_active !== undefined) {
      data.is_active = BigInt(dto.is_active);
    }

    const updatedRole = await this.prisma.role.update({
      where: { code },
      data,
      select: this.roleSelect,
    });

    return updatedRole;
  }

  async remove(code: string) {
    await this.findOne(code);

    await this.prisma.role.update({
      where: { code },
      data: { deleted_at: new Date() },
    });

    return { message: 'Role deleted successfully (soft delete)' };
  }

  async getOptions() {
    return this.prisma.role.findMany({
      where: {
        deleted_at: null,
        is_active: 1n,
      },
      select: {
        id: true,
        name: true,
      },
      orderBy: {
        name: 'asc',
      },
    });
  }
}
