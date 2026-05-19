import { Module } from '@nestjs/common';
import { GenParamsService } from './gen-params.service';
import { GenParamsController } from './gen-params.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [GenParamsController],
  providers: [GenParamsService, PrismaService],
})
export class GenParamsModule {}
