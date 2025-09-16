import { ResultError } from './result.error';

export class Result<T = unknown> {
  private constructor(
    private readonly isSuccess: boolean,
    private readonly value?: T,
    private readonly error?: ResultError,
  ) {}

  public static ok<U>(value: U): Result<U> {
    return new Result<U>(true, value);
  }

  public static fail<U>(error: ResultError): Result<U> {
    return new Result<U>(false, undefined, error);
  }

  public get isFailure(): boolean {
    return !this.isSuccess;
  }

  public get isSuccessful(): boolean {
    return this.isSuccess;
  }

  public getValue(): T {
    if (!this.isSuccess) {
      throw new Error('Cannot get the value of a failed result.');
    }
    return this.value!;
  }

  public getError(): ResultError {
    if (this.isSuccess) {
      throw new Error('Cannot get the error of a successful result.');
    }
    return this.error as ResultError;
  }
}
