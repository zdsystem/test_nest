import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';

import { ZodValidationException } from 'nestjs-zod';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    let message = 'Internal server error';

    if (exception instanceof ZodValidationException) {
      const zodError = exception.getZodError() as any;
      const firstIssue = zodError.issues[0];
      const errorField = firstIssue?.path?.join('.') || 'unknown';
      message = `参数 [${errorField}] 校验失败: ${firstIssue?.message || '格式不正确'}`;
    } else if (exception instanceof HttpException) {
      const res = exception.getResponse();
      if (typeof res === 'object') {
        message = (res as any).message || exception.message;
      } else {
        message = exception.message || String(res);
      }
    } else if (exception instanceof Error) {
      message = exception.message;
      this.logger.error(
        `Unhandled Exception: ${exception.message}`,
        exception.stack,
      );
    }

    response.status(status).json({
      code: status,
      message: Array.isArray(message) ? message[0] : message,
      data: null,
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}
