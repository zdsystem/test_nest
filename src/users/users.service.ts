import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { QueryUserDto } from './dto/query-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import { User } from '@prisma/client';
import { PaginatedResult } from '../common/interfaces/paginated-result.interface';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    const { email, password, name } = createUserDto;

    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });
    if (existingUser) {
      throw new ConflictException('该邮箱已被注册');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await this.prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
      },
    });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...result } = user;
    return result;
  }

  async deleteOneById(id: number) {
    const user = await this.findOneById(id);
    if (!user) {
      throw new NotFoundException('该用户不存在或已被删除');
    }
    return this.prisma.user.delete({
      where: { id },
    });
  }

  async updateOneById(data: UpdateUserDto): Promise<Omit<User, 'password'>> {
    const user = await this.findOneById(data.id);
    if (!user) {
      throw new NotFoundException('该用户不存在或已被删除');
    }

    const updatedUser = await this.prisma.user.update({
      where: { id: data.id },
      data,
    });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...result } = updatedUser;
    return result;
  }

  async findOneByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async findOneById(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });
    if (!user) {
      return null;
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...result } = user;
    return result;
  }

  async findList(
    params: QueryUserDto,
  ): Promise<PaginatedResult<Omit<User, 'password'>>> {
    const { pageNum, pageSize, keywords } = params;

    // 计算分页偏移量
    const skip = (pageNum - 1) * pageSize;
    const take = pageSize;

    // 构造过滤条件（模糊匹配名字或邮箱，大小写无关）
    const where: any = keywords
      ? {
          OR: [
            { name: { contains: keywords, mode: 'insensitive' } },
            { email: { contains: keywords, mode: 'insensitive' } },
          ],
        }
      : {};

    // 并发执行总数查询和数据列表查询
    const [total, userList] = await this.prisma.$transaction([
      this.prisma.user.count({ where }),
      this.prisma.user.findMany({
        where,
        skip,
        take,
        orderBy: {
          updatedAt: 'desc', // 按照最后更新时间倒序排列（最新修改的用户排在前面）
        },
      }),
    ]);

    // 剔除密码敏感字段
    const data = userList.map((user) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password: _, ...rest } = user;
      return rest;
    });

    // 返回标准结构化分页格式
    return {
      data,
      total,
      pageNum,
      pageSize,
    };
  }
}
