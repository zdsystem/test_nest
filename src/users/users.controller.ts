import { Controller, Delete, Get, Query, Req, Body, Put } from '@nestjs/common';
import { UsersService } from './users.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { QueryUserDto } from './dto/query-user.dto';
import { DeleteUserDto } from './dto/delete-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@ApiTags('用户模块')
@ApiBearerAuth()
@Controller('user')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @ApiOperation({ summary: '获取当前登录用户的个人资料' })
  @ApiResponse({ status: 200, description: '查询成功' })
  @ApiResponse({ status: 403, description: 'Token 未授权或已失效' })
  @Get()
  async getProfile(@Req() req) {
    return this.usersService.findOneById(req.user.userId);
  }

  @ApiOperation({ summary: '删除用户' })
  @ApiResponse({ status: 200, description: '删除成功' })
  @ApiResponse({ status: 403, description: 'Token 未授权或已失效' })
  @Delete()
  async deleteUser(@Query() query: DeleteUserDto) {
    return this.usersService.deleteOneById(query.userId);
  }

  @ApiOperation({ summary: '获取用户列表' })
  @ApiResponse({ status: 200, description: '查询成功' })
  @ApiResponse({ status: 403, description: 'Token 未授权或已失效' })
  @Get('list')
  async getList(@Query() query: QueryUserDto) {
    return this.usersService.findList(query);
  }

  @ApiOperation({ summary: '更新当前登录用户的信息' })
  @ApiResponse({ status: 200, description: '更新成功' })
  @ApiResponse({ status: 403, description: 'Token 未授权或已失效' })
  @Put()
  async updateProfile(@Body() body: UpdateUserDto) {
    return this.usersService.updateOneById(body);
  }
}
