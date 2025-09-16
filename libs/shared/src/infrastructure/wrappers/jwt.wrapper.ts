import { JwtModule } from '@nestjs/jwt';

export class JwtWrapper {
  static forRoot() {
    return JwtModule.register({ global: true });
  }
}
