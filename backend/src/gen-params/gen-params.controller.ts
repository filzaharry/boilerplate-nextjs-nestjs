import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { GenParamsService } from './gen-params.service';
import { CreateGenParamDto } from './dto/create-gen-param.dto';
import { UpdateGenParamDto } from './dto/update-gen-param.dto';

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
  update(@Param('code') code: string, @Body() updateGenParamDto: UpdateGenParamDto) {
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
