import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseInterceptors, UploadedFile } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { GenParamsService } from './gen-params.service';
import { CreateGenParamDto } from './dto/create-gen-param.dto';
import { UpdateGenParamDto } from './dto/update-gen-param.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import * as fs from 'fs';

@ApiTags('General Parameters')
@ApiBearerAuth()
@Controller('gen-params')
export class GenParamsController {
  constructor(private readonly genParamsService: GenParamsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new general parameter' })
  @ApiResponse({ status: 201, description: 'The parameter has been successfully created.' })
  @ApiResponse({ status: 409, description: 'Parameter with this code or key already exists.' })
  create(@Body() createGenParamDto: CreateGenParamDto) {
    return this.genParamsService.create(createGenParamDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all general parameters' })
  @ApiResponse({ status: 200, description: 'Return all parameters with pagination.' })
  findAll(@Query() query: any) {
    return this.genParamsService.findAll(query);
  }

  @Get(':code')
  @ApiOperation({ summary: 'Get a general parameter by code' })
  @ApiResponse({ status: 200, description: 'Return the parameter.' })
  @ApiResponse({ status: 404, description: 'Parameter not found.' })
  findOne(@Param('code') code: string) {
    return this.genParamsService.findOne(code);
  }

  @Patch(':code')
  @ApiOperation({ summary: 'Update a general parameter' })
  @ApiResponse({ status: 200, description: 'The parameter has been successfully updated.' })
  @ApiResponse({ status: 404, description: 'Parameter not found.' })
  @UseInterceptors(FileInterceptor('file', {
    storage: diskStorage({
      destination: (req, file, cb) => {
        const uploadDir = join(process.cwd(), 'uploads');
        if (!fs.existsSync(uploadDir)) {
          fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
      },
      filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, `logo-${uniqueSuffix}${extname(file.originalname)}`);
      }
    })
  }))
  update(
    @Param('code') code: string, 
    @Body() updateGenParamDto: UpdateGenParamDto,
    @UploadedFile() file?: Express.Multer.File
  ) {
    if (file) {
      updateGenParamDto.value = `/uploads/${file.filename}`;
    }
    return this.genParamsService.update(code, updateGenParamDto);
  }

  @Delete(':code')
  @ApiOperation({ summary: 'Delete (soft delete) a general parameter' })
  @ApiResponse({ status: 200, description: 'The parameter has been successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Parameter not found.' })
  remove(@Param('code') code: string) {
    return this.genParamsService.remove(code);
  }
}
