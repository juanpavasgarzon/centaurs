import { CORRELATION_CONTEXT, type ICorrelationContext } from '@cerberus/shared/domain';
import {
  ArgumentsHost,
  BadRequestException,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Inject,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  constructor(
    @Inject(CORRELATION_CONTEXT)
    private readonly correlationContext: ICorrelationContext,
  ) {}

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let errorCode = 'HTTP_500';
    let name = 'InternalServerError';
    let details: unknown[] = [];

    if (exception instanceof HttpException) {
      const exceptionResponse = exception.getResponse() as {
        details: unknown[] | undefined;
      };
      status = exception.getStatus();
      name = exception.name;
      message = exception.message;
      details = exceptionResponse?.details || [];
      errorCode = 'HTTP_' + status;
    }

    if (exception instanceof BadRequestException) {
      status = exception.getStatus();
      name = exception.name;
      message = exception.message;
      errorCode = 'BAD_REQUEST';
      details = this.getDetails(exception);
    }

    const correlationId = this.correlationContext.getCorrelationId();
    response.status(status).json({
      statusCode: status,
      message,
      details,
      errorCode,
      name,
      path: request.url,
      correlation_id: correlationId,
    });
  }

  getDetails(exception: BadRequestException) {
    const response = exception.getResponse();
    if (response instanceof Object && response !== null && 'message' in response) {
      const resObj = response as { message?: unknown[] };
      return Array.isArray(resObj.message) ? resObj.message : [resObj.message];
    }
    return [response];
  }
}
