import { HttpException, ValidationPipe as NestValidationPipe } from '@nestjs/common';
import { ValidationError } from 'class-validator';

export class ValidationPipe extends NestValidationPipe {
  constructor() {
    super({ whitelist: true, forbidNonWhitelisted: true, transform: true });
  }

  protected override exceptionFactory = (errors: ValidationError[]) => {
    const details = errors.map((err) => ({
      field: err.property,
      constraints: Object.values(err.constraints || {}),
    }));

    const errorPayload: Record<string, unknown> = {
      code: 'VALIDATION_ERROR',
      status: 400,
      message: 'Validation failed',
      name: 'ValidationError',
      details: details,
    };

    return new HttpException(errorPayload, 400);
  };
}
