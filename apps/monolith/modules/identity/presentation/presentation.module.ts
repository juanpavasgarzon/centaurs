import { Module } from '@nestjs/common';
import { UserController } from './users/user.controller';
import { ApplicationModule } from '../application/application.module';

@Module({
  imports: [ApplicationModule],
  controllers: [UserController],
})
export class PresentationModule {}
