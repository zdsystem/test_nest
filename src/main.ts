import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 开启全局前缀
  app.setGlobalPrefix('api');

  // 注册全局参数校验管道，开启自动类型转换
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true, // 启用自动类型转换，如果 DTO 中定义了 number 类型，传入字符串会自动转换为 number
      whitelist: true, // 自动剔除 DTO 中未定义的属性，增强安全性
    }),
  );

  // 注册全局成功响应拦截器
  app.useGlobalInterceptors(new TransformInterceptor());

  // 注册全局异常过滤器
  app.useGlobalFilters(new AllExceptionsFilter());

  // 配置 Swagger 接口文档
  const config = new DocumentBuilder()
    .setTitle('NestJS 学习项目 API 文档')
    .setDescription(
      '这是一个使用 NestJS + Prisma + PostgreSQL 搭建的现代化基础项目架构接口文档。',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('port') || 3000;

  await app.listen(port);
  console.log(`\n🚀 服务已启动！`);
  console.log(`👉 接口基地址: http://localhost:${port}/api`);
  console.log(`👉 Swagger API 文档地址: http://localhost:${port}/api-docs\n`);
}
void bootstrap();
