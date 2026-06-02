import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const DeleteUserSchema = z.object({
  userId: z.coerce.number({ message: '用户id不能为空且必须为有效数字' }),
});

export class DeleteUserDto extends createZodDto(DeleteUserSchema) {
  userId!: number;
}
