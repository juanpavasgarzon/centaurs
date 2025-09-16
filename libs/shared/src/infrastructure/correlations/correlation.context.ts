import { Injectable } from '@nestjs/common';
import { ICorrelationContext } from '@cerberus/shared/domain';
import { AsyncLocalStorage } from 'async_hooks';

@Injectable()
export class CorrelationContext implements ICorrelationContext {
  private readonly key = 'correlationId';
  private readonly storage = new AsyncLocalStorage<Map<string, string>>();

  execute(correlationId: string, callback: () => void): void {
    const store = new Map<string, string>();
    store.set(this.key, correlationId);
    this.storage.run(store, callback);
  }

  getCorrelationId(): string | undefined {
    const store = this.storage.getStore();
    return store?.get(this.key);
  }
}
