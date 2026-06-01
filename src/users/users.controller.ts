import { Controller, Get, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('用户模块')
@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @ApiOperation({ summary: '获取当前登录用户的个人资料' })
  @ApiResponse({ status: 200, description: '成功返回个人资料' })
  @ApiResponse({ status: 401, description: 'Token 未授权或已失效' })
  @Get('profile')
  async getProfile(@Request() req) {
    return this.usersService.findOneById(req.user.userId);
  }
}
