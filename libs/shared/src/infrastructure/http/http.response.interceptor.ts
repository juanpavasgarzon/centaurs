import { CallHandler, ExecutionContext, HttpException, Inject, Injectable, NestInterceptor } from '@nestjs/common';
import { CORRELATION_CONTEXT, Result, type ICorrelationContext } from '@cerberus/shared/domain';
import { map, Observable, OperatorFunction } from 'rxjs';

@Injectable()
export class HttpResponseInterceptor implements NestInterceptor {
  constructor(
    @Inject(CORRELATION_CONTEXT)
    private readonly correlationContext: ICorrelationContext,
  ) {}

  intercept(_context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const callback = this.project.bind(this) as OperatorFunction<unknown, Record<string, unknown>>;
    return next.handle().pipe(map(callback));
  }

  project(response: unknown): Record<string, unknown> {
    if (response instanceof Result) {
      return this.unwrapResult(response);
    }

    const result = Result.ok<unknown>(response);
    return this.unwrapSuccess(result);
  }

  unwrapResult(result: Result<unknown>): Record<string, unknown> {
    if (result.isFailure) {
      return this.unwrapError(result);
    }
    return this.unwrapSuccess(result);
  }

  unwrapError<T>(result: Result<T>): Record<string, unknown> {
    const correlationId = this.correlationContext.getCorrelationId();
    const error = result.getError();

    const errorPayload: Record<string, unknown> = {
      code: error.code,
      message: error.message,
      name: error.name,
      details: error.details || [],
      correlation_id: correlationId,
    };

    throw new HttpException(errorPayload, error.status || 500);
  }

  unwrapSuccess<T>(result: Result<T>): Record<string, unknown> {
    const correlationId = this.correlationContext.getCorrelationId();
    const value = result.getValue();

    const response: Record<string, unknown> = {
      data: value,
      correlation_id: correlationId,
    };
    if (!value) {
      delete response.data;
    }

    return response;
  }
}
