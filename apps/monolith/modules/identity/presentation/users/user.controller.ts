import {
  type ICreateUserRequest,
  type ICreateUserResponse,
  type IGetUserResponse,
  type ILoginRequest,
  type ILoginResponse,
} from '@cerberus/contracts';
import { type IUseCase, Public, Result } from '@cerberus/shared';
import { Controller, Get, Inject, Post } from '@nestjs/common';
import { LOGIN_USE_CASE } from '../../application/auth/login.use-case';
import { CREATE_USER_USE_CASE } from '../../application/users/create.use-case';
import { GET_USER_USE_CASE } from '../../application/users/get.use-case';

@Controller('users')
export class UserController {
  constructor(
    @Inject(CREATE_USER_USE_CASE)
    private readonly createUserCaseUse: IUseCase<ICreateUserRequest, Result<ICreateUserResponse>>,
    @Inject(LOGIN_USE_CASE)
    private readonly loginUseCase: IUseCase<ILoginRequest, Result<ILoginResponse>>,
    @Inject(GET_USER_USE_CASE)
    private readonly getUserCaseUse: IUseCase<never, Result<IGetUserResponse>>,
  ) {}

  @Get()
  async getUser() {
    return await this.getUserCaseUse.execute();
  }

  @Post()
  @Public()
  async create() {
    return await this.createUserCaseUse.execute({
      email: 'user@example.com',
      password: 'securepassword',
      name: 'John Doe',
    });
  }

  @Post('login')
  @Public()
  async login() {
    return await this.loginUseCase.execute({
      email: 'user@example.com',
      password: 'securepassword',
    });
  }
}
