import { Inject, Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { CORRELATION_CONTEXT, type ICorrelationContext } from '@cerberus/shared/domain';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggingMiddleware implements NestMiddleware {
  private readonly logger = new Logger(LoggingMiddleware.name);

  constructor(
    @Inject(CORRELATION_CONTEXT)
    private readonly correlationContext: ICorrelationContext,
  ) {}

  use(req: Request, res: Response, next: NextFunction): void {
    const start = Date.now();
    const correlationId = this.correlationContext.getCorrelationId();
    const method = req.method;
    const path = req.originalUrl || req.url || '[unknown url]';

    this.logger.log(`[${correlationId}] -> ${method}:${path} - Handling request`);

    res.on('finish', () => {
      const statusCode = res.statusCode;
      const elapsed = Date.now() - start;
      const isError = statusCode >= 400;
      const logFn = isError ? (msg: string) => this.logger.error(msg) : (msg: string) => this.logger.log(msg);

      logFn(`[${correlationId}] <- ${method}:${path} = ${statusCode} - Completed in ${elapsed}ms`);
    });

    next();
  }
}
