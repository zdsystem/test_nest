import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { PaginationSchema } from '../../common/dto/pagination.dto';

// 继承通用的分页 Schema，并扩展用户模块特有的过滤条件
export const QueryUserSchema = PaginationSchema.extend({
  keywords: z.string().optional(), // 模糊搜索关键词
});

export class QueryUserDto extends createZodDto(QueryUserSchema) {
  keywords?: string;
}
