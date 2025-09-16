import { Module } from '@nestjs/common';
import { InfrastructureModule } from '../infrastructure/infrastructure.module';
import { LOGIN_USE_CASE, LoginUseCase } from './auth/login.use-case';
import { CREATE_USER_USE_CASE, CreateUserUseCase } from './users/create.use-case';
import { GET_USER_USE_CASE, GetUserUseCase } from './users/get.use-case';

@Module({
  imports: [InfrastructureModule],
  providers: [
    { provide: CREATE_USER_USE_CASE, useClass: CreateUserUseCase },
    { provide: LOGIN_USE_CASE, useClass: LoginUseCase },
    { provide: GET_USER_USE_CASE, useClass: GetUserUseCase },
  ],
  exports: [CREATE_USER_USE_CASE, LOGIN_USE_CASE, GET_USER_USE_CASE],
})
export class ApplicationModule {}
