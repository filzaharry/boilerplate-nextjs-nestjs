import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { RoleService } from './role.service';
import { CreateRoleDto, UpdateRoleDto, RoleQueryDto } from './dto/role.dto';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Roles')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('roles')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new role' })
  create(@Body() createRoleDto: CreateRoleDto) {
    return this.roleService.create(createRoleDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all roles with pagination and filters' })
  findAll(@Query() query: RoleQueryDto) {
    return this.roleService.findAll(query);
  }

  @Get('options')
  @ApiOperation({ summary: 'Get role options for dropdown' })
  getOptions() {
    return this.roleService.getOptions();
  }

  @Get(':code')
  @ApiOperation({ summary: 'Get role by CODE' })
  findOne(@Param('code') code: string) {
    return this.roleService.findOne(code);
  }

  @Patch(':code')
  @ApiOperation({ summary: 'Update role by CODE' })
  update(@Param('code') code: string, @Body() updateRoleDto: UpdateRoleDto) {
    return this.roleService.update(code, updateRoleDto);
  }

  @Delete(':code')
  @ApiOperation({ summary: 'Soft delete role by CODE' })
  remove(@Param('code') code: string) {
    return this.roleService.remove(code);
  }
}
