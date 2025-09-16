import { IGetUserResponse } from '@cerberus/contracts';
import { Result, USER_CONTEXT, type IUseCase, type IUserContext } from '@cerberus/shared';
import { Inject, Injectable } from '@nestjs/common';
import { User } from '../../domain/users/user';
import { UserErrors } from '../../domain/users/user.errors';
import { USER_REPOSITORY, type IUserRepository } from '../../domain/users/user.repository.interface';

export const GET_USER_USE_CASE = Symbol('GET_USER_USE_CASE');

@Injectable()
export class GetUserUseCase implements IUseCase<never, Result<IGetUserResponse>> {
  constructor(
    @Inject(USER_CONTEXT) private readonly userContext: IUserContext,
    @Inject(USER_REPOSITORY) private readonly userRepository: IUserRepository,
  ) {}

  async execute(): Promise<Result<IGetUserResponse>> {
    const authenticable = this.userContext.getUser<User>();
    if (!authenticable) {
      return Result.fail<IGetUserResponse>(UserErrors.accessDenied());
    }

    const user = await this.userRepository.findByEmail(authenticable.email);
    if (!user) {
      return Result.fail<IGetUserResponse>(UserErrors.userNotFound(authenticable.email));
    }

    return Result.ok<IGetUserResponse>({
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  }
}
