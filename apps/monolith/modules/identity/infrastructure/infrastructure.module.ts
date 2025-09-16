import { Module } from '@nestjs/common';
import { USER_REPOSITORY } from '../domain/users/user.repository.interface';
import { UserRepository } from './users/user.repository';

@Module({
  providers: [{ provide: USER_REPOSITORY, useClass: UserRepository }],
  exports: [USER_REPOSITORY],
})
export class InfrastructureModule {}
