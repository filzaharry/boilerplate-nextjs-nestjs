import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class UpdateGenParamDto {
  @ApiPropertyOptional({ description: 'The key of the parameter', example: 'MAINTENANCE_MODE' })
  @IsString()
  @IsOptional()
  key?: string;

  @ApiPropertyOptional({ description: 'The value of the parameter', example: 'false' })
  @IsString()
  @IsOptional()
  value?: string;

  @ApiPropertyOptional({ description: 'A description of what the parameter does' })
  @IsString()
  @IsOptional()
  description?: string;
}
