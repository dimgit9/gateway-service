import {
  ArgumentsHost,
  Catch,
  HttpException,
  HttpStatus,
  type ExceptionFilter,
} from '@nestjs/common';
import { Response } from 'express';

import { grpcToHttpStatus } from '../utils/grpc-to-http-status';

type GrpcErrorLike = {
  code: number;
  details: string;
};

@Catch()
export class GrpcExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    if (this.isGrpcError(exception)) {
      const status = grpcToHttpStatus[exception.code] || 500;

      return response.status(status).json({
        statusCode: status,
        message: exception.details || 'gRPC error',
      });
    }

    if (exception instanceof HttpException) {
      const status = exception.getStatus();

      return response.status(status).json({
        statusCode: status,
        message: exception.message,
      });
    }

    return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      statusCode: 500,
      message: 'Internal Server Error',
    });
  }

  private isGrpcError(exception: unknown): exception is GrpcErrorLike {
    if (typeof exception !== 'object' || exception === null) return false;

    const e = exception as Record<string, unknown>;

    return typeof e.code === 'number' && typeof e.details === 'string';
  }
}
