import { Injectable, NotFoundException } from '@nestjs/common';
import { formatPaginatedResponse } from '../common/utils/query.util';
import { PrismaService } from '../prisma.service';
import { CreateEntryDto, EntryQueryDto, UpdateEntryDto } from './dto/entry.dto';

@Injectable()
export class EntryService {
  constructor(private prisma: PrismaService) { }

  async create(dto: CreateEntryDto) {
    // Generate unique uuid
    const entry = await this.prisma.entry.create({
      data: {
        ...dto,
        is_deleted: 0,
      },
    });
    return entry;
  }

  async findAll(query: EntryQueryDto) {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;
    const skip = (page - 1) * limit;

    let whereSql = `is_deleted = 0`;
    const params: any[] = [];
    let paramIndex = 1;

    // Date Filter
    if (query.start_date) {
      whereSql += ` AND created_at >= $${paramIndex}`;
      params.push(new Date(query.start_date));
      paramIndex++;
    }
    if (query.end_date) {
      const end = new Date(query.end_date);
      end.setHours(23, 59, 59, 999);
      whereSql += ` AND created_at <= $${paramIndex}`;
      params.push(end);
      paramIndex++;
    }

    // Filter by is_approved if provided
    if (query.is_approved !== undefined && query.is_approved !== '') {
      whereSql += ` AND is_approved = $${paramIndex}`;
      params.push(Number(query.is_approved));
      paramIndex++;
    }

    // Search filter menggunakan PostgreSQL Full-Text Search (Inverted Index konsep dari Elasticsearch)
    let selectRankSql = '';
    let orderBySql = 'ORDER BY id DESC';
    if (query.search) {
      // Konversi "john doe" -> "john:* & doe:*" agar support pencarian parsial secepat kilat
      const searchTerms = query.search
        .trim()
        .replace(/[^\w\s]/g, '') // bersihkan karakter non-alphanumeric
        .split(/\s+/)
        .filter(term => term.length > 0)
        .map(term => `${term}:*`)
        .join(' & ');

      if (searchTerms) {
        whereSql += ` AND to_tsvector('simple', 
          coalesce(fullname, '') || ' ' || 
          coalesce(name, '') || ' ' || 
          coalesce(coupon, '') || ' ' || 
          coalesce(email, '') || ' ' || 
          coalesce(hp, '') || ' ' || 
          coalesce("couponId", '')
        ) @@ to_tsquery('simple', $${paramIndex})`;
        params.push(searchTerms);
        paramIndex++;

        // Hitung Relevance Score (Tingkat relevansi persis konsep Elasticsearch _score)
        selectRankSql = `, ts_rank(to_tsvector('simple', 
          coalesce(fullname, '') || ' ' || 
          coalesce(name, '') || ' ' || 
          coalesce(coupon, '') || ' ' || 
          coalesce(email, '') || ' ' || 
          coalesce(hp, '') || ' ' || 
          coalesce("couponId", '')
        ), to_tsquery('simple', $${paramIndex - 1})) as score`;

        orderBySql = 'ORDER BY score DESC, id DESC';
      }
    }

    // Eksekusi kueri data & total hitungan secara efisien
    const dataQuery = `
      SELECT * ${selectRankSql}
      FROM entries
      WHERE ${whereSql}
      ${orderBySql}
      LIMIT ${limit} OFFSET ${skip}
    `;

    const countQuery = `
      SELECT COUNT(*)::int as total
      FROM entries
      WHERE ${whereSql}
    `;

    const [entries, countResult] = await Promise.all([
      this.prisma.$queryRawUnsafe<any[]>(dataQuery, ...params),
      this.prisma.$queryRawUnsafe<any[]>(countQuery, ...params),
    ]);

    const total = countResult[0]?.total || 0;

    // Format Decimal & BigInt agar ter-serialize sempurna di frontend
    const serializedEntries = entries.map((entry) => ({
      ...entry,
      id: typeof entry.id === 'bigint' ? Number(entry.id) : entry.id,
      purchase_amount: entry.purchase_amount ? Number(entry.purchase_amount) : 0,
      purchase_amount_admin: entry.purchase_amount_admin ? Number(entry.purchase_amount_admin) : 0,
    }));

    return formatPaginatedResponse(serializedEntries, total, page, limit);
  }

  async findOne(id: number) {
    const entry = await this.prisma.entry.findFirst({
      where: { id, is_deleted: 0 },
    });

    if (!entry) throw new NotFoundException('Entry not found');

    return {
      ...entry,
      purchase_amount: entry.purchase_amount ? Number(entry.purchase_amount) : 0,
      purchase_amount_admin: entry.purchase_amount_admin ? Number(entry.purchase_amount_admin) : 0,
    };
  }

  async update(id: number, dto: UpdateEntryDto) {
    await this.findOne(id);

    const updatedEntry = await this.prisma.entry.update({
      where: { id },
      data: dto,
    });

    return {
      ...updatedEntry,
      purchase_amount: updatedEntry.purchase_amount ? Number(updatedEntry.purchase_amount) : 0,
      purchase_amount_admin: updatedEntry.purchase_amount_admin ? Number(updatedEntry.purchase_amount_admin) : 0,
    };
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.entry.update({
      where: { id },
      data: {
        is_deleted: 1,
        deleted_at: new Date(),
      },
    });

    return { message: 'Entry deleted successfully (soft delete)' };
  }
}
