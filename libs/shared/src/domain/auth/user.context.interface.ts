import { IUser } from './user.interface';

export const USER_CONTEXT = Symbol('USER_CONTEXT');

export interface IUserContext {
  execute<T extends IUser>(user: T, callback: () => void): void;
  getUser<T extends IUser>(): T | undefined;
}
