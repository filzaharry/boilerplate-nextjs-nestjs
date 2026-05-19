import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumber } from 'class-validator';

export class CreateEntryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  fullname?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  email?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  hp?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  coupon?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  purchase_no?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  purchase_amount?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  is_approved?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  approve_reason?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  message?: string;
}

export class UpdateEntryDto extends PartialType(CreateEntryDto) {}

export class EntryQueryDto {
  @ApiPropertyOptional()
  @IsOptional()
  page?: number;

  @ApiPropertyOptional()
  @IsOptional()
  limit?: number;

  @ApiPropertyOptional()
  @IsOptional()
  start_date?: string;

  @ApiPropertyOptional()
  @IsOptional()
  end_date?: string;

  @ApiPropertyOptional()
  @IsOptional()
  is_approved?: string;

  @ApiPropertyOptional()
  @IsOptional()
  search?: string;
}
