export const CORRELATION_CONTEXT = Symbol('CORRELATION_CONTEXT');

export interface ICorrelationContext {
  execute(correlationId: string, callback: () => void): void;
  getCorrelationId(): string | undefined;
}
