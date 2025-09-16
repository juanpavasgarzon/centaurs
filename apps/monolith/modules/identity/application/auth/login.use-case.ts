import { type ILoginRequest, type ILoginResponse } from '@cerberus/contracts';
import { AUTH_SERVICE, PasswordManager, Result, type IAuthService, type IUseCase } from '@cerberus/shared';
import { Inject, Injectable } from '@nestjs/common';
import { UserErrors } from '../../domain/users/user.errors';
import { USER_REPOSITORY, type IUserRepository } from '../../domain/users/user.repository.interface';

export const LOGIN_USE_CASE = Symbol('LOGIN_USE_CASE');

@Injectable()
export class LoginUseCase implements IUseCase<ILoginRequest, Result<ILoginResponse>> {
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepository: IUserRepository,
    @Inject(AUTH_SERVICE) private readonly authService: IAuthService,
  ) {}

  async execute(request: ILoginRequest): Promise<Result<ILoginResponse>> {
    const user = await this.userRepository.findByEmail(request.email);
    if (!user) {
      return Result.fail<ILoginResponse>(UserErrors.userNotFound(request.email));
    }

    const isValidPassword = await PasswordManager.compare(request.password, user.password);
    console.log({ isValidPassword });
    if (!isValidPassword) {
      return Result.fail<ILoginResponse>(UserErrors.invalidCredentials());
    }

    const accessToken = await this.authService.generateToken({
      id: user.id,
      email: user.email,
      name: user.name,
    });
    return Result.ok<ILoginResponse>({
      accessToken,
    });
  }
}
