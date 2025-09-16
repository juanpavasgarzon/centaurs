import { type ICreateUserRequest, type ICreateUserResponse } from '@cerberus/contracts';
import { PasswordManager, Result, UuidGenerator, type IUseCase } from '@cerberus/shared';
import { Inject } from '@nestjs/common';
import { User } from '../../domain/users/user';
import { UserErrors } from '../../domain/users/user.errors';
import { USER_REPOSITORY, type IUserRepository } from '../../domain/users/user.repository.interface';

export const CREATE_USER_USE_CASE = Symbol('CREATE_USER_USE_CASE');

export class CreateUserUseCase implements IUseCase<ICreateUserRequest, Result<ICreateUserResponse>> {
  constructor(@Inject(USER_REPOSITORY) private readonly userRepository: IUserRepository) {}

  async execute(request: ICreateUserRequest): Promise<Result<ICreateUserResponse>> {
    const existingUser = await this.userRepository.findByEmail(request.email);
    if (existingUser) {
      return Result.fail<ICreateUserResponse>(UserErrors.userAlreadyExists());
    }

    const passwordHash = await PasswordManager.hash(request.password);
    const user = User.create({
      id: UuidGenerator.generate(),
      email: request.email,
      password: passwordHash,
      name: request.name,
      avatar: request.avatar,
    });

    await this.userRepository.create(user);
    return Result.ok<ICreateUserResponse>({
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  }
}
