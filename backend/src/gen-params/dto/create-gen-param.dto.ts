import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateGenParamDto {
  @ApiProperty({ description: 'The unique code for the parameter', example: 'PRM-001' })
  @IsString()
  @IsNotEmpty()
  code: string;

  @ApiProperty({ description: 'The key of the parameter', example: 'MAINTENANCE_MODE' })
  @IsString()
  @IsNotEmpty()
  key: string;

  @ApiProperty({ description: 'The value of the parameter', example: 'true' })
  @IsString()
  @IsNotEmpty()
  value: string;

  @ApiPropertyOptional({ description: 'A description of what the parameter does' })
  @IsString()
  @IsOptional()
  description?: string;
}
