import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const PaginationSchema = z.object({
  // 自动将字符串转为数字，默认第 1 页，最小为 1
  pageNum: z.coerce.number().int().min(1).default(1),

  // 自动将字符串转为数字，默认每页 10 条，范围在 1 到 100 之间
  pageSize: z.coerce.number().int().min(1).max(100).default(10),
});

export class PaginationDto extends createZodDto(PaginationSchema) {
  pageNum!: number;
  pageSize!: number;
}
