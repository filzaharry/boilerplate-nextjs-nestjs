import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateGenParamDto } from './dto/create-gen-param.dto';
import { UpdateGenParamDto } from './dto/update-gen-param.dto';

@Injectable()
export class GenParamsService {
  constructor(private prisma: PrismaService) {}

  async create(createGenParamDto: CreateGenParamDto) {
    const existing = await this.prisma.masterParam.findFirst({
      where: {
        OR: [
          { code: createGenParamDto.code },
          { key: createGenParamDto.key }
        ]
      }
    });

    if (existing) {
      throw new ConflictException('Parameter with this code or key already exists');
    }

    return this.prisma.masterParam.create({
      data: createGenParamDto,
    });
  }

  async findAll(query: any) {
    const { page = 1, limit = 10, search, group } = query;
    const skip = (page - 1) * limit;

    const where: any = { deleted_at: null };

    if (search) {
      where.OR = [
        { key: { contains: search, mode: 'insensitive' } },
        { value: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [data, total] = await Promise.all([
      this.prisma.masterParam.findMany({
        where,
        skip: Number(skip),
        take: Number(limit),
        orderBy: { created_at: 'desc' },
      }),
      this.prisma.masterParam.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page: Number(page),
        last_page: Math.ceil(total / limit),
        limit: Number(limit),
      },
    };
  }

  async findOne(code: string) {
    const param = await this.prisma.masterParam.findUnique({
      where: { code },
    });

    if (!param || param.deleted_at) {
      throw new NotFoundException(`Parameter with code ${code} not found`);
    }

    return param;
  }

  async update(code: string, updateGenParamDto: UpdateGenParamDto) {
    await this.findOne(code); // Ensure it exists

    return this.prisma.masterParam.update({
      where: { code },
      data: updateGenParamDto,
    });
  }

  async remove(code: string) {
    await this.findOne(code); // Ensure it exists

    return this.prisma.masterParam.update({
      where: { code },
      data: { deleted_at: new Date() },
    });
  }
}
