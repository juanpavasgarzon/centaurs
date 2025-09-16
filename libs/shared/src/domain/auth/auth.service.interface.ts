import { IUser } from './user.interface';

export const AUTH_SERVICE = Symbol('AUTH_SERVICE');

export interface IAuthService {
  validateToken(token?: string): Promise<IUser>;
  generateToken(payload: IUser): Promise<string>;
}
