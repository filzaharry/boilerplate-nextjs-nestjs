import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto, UpdateUserDto, UserQueryDto } from './dto/user.dto';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all users with pagination and filters' })
  findAll(@Query() query: UserQueryDto) {
    return this.userService.findAll(query);
  }

  @Get(':code')
  @ApiOperation({ summary: 'Get user by CODE' })
  findOne(@Param('code') code: string) {
    return this.userService.findOne(code);
  }

  @Patch(':code')
  @ApiOperation({ summary: 'Update user by CODE' })
  update(@Param('code') code: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(code, updateUserDto);
  }

  @Delete(':code')
  @ApiOperation({ summary: 'Soft delete user by CODE' })
  remove(@Param('code') code: string) {
    return this.userService.remove(code);
  }
}
