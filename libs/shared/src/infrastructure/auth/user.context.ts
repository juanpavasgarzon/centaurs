import { Injectable } from '@nestjs/common';
import { IUser, IUserContext } from '@cerberus/shared/domain';
import { AsyncLocalStorage } from 'async_hooks';

@Injectable()
export class UserContext implements IUserContext {
  private readonly key = 'user';
  private readonly storage = new AsyncLocalStorage<Map<string, IUser>>();

  execute<T extends IUser>(user: T, callback: () => void): void {
    const store = new Map<string, T>();
    store.set(this.key, user);
    this.storage.run(store, callback);
  }

  getUser<T extends IUser>(): T | undefined {
    const store = this.storage.getStore();
    return store?.get(this.key) as T | undefined;
  }
}
