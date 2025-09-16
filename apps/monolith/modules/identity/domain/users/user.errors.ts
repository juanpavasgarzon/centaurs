import { ResultError } from '@cerberus/shared';

export class UserErrors {
  static userAlreadyExists() {
    return ResultError.badRequest('A user with the given email already exists.');
  }

  static userNotFound(email: string) {
    return ResultError.notFound(`The user with the email ${email} was not found.`);
  }

  static invalidCredentials() {
    return ResultError.unauthorized('The provided user credentials are invalid.');
  }

  static accessDenied() {
    return ResultError.forbidden('You do not have permission to access this resource.');
  }
}
