import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { EntryService } from './entry.service';
import { CreateEntryDto, UpdateEntryDto, EntryQueryDto } from './dto/entry.dto';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Entries')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('entries')
export class EntryController {
  constructor(private readonly entryService: EntryService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new entry' })
  create(@Body() createEntryDto: CreateEntryDto) {
    return this.entryService.create(createEntryDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all entries with pagination and filters' })
  findAll(@Query() query: EntryQueryDto) {
    return this.entryService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get entry by ID' })
  findOne(@Param('id') id: string) {
    return this.entryService.findOne(Number(id));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update entry by ID' })
  update(@Param('id') id: string, @Body() updateEntryDto: UpdateEntryDto) {
    return this.entryService.update(Number(id), updateEntryDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft delete entry by ID' })
  remove(@Param('id') id: string) {
    return this.entryService.remove(Number(id));
  }
}
