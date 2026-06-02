import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const UpdateUserSchema = z.object({
  id: z.number({ message: '必须上送用户id' }),
  name: z
    .string({ message: '姓名必须是有效的字符串' })
    .min(1, { message: '姓名不能为空' })
    .optional(),
  // 未来扩展其他可更新字段直接在此处追加即可，例如：
  // email: z.string().email().optional(),
  // age: z.number().int().optional(),
});

export class UpdateUserDto extends createZodDto(UpdateUserSchema) {
  id!: number;
  name?: string;
}
