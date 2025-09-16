export interface DetailError {
  field: string;
  constraints: string[];
}

export interface ResultErrorProps {
  code: string;
  status: number;
  message: string;
  name: string;
  details?: DetailError[];
}

export class ResultError {
  public code: string;
  public status: number;
  public message: string;
  public name: string;
  public details?: DetailError[];

  private constructor(props: ResultErrorProps) {
    Object.assign(this, props);
  }

  static notFound(message: string) {
    return new ResultError({
      code: 'NOT_FOUND',
      status: 404,
      message: message,
      name: 'NotFoundError',
    });
  }

  static badRequest(message: string) {
    return new ResultError({
      code: 'BAD_REQUEST',
      status: 400,
      message: message,
      name: 'BadRequestError',
    });
  }

  static unauthorized(message: string) {
    return new ResultError({
      code: 'UNAUTHORIZED',
      status: 401,
      message: message,
      name: 'UnauthorizedError',
    });
  }

  static forbidden(message: string) {
    return new ResultError({
      code: 'FORBIDDEN',
      status: 403,
      message: message,
      name: 'ForbiddenError',
    });
  }

  static internal(message: string) {
    return new ResultError({
      code: 'INTERNAL_SERVER_ERROR',
      status: 500,
      message: message,
      name: 'InternalServerError',
    });
  }

  static custom(props: ResultErrorProps) {
    return new ResultError(props);
  }

  format() {
    return {
      code: this.code,
      status: this.status,
      message: this.message,
      name: this.name,
      details: this.details,
    };
  }
}
