import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const CreateUserSchema = z.object({
  email: z
    .string({ message: '邮箱不能为空' })
    .pipe(z.email({ message: '邮箱格式不正确' })),
  password: z
    .string({ message: '密码不能为空' })
    .min(6, { message: '密码长度不能少于 6 位' }),
  name: z.string().optional(),
});

export class CreateUserDto extends createZodDto(CreateUserSchema) {
  email!: string;
  password!: string;
  name?: string;
}
