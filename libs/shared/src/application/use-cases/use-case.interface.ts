export interface IUseCase<TRequest = unknown, TResponse = unknown> {
  execute(request?: TRequest): TResponse | Promise<TResponse>;
}
