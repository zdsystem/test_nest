import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const LoginSchema = z.object({
  email: z
    .string()
    .min(1, { message: '邮箱不能为空' })
    .pipe(z.email({ message: '邮箱格式不正确' })),
  password: z.string().min(6, { message: '密码长度不能少于 6 位' }),
});

export class LoginDto extends createZodDto(LoginSchema) {
  email!: string;
  password!: string;
}
