import { CORRELATION_CONTEXT, type ICorrelationContext } from '@cerberus/shared/domain';
import { Inject, Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import { UuidGenerator } from '../utils/uuid.generator.util';

@Injectable()
export class CorrelationMiddleware implements NestMiddleware {
  private readonly correlationIdKey = 'x-correlation-id';

  constructor(
    @Inject(CORRELATION_CONTEXT)
    private readonly correlationContext: ICorrelationContext,
  ) {}

  use(req: Request, res: Response, next: NextFunction) {
    const headerValue = req.header(this.correlationIdKey);
    let correlationId = headerValue?.toString();
    if (!correlationId) {
      correlationId = UuidGenerator.generate();
    }

    this.correlationContext.execute(correlationId, () => {
      res.setHeader(this.correlationIdKey, correlationId);
      next();
    });
  }
}
